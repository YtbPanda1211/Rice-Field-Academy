#!/usr/bin/env python3
import pathlib

SRC = pathlib.Path('/home/user/src')
OUT = pathlib.Path('/home/user/index.html')

css = (SRC / 'style.css').read_text(encoding='utf-8')
js_files = ['data-vocab.js', 'data-reading.js', 'data-stories.js', 'data-tests.js',
            'data-chess.js', 'chess-engine.js',
            'app-core.js', 'app-lesson.js', 'app-skills.js',
            'app-chess.js', 'app-chess2.js', 'app.js']
js_parts = []
for f in js_files:
    code = (SRC / f).read_text(encoding='utf-8')
    js_parts.append(f'/* ===== {f} ===== */\n{code}')
js = '\n\n'.join(js_parts)

shell = (SRC / 'shell.html').read_text(encoding='utf-8')
html = shell.replace('/*__CSS__*/', css).replace('/*__JS__*/', js)
OUT.write_text(html, encoding='utf-8')
print(f'Built {OUT} ({OUT.stat().st_size/1024:.1f} KB)')
