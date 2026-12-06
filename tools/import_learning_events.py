#!/usr/bin/env python3
"""Import Learning Hub research exports into a local COG/Obsidian Vault."""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

MAX_BYTES = 5_000_000
REPOSITORY = 'https://github.com/evavesun/ipas-ai-learning'
BRANCHES = {'C': ('common-core', '共同核心'), 'I': ('ipas', 'iPAS專屬'), 'A': ('aws', 'AWS專屬'), 'M': ('microsoft', 'Microsoft專屬'), 'B':('aws-aib','AWS AIB專屬')}


def text(value, label, limit, optional=False):
    if optional and value is None:
        return ''
    if not isinstance(value, str) or (not optional and not value.strip()) or len(value) > limit or re.search(r'[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]', value):
        raise ValueError(f'{label}: invalid value or length')
    return value.strip()


def url(value):
    value = text(value, 'URL', 2000)
    try:
        parsed = urlsplit(value)
        _ = parsed.port
        if parsed.scheme not in {'http', 'https'} or not parsed.hostname or parsed.username or parsed.password or any(c.isspace() for c in value) or any(c in value for c in '<>"\\'):
            raise ValueError()
    except ValueError:
        raise ValueError('URL must be an http(s) address without credentials') from None
    return value


def string_list(value, label, validator, required=False):
    if not isinstance(value, list) or len(value) > 20 or (required and not value):
        raise ValueError(f'{label}: expected a list with at most 20 items')
    return list(dict.fromkeys(validator(item) for item in value))


def validate_event(raw):
    if not isinstance(raw, dict) or type(raw.get('schema_version')) is not int or raw['schema_version'] not in {1, 2}:
        raise ValueError('Unsupported event schema_version')
    event_id = text(raw.get('event_id'), 'event_id', 84)
    if not re.fullmatch(r'lr-[A-Za-z0-9_-]{8,80}', event_id):
        raise ValueError('Invalid event_id')
    course_id = text(raw.get('course_id'), 'course_id', 3)
    if not re.fullmatch(r'[CIAMB]\d{2}', course_id):
        raise ValueError('Invalid course_id')
    searched_at = text(raw.get('searched_at'), 'searched_at', 50)
    if not re.fullmatch(r'\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?(?:Z|[+-]\d{2}:\d{2})', searched_at):
        raise ValueError('searched_at must include a timezone')
    datetime.fromisoformat(searched_at.replace('Z', '+00:00'))
    tz = text(raw.get('timezone'), 'timezone', 80)
    try:
        ZoneInfo(tz)
    except (ZoneInfoNotFoundError, ValueError):
        raise ValueError('Unknown timezone') from None
    if raw.get('source_platform') != 'ipas-ai-learning':
        raise ValueError('Unknown source_platform')
    event = {
        'schema_version': raw['schema_version'], 'event_id': event_id, 'searched_at': searched_at,
        'timezone': tz,
        'search_keywords': string_list(raw.get('search_keywords'), 'search_keywords', lambda x: text(x, 'keyword', 200), True),
        'course_id': course_id, 'source_platform': 'ipas-ai-learning',
        'source_course': text(raw.get('source_course'), 'source_course', 200),
        'source_course_url': url(raw.get('source_course_url')),
        'research_question': text(raw.get('research_question'), 'research_question', 4000),
        'reference_urls': string_list(raw.get('reference_urls'), 'reference_urls', url),
        'notes': text(raw.get('notes'), 'notes', 4000, True),
    }
    if raw['schema_version'] == 2:
        if raw.get('learning_branch') != BRANCHES[course_id[0]][0] or raw.get('curriculum_id') != 'ai-professional-learning-hub' or raw.get('curriculum_mapping_status') != 'platform-planning':
            raise ValueError('Invalid learning branch or curriculum source')
        event.update({'learning_branch': raw['learning_branch'], 'curriculum_id': raw['curriculum_id'], 'curriculum_version': text(raw.get('curriculum_version'), 'curriculum_version', 100), 'curriculum_mapping_status': 'platform-planning'})
        if not re.fullmatch(r'\d{4}-\d{2}-\d{2}\.\d+', event['curriculum_version']):
            raise ValueError('Invalid curriculum_version')
        for track in ['ipas', 'aws', 'microsoft']:
            event[track+'_objectives'] = string_list(raw.get(track+'_objectives'), 'objectives', lambda x: text(x, 'objective', 100))
            event[track+'_syllabus_version'] = text(raw.get(track+'_syllabus_version'), 'syllabus_version', 200)
        if 'aib_objectives' in raw or 'aib_syllabus_version' in raw or course_id[0] == 'B':
            event['aib_objectives'] = string_list(raw.get('aib_objectives'), 'aib_objectives', lambda x:text(x,'objective',100))
            event['aib_syllabus_version'] = text(raw.get('aib_syllabus_version'),'aib_syllabus_version',200)
    return event


