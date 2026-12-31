/* SQL Visualizer - extra SQL that engine.js does not do.
 * It adds three things:
 *   1. WITH ... AS ( ... ) parts, also called CTEs.
 *   2. Window functions: SUM, AVG, COUNT, MIN, MAX, ROW_NUMBER, RANK, DENSE_RANK.
 *   3. DATE_TRUNC for dates.
 * A plain query still goes straight to engine.js, so nothing else changes. */
(function (global) {
  'use strict';

  var WINDOW_AGGS = ['SUM', 'AVG', 'COUNT', 'MIN', 'MAX'];
  var WINDOW_RANKS = ['ROW_NUMBER', 'RANK', 'DENSE_RANK'];

  /* ---------------- small text helpers ---------------- */

  function splitTop(text, sep) {
    var out = [];
    var current = '';
    var depth = 0;
    var quote = false;

    for (var i = 0; i < text.length; i++) {
      var ch = text[i];

      if (quote) {
        current += ch;
        if (ch === "'" && text[i + 1] === "'") { current += "'"; i++; continue; }
        if (ch === "'") { quote = false; }
        continue;
      }

      if (ch === "'") { quote = true; current += ch; continue; }
      if (ch === '(') { depth++; current += ch; continue; }
      if (ch === ')') { depth--; current += ch; continue; }
      if (ch === sep && depth === 0) { out.push(current); current = ''; continue; }
      current += ch;
    }

    out.push(current);
    return out.map(function (part) { return part.trim(); }).filter(function (part) { return part !== ''; });
  }

  function findClosing(text, openIndex) {
    var depth = 0;
    var quote = false;

    for (var i = openIndex; i < text.length; i++) {
      var ch = text[i];
      if (quote) {
        if (ch === "'" && text[i + 1] === "'") { i++; continue; }
        if (ch === "'") { quote = false; }
        continue;
      }
      if (ch === "'") { quote = true; continue; }
      if (ch === '(') { depth++; continue; }
      if (ch === ')') {
        depth--;
        if (depth === 0) { return i; }
      }
    }

    return -1;
  }

  function findOpening(text, closeIndex) {
    var depth = 0;
    for (var i = closeIndex; i >= 0; i--) {
      if (text[i] === ')') { depth++; continue; }
      if (text[i] === '(') {
        depth--;
        if (depth === 0) { return i; }
      }
    }
    return -1;
  }

  function unquote(text) {
    var raw = String(text).trim();
    if (/^'(?:[^']|'')*'$/.test(raw)) { return raw.slice(1, -1).replace(/''/g, "'"); }
    return raw;
  }

  function pad2(value) {
    return (value < 10 ? '0' : '') + value;
  }

  function stripComments(sql) {
    var out = '';
    var quote = false;

    for (var i = 0; i < sql.length; i++) {
      var ch = sql[i];

      if (quote) {
        out += ch;
        if (ch === "'" && sql[i + 1] === "'") { out += "'"; i++; continue; }
        if (ch === "'") { quote = false; }
        continue;
      }

      if (ch === "'") { quote = true; out += ch; continue; }

      if (ch === '/' && sql[i + 1] === '*') {
        var end = sql.indexOf('*/', i + 2);
        if (end < 0) { throw new Error('Close the SQL comment with */.'); }
        i = end + 1;
        out += ' ';
        continue;
      }
      if (ch === '-' && sql[i + 1] === '-') {
        while (i < sql.length && sql[i] !== '\n') { i++; }
        out += '\n';
        continue;
      }

      out += ch;
    }

    return out;
  }

  function splitWith(sql) {
    var text = stripComments(String(sql)).replace(/;\s*$/, '');
    if (!/^\s*WITH\b/i.test(text)) { return { ctes: [], main: text }; }

    if (/^\s*WITH\s+RECURSIVE\b/i.test(text)) { throw new Error('Recursive CTEs are not supported.'); }
    var rest = text.replace(/^\s*WITH\s+(?:RECURSIVE\s+)?/i, '');
    var ctes = [];

    while (true) {
      var match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*(?:\([^)]*\))?\s+AS\s*\(/i.exec(rest);
      if (!match) {
        throw new Error('Each WITH part needs a name and a body, like: WITH t AS (SELECT ...).');
      }

      var name = match[1].toLowerCase();
      var open = match[0].length - 1;
      var close = findClosing(rest, open);
      if (close < 0) {
        throw new Error('The WITH part ' + name + ' has no closing bracket.');
      }

      var list = /\(([^)]*)\)\s+AS/i.exec(match[0]);
      var columns = list ? list[1].split(',').map(function (c) { return c.trim(); }) : null;
      ctes.push({ name: name, columns: columns, body: rest.slice(open + 1, close).trim() });
      rest = rest.slice(close + 1).trim();

      if (/^,/.test(rest)) { rest = rest.slice(1).trim(); continue; }
      break;
    }

    if (!rest) {
      throw new Error('A WITH query needs a final SELECT after its parts.');
    }

    return { ctes: ctes, main: rest };
  }

  /* ---------------- SELECT list ---------------- */

  function selectParts(sql) {
    var head = /^\s*SELECT\b/i.exec(sql);
    if (!head) { return null; }

    var start = head[0].length;
    var depth = 0;
    var quote = false;

    for (var i = start; i < sql.length; i++) {
      var ch = sql[i];

      if (quote) {
        if (ch === "'" && sql[i + 1] === "'") { i++; continue; }
        if (ch === "'") { quote = false; }
        continue;
      }
      if (ch === "'") { quote = true; continue; }
      if (ch === '(') { depth++; continue; }
      if (ch === ')') { depth--; continue; }

      if (depth === 0 && /[A-Za-z_]/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(sql[i - 1]))) {
        var word = /^[A-Za-z_]+/.exec(sql.slice(i))[0];
        if (word.toUpperCase() === 'FROM') {
          return { head: sql.slice(0, start), list: sql.slice(start, i), tail: sql.slice(i) };
        }
        i += word.length - 1;
      }
    }

    return null;
  }

  function windowAt(text, overIndex) {
    var back = overIndex - 1;
    while (back >= 0 && /\s/.test(text[back])) { back--; }
    if (text[back] !== ')') {
      throw new Error('Write the window part like SUM(amount) OVER (PARTITION BY region).');
    }

    var argOpen = findOpening(text, back);
    if (argOpen < 0) { throw new Error('A window function has no opening bracket.'); }

    var nameStart = argOpen;
    while (nameStart > 0 && /[A-Za-z0-9_]/.test(text[nameStart - 1])) { nameStart--; }
    var fnName = text.slice(nameStart, argOpen).toUpperCase();
    if (!fnName) { throw new Error('Write the window function name before OVER.'); }

    var overMatch = /^OVER\s*\(/i.exec(text.slice(overIndex));
    var overOpen = overIndex + overMatch[0].length - 1;
    var overClose = findClosing(text, overOpen);
    if (overClose < 0) { throw new Error('The OVER part has no closing bracket.'); }

    return {
      start: nameStart,
      end: overClose + 1,
      fn: fnName,
      args: text.slice(argOpen + 1, back).trim(),
      over: text.slice(overOpen + 1, overClose)
    };
  }

  function scanExpression(text, counter) {
    var out = '';
    var pending = [];
    var i = 0;

    var masked = text.replace(/'(?:''|[^'])*'/g, function (str) { return ' '.repeat(str.length); });
    while (i < text.length) {
      var overPattern = /\bOVER\s*\(/ig;
      var datePattern = /\bDATE_TRUNC\s*\(/ig;
      overPattern.lastIndex = i;
      datePattern.lastIndex = i;

      var overMatch = overPattern.exec(masked);
      var dateMatch = datePattern.exec(masked);

      var next = null;
      var kind = null;
      if (overMatch && (!dateMatch || overMatch.index <= dateMatch.index)) { next = overMatch; kind = 'window'; }
      else if (dateMatch) { next = dateMatch; kind = 'date'; }

      if (!next) { out += text.slice(i); break; }

      if (kind === 'window') {
        var info = windowAt(text, next.index);
        var name = '__w' + counter.n;
        counter.n += 1;
        out += text.slice(i, info.start) + name;
        pending.push({ name: name, kind: 'window', fn: info.fn, args: info.args, over: info.over });
        i = info.end;
      } else {
        var open = next.index + next[0].length - 1;
        var close = findClosing(text, open);
        if (close < 0) { throw new Error('The DATE_TRUNC part has no closing bracket.'); }
        counter.n += 1;
        var dateName = '__d' + counter.n;
        out += text.slice(i, next.index) + dateName;
        pending.push({ name: dateName, kind: 'date', args: text.slice(open + 1, close) });
        i = close + 1;
      }
    }

    return { text: out, pending: pending };
  }

  /* ---------------- windows ---------------- */

  function windowValues(spec, contexts, SQL) {
    var text = spec.over.trim();
    if (/\b(ROWS|RANGE|GROUPS)\s+(BETWEEN|UNBOUNDED|CURRENT|\d)/i.test(text)) {
      throw new Error('Explicit window frames are not supported. Remove the frame clause.');
    }
    var parts = /^(?:PARTITION\s+BY\s+(.+?))?(?:\s*ORDER\s+BY\s+(.+))?$/is.exec(text);
    if (!parts) { throw new Error('Use PARTITION BY or ORDER BY inside OVER().'); }
    var partition = parts[1] ? splitTop(parts[1], ',').map(SQL.parseExpression) : [];
    var order = parts[2] ? SQL.parse('SELECT * FROM src ORDER BY ' + parts[2]).orderBy : [];
    var groups = new Map();
    var keys = contexts.map(function (ctx, i) {
      var key = JSON.stringify(partition.map(function (expr) { return SQL.evaluate(expr, ctx); }));
      if (!groups.has(key)) { groups.set(key, []); }
      groups.get(key).push(i);
      return order.map(function (term) { return SQL.evaluate(term.expr, ctx); });
    });
    function compare(a, b) {
      for (var k = 0; k < order.length; k++) {
        var diff = SQL.compareOrder(keys[a][k], keys[b][k], order[k]);
        if (diff) { return diff; }
      }
      return 0;
    }

    var fn = spec.fn;
    var aggregate = WINDOW_AGGS.includes(fn);
    var lag = fn === 'LAG' || fn === 'LEAD';
    var tiles = Number(spec.args);
    if (fn === 'NTILE' && (!Number.isInteger(tiles) || tiles < 1)) {
      throw new Error('NTILE needs a positive integer.');
    }
    if (!aggregate && !lag && fn !== 'NTILE' && !WINDOW_RANKS.includes(fn)) {
      throw new Error(fn + ' is not supported in a window.');
    }
    var args = splitTop(spec.args, ',');
    var star = fn === 'COUNT' && spec.args === '*';
    var arg = (aggregate || lag) && !star ? SQL.parseExpression(args[0] || '') : null;
    var offset = args.length > 1 ? Number(args[1]) : 1;
    if (lag && (!Number.isInteger(offset) || offset < 0)) { throw new Error('Use a nonnegative offset.'); }
    var fallback = lag && args[2] ? SQL.parseExpression(args[2]) : null;
    var values = new Array(contexts.length);
    groups.forEach(function (indices) {
      if (order.length) { indices.sort(compare); }
      var dense = 0, count = 0, total = 0, best = null;
      var size = indices.length;
      var small = Math.floor(size / tiles);
      var boundary = (size % tiles) * (small + 1);
      for (var start = 0; start < size;) {
        // Default RANGE includes the entire peer group, even on the first tie.
        var end = start + 1;
        while (end < size && compare(indices[start], indices[end]) === 0) { end++; }
        dense++;
        if (aggregate) {
          for (var j = start; j < end; j++) {
            var value = star ? 1 : SQL.evaluate(arg, contexts[indices[j]]);
            if (value == null) { continue; }
            count++;
            if (fn === 'SUM' || fn === 'AVG') { total += Number(value); }
            if (best === null || SQL.compareOrder(value, best, {dir: fn === 'MAX' ? 'desc' : 'asc'}) < 0) {
              best = value;
            }
          }
        }
        for (var pos = start; pos < end; pos++) {
          var index = indices[pos];
          if (lag) {
            var target = indices[pos + (fn === 'LAG' ? -offset : offset)];
            values[index] = target === undefined
              ? (fallback ? SQL.evaluate(fallback, contexts[index]) : null)
              : SQL.evaluate(arg, contexts[target]);
          } else if (fn === 'NTILE') {
            values[index] = 1 + (pos < boundary ? Math.floor(pos / (small + 1))
              : size % tiles + Math.floor((pos - boundary) / small));
          } else if (fn === 'ROW_NUMBER') { values[index] = pos + 1; }
          else if (fn === 'DENSE_RANK') { values[index] = dense; }
          else if (fn === 'RANK') { values[index] = start + 1; }
          else if (fn === 'COUNT') { values[index] = count; }
          else if (!count) { values[index] = null; }
          else if (fn === 'AVG') { values[index] = total / count; }
          else if (fn === 'SUM') { values[index] = total; }
          else { values[index] = best; }
        }
        start = end;
      }
    });
    return values;
  }

  /* ---------------- dates ---------------- */

  function dateTrunc(part, value) {
    if (value === null || value === undefined || value === '') { return null; }

    var text = String(value);
    var match = /^(\d{4})-(\d{2})-(\d{2})/.exec(text);
    if (!match) {
      throw new Error('DATE_TRUNC needs a date like 2025-03-14. The value ' + text + ' is not a date.');
    }

    var year = match[1];
    var month = Number(match[2]);
    var day = Number(match[3]);
    var unit = String(part).toLowerCase();

    if (unit === 'year') { return year + '-01-01'; }
    if (unit === 'quarter') { return year + '-' + pad2(Math.floor((month - 1) / 3) * 3 + 1) + '-01'; }
    if (unit === 'month') { return year + '-' + match[2] + '-01'; }
    if (unit === 'day') { return match[0]; }

    if (unit === 'week') {
      var date = new Date(Date.UTC(Number(year), month - 1, day));
      var shift = (date.getUTCDay() + 6) % 7;
      date.setUTCDate(date.getUTCDate() - shift);
      return date.getUTCFullYear() + '-' + pad2(date.getUTCMonth() + 1) + '-' + pad2(date.getUTCDate());
    }

    throw new Error('DATE_TRUNC supports year, quarter, month, week and day in this version.');
  }

  /* ---------------- one query ---------------- */

  function runOne(sql, SQL) {
    var parts = selectParts(sql);
    if (!parts || !/\b(OVER|DATE_TRUNC)\s*\(/i.test(parts.list)) { return SQL.run(sql); }
    var computed = [];
    var counter = { n: 0 };
    var distinct = /^\s*DISTINCT\b/i.test(parts.list);
    var list = splitTop(parts.list.replace(/^\s*DISTINCT\b/i, ''), ',').map(function (item) {
      var match = /^([\s\S]*?)(?:\s+AS|\))\s+(\w+)$/i.exec(item);
      var expression = match ? item.slice(0, -match[2].length).replace(/\s+AS\s+$/i, '').trim() : item;
      var scan = scanExpression(expression, counter);
      if (!scan.pending.length) { return item; }
      var placeholder = '__advanced_' + computed.length;
      computed.push({ alias: match ? match[2] : expression, placeholder: placeholder,
        expression: SQL.parseExpression(scan.text), pending: scan.pending });
      return 'NULL AS ' + placeholder;
    });
    if (!computed.length) { return SQL.run(sql); }
    var query = 'SELECT ' + (distinct ? 'DISTINCT ' : '') + list.join(', ') + ' ' + parts.tail;
    var output = SQL.run(query, function (rows, columns) {
      var contexts = rows.map(function (row) {
        return Object.assign({}, row.ctx, {aliases: Object.create(null)});
      });
      computed.forEach(function (item) {
        var position = columns.indexOf(item.placeholder);
        columns[position] = item.alias;
        item.pending.forEach(function (spec) {
          if (spec.kind === 'date') {
            var args = splitTop(spec.args, ',');
            var date = SQL.parseExpression(args[1]);
            contexts.forEach(function (ctx) {
              ctx.aliases[spec.name] = dateTrunc(unquote(args[0]), SQL.evaluate(date, ctx));
            });
          } else {
            var values = windowValues(spec, contexts, SQL);
            contexts.forEach(function (ctx, i) { ctx.aliases[spec.name] = values[i]; });
          }
        });
        rows.forEach(function (row, i) { row.values[position] = SQL.evaluate(item.expression, contexts[i]); });
      });
    });
    // Show the user's window expression, never the projection placeholders.
    output.steps.forEach(function (step) {
      if (step.key === 'SELECT' || step.key === 'DISTINCT') { step.clause = 'SELECT ' + parts.list.trim(); }
    });
    return output;
  }

  /* ---------------- the public entry ---------------- */

  function makeTable(name, result) {
    var columns = result.columns.map(function (column, index) {
      var allNumbers = result.rows.length > 0;
      for (var i = 0; i < result.rows.length; i++) {
        var value = result.rows[i][index];
        if (value === null || value === undefined) { continue; }
        if (typeof value !== 'number') { allNumbers = false; break; }
      }
      return { name: String(column).toLowerCase(), type: allNumbers ? 'REAL' : 'TEXT' };
    });
    return { name: name, columns: columns, rows: result.rows };
  }

  function prefixSteps(steps, label) {
    return steps.map(function (step) {
      return {
        key: step.key,
        title: label + ' · ' + step.title,
        clause: step.clause,
        explain: step.explain,
        columns: step.columns,
        rows: step.rows,
        count: step.count,
        countLabel: step.countLabel
      };
    });
  }

  function run(sql, SQL) {
    if (String(sql).length > 32000) { throw new Error('Use at most 32,000 characters per query.'); }
    var withParts = splitWith(sql);
    var steps = [];
    var saved = [];

    var final;
    try {
      withParts.ctes.forEach(function (cte) {
        if (saved.some(function (entry) { return entry.name === cte.name; })) {
          throw new Error('Each CTE must have a different name.');
        }
        var out = runOne(cte.body, SQL);
        if (cte.columns) {
          if (cte.columns.length !== out.result.columns.length) { throw new Error('Check the CTE column count.'); }
          out.result.columns = cte.columns;
        }
        saved.push({ name: cte.name, table: SQL.tables[cte.name] || null });
        SQL.tables[cte.name] = makeTable(cte.name, out.result);
        steps = steps.concat(prefixSteps(out.steps, 'WITH ' + cte.name));
      });
      final = runOne(withParts.main, SQL);
    } finally {
      saved.reverse().forEach(function (entry) {
        if (entry.table) { SQL.tables[entry.name] = entry.table; }
        else { delete SQL.tables[entry.name]; }
      });
    }

    return {
      result: final.result,
      steps: steps.concat(final.steps)
    };
  }

  global.SQLAdvanced = { run: run, stripComments: stripComments };
})(globalThis);
