// Separate read-only execution lets the editor interrupt expensive queries.
importScripts('engine.js?v=80', 'sql-advanced.js?v=80');
self.onmessage = function (event) {
  try {
    Object.assign(SQLVisualizer.tables, event.data.tables);
    self.postMessage({output: SQLAdvanced.run(event.data.sql, SQLVisualizer)});
  } catch (error) {
    self.postMessage({error: error.message || 'Check the SQL and try again.'});
  }
};
