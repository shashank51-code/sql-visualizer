"""Run with Python Playwright and Chromium. No changes to external accounts."""
import os
import re
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright, expect


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def suite(browser, base):
    errors = []
    page = browser.new_page(viewport={"width": 1366, "height": 920},
                            reduced_motion="reduce", timezone_id="UTC")
    page.on('pageerror', lambda error: errors.append(error))
    page.set_default_timeout(4000)
    # Pick the group-by question deterministically.
    page.clock.set_fixed_time(datetime(2026, 12, 26, 12, tzinfo=timezone.utc))
    page.goto(base)
    at = page.locator
    click = page.click

    def query(sql, error=None, keyboard=False):
        at('#sql-input').fill(sql)
        if keyboard:
            at('#sql-input').press('Control+Enter')
        else:
            click('#btn-run')
        expect(at('#cancel')).to_be_hidden()
        if error:
            expect(at('#message.bad')).to_contain_text(error)
            expect(at('#result-box tr')).to_have_count(0)
            expect(at('#result-empty')).to_be_hidden()
            expect(at('#result-count')).to_have_text('')
            expect(at('#result-foot')).to_be_hidden()
        else:
            assert not at('#message.bad').count(), (sql, at('#message').inner_text())
        return [row.locator("td").all_text_contents() for row in at('#result-box tbody tr').all()]

    def fits():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.viewport_size

    expect(at('#result-count')).to_have_text('3 rows')
    click('#btn-visualize')
    click('#btn-viz-next')
    active = at('.viz-card.is-active')
    expect(active.locator('.active-clause')).to_have_text('WHERE gpa >= 3.5')
    expect(active.locator('.change-key')).to_contain_text('Red means removed')
    expect(active.locator('.row-removed .change-label')).to_have_count(4)
    click('#btn-viz-back')
    assert query('SELECT name, gpa FROM students ORDER BY 2 DESC LIMIT 3', keyboard=True) == [
        ['Ada', '3.9'], ['Eva', '3.75'], ['Dan', '3.6']]
    rank = 'SELECT name, ROW_NUMBER() OVER (ORDER BY gpa DESC) AS rn FROM students ORDER BY name LIMIT 3'
    assert query(rank) == [['Ada','1'],['Ben','5'],['Cara','7']]
    with page.expect_download() as download:
        click('#btn-export-csv')
    assert download.value.path().read_text() == 'name,rn\nAda,1\nBen,5\nCara,7'
    click('#pipeline button:nth-of-type(3)')
    expect(at('.viz-card.is-active')).to_contain_text('ORDER BY')
    page.keyboard.press('ArrowRight')
    expect(at('#viz-step-text')).to_have_text('Step 4 of 4')
    click('#btn-viz-replay')
    click('[data-speed="4"]')
    click('#btn-viz-play')
    expect(at('#viz-step-text')).to_have_text('Step 4 of 4')
    page.keyboard.press('Escape')
    expect(at('#sql-input')).to_be_focused()
    print('PASS ordered results, keyboard, CSV, playback, timeline and Escape')
    for i in range(8):
        at('#sample-select').select_option(str(i))
        expect(at('#preview-query')).to_be_visible()
        click('#use-preview')
        assert query(at('#sql-input').input_value())
    at('#sql-input').fill("select 'FROM a, WHERE' as label from students limit 1")
    click('#btn-format')
    assert query(at('#sql-input').input_value())==[['FROM a, WHERE']]
    assert query('EXPLAIN SELECT name FROM students')[0][0]=='scan'
    assert query('-- Query\n SELECT city FROM students ORDER BY city LIMIT 1')==[['Bristol']]
    assert query('SELECT name FROM students WHERE id=999')==[]
    expect(at('#result-empty')).to_have_text('The query ran and returned no rows.')
    expect(at('#result-empty')).to_be_visible()
    query('SELECT * FROM nonexistent_test_table', 'no table called nonexistent_test_table')
    query('', 'Write a query')
    query('SELECT missing FROM students','no column')
    query('WITH RECURSIVE t AS (SELECT id FROM students) SELECT * FROM t','Recursive')
    query('SELECT * FROM students JOIN enrollments USING(id)','not supported')
    query('SELECT * FROM students'+' '*32000,'32,000')
    query('DROP TABLE students','This page runs')
    assert query('SELECT COUNT(*) FROM students')==[['8']]
    print('PASS all eight samples, EXPLAIN, comments, empty, invalid, unsupported, oversized and recovery')
    # Interrupt a slow worker deterministically without delaying the page.
    page.route('**/runner.js*', lambda route: route.fulfill(content_type='text/javascript', body='self.onmessage=()=>{}'))
    at('#sql-input').fill(rank)
    click('#btn-run')
    expect(at('#btn-run')).to_be_disabled()
    at('#sql-input').press('Control+Enter')
    click('#cancel')
    expect(at('#message')).to_contain_text('cancelled')
    page.unroute('**/runner.js*')
    assert query(rank)[1]==['Ben','5']
    print('PASS repeated run, worker cancellation and recovery')
    assert query('CREATE TABLE trial (id INTEGER, label TEXT)')==[['id','INTEGER'],['label','TEXT']]
    assert query('SELECT * FROM trial')==[]
    query("INSERT INTO trial VALUES (1, 'A'), (2, 'B')")
    query("UPDATE trial SET label = 'C' WHERE id=2")
    query('DELETE FROM trial WHERE id NOT IN (2,NULL)')
    query('DELETE FROM trial WHERE bad.id=1','no column')
    query('DELETE FROM trial WHERE id=2; DELETE FROM trial','one statement')
    query('DELETE FROM trial WHER id = 1','No rows')
    query('DELETE FROM trial WHERE id NOT IN (2,NULL)')
    query('DELETE FROM trial WHERE bad.id=1','no column')
    query('DELETE FROM trial WHERE id=2; DELETE FROM trial','one statement')
    query('DELETE FROM trial WHERE','No rows')
    query("UPDATE trial SET label = 'bad' WHERE",'condition')
    query('DELETE FROM trial','Cancelled')
    query("INSERT INTO trial VALUES (3, 'C'), ('bad', 'D')",'number')
    assert query('SELECT * FROM trial ORDER BY id')==[['1','A'],['2','C']]
    query('DELETE FROM trial WHERE id NOT IN (2,NULL)')
    query('DELETE FROM trial WHERE bad.id=1','no column')
    query('DELETE FROM trial WHERE id=2; DELETE FROM trial','one statement')
    query('DELETE FROM trial WHERE id = 1')
    page.reload()
    assert query('SELECT * FROM trial')==[['2','C']]
    print('PASS table creation, writes, invalid filters, atomic insert, cancellation and persistence')
    for bad in [b'id,label\n1,"oops', b'id,label\n1,"ok"X', b'id,label\n1,2,3']:
        at('#csv-input').set_input_files({'name':'bad.csv','mimeType':'text/csv','buffer':bad})
        expect(at('#message.bad')).to_be_visible()
        expect(at('[data-name="bad"]')).to_have_count(0)
    payload = '<img src=x onerror=alert(1)>'
    at('#csv-input').set_input_files({'name':'markup.csv','mimeType':'text/csv','buffer':('id,label\n1,'+payload).encode()})
    expect(at('#message')).to_contain_text('Imported as table markup')
    assert query('SELECT * FROM markup') == [['1',payload]]
    expect(at('#result-box img')).to_have_count(0)
    click('#btn-tables')
    expect(at('#tables-list img')).to_have_count(0)
    page.evaluate('window.scrollTo(0,document.body.scrollHeight)')
    assert page.evaluate('scrollY>0')
    click('#btn-tables-new')
    at('#new-table-name').fill('created_in_form')
    click('#btn-create-table')
    expect(at('[data-name="created_in_form"]')).to_have_count(1)
    print('PASS malformed CSV rejection, inert HTML, table page scrolling and new table form')
    click('#btn-learn')
    for i in range(11):
        click('[data-learn-index="'+str(i)+'"]')
        assert at('#mistake').inner_text()
        assert at('#next-question').inner_text()
        for j in range(at('.op-card').count()):
            click('[data-item-index="'+str(j)+'"]')
            expect(at('#lesson-explanation')).to_contain_text('Expected output')
            expect(at('#lesson-frame table')).to_be_visible()
    click('[data-learn-index="0"]')
    click('#lesson-trace button:first-child')
    expect(at('#lesson-frame tbody tr')).to_have_count(8)
    click('#btn-item-done')
    click('#start-question')
    click('#btn-practice-hint')
    expect(at('#practice-hint')).to_contain_text('referee_id')
    click('#practice-hint summary')
    expect(at('#practice-hint')).to_contain_text('UNKNOWN')
    at('#practice-answer').fill('SELECT name FROM customer WHERE referee_id <> 2;')
    click('#btn-check-task')
    expect(at('#practice-message')).to_contain_text('Expected 4 rows')
    at('#practice-answer').fill('SELECT name FROM customer WHERE referee_id IS NULL OR referee_id != 2;')
    at('#practice-answer').press('Control+Enter')
    expect(at('#practice-message')).to_contain_text('Correct')
    assert at('#practice-tests .is-pass').count()>0
    click('#btn-practice-viz')
    expect(at('#viz-panel')).to_be_visible()
    click('#btn-viz-back')
    expect(at('#practice-answer')).to_be_focused()
    click('#btn-practice-load')
    expect(at('#practice-data')).to_be_visible()
    assert len(query(at('#sql-input').input_value()))==at('#practice-expected tbody tr').count()
    click('#practice-data')
    print('PASS 11 topics, 53 subtopics, execution steps, practice grading, hidden data, playground transfer')
    click('#btn-daily-open')
    expect(at('#daily-title')).to_contain_text('Departments')
    click('#btn-daily-hint')
    expect(at('#daily-hint')).to_be_visible()
    at('#daily-answer').fill('SELECT dept, COUNT(*) AS n FROM demps GROUP BY dept HAVING COUNT(*)>1')
    at('#daily-answer').press('Control+Enter')
    expect(at('#daily-message')).to_contain_text('Correct')
    click('#btn-daily-viz')
    expect(at('#viz-panel')).to_be_visible()
    click('#btn-viz-back')
    page.reload()
    click('#btn-daily-open')
    expect(at('#daily-done-badge')).to_be_visible()
    print('PASS daily hint, answer check, visualization and completion persistence')
    for width in [320,390,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':820})
        for name in ['playground','btn-visualize','btn-tables','btn-learn','tab-practice','tab-lessons','btn-daily-open']:
            click('#'+name)
            fits()
    assert not page.evaluate('document.getAnimations().length')
    click('#theme')
    assert page.evaluate("getComputedStyle(document.documentElement).colorScheme")=='light'
    print('PASS five viewport widths, reduced motion and theme change')
    # Exercise 1667 independently of the wall clock and the previous day's streak.
    page.clock.set_fixed_time(datetime(2026, 12, 31, 12, tzinfo=timezone.utc))
    page.reload()
    click('#btn-daily-open')
    expect(at('#daily-title')).to_contain_text('Fix Names')
    at('#daily-answer').fill('SELECT user_id, UPPER(SUBSTR(name,1,1)) || LOWER(SUBSTR(name,2)) AS name FROM users ORDER BY user_id')
    click('#btn-check-daily')
    expect(at('#daily-message')).to_contain_text('SQLite')
    expect(at('#daily-message')).to_contain_text('CONCAT')
    at('#daily-answer').fill('SELECT user_id, CONCAT(UPPER(SUBSTR(name,1,1)), LOWER(SUBSTR(name,2))) AS name FROM users ORDER BY user_id')
    click('#btn-check-daily')
    expect(at('#daily-message')).to_contain_text('Correct')
    at('#daily-answer').fill('unfinished experiment')
    page.reload()
    click('#btn-daily-open')
    expect(at('#daily-done-badge')).to_be_visible()
    expect(at('#daily-answer')).to_have_value('unfinished experiment')
    expect(at('#daily-message')).to_contain_text('Completed today')
    assert page.evaluate("document.documentElement.dataset.theme") == 'light'
    print('PASS Daily 1667, SQLite operator guidance, persisted completion and theme')
    page.add_init_script("Storage.prototype.setItem = function(){throw new Error('full')}")
    page.reload()
    query('CREATE TABLE ephemeral (id INTEGER)')
    expect(at('#storage-warning')).to_be_visible()
    assert query('SELECT * FROM trial')==[['2','C']]
    page.reload()
    assert query('SELECT * FROM trial')==[['2','C']]
    assert not errors, errors
    print('PASS storage failure warning, existing records and zero uncaught page errors')


if __name__ == '__main__':
    server = ThreadingHTTPServer(('127.0.0.1',0), Quiet)
    Thread(target=server.serve_forever,daemon=True).start()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        suite(browser, 'http://127.0.0.1:'+str(server.server_port))
        browser.close()