def note_folder(event):
    if event['schema_version'] == 2:
        return f"05-knowledge/learning/{BRANCHES[event['course_id'][0]][1]}/{event['course_id']}"
    return '00-inbox/learning-events'


def note_title(question):
    replacements = str.maketrans(dict(zip('/\\:*?"<>|#[]^', '／＼：＊？＂＜＞｜＃［］＾')))
    clean = re.sub(r' +', ' ', re.sub(r'[\r\n\t]+', ' ', unicodedata.normalize('NFC', question).translate(replacements))).strip()
    title = ''
    for char in clean:
        if len((title+char).encode('utf-8')) > 180:
            break
        title += char
    title = title.rstrip('. ') or '研究問題'
    if re.match(r'^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)', title, re.I):
        title = '＿'+title
    return title


def note_path(event):
    return f"{note_folder(event)}/{event['event_id']}/{note_title(event['research_question'])}.md"


def load_events(path):
    if path.stat().st_size > MAX_BYTES:
        raise ValueError('Export is larger than 5 MB')
    payload = json.loads(path.read_text(encoding='utf-8-sig'))
    if not isinstance(payload, dict):
        raise ValueError('Expected an export object')
    if payload.get('format') == 'ai-learning-research':
        bundle = payload
    elif type(payload.get('version')) is int and payload['version'] == 1:
        if 'research' not in payload:
            raise ValueError('This legacy backup has no research records; export records from the research page')
        bundle = payload['research']
    else:
        raise ValueError('Unsupported export format')
    if not isinstance(bundle, dict) or type(bundle.get('schema_version')) is not int or bundle['schema_version'] != 1 or not isinstance(bundle.get('events'), list) or len(bundle['events']) > 1000:
        raise ValueError('Invalid research bundle or more than 1000 events')
    events = {}
    for raw in bundle['events']:
        event = validate_event(raw)
        previous = events.get(event['event_id'])
        if previous is not None and previous != event:
            raise ValueError('Conflicting duplicate event IDs in export')
        events[event['event_id']] = event
    return list(events.values())


