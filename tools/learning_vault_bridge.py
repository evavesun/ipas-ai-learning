#!/usr/bin/env python3
"""Loopback-only bridge: move one identified learning event into Vault trash."""
from __future__ import annotations

import argparse
import hmac
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import os
from pathlib import Path
import re
import secrets
from urllib.parse import urlsplit
import uuid

from import_learning_events import BRANCHES, property_value, safe_path


def valid_origin(value):
    parsed = urlsplit(value)
    if parsed.scheme not in {'http', 'https'} or not parsed.hostname or parsed.username or parsed.password or parsed.path or parsed.query or parsed.fragment:
        raise ValueError('Origin must be an exact http(s) origin without a path')
    if parsed.scheme == 'http' and parsed.hostname not in {'localhost', '127.0.0.1'}:
        raise ValueError('Remote sites must use https')
    return value


def trash_event(root, request):
    root = root.resolve(strict=True)
    if not (root/'.obsidian').is_dir() and not (root/'COG-VERSION').is_file():
        raise ValueError('Not an Obsidian/COG Vault')
    if not isinstance(request, dict) or request.get('vault') != root.name:
        raise ValueError('Target Vault does not match the connected Vault')
    event_id, course_id, fingerprint = [request.get(key, '') for key in ['event_id', 'course_id', 'source_event_sha256']]
    if not all(isinstance(value, str) for value in [event_id, course_id, fingerprint]) or not re.fullmatch(r'lr-[A-Za-z0-9_-]{8,80}', event_id) or not re.fullmatch(r'[CIAMB]\d{2}', course_id) or not re.fullmatch(r'[a-f0-9]{64}', fingerprint):
        raise ValueError('Invalid event identity')
    if type(request.get('schema_version')) is not int or request['schema_version'] not in {1, 2}:
        raise ValueError('Unsupported event version')
    folder = f'05-knowledge/learning/{BRANCHES[course_id[0]][1]}/{course_id}' if request['schema_version'] == 2 else '00-inbox/learning-events'
    candidates = []
    for scope in [folder, '05-knowledge/learning/research-events/'+course_id]:
        legacy = safe_path(root, scope+'/'+event_id+'.md')
        record_dir = safe_path(root, scope+'/'+event_id+'/_probe.md').parent
        if legacy.exists():
            candidates.append(legacy)
        if record_dir.is_dir():
            for note in record_dir.glob('*.md'):
                note = safe_path(root, str(note.relative_to(root)))
                if property_value(note, 'event_id') == event_id:
                    candidates.append(note)
    for note in candidates:
        expected = {'type':'learning-search-event', 'source_platform':'ipas-ai-learning', 'course_id':course_id, 'event_id':event_id, 'source_event_sha256':fingerprint}
        if any(property_value(note, key) != value for key, value in expected.items()):
            raise ValueError('A matching note has a different identity; nothing was moved')
    moves = []
    run = uuid.uuid4().hex
    for note in candidates:
        destination = safe_path(root, '.trash/cog-learning-events/'+run+'/'+str(note.relative_to(root)))
        if destination.exists():
            raise ValueError('Trash destination already exists')
        moves.append((note, destination))
    moved = []
    try:
        for source, destination in moves:
            destination.parent.mkdir(parents=True, exist_ok=True)
            source.rename(destination)
            moved.append((source, destination))
    except Exception:
        for source, destination in reversed(moved):
            destination.rename(source)
        raise
    return {'ok': True, 'moved': len(moved), 'status': 'trashed' if moved else 'not-found', 'event_id': event_id, 'vault': root.name}


def handler_for(vault, origins, token):
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def permitted(self, authenticate=True):
            expected_host = '127.0.0.1:'+str(self.server.server_port)
            if self.headers.get('Host') != expected_host or self.headers.get('Origin') not in origins:
                return False
            authorization = self.headers.get('Authorization', '')
            return not authenticate or hmac.compare_digest(authorization.encode(), ('Bearer '+token).encode())

        def reply(self, status, payload):
            body = json.dumps(payload).encode()
            self.send_response(status)
            if self.headers.get('Origin') in origins:
                self.send_header('Access-Control-Allow-Origin', self.headers['Origin'])
                self.send_header('Vary', 'Origin')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def do_OPTIONS(self):
            if not self.permitted(False) or self.path not in {'/status', '/trash'} or self.headers.get('Access-Control-Request-Method') not in {'GET', 'POST'}:
                return self.reply(403, {'error':'Connection not allowed'})
            self.send_response(204)
            self.send_header('Access-Control-Allow-Origin', self.headers['Origin'])
            self.send_header('Vary', 'Origin')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Authorization, Content-Type')
            self.send_header('Access-Control-Allow-Private-Network', 'true')
            self.end_headers()

        def do_GET(self):
            if not self.permitted():
                return self.reply(403, {'error':'Connection not allowed'})
            if self.path != '/status':
                return self.reply(404, {'error':'Unknown action'})
            self.reply(200, {'service':'learning-vault-bridge', 'version':1, 'vault':vault.name})

        def do_POST(self):
            if not self.permitted():
                return self.reply(403, {'error':'Connection not allowed'})
            if self.path != '/trash':
                return self.reply(404, {'error':'Unknown action'})
            try:
                size = int(self.headers.get('Content-Length', '0'))
                if size < 1 or size > 10000 or self.headers.get('Content-Type') != 'application/json':
                    raise ValueError('Invalid request')
                self.connection.settimeout(5)
                request = json.loads(self.rfile.read(size))
                result = trash_event(vault, request)
            except (ValueError, OSError, TypeError):
                return self.reply(409, {'error':'Could not verify or move the selected event; browser record was retained'})
            self.reply(200, result)
    return Handler


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--vault', required=True, type=Path)
    parser.add_argument('--origin', required=True, action='append', type=valid_origin)
    parser.add_argument('--port', default=8766, type=int)
    parser.add_argument('--token-file', required=True, type=Path, help='New private file for this session pairing code')
    args = parser.parse_args()
    vault = args.vault.resolve(strict=True)
    if not (vault/'.obsidian').is_dir() and not (vault/'COG-VERSION').is_file():
        parser.error('Destination must be an existing Vault')
    token = secrets.token_urlsafe(32)
    # Exclusive creation prevents replacing user files; no token is printed or logged.
    fd = os.open(args.token_file, os.O_WRONLY|os.O_CREAT|os.O_EXCL, 0o600)
    with os.fdopen(fd, 'w') as output:
        output.write(token)
    try:
        with HTTPServer(('127.0.0.1', args.port), handler_for(vault, set(args.origin), token)) as server:
            print('Local deletion bridge ready. Pairing code is in the specified private file.', flush=True)
            server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        args.token_file.unlink(missing_ok=True)


if __name__ == '__main__':
    main()
