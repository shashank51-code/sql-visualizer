const {test} = require('node:test');
const assert = require('node:assert/strict');
global.window = global;
require('./engine');
require('./sql-advanced');
require('./topics');
require('./hidden-data');
const SQL = SQLVisualizer;
const originals = {...SQL.tables};
function check(sql, tables = {}) {
  try {
    for (const [key, table] of Object.entries(tables)) {
      const name = key.toLowerCase();
      SQL.tables[name] = {name, rows: table.rows, columns: table.cols.map(name => ({name}))};
    }
    const out = SQLAdvanced.run(sql, SQL);
    assert.ok(out.result.columns.length);
    assert.deepEqual(out.steps.at(-1).rows, out.result.rows);
    assert.ok(out.result.rows.every(r => r.length === out.result.columns.length));
    return out.result.rows;
  } finally {
    for (const name of Object.keys(SQL.tables)) delete SQL.tables[name];
    Object.assign(SQL.tables, originals);
  }
}
for (const topic of SQLTopics.topics) {
  for (const item of [...topic.lessons, ...topic.items]) {
    test(topic.id + ' example ' + item.title, () => check(item.exampleQuery));
  }
  for (const item of topic.practiceQuestions) {
    test(topic.id + ' practice ' + item.title, () => {
      const result = check(item.check, item.visible || {});
      if (item.hiddenKey === 'window-dense1') assert.deepEqual(result.map(row => row[3]), [1,2,1,1]);
      if (item.hiddenKey === 'window-p') assert.equal(result[0].length,4);
      for (const data of SQLHidden[item.hiddenKey] || []) check(item.check,data.tables);
    });
  }
}
