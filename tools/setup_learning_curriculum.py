#!/usr/bin/env python3
"""Create course indexes without replacing existing Vault notes."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import sys

from import_learning_events import BRANCHES, frontmatter, markdown, property_value, safe_path


def setup(vault, manifest, dry_run=False):
    root = vault.resolve(strict=True)
    if not ((root/'.obsidian').is_dir() or (root/'COG-VERSION').is_file()):
        raise ValueError('Destination must be an existing Obsidian/COG Vault')
    data = json.loads(manifest.read_text())
    curriculum = data['curriculum']
    if curriculum.get('id') != 'ai-professional-learning-hub' or not re.fullmatch(r'\d{4}-\d{2}-\d{2}\.\d+', curriculum.get('version', '')):
        raise ValueError('Invalid curriculum identity')
    courses = data['courses']
    certs = {cert['id']: cert for cert in data['certs']}
    if not 1 <= len(courses) <= 500 or len({c['id'] for c in courses}) != len(courses) or any(not re.fullmatch(r'[CIAMB]\d{2}', c['id']) for c in courses):
        raise ValueError('Invalid course catalog')
    for course in courses:
        if not isinstance(course.get('title'), str) or any(not isinstance(course.get(key), list) for key in ['ipas','aws','ms']):
            raise ValueError('Invalid course metadata')
    base = '05-knowledge/learning'
    pending = {}

    def add(relative, properties, body):
        path = safe_path(root, relative)
        if path.exists():
            key = 'source_catalog_sha256' if properties.get('type') == 'curriculum-snapshot' else 'course_id' if 'course_id' in properties else 'curriculum_id'
            if property_value(path, key) != properties[key]:
                raise ValueError('An existing index conflicts with curriculum setup')
            return
        pending[relative] = frontmatter(properties)+body

    snapshot_link = base+'/課綱版本/'+curriculum['version']
    catalog_hash = hashlib.sha256(json.dumps(data, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()
    common = {'curriculum_id': curriculum['id'], 'curriculum_version': curriculum['version'], 'mapping_status': 'platform-planning', 'source_repository': data['source_repository'], 'source_commit': data['source_commit'], 'curriculum_snapshot': '[['+snapshot_link+']]'}
    branch_links = []
    for prefix, (branch_id, branch_name) in BRANCHES.items():
        branch_courses = [course for course in courses if course['id'].startswith(prefix)]
        if not branch_courses:
            continue
        branch_links.append(f'- [[{base}/{branch_name}/_index|{branch_name}]]')
        course_links = []
        for course in branch_courses:
            link = f"{base}/{branch_name}/{course['id']}/_index"
            title = course['id']+' '+course['title']
            course_links.append(f'- [[{link}|{markdown(title)}]]')
            properties = {**common, 'type': 'learning-course', 'learning_branch': branch_id, 'course_id': course['id'], 'title': course['title'], 'topics': course['topics'], 'published': bool(course.get('url'))}
            rows = []
            for track, field in [('ipas','ipas'), ('aws','aws'), ('microsoft','ms'), *([('aib','aib')] if 'aib' in certs else [])]:
                cert = certs[field]
                properties[track+'_objectives'] = course[field]
                properties[track+'_syllabus_version'] = cert['version']
                if course[field]:
                    rows.append('| '+markdown(cert['name'])+' | '+markdown('、'.join(course[field]))+' | '+markdown(cert['version'])+' |')
            body = '# '+markdown(title)+'\n\n'+markdown(course['topics'])+'\n\n'
            body += f'上層：[[{base}/{branch_name}/_index|{branch_name}]]\n\n'
            body += '## 課綱對應\n\n以下為網站課程規劃對照，尚非官方逐項查核結果。\n\n| 學習路徑 | 對應碼 | 平台記錄的版本 |\n|---|---|---|\n'+'\n'.join(rows)+'\n'
            body += '\n## 研究筆記\n\n此課程的研究筆記存放於同一資料夾；從本頁的反向連結可找到相關研究。\n'
            add(link+'.md', properties, body)
        add(f'{base}/{branch_name}/_index.md', {**common, 'type': 'learning-branch', 'learning_branch': branch_id}, '# '+branch_name+'\n\n'+'\n'.join(course_links)+'\n')
    root_body = '# 課程學習\n\n課程結構沿用 Learning Hub；跨證照共用課程保留一份，以 Properties 記錄各路徑對應碼與版本。\n\n'+'\n'.join(branch_links)+'\n'
    root_body += '\n## 使用方式\n\n網站選擇課程後，使用「儲存並送到 Obsidian」建立筆記。平台課綱版本與官方證照版本分開記錄，舊版研究資料不補造歷史對應。\n'
    add(base+'/_index.md', {**common, 'type': 'learning-index'}, root_body)
    snapshot = '# 平台課綱結構 '+curriculum['version']+'\n\n此版本記錄平台的課程分類與考綱對照，未獨立驗證官方考綱完整性。\n\n| 課程 | 分支 | iPAS | AWS AIF | Microsoft | AWS AIB |\n|---|---|---|---|---|---|\n'
    for course in courses:
        branch = BRANCHES[course['id'][0]][1]
        snapshot += '| [[%s/%s/%s/_index\|%s]] | %s | %s | %s | %s | %s |\n' % (base, branch, course['id'], markdown(course['id']+' '+course['title']), branch, '、'.join(course['ipas']), '、'.join(course['aws']), '、'.join(course['ms']), '、'.join(course.get('aib',[])))
    add(snapshot_link+'.md', {**common, 'type': 'curriculum-snapshot', 'source_catalog_sha256': catalog_hash}, snapshot)
    created = []
    if not dry_run:
        try:
            for relative, content in pending.items():
                path = safe_path(root, relative)
                path.parent.mkdir(parents=True, exist_ok=True)
                with path.open('x') as output:
                    created.append(path)
                    output.write(content)
        except Exception:
            for path in reversed(created):
                path.unlink()
            raise
    return {'courses': len(courses), 'new_indexes': len(pending), 'dry_run': dry_run}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--vault', required=True, type=Path)
    parser.add_argument('--manifest', type=Path, default=Path(__file__).with_name('learning-curriculum.json'))
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args()
    try:
        print(json.dumps(setup(args.vault, args.manifest, args.dry_run), ensure_ascii=False))
    except (ValueError, OSError, KeyError, TypeError) as error:
        print('Curriculum setup failed: '+str(error), file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
