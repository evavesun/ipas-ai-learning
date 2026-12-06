import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
import subprocess
import sys

sys.path.insert(0, str(Path(__file__).parents[1]/'tools'))
from setup_learning_curriculum import setup

spec = importlib.util.spec_from_file_location('importer', Path(__file__).parents[1]/'tools/import_learning_events.py')
importer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(importer)


class ImportTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.vault = self.root/'vault'
        (self.vault/'.obsidian').mkdir(parents=True)
        self.export = self.root/'export.json'
        self.event = {'schema_version': 1, 'event_id': 'lr-test-event-001', 'searched_at': '2026-12-06T10:30:00+08:00', 'timezone': 'Asia/Taipei', 'search_keywords': ['分類', 'Recall'], 'course_id': 'C01', 'source_platform': 'ipas-ai-learning', 'source_course': '機器學習基礎', 'source_course_url': 'https://example.com/lesson?id=C01', 'research_question': '如何評估分類模型？', 'reference_urls': ['https://example.com/reference'], 'notes': '測試資料'}

    def write_export(self, events=None, full=False):
        bundle = {'schema_version': 1, 'events': events if events is not None else [self.event]}
        payload = {'version': 1, 'research': bundle} if full else {'format': 'ai-learning-research', **bundle}
        self.export.write_text(json.dumps(payload, ensure_ascii=False))

    def notes(self):
        return {str(p.relative_to(self.vault)): p.read_bytes() for p in self.vault.rglob('*.md')}

    def test_round_trip_links_dedup_and_preserves_user_edits(self):
        self.write_export()
        result = importer.import_file(self.export, self.vault)
        self.assertEqual(result['new_files'], 3)
        event_path = self.vault/importer.note_path(self.event)
        note = event_path.read_text()
        self.assertIn('2026-12-06T10:30:00+08:00', note)
        self.assertIn('[[05-knowledge/booklets/courses/ipas-C01]]', note)
        self.assertIn('https://example.com/lesson?id=C01', (self.vault/'05-knowledge/booklets/courses/ipas-C01.md').read_text())
        event_path.write_text(note+'\n手動補充筆記\n')
        before = self.notes()
        self.assertEqual(importer.import_file(self.export, self.vault)['new_files'], 0)
        self.assertEqual(before, self.notes())

    def test_old_id_filename_is_recognized_without_renaming(self):
        self.write_export()
        importer.import_file(self.export, self.vault)
        current = self.vault/importer.note_path(self.event)
        legacy = self.vault/'00-inbox/learning-events/lr-test-event-001.md'
        current.rename(legacy)
        before = self.notes()
        self.assertEqual(importer.import_file(self.export,self.vault)['new_files'],0)
        self.assertEqual(before,self.notes())

    def test_repeated_questions_use_same_title_without_overwriting(self):
        second = {**self.event,'event_id':'lr-next-event-002'}
        self.write_export([self.event,second])
        importer.import_file(self.export,self.vault)
        for event in [self.event,second]:
            path = self.vault/importer.note_path(event)
            self.assertTrue(path.is_file())
            self.assertEqual(path.stem,event['research_question'])
            self.assertEqual(importer.property_value(path,'title'),event['research_question'])
        self.assertEqual(importer.import_file(self.export,self.vault)['new_files'],0)

    def test_title_filename_conflicts_and_edits_are_detected(self):
        self.write_export()
        importer.import_file(self.export,self.vault)
        original = self.vault/importer.note_path(self.event)
        renamed = original.with_name('自訂標題.md')
        original.rename(renamed)
        before = self.notes()
        self.assertEqual(importer.import_file(self.export,self.vault)['new_files'],0)
        self.assertEqual(before,self.notes())
        self.write_export([{**self.event,'research_question':'變更後的問題'}])
        with self.assertRaises(ValueError):
            importer.import_file(self.export,self.vault)
        self.assertEqual(before,self.notes())

    def test_titles_match_javascript_for_unicode_and_filename_constraints(self):
        questions = ['一般研究問題？','../RAG: A/B? #1 [test]', 'CON', '學'*100,'第一行\n第二行','Cafe\u0301']
        script = "const R=require('./assets/research.js'); console.log(JSON.stringify(JSON.parse(process.argv[1]).map(R.noteTitle)));"
        result = subprocess.run(['node','-e',script,json.dumps(questions)],cwd=Path(__file__).parents[1],capture_output=True,text=True,check=True)
        self.assertEqual(json.loads(result.stdout),[importer.note_title(q) for q in questions])

    def test_dry_run_does_not_create_directories(self):
        self.write_export()
        result = importer.import_file(self.export, self.vault, True)
        self.assertEqual(result['new_files'], 3)
        self.assertEqual(list(self.vault.iterdir()), [self.vault/'.obsidian'])

    def test_conflicting_event_stops_entire_batch(self):
        self.write_export()
        importer.import_file(self.export, self.vault)
        before = self.notes()
        self.write_export([{**self.event, 'event_id': 'lr-new-event-002'}, {**self.event, 'research_question': '衝突內容'}])
        with self.assertRaises(ValueError):
            importer.import_file(self.export, self.vault)
        self.assertEqual(before, self.notes())

    def test_duplicate_sources_reused_across_distinct_search_events(self):
        self.write_export([self.event, {**self.event, 'event_id': 'lr-next-event-002', 'searched_at': '2026-12-07T10:30:00+08:00'}])
        self.assertEqual(importer.import_file(self.export, self.vault)['new_files'], 4)

    def test_invalid_record_cannot_write_outside_vault(self):
        for override in [{'event_id': '../../outside'}, {'reference_urls': ['javascript:alert(1)']}, {'searched_at': '2026-02-30T10:00:00Z'}, {'schema_version': True}]:
            self.write_export([{**self.event, **override}])
            with self.assertRaises(ValueError):
                importer.import_file(self.export, self.vault)
            self.assertFalse(self.notes())

    def test_symlink_destination_rejected(self):
        (self.vault/'00-inbox').mkdir()
        outside = self.root/'outside'
        outside.mkdir()
        (self.vault/'00-inbox/learning-events').symlink_to(outside, target_is_directory=True)
        self.write_export()
        with self.assertRaises(ValueError):
            importer.import_file(self.export, self.vault)
        self.assertEqual(list(outside.iterdir()), [])
        self.assertFalse((self.vault/'05-knowledge').exists())

    def test_full_backup_supported_and_legacy_backup_explained(self):
        self.write_export(full=True)
        self.assertEqual(importer.import_file(self.export, self.vault)['events'], 1)
        self.export.write_text('{"version":1,"hub":{},"day1":{}}')
        with self.assertRaisesRegex(ValueError, 'legacy backup'):
            importer.import_file(self.export, self.vault)

    def test_existing_unrelated_note_is_never_overwritten(self):
        path = self.vault/'00-inbox/learning-events/lr-test-event-001.md'
        path.parent.mkdir(parents=True)
        path.write_text('這是既有筆記')
        self.write_export()
        with self.assertRaises(ValueError):
            importer.import_file(self.export, self.vault)
        self.assertEqual(path.read_text(), '這是既有筆記')

    def test_curriculum_setup_and_shared_course_indexes_are_idempotent(self):
        manifest = Path(__file__).parents[1]/'tools/learning-curriculum.json'
        self.assertEqual(setup(self.vault, manifest)['new_indexes'], 43)
        before = self.notes()
        self.assertEqual(setup(self.vault, manifest)['new_indexes'], 0)
        self.assertEqual(before, self.notes())
        course = self.vault/'05-knowledge/learning/共同核心/C01/_index.md'
        source = course.read_text()
        for expected in ['L113', '1.1', 'M1', 'platform-planning']:
            self.assertIn(expected, source)
        self.assertEqual(len(list((self.vault/'05-knowledge/learning').rglob('C01/_index.md'))), 1)

    def test_uri_note_and_python_import_share_the_same_identity(self):
        repo = Path(__file__).parents[1]
        script = r'''
const R=require('./assets/research.js'),fs=require('node:fs');
const line=fs.readFileSync('assets/hub-data.js','utf8').split('\n')[0];
const data=JSON.parse(line.slice(line.indexOf('=')+1).replace(/;$/,''));
const c=data.courses.find(x=>x.id==='C01');
const event={schema_version:2,event_id:'lr-browser-python-001',searched_at:'2026-12-06T10:30:00+08:00',timezone:'Asia/Taipei',search_keywords:['分類','Recall'],course_id:c.id,source_platform:'ipas-ai-learning',source_course:c.title,source_course_url:'https://example.com/lesson?id=C01',research_question:'跨語言驗證？',reference_urls:['https://example.com/reference'],notes:'繁體中文與空格',...R.curriculumFields(c,data.certs,data.curriculum)};
(async()=>console.log(JSON.stringify({event:R.validateEvent(event),note:await R.obsidianNote(event),path:R.notePath(event)})))();
'''
        result = subprocess.run(['node','-e',script], cwd=repo, capture_output=True, text=True, check=True)
        value = json.loads(result.stdout)
        setup(self.vault, repo/'tools/learning-curriculum.json')
        uri_note = self.vault/value['path']
        uri_note.parent.mkdir(parents=True,exist_ok=True)
        uri_note.write_text(value['note'])
        self.assertEqual(importer.property_value(uri_note,'source_event_sha256'), importer.digest(importer.validate_event(value['event'])))
        self.write_export([value['event']])
        before = uri_note.read_bytes()
        result = importer.import_file(self.export,self.vault)
        self.assertEqual(result['new_files'], 1)
        self.assertEqual(uri_note.read_bytes(), before)
        self.assertEqual(importer.import_file(self.export,self.vault)['new_files'], 0)


if __name__ == '__main__':
    unittest.main()
