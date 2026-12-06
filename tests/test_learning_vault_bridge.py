import io
import json
from pathlib import Path
import sys
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).parents[1]/'tools'))
from import_learning_events import digest, frontmatter
from learning_vault_bridge import handler_for, trash_event, valid_origin
import import_obsidian
from import_learning_events import validate_event, note_path


class BridgeTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)/'vault'
        (self.root/'.obsidian').mkdir(parents=True)
        self.identity = {'vault':'vault', 'schema_version':2, 'course_id':'C01', 'event_id':'lr-bridge-test-001', 'source_event_sha256':'a'*64}
        self.folder = self.root/'05-knowledge/learning/共同核心/C01'
        self.note = self.folder/'lr-bridge-test-001/研究問題.md'
        self.note.parent.mkdir(parents=True)
        self.properties = {'type':'learning-search-event','source_platform':'ipas-ai-learning', **{key:value for key,value in self.identity.items() if key!='vault'}}
        self.note.write_text(frontmatter(self.properties)+'測試資料與手動補充\n')
        self.index = self.folder/'_index.md'
        self.index.write_text('公開課綱索引')

    def test_trash_moves_exact_event_and_preserves_indexes_and_content(self):
        before = self.note.read_bytes()
        result = trash_event(self.root,self.identity)
        self.assertEqual(result['moved'],1)
        self.assertFalse(self.note.exists())
        copies=list((self.root/'.trash').rglob('研究問題.md'))
        self.assertEqual(len(copies),1)
        self.assertEqual(copies[0].read_bytes(),before)
        self.assertTrue(self.index.exists())
        self.assertEqual(trash_event(self.root,self.identity)['status'],'not-found')

    def test_legacy_and_renamed_copies_of_same_event_are_both_trashed(self):
        legacy=self.folder/'lr-bridge-test-001.md'
        legacy.write_bytes(self.note.read_bytes())
        renamed=self.note.with_name('使用者更名.md')
        self.note.rename(renamed)
        self.assertEqual(trash_event(self.root,self.identity)['moved'],2)
        self.assertFalse(legacy.exists())
        self.assertFalse(renamed.exists())

    def test_wrong_vault_hash_or_path_like_identity_cannot_move_notes(self):
        for changes in [{'vault':'other'}, {'source_event_sha256':'b'*64}, {'event_id':'../../escape'}, {'course_id':'../'}]:
            with self.assertRaises(ValueError):trash_event(self.root,{**self.identity,**changes})
            self.assertTrue(self.note.exists())
        self.assertFalse((self.root/'.trash').exists())

    def test_conflicting_copy_rejects_whole_operation(self):
        legacy=self.folder/'lr-bridge-test-001.md'
        legacy.write_text('其他既有筆記')
        with self.assertRaises(ValueError):trash_event(self.root,self.identity)
        self.assertTrue(self.note.exists())
        self.assertTrue(legacy.exists())

    def test_symbolic_links_and_trash_links_are_rejected(self):
        outside=Path(self.temp.name)/'outside'
        outside.mkdir()
        (self.root/'.trash').symlink_to(outside,target_is_directory=True)
        with self.assertRaises(ValueError):trash_event(self.root,self.identity)
        self.assertTrue(self.note.exists())
        self.assertEqual(list(outside.iterdir()),[])

    def test_failed_second_move_rolls_back_first_move(self):
        legacy=self.folder/'lr-bridge-test-001.md'
        legacy.write_bytes(self.note.read_bytes())
        original=Path.rename
        calls=0
        def rename(source,target):
            nonlocal calls
            calls+=1
            if calls==2:raise OSError('simulated failure')
            return original(source,target)
        with patch.object(Path,'rename',rename):
            with self.assertRaises(OSError):trash_event(self.root,self.identity)
        self.assertTrue(self.note.exists())
        self.assertTrue(legacy.exists())

    def fake_handler(self, **headers):
        handler_type=handler_for(self.root,{'https://example.com'},'x'*43)
        handler=handler_type.__new__(handler_type)
        handler.server=SimpleNamespace(server_port=8766)
        handler.headers={'Host':'127.0.0.1:8766','Origin':'https://example.com','Authorization':'Bearer '+'x'*43, **headers}
        handler.path='/trash'
        payload=json.dumps(self.identity).encode()
        handler.headers.update({'Content-Length':str(len(payload)),'Content-Type':'application/json'})
        handler.rfile=io.BytesIO(payload)
        handler.connection=SimpleNamespace(settimeout=lambda _:None)
        handler.reply=lambda status,payload:setattr(handler,'result',(status,payload))
        return handler

    def test_http_gate_rejects_missing_origin_wrong_host_and_wrong_token(self):
        for headers in [{'Origin':'https://evil.example'}, {'Origin':None}, {'Authorization':'Bearer wrong'}, {'Host':'evil.example:8766'}]:
            handler=self.fake_handler(**headers)
            handler.do_POST()
            self.assertEqual(handler.result[0],403)
            self.assertTrue(self.note.exists())

    def test_http_accepts_only_bounded_json_delete_and_status_is_metadata_only(self):
        handler=self.fake_handler()
        handler.headers['Content-Length']='10001'
        handler.do_POST()
        self.assertEqual(handler.result[0],409)
        self.assertTrue(self.note.exists())
        handler=self.fake_handler()
        handler.path='/status'
        handler.do_GET()
        self.assertEqual(set(handler.result[1]),{'service','version','vault'})
        handler.path='/trash'
        handler.do_POST()
        self.assertEqual(handler.result[0],200)
        self.assertFalse(self.note.exists())

    def test_origins_require_explicit_hosts_and_secure_remote_sites(self):
        self.assertEqual(valid_origin('http://127.0.0.1:8765'),'http://127.0.0.1:8765')
        for invalid in ['*','http://remote.example','https://example.com/path','https://user:pass@example.com']:
            with self.assertRaises(ValueError):valid_origin(invalid)

    def test_archive_imported_events_use_verified_identity_and_can_be_trashed(self):
        event={'schema_version':1,'event_id':'lr-archive-test-001','searched_at':'2026-12-06T10:30:00+08:00','timezone':'Asia/Taipei','search_keywords':['測試'],'course_id':'B01','source_platform':'ipas-ai-learning','source_course':'AIB 課程','source_course_url':'https://example.com/course','research_question':'AIB 研究問題？','reference_urls':[],'notes':'手動內容'}
        event=validate_event(event)
        payload={'format':'ai-learning-obsidian','schema_version':1,'topics':[],'edges':[],'research':{'schema_version':1,'events':[event]}}
        export=Path(self.temp.name)/'archive.json';export.write_text(json.dumps(payload))
        root=self.root/'05-knowledge/learning'
        result=import_obsidian.import_one(export,root)
        self.assertGreater(result['new'],0)
        request={'vault':self.root.name,'schema_version':1,'course_id':'B01','event_id':event['event_id'],'source_event_sha256':digest(event)}
        self.assertEqual(trash_event(self.root,request)['moved'],1)
        self.assertTrue((root/'courses/B01.md').exists())

    def test_archive_import_preserves_existing_direct_note_with_matching_identity(self):
        event={'schema_version':2,'event_id':'lr-archive-match-001','searched_at':'2026-12-06T10:30:00+08:00','timezone':'Asia/Taipei','search_keywords':['測試'],'course_id':'B01','source_platform':'ipas-ai-learning','source_course':'AIB 課程','source_course_url':'https://example.com/course','research_question':'AIB 研究問題？','reference_urls':[],'notes':'原始內容','learning_branch':'aws-aib','curriculum_id':'ai-professional-learning-hub','curriculum_version':'2026-12-06.2','curriculum_mapping_status':'platform-planning','ipas_objectives':[],'aws_objectives':[],'microsoft_objectives':[],'aib_objectives':['1.1'],'ipas_syllabus_version':'1','aws_syllabus_version':'1','microsoft_syllabus_version':'1','aib_syllabus_version':'1'}
        path=self.root/note_path(event);path.parent.mkdir(parents=True)
        content=frontmatter({'type':'learning-search-event',**event,'source_event_sha256':digest(event)})+'使用者的補充內容'
        path.write_text(content)
        export=Path(self.temp.name)/'archive.json';export.write_text(json.dumps({'format':'ai-learning-obsidian','schema_version':1,'topics':[],'edges':[],'research':{'schema_version':1,'events':[event]}}))
        import_obsidian.import_one(export,self.root/'05-knowledge/learning')
        self.assertEqual(path.read_text(),content)


if __name__=='__main__':unittest.main()
