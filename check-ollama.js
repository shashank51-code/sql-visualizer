// Optional local integration check. Uses public sample SQL only.
const assert = require('node:assert/strict');
const {promptFor, models, explain} = require('./tutor');
global.window = global;
require('./engine');
require('./sql-advanced');
async function main() {
  const installed = await models(AbortSignal.timeout(8000));
  const model = process.argv[2] || 'qwen2.5vl:3b';
  assert.ok(installed.includes(model), 'Choose an installed local chat model');
  for (const sql of [
    'SELECT name, city, gpa FROM students WHERE gpa >= 3.5 ORDER BY gpa DESC LIMIT 3',
    'SELECT name, ROW_NUMBER() OVER (ORDER BY gpa DESC) AS rn FROM students ORDER BY name LIMIT 3'
  ]) {
    const output = SQLAdvanced.run(sql,SQLVisualizer);
    const before = JSON.stringify(output);
    const prompt = promptFor(sql,output);
    const reply = await explain(model,prompt,AbortSignal.timeout(90000));
    assert.equal(JSON.stringify(output),before);
    assert.ok(reply.length > 25);
    console.log(sql, '\n', model, reply);
  }
}
main().catch(error => {console.error(error);process.exitCode = 1;});
