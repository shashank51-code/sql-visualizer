const {test} = require('node:test');
const assert = require('node:assert/strict');
const {promptFor, localModels, models, explain} = require('./tutor');
global.window = global;
require('./engine');
require('./sql-advanced');
const {stripComments, run} = SQLAdvanced;
const model = {name: 'qwen2.5vl:3b',size: 3200000000};
const tags = {models:[model]};
const ok = json => Response.json(json);

test('uses real counts without cells, comments or strings', () => {
  const sql = stripComments("SELECT name FROM students WHERE name <> 'O''Reilly' /* private */ ORDER BY gpa DESC LIMIT 3");
  const prompt = promptFor(sql,run(sql,SQLVisualizer));
  assert.doesNotMatch(prompt,/Ada|Eva|Dan|private|Reilly/);
  assert.match(prompt,/ORDER BY \(8 rows\) → LIMIT \(3 rows\)/);
  assert.match(prompt,/Returned rows: 3/);
});
test('explains window calculation separately from the final sort', () => {
  const sql = 'SELECT name, ROW_NUMBER() OVER (ORDER BY gpa DESC) AS rn FROM students ORDER BY name LIMIT 3';
  const prompt = promptFor(sql, run(sql, SQLVisualizer));
  assert.match(prompt,/ROW_NUMBER assigned numbers to 8 rows in gpa descending order/);
  assert.match(prompt,/outer ORDER BY rearranged the rows in name ascending order/);
  assert.match(prompt,/LIMIT kept the first 3 rows in name ascending order/);
  assert.doesNotMatch(prompt,/Ada|Ben|Cara/);
});
test('distinguishes rows kept from rows removed', () => {
  const sql = "SELECT name FROM students WHERE name <> 'Private' ORDER BY gpa DESC LIMIT 3";
  const prompt = promptFor(sql,run(sql,SQLVisualizer));
  assert.match(prompt,/WHERE kept 8 of 8 rows and removed 0/);
  assert.match(prompt,/LIMIT takes rows in gpa descending order/);
  assert.doesNotMatch(prompt,/Private/);
});
test('preserves full trace for partitioned windows', () => {
  const sql = 'SELECT name, RANK() OVER (PARTITION BY city ORDER BY gpa) AS rn FROM students ORDER BY name LIMIT 1';
  const prompt = promptFor(sql,run(sql,SQLVisualizer));
  assert.match(prompt,/PARTITION BY city/);
  assert.match(prompt,/Verified final order: name ascending/);
  assert.match(prompt,/Returned rows: 1/);
});
test('handles an empty result', () => {
  const sql = 'SELECT * FROM students WHERE id < 0';
  assert.match(promptFor(sql,run(sql,SQLVisualizer)),/Returned rows: 0/);
});
test('only unique, installed local chat candidates are offered', () => {
  const rejected = [{name:'a:cloud'},{name:'b-cloud:latest'},{remote_model:'remote'},{remote_host:'server'},
    {name:'embed:latest'},{size:0},{name:'<bad>'},{details:{families:['bert']}}];
  assert.deepEqual(localModels({models:[model,null,model,...rejected.map(m=>({...model,...m}))]}),[model.name]);
  assert.throws(()=>localModels({}),/response/);
});
test('rechecks local inventory and posts exclusively to loopback', async t => {
  const calls = [];
  const signal = new AbortController().signal;
  t.mock.method(global,'fetch', async (url,opts) => {
    calls.push(url);
    assert.equal(opts.credentials,'omit');
    assert.equal(opts.redirect,'error');
    assert.equal(opts.referrerPolicy,'no-referrer');
    assert.equal(opts.signal,signal);
    if (url.endsWith('/tags')) return ok(tags);
    const body = JSON.parse(opts.body);
    assert.equal(body.model,model.name);
    assert.equal(body.prompt,'known query');
    assert.equal(body.stream,false);
    return ok({done:true,response:' Test answer '});
  });
  assert.equal(await explain(model.name,'known query',signal),'Test answer');
  assert.deepEqual(calls,['http://127.0.0.1:11434/api/tags','http://127.0.0.1:11434/api/generate']);
});
test('missing or substituted model stops before generation', async t => {
  const mock=t.mock.method(global,'fetch',async()=>ok(tags));
  await assert.rejects(explain('other','sql'),/missing/);
  assert.equal(mock.mock.callCount(),1);
});
for (const reply of [{done:true,response:' '},{done:false,response:'partial'},
  {done:true,response:'cut',done_reason:'length'},{error:'failure'},{done:true,response:'x'.repeat(4001)}]) {
  test('rejects invalid response ' + (reply.done_reason || reply.response?.length || 'error'),async t=>{
    t.mock.method(global,'fetch',async url=>ok(url.endsWith('/tags') ? tags : reply));
    await assert.rejects(explain(model.name,'sql'),/response|length/);
  });
}
test('surfaces blocked origin and server failures',async t=>{
  for(const status of [403,500]){
    const mock=t.mock.method(global,'fetch',async()=>new Response('',{status}));
    await assert.rejects(models(), status===403?/origin/:/server/);
    mock.mock.restore();
  }
});
