// Run with node --test tests/beginner.test.js
const test = require('node:test');
const assert = require('node:assert/strict');

global.window = global;
require('../engine.js');
require('../sql-advanced.js');
require('../topics.js');
require('../hidden-data.js');

const run = sql => SQLAdvanced.run(sql, SQLVisualizer);
const referee = SQLTopics.topics.flatMap(topic => topic.practiceQuestions || [])
  .find(question => question.lc === 'LeetCode 584');

test('584 hints start with the right column and explain three-valued logic on request', () => {
  assert.match(referee.hint, /\breferee_id\b/);
  assert.doesNotMatch(referee.hint, /\bid\s*=\s*2|IS NULL|<>|!=/i);
  assert.match(referee.moreHint, /referee_id <> 2.*UNKNOWN/);
  assert.match(referee.moreHint, /WHERE keeps only TRUE/);
  assert.match(referee.moreHint, /IS NULL/);
});

test('584 accepts missing referees and excludes only referee 2 across all fixtures', () => {
  const hidden = SQLHidden[referee.hiddenKey];
  assert.ok(hidden.length);
  for (const { customer } of [referee.visible, ...hidden.map(t => t.tables)]) {
    SQLVisualizer.tables.customer = {
      name: 'customer', columns: customer.cols.map(name => ({ name, type: 'TEXT' })),
      rows: customer.rows
    };
    const expected = customer.rows.filter(row => row[2] !== 2).map(row => [row[1]]);
    assert.deepEqual(run(referee.check).result, { columns: ['name'], rows: expected });
    const incomplete = run('SELECT name FROM customer WHERE referee_id <> 2').result;
    assert.deepEqual(incomplete.rows, customer.rows
      .filter(row => row[2] !== null && row[2] !== 2).map(row => [row[1]]));
    if (customer === referee.visible.customer) assert.notDeepEqual(incomplete.rows, expected);
  }
});

test('starter filter traces four of eight students with its actual predicate', () => {
  const { steps } = run('SELECT name, gpa FROM students WHERE gpa >= 3.5;');
  assert.deepEqual(steps.map(step => step.count), [8, 4, 4]);
  assert.equal(steps[1].clause, 'WHERE gpa >= 3.5');
  assert.deepEqual(steps[2].columns, ['name', 'gpa']);
});

test('trace separates CTE clauses and ignores keywords in strings and subqueries', () => {
  const { steps } = run("WITH a AS (SELECT name FROM students WHERE city <> 'ORDER BY') " +
    "SELECT name FROM a WHERE name IN (SELECT name FROM students WHERE year = 1) ORDER BY name;");
  assert.deepEqual(steps.filter(s => s.key === 'WHERE').map(s => s.clause), [
    "WHERE city <> 'ORDER BY'", 'WHERE name IN (SELECT name FROM students WHERE year = 1)'
  ]);
});

test('each branch of a set operation displays its own predicate', () => {
  const { steps } = run('SELECT name FROM students WHERE year = 1 UNION ALL ' +
    'SELECT name FROM students WHERE year = 3');
  assert.deepEqual(steps.filter(s => s.key === 'WHERE').map(s => s.clause),
    ['WHERE year = 1', 'WHERE year = 3']);
  assert.equal(steps.at(-1).clause, 'UNION ALL');
});

test('the original EXISTS example resolves the student alias for each row', () => {
  const sql = 'SELECT name FROM students s WHERE EXISTS ' +
    '(SELECT 1 FROM enrollments e WHERE e.student_id = s.id);';
  assert.deepEqual(run(sql).result.rows.flat(), ['Ada', 'Ben', 'Dan', 'Eva', 'Finn', 'Gita']);
  assert.deepEqual(run(sql.replace('WHERE EXISTS', 'WHERE NOT EXISTS')).result.rows.flat(),
    ['Cara', 'Hugo']);
  assert.throws(() => run(sql.replace('s.id', 'missing.id')), /no column/);
});

test('Daily 1667 accepts CONCAT with SUBSTR and explains SQLite concatenation', () => {
  const sql = 'SELECT user_id, CONCAT(UPPER(SUBSTR(name, 1, 1)), LOWER(SUBSTR(name, 2))) AS name FROM users ORDER BY user_id';
  const expected = SQLVisualizer.tables.users.rows.map(([id, name]) =>
    [id, name[0].toUpperCase() + name.slice(1).toLowerCase()]).sort((a,b) => a[0] - b[0]);
  assert.deepEqual(run(sql).result.rows, expected);
  assert.throws(() => run('SELECT UPPER(SUBSTR(name, 1, 1)) || LOWER(SUBSTR(name, 2)) AS name FROM users'),
    /SQLite.*\|\|.*CONCAT/);
  assert.equal(run("SELECT '||' AS text FROM users LIMIT 1").result.rows[0][0], '||');
});

test('window trace keeps source expressions and separates the final sort', () => {
  const sql = 'SELECT name, RANK() OVER (ORDER BY gpa DESC) AS position FROM students ORDER BY name';
  const { steps } = run(sql);
  assert.equal(steps.find(s => s.key === 'SELECT').clause, sql.split(' FROM')[0]);
  assert.equal(steps.at(-1).clause, 'ORDER BY name');
});
