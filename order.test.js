// node --test order.test.js (Node 24). No runtime dependencies.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
global.window = global;
require('./engine.js');
require('./sql-advanced.js');
const SQL = window.SQLVisualizer;
const run = sql => window.SQLAdvanced.run(sql, SQL);
const db = new DatabaseSync(':memory:');
SQL.tables.sortdemo = {
  name: 'sortdemo',
  columns: ['id','num','label','mixed'].map(name => ({name})),
  rows: [[1,2,'2','11'],[2,10,'10',2],[3,null,'a',10],[4,10,'Z','2'],[5,null,'B',null]]
};
for (const name of ['students','courses','enrollments','sortdemo']) {
  const {columns,rows} = SQL.tables[name];
  db.exec('CREATE TABLE '+name+' ('+columns.map(c=>c.name).join(',')+')');
  const insert = db.prepare('INSERT INTO '+name+' VALUES ('+columns.map(()=>'?').join(',')+')');
  rows.forEach(row=>insert.run(...row));
}
const queries = [
  'SELECT name, gpa FROM students ORDER BY gpa DESC, name ASC',
  'SELECT city, year, name FROM students ORDER BY city ASC, year DESC, name LIMIT 5',
  'SELECT id, num FROM sortdemo ORDER BY num, id',
  'SELECT id, num FROM sortdemo ORDER BY num DESC NULLS FIRST, id DESC',
  'SELECT id, num FROM sortdemo ORDER BY num ASC NULLS LAST, id',
  'SELECT label FROM sortdemo ORDER BY label',
  'SELECT mixed FROM sortdemo ORDER BY mixed, id',
  'SELECT name, gpa FROM students ORDER BY 2 DESC LIMIT 3',
  'SELECT DISTINCT city FROM students ORDER BY 1 DESC LIMIT 2',
  'SELECT DISTINCT city FROM students ORDER BY city DESC',
  'SELECT name, gpa*10 AS score FROM students ORDER BY score DESC, name',
  'SELECT name, gpa*10 AS score FROM students ORDER BY ABS(score-30), name',
  'SELECT name FROM students ORDER BY LENGTH(name) DESC, name',
  'SELECT s.name, e.grade FROM students s JOIN enrollments e ON s.id=e.student_id ORDER BY e.grade DESC, s.name, e.id LIMIT 5',
  'SELECT city, COUNT(*) AS n FROM students GROUP BY city ORDER BY n DESC, city',
  'SELECT city FROM students GROUP BY city ORDER BY COUNT(*) DESC, city',
  'WITH t AS (SELECT city, COUNT(*) AS n FROM students GROUP BY city) SELECT * FROM t ORDER BY n DESC, city LIMIT 2',
  'WITH t(place,total) AS (SELECT city, COUNT(*) FROM students GROUP BY city) SELECT * FROM t ORDER BY total DESC, place',
  'SELECT name FROM students WHERE id<3 UNION ALL SELECT name FROM students WHERE id>5 ORDER BY name DESC LIMIT 3',
  'SELECT name, gpa, ROW_NUMBER() OVER (ORDER BY gpa DESC) AS rn FROM students ORDER BY name LIMIT 3',
  'SELECT name, ROW_NUMBER() OVER (ORDER BY gpa DESC) AS rn FROM students ORDER BY rn LIMIT 3',
  'SELECT name, gpa, RANK() OVER (ORDER BY gpa DESC) AS r FROM students ORDER BY r DESC LIMIT 3',
  'SELECT ROW_NUMBER() OVER (ORDER BY id) AS rn, name FROM students ORDER BY 1 DESC LIMIT 2',
  'SELECT ROW_NUMBER() OVER (ORDER BY id) AS rn FROM students ORDER BY rn',
  'SELECT DISTINCT city, DENSE_RANK() OVER (ORDER BY city) AS r FROM students ORDER BY r DESC',
  'SELECT s.name, ROW_NUMBER() OVER (PARTITION BY s.city ORDER BY s.gpa DESC) AS rn FROM students s ORDER BY rn, s.name',
  'SELECT id, num, RANK() OVER (ORDER BY num DESC NULLS FIRST) AS r FROM sortdemo ORDER BY r, id',
  'SELECT id, num, COUNT(*) OVER (ORDER BY num) AS n FROM sortdemo ORDER BY id',
  'SELECT id, NTILE(6) OVER (ORDER BY id) AS bucket FROM students ORDER BY id',
  'WITH t AS (SELECT name, city, ROW_NUMBER() OVER (PARTITION BY city ORDER BY gpa DESC) AS rn FROM students) SELECT name FROM t WHERE rn=1 ORDER BY name DESC',
  'SELECT city, COUNT(*) AS n, RANK() OVER (ORDER BY COUNT(*) DESC) AS r FROM students GROUP BY city ORDER BY r, city',
  'SELECT name, gpa, ROW_NUMBER() OVER (ORDER BY gpa DESC) AS rn FROM students ORDER BY rn+1 DESC LIMIT 2 OFFSET 1',
  'SELECT name, gpa, COUNT(*) OVER () AS n FROM students ORDER BY gpa DESC LIMIT 2',
  "SELECT 'OVER (' AS msg FROM students ORDER BY id LIMIT 1",
  'SELECT DISTINCT year FROM students WHERE gpa BETWEEN 3 AND 4 AND city IN (\'York\',\'Leeds\') ORDER BY year',
  'SELECT COUNT(DISTINCT city), MIN(gpa), MAX(gpa), COUNT(*) FROM students',
  'SELECT city, SUM(year), ROUND(AVG(gpa),2) FROM students GROUP BY city HAVING COUNT(*)>2 ORDER BY city',
  'SELECT name, CASE WHEN year>2 THEN UPPER(name) ELSE LOWER(city) END AS tag FROM students ORDER BY tag, name',
  'SELECT name FROM students WHERE name LIKE \'A%\' OR id IN (2,5) ORDER BY id',
  'SELECT name FROM students s WHERE EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id=s.id) ORDER BY name',
  'SELECT name FROM students s WHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id=s.id) ORDER BY name',
  'SELECT name FROM students WHERE gpa > (SELECT AVG(gpa) FROM students) ORDER BY name',
  'SELECT name FROM students WHERE id IN (SELECT student_id FROM enrollments WHERE grade>80) ORDER BY name',
  'SELECT * FROM (SELECT city, COUNT(*) AS n FROM students GROUP BY city) t ORDER BY n, city',
  'SELECT id FROM sortdemo WHERE num NOT IN (2,NULL) ORDER BY id',
  'SELECT id FROM sortdemo WHERE num NOT IN (SELECT num FROM sortdemo WHERE id<4) ORDER BY id',
  'SELECT id, COALESCE(num,0), NULLIF(num,2), CAST(label AS TEXT), ABS(-id) FROM sortdemo ORDER BY id',
  'SELECT s.name, e.id FROM students s LEFT JOIN enrollments e ON s.id=e.student_id ORDER BY s.name,e.id',
  'SELECT s.name, e.id FROM enrollments e RIGHT JOIN students s ON s.id=e.student_id ORDER BY s.name,e.id',
  'SELECT s.name, e.id FROM students s FULL OUTER JOIN enrollments e ON s.id=e.student_id ORDER BY s.name,e.id',
  'SELECT s.name, c.title FROM students s CROSS JOIN courses c ORDER BY s.name,c.title',
  'SELECT city FROM students INTERSECT SELECT city FROM students WHERE year=2 ORDER BY city',
  'SELECT city FROM students EXCEPT SELECT city FROM students WHERE year=2 ORDER BY city',
  'SELECT city FROM students UNION SELECT city FROM students ORDER BY city',
  'SELECT city FROM students EXCEPT SELECT city FROM students WHERE year=2 UNION SELECT city FROM students WHERE year=2 ORDER BY city',
  'SELECT id, LAG(name,1,\'first\') OVER (ORDER BY id) AS prev, LEAD(name) OVER (ORDER BY id) AS following FROM students ORDER BY id DESC',
  'SELECT id, SUM(num) OVER (ORDER BY num) AS running, AVG(num) OVER () AS mean, MAX(num) OVER () AS high, MIN(num) OVER () AS low FROM sortdemo ORDER BY id',
  'SELECT TRIM(\' test \'), REPLACE(name,\'a\',\'X\'), INSTR(name,\'a\'), LENGTH(name) FROM students ORDER BY name',
  'WITH a AS (SELECT city, COUNT(*) AS n FROM students GROUP BY city), b AS (SELECT * FROM a WHERE n>=3) SELECT * FROM b ORDER BY city',
  'SELECT id FROM students ORDER BY id LIMIT 0',
];
for (const sql of queries) test(sql, () => {
  const stmt = db.prepare(sql);
  stmt.setReturnArrays(true);
  const expected = stmt.all();
  const out = run(sql);
  assert.deepEqual(out.result.rows, expected);
  assert.deepEqual(out.steps.at(-1).rows, expected);
  assert.deepEqual(out.steps.at(-1).columns, out.result.columns);
});
test('full window and ordering snapshots precede LIMIT', () => {
  const out = run(queries[21]);
  assert.deepEqual(out.steps.slice(-3).map(s=>[s.key,s.rows.length]), [['SELECT',8],['ORDER BY',8],['LIMIT',3]]);
});
for (const sql of ['SELECT name FROM students ORDER BY 2','SELECT name FROM students ORDER BY missing',
  'SELECT name FROM students ORDER BY 0','SELECT name FROM students ORDER BY gpa DOWN',
  'SELECT name FROM students UNION SELECT id, name FROM students']) {
  test('reject '+sql,()=>assert.throws(()=>run(sql)));
}
test('failing chained CTE restores shadowed source',()=>{
  const original = SQL.tables.students;
  assert.throws(()=>run('WITH students AS (SELECT id FROM courses), z AS (SELECT id FROM absent) SELECT * FROM z'));
  assert.equal(SQL.tables.students,original);
});

