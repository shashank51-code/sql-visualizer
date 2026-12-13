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
python -m http.server 8000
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
- Sample tables: `students`, `courses`, `enrollments`, and `notes`.
