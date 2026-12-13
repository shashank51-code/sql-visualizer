# SQL Visualizer

A single-page SQL playground in the browser. Write a query, run it, and watch how it runs, one step at a time.

- **Live demo:** https://sql-visualizer-ochre.vercel.app
- **Stack:** HTML, CSS, and JavaScript. No build step, no dependencies.

## Features

- Run `SELECT` queries with `WHERE`, `JOIN`, `GROUP BY`, `HAVING`, `ORDER BY`, and `LIMIT`.
- Set operations: `UNION`, `UNION ALL`, `INTERSECT`, and `EXCEPT`.
- Subqueries: scalar subqueries, `IN (SELECT ...)`, and `EXISTS` / `NOT EXISTS`.
- Common table expressions (CTEs) with `WITH`, including chained CTEs.
- Window functions: `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `SUM`, `COUNT`, `AVG`, `MIN`, `MAX`, `LAG`, `LEAD`, and `NTILE`.
- `DATE_TRUNC` for grouping dates by year, month, day, or hour.
- Helpers: `CAST`, `SUBSTR` / `SUBSTRING`, `LEFT`, and `RIGHT`.
- Joins: `INNER`, `LEFT`, `RIGHT`, `FULL OUTER`, and `CROSS JOIN`.
- `GROUP BY ROLLUP` for subtotals.
- Insert, update, delete, and a new-table form in the UI.
- Step visualizer: each step shows the full table before and after the change. One step shows at a time. Press **Play** to move through the steps at `0.5x`, `1x`, `2x`, or `4x` speed.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then open `http://127.0.0.1:8000`.

## Example query

```sql
SELECT name, gpa
FROM students
WHERE gpa >= 3.5
ORDER BY gpa DESC;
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