def digest(event):
    return hashlib.sha256(json.dumps(event, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()).hexdigest()


def frontmatter(properties):
    return '---\n' + ''.join(f'{key}: {json.dumps(value, ensure_ascii=False)}\n' for key, value in properties.items()) + '---\n\n'


def markdown(value):
    return re.sub(r'([\\`*_{}\[\]<>#|])', r'\\\1', value)


def safe_path(root, relative):
    path = root / relative
    for component in [path, *path.parents]:
        if component == root:
            break
        if component.is_symlink():
            raise ValueError('A destination path contains a symbolic link')
        if component != path and component.exists() and not component.is_dir():
            raise ValueError('A destination parent is not a directory')
    if path.exists() and not path.is_file():
        raise ValueError('A destination is not a regular file')
    return path


def property_value(path, key):
    if path.stat().st_size > MAX_BYTES:
        raise ValueError('Existing destination is unexpectedly large')
    source = path.read_text(encoding='utf-8')
    if not source.startswith('---\n') or '\n---\n' not in source[4:]:
        return None
    header = source[4:].split('\n---\n', 1)[0]
    match = re.search(r'^' + re.escape(key) + r': (.+)$', header, re.M)
    if not match:
        return None
    try:
        return json.loads(match.group(1))
    except json.JSONDecodeError:
        return None


def plan_import(events, root):
    pending = {}
    skipped = 0
    now = datetime.now(timezone.utc).isoformat()

    def add(relative, content, identity_key, identity):
        nonlocal skipped
        path = safe_path(root, relative)
        if path.exists():
            if property_value(path, identity_key) != identity:
                raise ValueError('Existing destination conflicts with imported data; no files were changed')
            skipped += 1
            return
        if relative in pending:
            return
        pending[relative] = content

    for event in events:
        event_hash = digest(event)
        relative = note_path(event)
        path = safe_path(root, relative)
        legacy = safe_path(root, f"{note_folder(event)}/{event['event_id']}.md")
        existing = {candidate for candidate in [legacy, path] if candidate.exists()}
        record_dir = path.parent
        if record_dir.is_dir():
            for candidate in record_dir.glob('*.md'):
                candidate = safe_path(root, str(candidate.relative_to(root)))
                if property_value(candidate, 'event_id') == event['event_id']:
                    existing.add(candidate)
        if len(existing) > 1:
            raise ValueError('Multiple notes already exist for this event; no files were changed')
        event_exists = bool(existing)
        if event_exists:
            if property_value(next(iter(existing)), 'source_event_sha256') != event_hash:
                raise ValueError('An event ID exists with different content; no files were changed')
            skipped += 1
        course_link = f"{note_folder(event)}/_index" if event['schema_version'] == 2 else f"05-knowledge/booklets/courses/ipas-{event['course_id']}"
        course_properties = {'type': 'course-source', 'course_id': event['course_id'], 'source_platform': event['source_platform'], 'title': event['source_course'], 'url': event['source_course_url'], 'source_repository': REPOSITORY, 'created': now, 'tags': ['learning', 'course']}
        if event['schema_version'] == 2:
            course_properties.update({key: value for key, value in event.items() if key.startswith(('curriculum_', 'learning_branch')) or key.endswith(('_objectives', '_syllabus_version'))})
        add(course_link+'.md', frontmatter(course_properties)+'# '+markdown(event['source_course'])+'\n\n'+f"[課程來源](<{event['source_course_url']}>)\n\n研究紀錄會透過此頁的反向連結彙整。\n", 'course_id', event['course_id'])
        references = []
        for reference in event['reference_urls']:
            source_id = hashlib.sha256(reference.encode()).hexdigest()[:24]
            link = f'05-knowledge/booklets/reference/source-{source_id}'
            properties = {'type': 'url-bookmark', 'category': 'reference', 'url': reference, 'domain': urlsplit(reference).hostname, 'date_saved': now[:10], 'status': 'unread', 'tags': ['learning', 'reference']}
            add(link+'.md', frontmatter(properties)+'# 參考來源\n\n'+f'[開啟來源](<{reference}>)\n\n此頁僅登錄來源，尚未擷取或查核網頁內容。\n', 'url', reference)
            references.append(f'- [[{link}]]')
        properties = {'type': 'learning-search-event', 'title': event['research_question'], **event, 'imported_at': now, 'source_event_sha256': event_hash, 'source_repository': REPOSITORY, 'status': 'captured', 'tags': ['learning', 'research'], 'course_note': f'[[{course_link}]]'}
        if event['schema_version'] == 2:
            properties['curriculum_note'] = f"[[05-knowledge/learning/課綱版本/{event['curriculum_version']}]]"
        body = '# '+markdown(event['research_question'])+'\n\n## 搜尋情境\n\n'
        body += '- 搜尋時間：'+markdown(event['searched_at'])+'\n- 時區：'+markdown(event['timezone'])+'\n- 關鍵字：'+markdown('、'.join(event['search_keywords']))+f'\n- 課程：[[{course_link}]]\n'
        body += '\n## 研究問題\n\n'+markdown(event['research_question'])+'\n\n## 參考來源\n\n'+('\n'.join(references) if references else '尚未加入參考網址。')+'\n'
        if event['notes']:
            body += '\n## 原始筆記\n\n'+markdown(event['notes'])+'\n'
        if not event_exists:
            pending[relative] = frontmatter(properties)+body
    return pending, skipped


def import_file(export, vault, dry_run=False):
    root = vault.resolve(strict=True)
    if not root.is_dir() or not ((root/'.obsidian').is_dir() or (root/'COG-VERSION').is_file()):
        raise ValueError('Destination must be an existing Obsidian/COG Vault')
    events = load_events(export)
    for event in events:
        if event['schema_version'] == 2:
            snapshot = safe_path(root, f"05-knowledge/learning/課綱版本/{event['curriculum_version']}.md")
            course_index = safe_path(root, note_folder(event)+'/_index.md')
            if not snapshot.is_file() or not course_index.is_file():
                raise ValueError('Run setup_learning_curriculum.py for this curriculum version before importing mapped events')
    pending, skipped = plan_import(events, root)
    created = []
    if not dry_run:
        try:
            for relative, content in pending.items():
                path = safe_path(root, relative)
                path.parent.mkdir(parents=True, exist_ok=True)
                with path.open('x', encoding='utf-8') as output:
                    created.append(path)
                    output.write(content)
        except Exception:
            # Only remove files exclusively created by this invocation.
            for path in reversed(created):
                path.unlink()
            raise
    return {'events': len(events), 'new_files': len(pending), 'skipped': skipped, 'dry_run': dry_run}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('export', type=Path, help='Research JSON or full Learning Hub backup')
    parser.add_argument('--vault', required=True, type=Path, help='Existing Vault root')
    parser.add_argument('--dry-run', action='store_true', help='Validate and preview counts without writing')
    args = parser.parse_args()
    try:
        print(json.dumps(import_file(args.export, args.vault, args.dry_run), ensure_ascii=False))
    except (ValueError, OSError, UnicodeError) as error:
        print('Import failed: '+str(error), file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
