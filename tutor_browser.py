"""Isolated Chromium controls and failure tests. Stub only the Ollama endpoint."""
import os
import sys
from http.server import ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from browser_test import Quiet

MODEL = 'qwen2.5vl:3b'
LOCAL = 'http://127.0.0.1:11434/api/'
SQL = "SELECT name FROM students WHERE name <> 'Jane''s' ORDER BY gpa DESC LIMIT 3 /* secret */"


def suite(browser, url, real=False):
    p = browser.new_page(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
    p.set_default_timeout(20000)
    errors, calls, held = [], [], []
    mode = 'ok'
    p.on('pageerror', lambda error: errors.append(str(error)))

    def handle(route):
        req = route.request
        calls.append(req)
        if mode == 'offline':
            return route.abort()
        if mode == 'blocked':
            return route.fulfill(status=403)
        if req.url == LOCAL+'tags':
            choices = [{'name': MODEL, 'size': 123456789}, {'name': 'unsafe:cloud','size': 333}]
            return route.fulfill(json={'models': [] if mode=='empty' else choices})
        assert req.url == LOCAL+'generate'
        if mode == 'hold':
            held.append(route)
            return
        return route.fulfill(json={'done': True, 'response': '<img src=x onerror=alert(1)> Top three.' if mode=='ok' else ''})

    if not real:
        p.route(LOCAL+'**', handle)
    p.goto(url)
    at = p.locator
    click = p.click
    expect(at('#result-count')).to_have_text('3 rows')
    at('#sql-input').fill(SQL)
    expect(at('#ai-toggle')).to_be_hidden()
    at('#sql-input').press('Control+Enter')
    expect(at('#ai-toggle')).to_be_visible(timeout=16000)
    rows = at('#result-box').inner_text()
    at('#ai-toggle').press('Enter')
    expect(at('#ai-panel')).to_be_visible()
    assert not calls
    click('#ai-preview summary')
    prompt = at('#ai-prompt').inner_text()
    assert all(s not in prompt for s in ('Jane','secret','Ada','Dan','Eva'))
    assert 'Returned rows: 3' in prompt
    click('#ai-preview summary')
    print('PASS explicit opt-in, prompt redaction, counts and keyboard')
    if not real:
        for mode, message in [('offline','Cannot reach'),('blocked','blocked'),('empty','No local')]:
            click('#ai-connect')
            expect(at('#ai-status')).to_contain_text(message)
            expect(at('#ai-generate')).to_be_hidden()
            assert rows == at('#result-box').inner_text()
        print('PASS offline, blocked origin and empty model list')
    mode = 'ok'
    click('#ai-connect')
    expect(at('#ai-generate')).to_be_visible(timeout=12000)
    at('#ai-model').select_option(MODEL)
    if not real:
        expect(at('#ai-model option')).to_have_count(1)
    click('#ai-generate')
    expect(at('#ai-answer')).to_be_visible(timeout=95000 if real else 7000)
    answer = at('#ai-answer').inner_text()
    assert rows == at('#result-box').inner_text()
    if real:
        print('PASS local model in browser', answer)
        assert not errors,errors
        return
    assert calls[-1].post_data_json['prompt'] == prompt
    assert calls[-1].post_data_json['model'] == MODEL
    assert '<img' in answer and not at('#ai-answer img').count()
    print('PASS reconnect, model selection, inert response and unchanged SQL results')
    for width in [320,390,768,1024,1440]:
        p.set_viewport_size({'width':width,'height':850})
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'), width
        assert at('#ai-toggle').bounding_box()['width']>70
    assert not p.evaluate('document.getAnimations().length')
    print('PASS five widths and reduced motion')
    mode = 'invalid'
    click('#ai-generate')
    expect(at('#ai-status')).to_contain_text('incomplete')
    expect(at('#ai-answer')).to_be_hidden()
    mode = 'hold'
    with p.expect_request(LOCAL+'generate'):
        click('#ai-generate')
    expect(at('#ai-generate')).to_be_disabled()
    p.keyboard.press('Escape')
    expect(at('#ai-status')).to_contain_text('Cancelled')
    expect(at('#ai-generate')).to_be_focused()
    with p.expect_request(LOCAL+'generate'):
        click('#ai-generate')
    at('#sql-input').fill('SELECT name FROM students ORDER BY name LIMIT 1')
    expect(at('#ai-panel')).to_be_hidden()
    for route in held:
        route.fulfill(json={'done':True, 'response':'STALE'})
    click('#btn-run')
    expect(at('#result-count')).to_have_text('1 row',timeout=15000)
    click('#ai-toggle')
    expect(at('#ai-answer')).to_be_hidden()
    assert 'STALE' not in at('#ai-panel').inner_text()
    print('PASS invalid answer, disabled duplicate action, Escape, stale request after edit')
    mode = 'ok'
    click('#ai-generate')
    expect(at('#ai-answer')).to_be_visible()
    click('#btn-learn')
    click('#playground')
    expect(at('#ai-panel')).to_be_hidden()
    for sql in ['SELECT nonexistent FROM students', 'CREATE TABLE tutorcheck (id INTEGER)']:
        at('#sql-input').fill(sql)
        click('#btn-run')
        expect(at('#cancel')).to_be_hidden(timeout=14000)
        expect(at('#ai-toggle')).to_be_hidden()
    assert not errors,errors
    print('PASS recovery, navigation, invalid SQL and writes, zero page errors')


if __name__ == '__main__':
    server = ThreadingHTTPServer(('127.0.0.1',0),Quiet)
    Thread(target=server.serve_forever,daemon=True).start()
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        suite(b, 'http://127.0.0.1:'+str(server.server_port), '--real' in sys.argv)
        b.close()