test('local extensions', () => {
  assert.deepEqual(run("SELECT DATE_TRUNC('month','2025-03-14') AS month FROM students LIMIT 1").result.rows,[['2025-03-01']]);
  assert.deepEqual(run("SELECT CONCAT(name,'!') AS greeting FROM students ORDER BY id LIMIT 1").result.rows,[['Ada!']]);
  assert.equal(run('EXPLAIN SELECT name FROM students').steps[0].key,'EXPLAIN');
  assert.throws(()=>run('WITH RECURSIVE t AS (SELECT id FROM students) SELECT * FROM t'),/Recursive/);
  assert.throws(()=>run('SELECT SUM(year) OVER (ORDER BY id ROWS UNBOUNDED PRECEDING) AS n FROM students'),/frames/);
});
for (const clause of ['ROLLUP(city)','CUBE(city)','GROUPING SETS ((city),())']) {
  test(clause,()=>assert.deepEqual(run('SELECT city, COUNT(*) FROM students GROUP BY '+clause+' ORDER BY city').result.rows,
    [[null,8],['Bristol',3],['Leeds',3],['York',2]]));
}

for (const sql of ['', 'SELECT FROM students', 'SELECT * FROM missing',
  'SELECT * FROM students WHERE id IN (SELECT id FROM students',
  'SELECT * FROM students; DELETE FROM students', 'SELECT * FROM students'+' '.repeat(32000),
  'SELECT * FROM enrollments a CROSS JOIN enrollments b CROSS JOIN enrollments c CROSS JOIN enrollments d']) {
  test('reject malformed or oversized input '+sql.slice(0,50), () => assert.throws(()=>run(sql)));
}
test('comments before SQL',()=>assert.deepEqual(run('/* hello */ -- example\n SELECT name FROM students ORDER BY id LIMIT 1').result.rows,[['Ada']]));

test('unknown sort key on an empty result',()=>assert.throws(()=>run('SELECT name FROM students WHERE id<0 ORDER BY missing'),/no column/));
test('unknown projection on an empty result',()=>assert.throws(()=>run('SELECT missing FROM students WHERE id<0'),/no column/));
test('write filters retain unknown NULL comparisons',()=>{
  assert.deepEqual(SQL.tables.sortdemo.rows.filter(SQL.makeFilter('num NOT IN (2, NULL)', SQL.tables.sortdemo)), []);
  assert.deepEqual(SQL.tables.sortdemo.rows.filter(SQL.makeFilter('NOT (num=2)', SQL.tables.sortdemo)).map(r=>r[0]),[2,4]);
  assert.throws(()=>SQL.makeFilter('bad.id = 1', SQL.tables.sortdemo));
});
