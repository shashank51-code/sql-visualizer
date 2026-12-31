// Separate read-only execution lets the editor interrupt expensive queries.
importScripts('engine.js?v=82', 'sql-advanced.js?v=82');
self.onmessage = function (event) {
  try {
    Object.assign(SQLVisualizer.tables, event.data.tables);
    self.postMessage({output: SQLAdvanced.run(event.data.sql, SQLVisualizer)});
  } catch (error) {
    self.postMessage({error: error.message || 'Check the SQL and try again.'});
  }
};
