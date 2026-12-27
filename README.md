# SQL Visualizer

A single-page SQL playground in the browser. Write a query, run it, and watch how it runs, one step at a time.

- **Live demo:** https://sql-visualizer-ochre.vercel.app
- **Stack:** HTML, CSS, and JavaScript. No build step, no dependencies.

## Features

- Run `SELECT` queries with `WHERE`, `JOIN`, `GROUP BY`, `HAVING`, `ORDER BY`, and `LIMIT`.
- Joins: `INNER`, `LEFT`, `RIGHT`, `FULL OUTER`, and `CROSS JOIN`.
- Set operations: `UNION`, `UNION ALL`, `INTERSECT`, and `EXCEPT`.
- Subqueries: scalar subqueries, `IN (SELECT ...)`, `EXISTS` / `NOT EXISTS`, and subqueries in `FROM`.
- CTEs with `WITH`, including chained CTEs.
- Window functions: `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `SUM`, `COUNT`, `AVG`, `MIN`, `MAX`, `LAG`, `LEAD`, and `NTILE`.
- `DATE_TRUNC`, `CASE`, `CAST`, `COALESCE`, `NULLIF`, `REPLACE`, `INSTR`, `ABS`, `TRIM`, `CONCAT`, and more.
- `GROUP BY ROLLUP`, plus `CUBE` and `GROUPING SETS` syntax.
- `EXPLAIN` to show the query plan.
- Step visualizer: one step at a time, before/after table, row highlights, timeline slider, keyboard controls, and play speed (`0.5x` to `4x`).
- Editor tools: `Ctrl+Enter` to run, Format, copy query, copy result, share link, sample queries, and query history.
- Data tools: import CSV as a table, export result as CSV.
- Learn panel: short lessons and practice tasks with answer check.
- Insert, update, delete, and create-table form in the UI.

## Run locally

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000`.

## Example

```sql
SELECT city, COUNT(*) AS n
FROM students
GROUP BY city
ORDER BY n DESC;
```

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure. |
| `styles.css` | Styles and visualizer layout. |
| `app.js` | UI, query flow, and the step visualizer. |
| `engine.js` | SQL parser and query runner. |
| `sql-advanced.js` | CTEs, window functions, and `DATE_TRUNC`. |

## Notes

- Data is stored in your browser (localStorage). Nothing is sent to a server.
- The explorer lists 19 sample tables, including `students`, `courses` and `enrollments`.

## Sorting and SQL scope

This teaching engine implements a subset of SQL. For a reproducible order, use a
final `ORDER BY` with a unique last key. `ORDER BY 2` means the second output
column. Names can reference a projected alias or a source column. Within a
larger expression, source columns take precedence over matching aliases.

- NULL sorts first for ASC and last for DESC, as in SQLite. Override this per key
  with `NULLS FIRST` or `NULLS LAST`. Numbers sort numerically before strings in
  ascending order. Strings sort case-sensitively by JavaScript code units.
  Use `CAST(value AS REAL)` for numeric sorting of text.
- The ordering in `OVER (...)` determines window values. An outer `ORDER BY`
  determines display order. Ordered aggregates include tied peers. Projection
  precedes DISTINCT, final ordering and LIMIT/OFFSET. Compound result ordering
  applies to the combined rows. For computed sort keys after a set operation,
  use a CTE with column names.
- Use a FROM source. Recursive CTEs, explicit window frames, JOIN USING, quoted
  identifiers and vendor-specific functions are outside the supported subset.
  Put window expressions in the SELECT list and give them aliases. Use a CTE
  to filter their values. Subtotal dimensions should be column names.
  EXPLAIN is a teaching trace, not a database optimizer plan.
- On HTTP(S), playground reads run in a worker with Cancel, Escape and an
  eight-second timeout. Direct file mode and practice checks run synchronously.
  SQL is limited to 32,000 characters, individual joins to 250,000 input pairs
  and 20,000 output rows, and CSV imports to 2 MB, 10,000 data rows, 100 columns
  and 100,000 cells including headers. These limits suit classroom datasets.
- The initial GPA example is read-only and is excluded from history. A shared
  query opens for inspection without running. Sample-table edits reset on
  reload. Local tables, progress, daily state and history use the original
  `sqlvis.*.v1` keys. Back up via Learn & practice before switching origins.
  Practice tables temporarily replace matching names only for that read.

## Development checks

The website has no build step or runtime libraries. Serve `index.html`,
`styles.css`, `engine.js`, `sql-advanced.js`, `runner.js`, `workspace.js`,
`topics.js`, `hidden-data.js` and `app.js` together.

- Run `node --test` with Node 24. The ordering tests use the bundled SQLite
  reference with identical input values and assert the engine and last step.
  Curriculum checks execute topic and subtopic examples, visible practice
  queries and every available hidden fixture.
- Run `python browser_test.py` with Python Playwright and Chromium installed.
  Set `CHROMIUM` to an alternate Chromium executable if needed. The script
  starts its own loopback HTTP server, creates an isolated browser context and
  checks the actual controls, including write failures and responsive layouts.

## Explain a result with local Ollama

After running a SELECT or WITH query, open **Explain with AI** in Execution flow.
Review the prompt, choose **Connect to Ollama**, select an installed chat model
and choose **Generate explanation**. Escape cancels a request. Editing or
rerunning SQL discards the old explanation. The SQL engine still computes every
result. Check generated text against the measured steps.

Ollama must run on the device using the browser. The site has no hosted model,
keys, model downloads, or proxy. The browser calls only the loopback Ollama
API at `http://127.0.0.1:11434`. Local discovery uses `/api/tags`. Generation
rechecks the selected name, excludes known remote/cloud entries and calls
`/api/generate`. Use a trusted local installation and a downloaded chat model.
This feature cannot verify what a custom Ollama installation does internally.

- For the simplest setup, start Ollama, serve the project locally as described
  above, and use `http://127.0.0.1:8000`. The local site has separate browser storage.
- For the hosted site, the browser may request local network permission. Ollama
  may also block the site's origin. If you trust it, add exactly
  `https://sql-visualizer-ochre.vercel.app` to the Ollama process's
  `OLLAMA_ORIGINS` list and restart Ollama. This grants the site browser access
  to your local Ollama API. Keep the loopback binding and avoid wildcard origins.
  On Windows, set this variable for Ollama in the user environment, then fully
  quit and reopen Ollama. Preserve any existing entries.
- To avoid changing origin settings, copy the previewed prompt into Ollama
  yourself. Other hosted domains, preview aliases and direct file mode only
  support this manual option.

The prompt uses SQL with comments removed and single-quoted strings masked,
step names and row counts. Identifiers and numeric literals remain visible.
Result cells and query history are excluded. Review the prompt for sensitive
information. Prompts over 5,000 characters cannot be generated in the panel.
The browser does not save responses. The site's existing query history is unchanged.

Run `node --test` and `python tutor_browser.py` for regression and simulated
network checks. With local Ollama available, run
`node check-ollama.js qwen2.5vl:3b` (or supply another installed model).
`python tutor_browser.py --real` exercises the UI with local qwen2.5vl:3b.
