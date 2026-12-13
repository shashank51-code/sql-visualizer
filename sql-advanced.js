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

  function compareValues(a, b) {
    if (a === null || a === undefined) { return (b === null || b === undefined) ? 0 : -1; }
    if (b === null || b === undefined) { return 1; }
    if (typeof a === 'number' && typeof b === 'number') { return a === b ? 0 : (a < b ? -1 : 1); }
    var left = String(a);
    var right = String(b);
    return left === right ? 0 : (left < right ? -1 : 1);
  }

  function pad2(value) {
    return (value < 10 ? '0' : '') + value;
  }

  /* ---------------- a small expression calculator ---------------- */

  function exprTokens(text) {
    var tokens = [];
    var i = 0;

    while (i < text.length) {
      var ch = text[i];

      if (/\s/.test(ch)) { i++; continue; }

      if (ch === "'") {
        var value = '';
        var closed = false;
        i++;
        while (i < text.length) {
          if (text[i] === "'" && text[i + 1] === "'") { value += "'"; i += 2; continue; }
          if (text[i] === "'") { i++; closed = true; break; }
          value += text[i];
          i++;
        }
        if (!closed) { throw new Error('A text value has no closing quote.'); }
        tokens.push({ type: 'string', value: value });
        continue;
      }

      if (/[0-9]/.test(ch)) {
        var start = i;
        while (/[0-9]/.test(text[i] || '')) { i++; }
        if (text[i] === '.' && /[0-9]/.test(text[i + 1] || '')) {
          i++;
          while (/[0-9]/.test(text[i] || '')) { i++; }
        }
        tokens.push({ type: 'number', value: Number(text.slice(start, i)) });
        continue;
      }

      if (/[A-Za-z_]/.test(ch)) {
        var wordStart = i;
        while (/[A-Za-z0-9_]/.test(text[i] || '')) { i++; }
        while (text[i] === '.' && /[A-Za-z_]/.test(text[i + 1] || '')) {
          i++;
          while (/[A-Za-z0-9_]/.test(text[i] || '')) { i++; }
        }
        tokens.push({ type: 'ident', value: text.slice(wordStart, i) });
        continue;
      }

      tokens.push({ type: 'punct', value: ch });
      i++;
    }

    return tokens;
  }

  function expressionValue(text, context) {
    var tokens = exprTokens(String(text));
    var pos = 0;

    function peek() { return tokens[pos]; }
    function take() { return tokens[pos++]; }

    function expect(value) {
      var token = take();
      if (!token || token.value !== value) {
        throw new Error('The part ' + text + ' is not clear.');
      }
    }

    function callFunction(name, args) {
      var upper = name.toUpperCase();
      if (upper === 'ROUND') {
        var digits = args.length > 1 ? Number(args[1]) : 0;
        var times = Math.pow(10, digits);
        return Math.round(Number(args[0]) * times) / times;
      }
      if (upper === 'ABS') { return Math.abs(Number(args[0])); }
      if (upper === 'UPPER') { return String(args[0] === null ? '' : args[0]).toUpperCase(); }
      if (upper === 'LOWER') { return String(args[0] === null ? '' : args[0]).toLowerCase(); }
      if (upper === 'LENGTH') { return String(args[0] === null ? '' : args[0]).length; }
      if (upper === 'SUBSTR' || upper === 'SUBSTRING') {
        if (args[0] === null || args[0] === undefined) { return null; }
        var text = String(args[0]);
        var start = args.length > 1 ? Number(args[1]) : 1;
        var len = args.length > 2 ? Number(args[2]) : (text.length - start + 1);
        if (isNaN(start) || isNaN(len)) { return null; }
        var from = start < 1 ? 0 : start - 1;
        return text.substr(from, len);
      }
      if (upper === 'LEFT') {
        if (args[0] === null || args[0] === undefined) { return null; }
        var t = String(args[0]);
        var n = args.length > 1 ? Number(args[1]) : 0;
        if (isNaN(n)) { return null; }
        return t.substr(0, n);
      }
      if (upper === 'RIGHT') {
        if (args[0] === null || args[0] === undefined) { return null; }
        var txt = String(args[0]);
        var m = args.length > 1 ? Number(args[1]) : 0;
        if (isNaN(m)) { return null; }
        return m >= txt.length ? txt : txt.substr(txt.length - m);
      }
      if (upper === 'COALESCE') {
        for (var i = 0; i < args.length; i++) {
          if (args[i] !== null && args[i] !== undefined) { return args[i]; }
        }
        return null;
      }
      throw new Error('The function ' + name + ' is not supported here. Use ROUND, ABS, UPPER, LOWER, LENGTH or COALESCE.');
    }

    function primary() {
      var token = take();

      if (!token) { throw new Error('The part ' + text + ' is not clear.'); }

      if (token.type === 'number' || token.type === 'string') { return token.value; }

      if (token.type === 'punct' && token.value === '-') { return -primary(); }
      if (token.type === 'punct' && token.value === '(') {
        var value = sum();
        expect(')');
        return value;
      }

      if (token.type === 'ident' && String(token.value).toUpperCase() === 'CAST') {
        if (!(peek() && peek().type === 'punct' && peek().value === '(')) {
          throw new Error('CAST needs brackets, like CAST(value AS INTEGER).');
        }
        take();
        var castExpr = sum();
        if (!peek() || String(peek().value).toUpperCase() !== 'AS') {
          throw new Error('CAST needs AS, like CAST(value AS INTEGER).');
        }
        take();
        var typeToken = take();
        if (!typeToken || typeToken.type !== 'ident') {
          throw new Error('CAST needs a type, like INTEGER, REAL or TEXT.');
        }
        expect(')');
        var castTarget = String(typeToken.value).toUpperCase();
        if (castExpr === null || castExpr === undefined) { return null; }
        if (/INT/.test(castTarget)) {
          var n = Number(castExpr);
          return isNaN(n) ? null : Math.trunc(n);
        }
        if (/REAL|FLOAT|DOUBLE|NUM|DEC/.test(castTarget)) {
          var r = Number(castExpr);
          return isNaN(r) ? null : r;
        }
        return String(castExpr);
      }

      if (token.type === 'ident') {
        if (peek() && peek().type === 'punct' && peek().value === '(') {
          take();
          var args = [];
          if (!(peek() && peek().value === ')')) {
            args.push(sum());
            while (peek() && peek().value === ',') { take(); args.push(sum()); }
          }
          expect(')');
          return callFunction(token.value, args);
        }

        var key = token.value.toLowerCase();
        if (Object.prototype.hasOwnProperty.call(context, key)) { return context[key]; }
        throw new Error('The name ' + token.value + ' is not in the rows yet. Write it as a column of this query first.');
      }

      throw new Error('The part ' + text + ' is not clear.');
    }

    function product() {
      var value = primary();
      while (peek() && (peek().value === '*' || peek().value === '/')) {
        var op = take().value;
        var right = primary();
        if (value === null || right === null) { value = null; continue; }
        value = op === '*' ? Number(value) * Number(right) : Number(value) / Number(right);
      }
      return value;
    }

    function sum() {
      var value = product();
      while (peek() && (peek().value === '+' || peek().value === '-')) {
        var op = take().value;
        var right = product();
        if (value === null || right === null) { value = null; continue; }
        value = op === '+' ? Number(value) + Number(right) : Number(value) - Number(right);
      }
      return value;
    }

    var result = sum();
    if (pos !== tokens.length) { throw new Error('The part ' + text + ' is not clear.'); }
    return result;
  }

  /* ---------------- WITH parts (CTEs) ---------------- */

  /* Remove -- comments, but never inside a text value. */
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

      ctes.push({ name: name, body: rest.slice(open + 1, close).trim() });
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

  /* Find a word group such as ORDER BY outside brackets and text values. */
  function findPhrase(text, phrase, from) {
    var words = phrase.split(' ');
    var depth = 0;
    var quote = false;

    for (var i = from || 0; i < text.length; i++) {
      var ch = text[i];

      if (quote) {
        if (ch === "'" && text[i + 1] === "'") { i++; continue; }
        if (ch === "'") { quote = false; }
        continue;
      }
      if (ch === "'") { quote = true; continue; }
      if (ch === '(') { depth++; continue; }
      if (ch === ')') { depth--; continue; }
      if (depth !== 0) { continue; }
      if (i > 0 && /[A-Za-z0-9_]/.test(text[i - 1])) { continue; }

      var pattern = new RegExp('^' + words.join('\\s+') + '\\b', 'i');
      if (pattern.test(text.slice(i))) { return i; }
    }

    return -1;
  }

  function orderTerms(text) {
    return splitTop(text, ',').map(function (piece) {
      var match = /^([\s\S]*?)\s+(ASC|DESC)$/i.exec(piece);
      if (!match) { return { expr: piece, desc: false }; }
      return { expr: match[1].trim(), desc: match[2].toUpperCase() === 'DESC' };
    });
  }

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

    while (i < text.length) {
      var overPattern = /\bOVER\s*\(/ig;
      var datePattern = /\bDATE_TRUNC\s*\(/ig;
      overPattern.lastIndex = i;
      datePattern.lastIndex = i;

      var overMatch = overPattern.exec(text);
      var dateMatch = datePattern.exec(text);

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

  function parseOver(text) {
    var partition = [];
    var order = [];
    var rest = text.trim();
    var partMatch = /PARTITION\s+BY\s+/i.exec(rest);
    var orderMatch = /ORDER\s+BY\s+/i.exec(rest);

    if (partMatch && orderMatch && partMatch.index < orderMatch.index) {
      partition = splitTop(rest.slice(partMatch.index + partMatch[0].length, orderMatch.index), ',');
      rest = rest.slice(orderMatch.index + orderMatch[0].length);
      order = parseOrder(rest);
    } else if (partMatch) {
      partition = splitTop(rest.slice(partMatch.index + partMatch[0].length), ',');
    } else if (orderMatch) {
      order = parseOrder(rest.slice(orderMatch.index + orderMatch[0].length));
    }

    return { partition: partition, order: order };
  }

  function parseOrder(text) {
    return splitTop(text, ',').map(function (piece) {
      var match = /^([\s\S]*?)\s+(ASC|DESC)$/i.exec(piece);
      if (!match) { return { expr: piece, desc: false }; }
      return { expr: match[1].trim(), desc: match[2].toUpperCase() === 'DESC' };
    });
  }

  function windowValues(spec, contexts) {
    var over = parseOver(spec.over);
    var groups = {};

    contexts.forEach(function (context, index) {
      var key = JSON.stringify(over.partition.map(function (expr) {
        return expressionValue(expr, context);
      }));
      if (!groups[key]) { groups[key] = []; }
      groups[key].push(index);
    });

    var values = new Array(contexts.length);

    Object.keys(groups).forEach(function (key) {
      var indices = groups[key].slice();

      if (over.order.length) {
        indices.sort(function (a, b) {
          for (var k = 0; k < over.order.length; k++) {
            var piece = over.order[k];
            var left = expressionValue(piece.expr, contexts[a]);
            var right = expressionValue(piece.expr, contexts[b]);
            var diff = compareValues(left, right);
            if (diff !== 0) { return piece.desc ? -diff : diff; }
          }
          return a - b;
        });
      }

      if (spec.fn === 'ROW_NUMBER') {
        indices.forEach(function (index, position) { values[index] = position + 1; });
        return;
      }

      if (spec.fn === 'NTILE') {
        var ntileN = Number(String(spec.args).trim()) || 1;
        if (ntileN < 1) { ntileN = 1; }
        var size = indices.length;
        indices.forEach(function (index, position) {
          var bucket = Math.floor((position * ntileN) / size) + 1;
          if (bucket > ntileN) { bucket = ntileN; }
          values[index] = bucket;
        });
        return;
      }

      if (spec.fn === 'LAG' || spec.fn === 'LEAD') {
        var lagArgs = splitTop(spec.args, ',');
        var lagOffset = lagArgs.length > 1 ? Number(String(lagArgs[1]).trim()) : 1;
        if (!isFinite(lagOffset) || lagOffset < 0) { lagOffset = 1; }
        indices.forEach(function (index, position) {
          var targetPosition = spec.fn === 'LAG' ? position - lagOffset : position + lagOffset;
          if (targetPosition < 0 || targetPosition >= indices.length) {
            values[index] = lagArgs.length > 2
              ? expressionValue(String(lagArgs[2]).trim(), contexts[index])
              : null;
            return;
          }
          values[index] = expressionValue(String(lagArgs[0]).trim(), contexts[indices[targetPosition]]);
        });
        return;
      }

      if (spec.fn === 'RANK' || spec.fn === 'DENSE_RANK') {
        var rank = 0;
        var dense = 0;
        var previous = null;

        indices.forEach(function (index, position) {
          var keyValues = over.order.map(function (piece) {
            return expressionValue(piece.expr, contexts[index]);
          });
          var same = previous !== null && keyValues.every(function (value, k) {
            return compareValues(value, previous[k]) === 0;
          });
          if (!same) {
            rank = position + 1;
            dense += 1;
            previous = keyValues;
          }
          values[index] = spec.fn === 'RANK' ? rank : dense;
        });
        return;
      }

      if (WINDOW_AGGS.indexOf(spec.fn) === -1) {
        throw new Error(spec.fn + ' is not supported in a window here. Use ' +
          WINDOW_AGGS.concat(WINDOW_RANKS).concat(['LAG', 'LEAD', 'NTILE']).join(', ') + '.');
      }

      var running = over.order.length > 0;

      indices.forEach(function (index, position) {
        var slice = running ? indices.slice(0, position + 1) : indices;
        values[index] = windowAggregate(spec.fn, spec.args, slice, contexts);
      });
    });

    return values;
  }

  function windowAggregate(name, args, indices, contexts) {
    var star = !args || args.trim() === '' || args.trim() === '*';

    if (name === 'COUNT' && star) { return indices.length; }

    var values = indices.map(function (index) {
      return expressionValue(args, contexts[index]);
    }).filter(function (value) {
      return value !== null && value !== undefined;
    });

    if (name === 'COUNT') { return values.length; }
    if (!values.length) { return null; }

    if (name === 'SUM' || name === 'AVG') {
      var total = values.reduce(function (sum, value) { return sum + Number(value); }, 0);
      return name === 'SUM' ? total : total / values.length;
    }

    return values.reduce(function (best, value) {
      if (name === 'MIN') { return compareValues(value, best) < 0 ? value : best; }
      return compareValues(value, best) > 0 ? value : best;
    });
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
    if (!parts) { return SQL.run(sql); }

    var items = splitTop(parts.list, ',');
    var plain = [];
    var computed = [];
    var advanced = false;
    var counter = { n: 0 };

    items.forEach(function (item) {
      var aliasMatch = /^([\s\S]*?)\s+AS\s+([A-Za-z_][A-Za-z0-9_]*)\s*$/i.exec(item);
      var expression = aliasMatch ? aliasMatch[1] : item;
      var alias = aliasMatch ? aliasMatch[2] : null;
      var scan = scanExpression(expression, counter);

      if (!scan.pending.length) {
        plain.push(item);
        return;
      }

      advanced = true;
      if (!alias) {
        throw new Error('Give this part a name with AS, like total_revenue, so the result can use it.');
      }
      computed.push({ expression: scan.text, pending: scan.pending, alias: alias });
    });

    if (!advanced) { return SQL.run(sql); }

    /* An ORDER BY or LIMIT that uses a new column must wait for the new column. */
    var tail = parts.tail;
    var orderIndex = findPhrase(tail, 'ORDER BY');
    var limitIndex = findPhrase(tail, 'LIMIT');
    var orderText = '';
    var limitText = '';
    var waitsForNewColumns = false;

    if (orderIndex >= 0 || limitIndex >= 0) {
      var cut = orderIndex >= 0 ? orderIndex : limitIndex;
      orderText = orderIndex >= 0
        ? tail.slice(orderIndex + 'ORDER BY'.length, limitIndex > orderIndex ? limitIndex : tail.length)
        : '';
      limitText = limitIndex >= 0 ? tail.slice(limitIndex + 'LIMIT'.length) : '';

      var aliases = computed.map(function (item) { return item.alias.toLowerCase(); });
      waitsForNewColumns = orderText !== '' && orderTerms(orderText).some(function (term) {
        var name = /^([A-Za-z_][A-Za-z0-9_]*)$/.exec(term.expr);
        return name !== null && aliases.indexOf(name[1].toLowerCase()) !== -1;
      });

      if (waitsForNewColumns) { tail = tail.slice(0, cut); }
    }

    var query = 'SELECT ' + (plain.length ? plain.join(', ') : '*') + ' ' + tail;
    var out = SQL.run(query);

    var columns = out.result.columns.slice();
    var rows = out.result.rows.map(function (row) { return row.slice(); });
    var pending = [];

    computed.forEach(function (item) { pending = pending.concat(item.pending); });

    var contexts = rows.map(function (row) {
      var context = {};
      columns.forEach(function (name, index) {
        context[String(name).toLowerCase()] = row[index];
      });
      return context;
    });

    pending.forEach(function (spec) {
      if (spec.kind === 'date') {
        var args = splitTop(spec.args, ',');
        contexts.forEach(function (context) {
          context[spec.name] = dateTrunc(unquote(args[0]), expressionValue(args[1], context));
        });
        return;
      }

      var values = windowValues(spec, contexts);
      contexts.forEach(function (context, index) { context[spec.name] = values[index]; });
    });

    computed.forEach(function (item) {
      var values = contexts.map(function (context) {
        return expressionValue(item.expression, context);
      });
      columns.push(item.alias);
      rows.forEach(function (row, index) { row.push(values[index]); });
    });

    if (waitsForNewColumns) {
      var order = orderTerms(orderText);
      var sortedRows = rows.map(function (row, index) { return { row: row, index: index }; });

      sortedRows.sort(function (left, right) {
        function valuesOf(entry) {
          var context = {};
          columns.forEach(function (name, position) {
            context[String(name).toLowerCase()] = entry.row[position];
          });
          return order.map(function (term) { return expressionValue(term.expr, context); });
        }

        var leftValues = valuesOf(left);
        var rightValues = valuesOf(right);

        for (var k = 0; k < order.length; k++) {
          var diff = compareValues(leftValues[k], rightValues[k]);
          if (diff !== 0) { return order[k].desc ? -diff : diff; }
        }

        return left.index - right.index;
      });

      rows = sortedRows.map(function (entry) { return entry.row; });

      var limitNumber = /^\s*(\d+)/.exec(limitText);
      if (limitNumber) {
        var offsetNumber = /OFFSET\s+(\d+)/i.exec(limitText);
        var start = offsetNumber ? Number(offsetNumber[1]) : 0;
        rows = rows.slice(start, start + Number(limitNumber[1]));
      }
    }

    var steps = out.steps.slice();
    for (var i = steps.length - 1; i >= 0; i--) {
      if (steps[i].key === 'SELECT') {
        steps[i] = {
          key: steps[i].key,
          title: steps[i].title,
          explain: steps[i].explain,
          columns: columns,
          rows: rows.slice(),
          count: rows.length,
          countLabel: rows.length + ' row' + (rows.length === 1 ? '' : 's')
        };
        break;
      }
    }

    return { result: { columns: columns, rows: rows }, steps: steps };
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
        explain: step.explain,
        columns: step.columns,
        rows: step.rows,
        count: step.count,
        countLabel: step.countLabel
      };
    });
  }

  function run(sql, SQL) {
    var withParts = splitWith(sql);
    var steps = [];
    var saved = [];

    withParts.ctes.forEach(function (cte) {
      var out = runOne(cte.body, SQL);
      saved.push({ name: cte.name, table: SQL.tables[cte.name] || null });
      SQL.tables[cte.name] = makeTable(cte.name, out.result);
      steps = steps.concat(prefixSteps(out.steps, 'WITH ' + cte.name));
    });

    var final;
    try {
      final = runOne(withParts.main, SQL);
    } finally {
      saved.forEach(function (entry) {
        if (entry.table) { SQL.tables[entry.name] = entry.table; }
        else { delete SQL.tables[entry.name]; }
      });
    }

    return {
      result: final.result,
      steps: steps.concat(final.steps)
    };
  }

  global.SQLAdvanced = { run: run };
})(window);
