/* SQL Visualizer - one page: write a query, run it, read the rows.
 * SELECT reads data through engine.js. CREATE TABLE, INSERT, UPDATE and DELETE
 * change the tables in place, so the next query sees the new data. */
(function () {
  'use strict';

  var SQL = window.SQLVisualizer;
  var ADV = window.SQLAdvanced;
  var STORAGE_KEY = 'sqlvis.userTables.v1';

  var els = {};
  var ready = false;
  var myTables = [];
  var draft = null;
  var savedQuery = null;
  var viz = { cards: [], flows: [], chips: [], links: [], index: -1, playing: false, timer: null, speed: '1', sql: '', output: null };

  var NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
  var KEYWORDS = ['SELECT', 'FROM', 'WHERE', 'GROUP', 'ORDER', 'HAVING', 'JOIN', 'TABLE',
    'AND', 'OR', 'NOT', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'DROP', 'NULL', 'VALUES',
    'SET', 'INTO'];

  var KINDS = ['SELECT', 'WITH', 'CREATE', 'INSERT', 'UPDATE', 'DELETE'];

  function init() {
    if (ready) { return; }
    ready = true;

    els.sql = document.getElementById('sql-input');
    els.run = document.getElementById('btn-run');
    els.clear = document.getElementById('btn-clear');
    els.message = document.getElementById('message');
    els.resultBox = document.getElementById('result-box');
    els.resultEmpty = document.getElementById('result-empty');
    els.resultCount = document.getElementById('result-count');
    els.kind = document.getElementById('query-kind');

    els.resultFoot = document.getElementById('result-foot');
    els.vizPanel = document.getElementById('viz-panel');
    els.vizTrack = document.getElementById('viz-track');
    els.vizMap = document.getElementById('viz-map');
    els.vizQuery = document.getElementById('viz-query');
    els.vizStepText = document.getElementById('viz-step-text');
    els.vizBar = document.getElementById('viz-progress');
    els.vizFill = document.getElementById('viz-progress-fill');
    els.vizPlay = document.getElementById('btn-viz-play');
    els.vizSpeeds = document.getElementById('viz-speeds');
    els.vizSub = document.getElementById('viz-sub');

    els.tablesPanel = document.getElementById('tables-panel');
    els.tablesList = document.getElementById('tables-list');
    els.newPanel = document.getElementById('new-table-panel');
    els.form = document.getElementById('new-table-form');
    els.name = document.getElementById('new-table-name');
    els.columnRows = document.getElementById('column-rows');
    els.rowHead = document.getElementById('row-head');
    els.dataRows = document.getElementById('data-rows');
    els.formMessage = document.getElementById('new-table-message');

    loadUserTables();

    els.run.addEventListener('click', runQuery);
    els.clear.addEventListener('click', clearAll);
    els.sql.addEventListener('keydown', function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        runQuery();
      }
    });
    els.sql.addEventListener('input', function () {
      syncKind();
      els.kind.classList.remove('pop');
      void els.kind.offsetWidth;
      els.kind.classList.add('pop');
    });

    document.getElementById('btn-tables').addEventListener('click', openTables);
    document.getElementById('btn-tables-back').addEventListener('click', goDashboard);
    document.getElementById('btn-tables-new').addEventListener('click', function () {
      showPanel('new');
      openNewTable();
    });
    document.getElementById('btn-new-table').addEventListener('click', openNewTable);
    document.getElementById('btn-new-back').addEventListener('click', goDashboard);
    document.getElementById('btn-add-column').addEventListener('click', addColumn);
    document.getElementById('btn-add-row').addEventListener('click', addRow);
    els.form.addEventListener('submit', createTable);

    els.vizMap.addEventListener('click', onChipClick);

    els.tablesList.addEventListener('click', onTablesClick);
    els.columnRows.addEventListener('input', syncColumns);
    els.columnRows.addEventListener('change', syncColumns);
    els.columnRows.addEventListener('click', onColumnClick);
    els.dataRows.addEventListener('input', syncRows);
    els.dataRows.addEventListener('click', onRowClick);

    document.getElementById('btn-visualize').addEventListener('click', openViz);
    document.getElementById('btn-viz-back').addEventListener('click', function () {
      vizStop();
      hideViz();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      els.sql.focus();
    });
    els.vizPlay.addEventListener('click', toggleVizPlay);
    document.getElementById('btn-viz-next').addEventListener('click', function () { vizStop(); vizShow(viz.index + 1); });
    document.getElementById('btn-viz-prev').addEventListener('click', function () { vizStop(); vizShow(viz.index - 1); });
    document.getElementById('btn-viz-replay').addEventListener('click', vizReplay);
    els.vizSpeeds.addEventListener('click', function (event) {
      var button = event.target.closest('[data-speed]');
      if (!button) { return; }
      viz.speed = button.getAttribute('data-speed');
      Array.prototype.forEach.call(els.vizSpeeds.querySelectorAll('[data-speed]'), function (el) {
        el.classList.toggle('is-on', el === button);
      });
      if (viz.playing) { vizSchedule(); }
    });

    syncKind();
  }

  /* ---------------- storage ---------------- */

  function loadUserTables() {
    var saved = [];
    try {
      saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (error) {
      saved = [];
    }
    if (!Array.isArray(saved)) { return; }

    myTables = saved.filter(function (table) {
      return table && typeof table.name === 'string' && Array.isArray(table.columns) && Array.isArray(table.rows);
    }).map(function (table) {
      return { name: table.name, columns: table.columns, rows: table.rows };
    });

    myTables.forEach(addToEngine);
  }

  function saveUserTables() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(myTables));
    } catch (error) {
      /* A full or blocked storage must not stop the query page. */
    }
  }

  function addToEngine(table) {
    SQL.tables[table.name] = table;
  }

  function isMine(name) {
    return myTables.some(function (table) { return table.name === name; });
  }

  function rememberIfMine(name) {
    var lower = String(name).toLowerCase();
    for (var i = 0; i < myTables.length; i++) {
      if (myTables[i].name === lower) {
        myTables[i].rows = SQL.tables[lower].rows;
        myTables[i].columns = SQL.tables[lower].columns;
        saveUserTables();
        return true;
      }
    }
    return false;
  }

  /* ---------------- helpers ---------------- */

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cellHTML(value) {
    if (value === null || value === undefined) {
      return '<span class="null">NULL</span>';
    }
    if (typeof value === 'number' && !isFinite(value)) {
      return escapeHTML(String(value));
    }
    if (typeof value === 'number' && Math.floor(value) !== value) {
      return escapeHTML(String(Math.round(value * 10000) / 10000));
    }
    return escapeHTML(String(value));
  }

  function tableHTML(columns, rows, size) {
    var head = '<tr>' + columns.map(function (name) {
      return '<th>' + escapeHTML(name) + '</th>';
    }).join('') + '</tr>';

    var body = rows.map(function (row) {
      return '<tr>' + row.map(function (value) {
        return '<td>' + cellHTML(value) + '</td>';
      }).join('') + '</tr>';
    }).join('');

    return '<div class="table-wrap ' + (size || 'small') + '"><table class="rows-table"><thead>' + head +
      '</thead><tbody>' + body + '</tbody></table></div>';
  }

  function setMessage(el, text, kind) {
    el.className = 'message';
    el.textContent = text || '';
    if (text) { el.className = 'message show ' + (kind || 'info'); }
  }

  function plural(n) { return n === 1 ? '' : 's'; }

  function showPanel(name) {
    els.tablesPanel.hidden = name !== 'tables';
    els.newPanel.hidden = name !== 'new';
    document.body.classList.toggle('in-subpage', name === 'tables' || name === 'new');
    document.getElementById('btn-tables').setAttribute('aria-expanded', String(name === 'tables'));
    document.getElementById('btn-new-table').setAttribute('aria-expanded', String(name === 'new'));
  }

  function scrollToPanel(el) {
    if (el.scrollIntoView) { el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  }

  function goDashboard() {
    showPanel(null);
    if (savedQuery !== null) {
      if (!els.sql.value.trim()) { els.sql.value = savedQuery; }
      savedQuery = null;
      syncKind();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    els.sql.focus();
  }

  /* ---------------- query kind chip ---------------- */

  function syncKind() {
    var match = /^\s*([A-Za-z_]+)/.exec(els.sql.value);
    var word = match ? match[1].toUpperCase() : '';
    if (KINDS.indexOf(word) === -1) {
      els.kind.textContent = 'SQL';
      els.kind.className = 'query-kind';
      return;
    }
    /* WITH is a read query too, so it uses the SELECT colour. */
    els.kind.textContent = word;
    els.kind.className = 'query-kind kind-' + (word === 'WITH' ? 'select' : word.toLowerCase());
  }

  /* ---------------- result + steps ---------------- */

  function hideViz() {
    vizStop();
    els.vizPanel.hidden = true;
    els.vizTrack.innerHTML = '';
    els.vizMap.innerHTML = '';
    viz.cards = [];
    viz.flows = [];
    viz.chips = [];
    viz.links = [];
    viz.index = -1;
    els.vizStepText.textContent = 'Step 0 of 0';
    els.vizFill.style.width = '0%';
    els.vizBar.setAttribute('aria-valuenow', '0');
  }

  function clearOutput() {
    els.resultBox.innerHTML = '';
    els.resultCount.textContent = '';
    els.resultEmpty.style.display = 'block';
    els.resultFoot.hidden = true;
    hideViz();
    viz.output = null;
  }

  function showResult(columns, rows, countText) {
    els.resultEmpty.style.display = rows.length ? 'none' : 'block';
    els.resultEmpty.textContent = 'The query ran and returned no rows.';
    els.resultBox.innerHTML = rows.length ? tableHTML(columns, rows, '') : '';
    els.resultCount.textContent = countText;
  }

  function miniTable(columns, rows) {
    var head = '<tr>' + columns.map(function (name) {
      return '<th>' + escapeHTML(name) + '</th>';
    }).join('') + '</tr>';
    var body = rows.map(function (row) {
      return '<tr>' + row.map(function (value) {
        return '<td>' + cellHTML(value) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    return '<div class="table-wrap xsmall"><table class="rows-table"><thead>' + head +
      '</thead><tbody>' + body + '</tbody></table></div>';
  }

  /* ---------------- query visualizer ---------------- */

  /* 1x gives one step every 1.6 seconds. */
  var SPEEDS = { '0.5': 3200, '1': 1600, '2': 800, '4': 400 };

  /* The colour that marks each kind of step. */
  var CATS = {
    'FROM': 'source', 'WHERE': 'filter', 'GROUP BY': 'group', 'HAVING': 'filter',
    'SELECT': 'output', 'DISTINCT': 'filter', 'ORDER BY': 'sort', 'LIMIT': 'limit',
    'UNION': 'output'
  };

  /* Each operation of engine.js gets a name, an icon and a short reason. */
  var OP_INFO = {
    'FROM': {
      name: 'Scan table', icon: 'scan',
      why: 'SQL must read the table first, so it has some rows to work with.'
    },
    'WHERE': {
      name: 'Filter rows', icon: 'filter',
      why: 'Only the rows that pass the test may go to the next step.'
    },
    'GROUP BY': {
      name: 'Group rows', icon: 'group',
      why: 'Rows with the same value must meet before they can be counted.'
    },
    'HAVING': {
      name: 'Filter groups', icon: 'havings',
      why: 'A group can be tested only after the groups are made.'
    },
    'SELECT': {
      name: 'Build output', icon: 'select',
      why: 'The output columns are made after the rows are ready.'
    },
    'DISTINCT': {
      name: 'Remove duplicates', icon: 'distinct',
      why: 'A copy of a row can be seen only in the finished rows.'
    },
    'ORDER BY': {
      name: 'Sort rows', icon: 'sort',
      why: 'Sorting needs the final rows, so it runs near the end.'
    },
    'LIMIT': {
      name: 'Limit rows', icon: 'limit',
      why: 'The cut comes after the sort, so you get the right rows.'
    },
    'UNION': {
      name: 'Combine results', icon: 'select',
      why: 'The two SELECT results are joined into one list.'
    }
  };

  var ICONS = {
    scan: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    filter: '<path d="M4 5h16l-6 7v6l-4 2v-8z"/>',
    group: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4z"/>',
    havings: '<path d="M4 5h16l-6 7v5l-4 2v-7z"/><path d="M17 17l2 2 3-3"/>',
    select: '<path d="M4 6h16M4 12h10M4 18h7"/><path d="M16 15l2 2 4-4"/>',
    distinct: '<path d="M8 8h12v12H8z"/><path d="M4 16V4h12"/>',
    sort: '<path d="M7 4v16M4 17l3 3 3-3"/><path d="M17 20V4M14 7l3-3 3 3"/>',
    limit: '<path d="M19 4v16"/><path d="M4 12h11M11 8l4 4-4 4"/>'
  };

  function iconSVG(name) {
    return '<svg class="viz-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.scan) + '</svg>';
  }

  /* Show the whole table at a step, so the user sees rows and columns change. */
  function exampleTable(columns, rows) {
    if (!rows || !rows.length) { return '<p class="viz-none">No rows here.</p>'; }
    var shown = rows.slice(0, 8);
    var html = miniTable(columns, shown);
    if (rows.length > 8) {
      html += '<p class="viz-none">... and ' + (rows.length - 8) + ' more row' + plural(rows.length - 8) + '</p>';
    }
    return html;
  }

  function vizCardHTML(step, index, total, prev, maxCount) {
    var info = OP_INFO[step.key] || { name: step.key, icon: 'scan', why: '' };
    var width = maxCount > 0 ? Math.max(6, Math.round((step.count / maxCount) * 100)) : 0;

    var flow = prev
      ? escapeHTML(prev.countLabel) + ' &rarr; <b>' + escapeHTML(info.name) + '</b> &rarr; ' + escapeHTML(step.countLabel)
      : '<b>' + escapeHTML(info.name) + '</b> &rarr; ' + escapeHTML(step.countLabel);

    var delta = '';
    if (prev && typeof prev.count === 'number' && typeof step.count === 'number' && prev.count !== step.count) {
      var diff = step.count - prev.count;
      delta = '<span class="viz-delta ' + (diff < 0 ? 'down' : 'up') + '">' +
        (diff > 0 ? '+' : '') + diff + '</span>';
    }

    return '<article class="viz-card" data-step="' + index + '" data-cat="' +
      (CATS[step.key] || 'source') + '">' +
      '<div class="viz-card-top">' +
        '<span class="viz-badge">' + iconSVG(info.icon) + '</span>' +
        '<span class="viz-op">' + escapeHTML(info.name) + '</span>' +
        '<span class="viz-of">' + (index + 1) + '/' + total + '</span>' +
      '</div>' +
      '<p class="viz-flow-text">' + flow + ' ' + delta + '</p>' +
      '<div class="viz-rowbar" aria-hidden="true"><span style="width: ' + width + '%"></span></div>' +
      '<h4>' + escapeHTML(step.title) + '</h4>' +
      '<dl class="viz-facts">' +
        '<dt>What happened?</dt>' +
        '<dd>' + escapeHTML(step.explain) + '</dd>' +
        '<dt>Why?</dt>' +
        '<dd>' + escapeHTML(info.why) + '</dd>' +
      '</dl>' +
      '<div class="viz-example">' +
        (prev ?
          '<div class="viz-example-row">' +
            '<span class="viz-mini-label">Table before: ' + prev.rows.length + ' row' + plural(prev.rows.length) +
            ', ' + prev.columns.length + ' column' + plural(prev.columns.length) + '</span>' +
            exampleTable(prev.columns, prev.rows) +
          '</div>' : '') +
        '<div class="viz-example-row">' +
          '<span class="viz-mini-label">' + (prev ? 'Table after' : 'Table') + ': ' + step.rows.length + ' row' + plural(step.rows.length) +
          ', ' + step.columns.length + ' column' + plural(step.columns.length) + '</span>' +
          exampleTable(step.columns, step.rows) +
        '</div>' +
      '</div>' +
      '</article>';
  }

  function stepInfo(step) {
    return OP_INFO[step.key] || { name: step.key, icon: 'scan', why: '' };
  }

  function buildViz(output, sql) {
    var prev = null;
    var parts = [];
    var map = [];
    var maxCount = 1;

    output.steps.forEach(function (step) {
      if (typeof step.count === 'number' && step.count > maxCount) { maxCount = step.count; }
    });

    output.steps.forEach(function (step, index) {
      var info = stepInfo(step);
      if (index > 0) {
        parts.push('<div class="viz-flow" aria-hidden="true"><span></span><span></span><span></span></div>');
        map.push('<span class="viz-link" aria-hidden="true">&#8594;</span>');
      }
      parts.push(vizCardHTML(step, index, output.steps.length, prev, maxCount));
      var cte = /^WITH ([A-Za-z0-9_]+) · /.exec(step.title);
      map.push('<button type="button" class="viz-chip" data-chip="' + index + '" data-cat="' +
        (CATS[step.key] || 'source') + '">' +
        '<span class="viz-chip-top"><span class="viz-chip-icon">' + iconSVG(info.icon) + '</span>' +
        '<span class="viz-chip-num">' + (index + 1) + '.</span>' +
        '<span class="viz-chip-key">' + escapeHTML(cte ? cte[1] : step.key) + '</span></span>' +
        '<span class="viz-chip-detail">' +
        escapeHTML(cte ? step.key + ' · ' + step.countLabel : step.countLabel) + '</span></button>');
      prev = step;
    });

    els.vizMap.innerHTML = map.join('');
    els.vizTrack.innerHTML = parts.join('');
    els.vizSub.textContent = output.steps.length + ' step' + plural(output.steps.length) +
      ' in this order. The database reads the table first.';
    viz.cards = Array.prototype.slice.call(els.vizTrack.querySelectorAll('.viz-card'));
    viz.flows = Array.prototype.slice.call(els.vizTrack.querySelectorAll('.viz-flow'));
    viz.chips = Array.prototype.slice.call(els.vizMap.querySelectorAll('.viz-chip'));
    viz.links = Array.prototype.slice.call(els.vizMap.querySelectorAll('.viz-link'));

    /* Show one step at a time, so the table change is easy to read. */
    void els.vizTrack.offsetWidth;

    viz.index = -1;
    viz.sql = sql || '';
    viz.output = output;
  }

  function onChipClick(event) {
    var chip = event.target.closest('[data-chip]');
    if (!chip) { return; }
    vizStop();
    vizShow(Number(chip.getAttribute('data-chip')));
  }

  function openViz() {
    if (!viz.cards.length && viz.output) { buildViz(viz.output, viz.sql); }
    if (!viz.cards.length) { return; }
    els.vizPanel.hidden = false;
    vizStop();
    vizShow(0);
    scrollToPanel(els.vizPanel);
  }

  function vizShow(index) {
    var last = viz.cards.length - 1;
    if (!viz.cards.length) { return; }
    index = Math.max(0, Math.min(index, last));
    viz.index = index;

    viz.cards.forEach(function (card, i) {
      card.classList.toggle('is-active', i === index);
      card.classList.toggle('is-done', i < index);
      card.classList.toggle('is-revealed', i === index);
    });
    viz.flows.forEach(function (flow, i) {
      flow.classList.toggle('on', i < index);
    });
    viz.chips.forEach(function (chip, i) {
      chip.classList.toggle('is-active', i === index);
      chip.classList.toggle('is-done', i < index);
    });
    viz.links.forEach(function (link, i) {
      link.classList.toggle('on', i < index);
    });

    var chip = viz.chips[index];
    if (chip && chip.scrollIntoView) {
      var chipBox = chip.getBoundingClientRect();
      var mapBox = els.vizMap.getBoundingClientRect();
      if (chipBox.left < mapBox.left || chipBox.right > mapBox.right) {
        chip.scrollIntoView({ block: 'nearest', inline: 'center' });
      }
    }

    var total = viz.cards.length;
    els.vizStepText.textContent = 'Step ' + (index + 1) + ' of ' + total;
    var percent = Math.round(((index + 1) / total) * 100);
    els.vizFill.style.width = percent + '%';
    els.vizBar.setAttribute('aria-valuenow', String(percent));

    var card = viz.cards[index];
    if (!card) { return; }

    if (window.matchMedia && window.matchMedia('(max-width: 760px)').matches) {
      /* On a phone the cards stack, so the page moves to the active card. */
      if (card.scrollIntoView) { card.scrollIntoView({ block: 'start' }); }
    } else if (els.vizTrack.scrollTo) {
      var left = card.offsetLeft - (els.vizTrack.clientWidth - card.offsetWidth) / 2;
      els.vizTrack.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    }
  }

  function vizPlay() {
    if (!viz.cards.length) { return; }
    viz.playing = true;
    els.vizPlay.textContent = 'Pause';
    vizSchedule();
  }

  function vizSchedule() {
    window.clearTimeout(viz.timer);
    viz.timer = window.setTimeout(function () {
      if (!viz.playing) { return; }
      if (viz.index >= viz.cards.length - 1) { vizStop(); return; }
      vizShow(viz.index + 1);
      vizSchedule();
    }, SPEEDS[viz.speed] || SPEEDS['1']);
  }

  function vizStop() {
    window.clearTimeout(viz.timer);
    viz.timer = null;
    viz.playing = false;
    if (els.vizPlay) { els.vizPlay.textContent = 'Play'; }
  }

  function toggleVizPlay() {
    if (viz.playing) { vizStop(); return; }
    if (viz.index >= viz.cards.length - 1) { vizShow(0); }
    vizPlay();
  }

  function vizReplay() {
    vizStop();
    vizShow(0);
  }

  /* ---------------- run a query ---------------- */

  function runQuery() {
    var sql = els.sql.value.trim();
    syncKind();

    /* A query always shows its result on the dashboard, not on a sub-page. */
    if (document.body.classList.contains('in-subpage')) {
      savedQuery = null;
      showPanel(null);
    }

    if (!sql) {
      clearOutput();
      setMessage(els.message, 'Write a query first. For example: SELECT * FROM students;', 'bad');
      els.sql.focus();
      return;
    }

    var word = (/^\s*([A-Za-z_]+)/.exec(sql) || ['', ''])[1].toUpperCase();

    if (KINDS.indexOf(word) === -1) {
      clearOutput();
      setMessage(els.message, 'This page runs SELECT, WITH, CREATE TABLE, INSERT, UPDATE and DELETE. Check the first word of the query.', 'bad');
      return;
    }

    if (word === 'SELECT' || word === 'WITH') {
      runSelect(sql);
    } else {
      runChange(word, sql);
    }
  }

  function runSelect(sql) {
    try {
      /* WITH parts, window functions and DATE_TRUNC go through the extra layer. */
      var output = ADV ? ADV.run(sql, SQL) : SQL.run(sql);
      var rows = output.result.rows;

      els.resultEmpty.style.display = rows.length ? 'none' : 'block';
      els.resultEmpty.textContent = rows.length ? '' : 'The query ran and returned no rows.';
      els.resultBox.innerHTML = rows.length ? tableHTML(output.result.columns, rows, '') : '';
      els.resultCount.textContent = rows.length + ' row' + plural(rows.length);
      els.resultBox.classList.remove('fresh');
      void els.resultBox.offsetWidth;
      els.resultBox.classList.add('fresh');
      setMessage(els.message, '', 'info');

      hideViz();
      if (output.steps.length) {
        buildViz(output, sql);
        els.resultFoot.hidden = false;
      } else {
        els.resultFoot.hidden = true;
      }
    } catch (error) {
      clearOutput();
      setMessage(els.message, error && error.message ? error.message : 'The query did not run. Check the SQL and try again.', 'bad');
    }
  }

  function runChange(word, sql) {
    try {
      var text = sql.replace(/;\s*$/, '');
      var report;

      if (word === 'CREATE') { report = createTableByQuery(text); }
      else if (word === 'INSERT') { report = insertByQuery(text); }
      else if (word === 'UPDATE') { report = updateByQuery(text); }
      else { report = deleteByQuery(text); }

      hideViz();
      els.resultFoot.hidden = true;
      showResult(report.columns, report.rows, report.countText);
      els.resultBox.classList.remove('fresh');
      void els.resultBox.offsetWidth;
      els.resultBox.classList.add('fresh');
      setMessage(els.message, report.message, 'info');
    } catch (error) {
      clearOutput();
      setMessage(els.message, error && error.message ? error.message : 'The query did not run. Check the SQL and try again.', 'bad');
    }
  }

  function clearAll() {
    els.sql.value = '';
    clearOutput();
    els.resultEmpty.textContent = 'Write a query and press Run query.';
    setMessage(els.message, '');
    syncKind();
    els.sql.focus();
  }

  function insertTableName(name) {
    var area = els.sql;
    var start = typeof area.selectionStart === 'number' ? area.selectionStart : area.value.length;
    var end = typeof area.selectionEnd === 'number' ? area.selectionEnd : area.value.length;
    var before = area.value.slice(0, start);
    var after = area.value.slice(end);
    var needsSpaceBefore = before.length > 0 && !/\s$/.test(before);
    var needsSpaceAfter = after.length > 0 && !/^\s/.test(after);
    var chunk = (needsSpaceBefore ? ' ' : '') + name + (needsSpaceAfter ? ' ' : '');

    area.value = before + chunk + after;
    var pos = before.length + chunk.length;
    area.focus();
    if (area.setSelectionRange) { area.setSelectionRange(pos, pos); }
    syncKind();
  }

  /* ---------------- text helpers for statements ---------------- */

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

  function splitTopKeyword(text, word) {
    var wanted = word.toUpperCase();
    var depth = 0;
    var quote = false;
    var i = 0;

    while (i < text.length) {
      var ch = text[i];

      if (quote) {
        if (ch === "'" && text[i + 1] === "'") { i += 2; continue; }
        if (ch === "'") { quote = false; }
        i++;
        continue;
      }

      if (ch === "'") { quote = true; i++; continue; }
      if (ch === '(') { depth++; i++; continue; }
      if (ch === ')') { depth--; i++; continue; }

      if (depth === 0 && /[A-Za-z_]/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(text[i - 1]))) {
        var start = i;
        while (i < text.length && /[A-Za-z0-9_]/.test(text[i])) { i++; }
        if (text.slice(start, i).toUpperCase() === wanted) {
          return { before: text.slice(0, start).trim(), after: text.slice(i).trim() };
        }
        continue;
      }

      i++;
    }

    return null;
  }

  function literalValue(text) {
    var raw = String(text).trim();
    if (raw === '') { throw new Error('A value is missing. Write a number, some text in single quotes, or NULL.'); }
    if (/^null$/i.test(raw)) { return null; }
    if (/^'(?:[^']|'')*'$/.test(raw)) {
      return raw.slice(1, -1).replace(/''/g, "'");
    }
    if (/^-?[0-9]+(\.[0-9]+)?$/.test(raw)) { return Number(raw); }
    throw new Error('The value ' + raw + ' is not clear. Put text in single quotes, like \'Leeds\'.');
  }

  /* Turn a typed value into the value of a column type. */
  function coerceValue(value, type, label) {
    if (value === null || value === undefined) { return null; }
    if (type === 'TEXT') { return String(value); }
    var number = Number(value);
    if (value === '' || isNaN(number)) {
      throw new Error(label + ' needs a number.');
    }
    if (type === 'INTEGER' && Math.floor(number) !== number) {
      throw new Error(label + ' needs a whole number.');
    }
    return number;
  }

  function findTable(name) {
    var table = SQL.tables[String(name).toLowerCase()];
    if (!table) {
      throw new Error('There is no table called ' + name + '. Open the Tables panel to see the names.');
    }
    return table;
  }

  function checkNewTableName(name) {
    if (!name) { throw new Error('Write a table name.'); }
    if (!NAME_PATTERN.test(name)) {
      throw new Error('Use letters, numbers and underscores in the name, and start with a letter.');
    }
    if (KEYWORDS.indexOf(name.toUpperCase()) !== -1) {
      throw new Error(name + ' is a SQL word, so it cannot be a table name. Choose another name.');
    }
    if (SQL.tables[name.toLowerCase()]) {
      throw new Error('A table called ' + name.toLowerCase() + ' already exists. Choose another name.');
    }
  }

  function tableResult(table) {
    return {
      columns: table.columns.map(function (col) { return col.name; }),
      rows: table.rows
    };
  }

  /* ---------------- CREATE TABLE ---------------- */

  function mapType(word) {
    var type = String(word || 'TEXT').toUpperCase();
    if (/^(INT|BIGINT|SMALLINT|TINYINT)/.test(type)) { return 'INTEGER'; }
    if (/^(REAL|FLOAT|DOUBLE|DEC|NUM|NUMBER)/.test(type)) { return 'REAL'; }
    return 'TEXT';
  }

  function createTableByQuery(sql) {
    var match = /^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*\(([\s\S]*)\)$/i.exec(sql);

    if (!match) {
      throw new Error('Write the table like this: CREATE TABLE notes (id INTEGER, body TEXT);');
    }

    var name = match[1].toLowerCase();
    checkNewTableName(name);

    var defs = splitTop(match[2], ',');
    if (!defs.length) {
      throw new Error('Give the table at least one column, like CREATE TABLE notes (id INTEGER);');
    }

    var columns = [];
    var seen = {};

    defs.forEach(function (def) {
      var parts = def.split(/\s+/);
      var colName = String(parts[0] || '').toLowerCase();
      if (!colName || !NAME_PATTERN.test(colName)) {
        throw new Error('The column ' + (parts[0] || '') + ' needs a name that uses letters, numbers and underscores.');
      }
      if (seen[colName]) {
        throw new Error('There are two columns called ' + colName + '.');
      }
      seen[colName] = true;
      columns.push({ name: colName, type: mapType(parts[1]) });
    });

    var table = { name: name, columns: columns, rows: [] };
    addToEngine(table);
    myTables.push(table);
    saveUserTables();

    return {
      columns: ['column', 'type'],
      rows: columns.map(function (col) { return [col.name, col.type]; }),
      countText: columns.length + ' column' + plural(columns.length),
      message: 'Table ' + name + ' is ready with ' + columns.length + ' column' + plural(columns.length) +
        '. Add rows with: INSERT INTO ' + name + ' VALUES (...);'
    };
  }

  /* ---------------- INSERT ---------------- */

  function readTuples(text) {
    var out = [];
    var i = 0;

    while (i < text.length) {
      while (i < text.length && /[\s,]/.test(text[i])) { i++; }
      if (i >= text.length) { break; }
      if (text[i] !== '(') {
        throw new Error('Put each row in brackets after VALUES, like VALUES (1, \'Ada\'), (2, \'Ben\').');
      }

      var start = i;
      var depth = 0;
      var quote = false;
      var closed = false;

      while (i < text.length) {
        var ch = text[i];
        if (quote) {
          if (ch === "'" && text[i + 1] === "'") { i += 2; continue; }
          if (ch === "'") { quote = false; }
          i++;
          continue;
        }
        if (ch === "'") { quote = true; i++; continue; }
        if (ch === '(') { depth++; i++; continue; }
        if (ch === ')') {
          depth--;
          if (depth === 0) { out.push(text.slice(start + 1, i)); i++; closed = true; break; }
        }
        i++;
      }

      if (!closed) { throw new Error('A row after VALUES has no closing bracket.'); }
    }

    if (!out.length) { throw new Error('Write the values after VALUES, like VALUES (1, \'Ada\').'); }
    return out;
  }

  function insertByQuery(sql) {
    var match = /^INSERT\s+INTO\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?:\(([\s\S]*?)\))?\s*VALUES\s*([\s\S]*)$/i.exec(sql);

    if (!match) {
      throw new Error('Write it like this: INSERT INTO notes (id, body) VALUES (1, \'First note\');');
    }

    var table = findTable(match[1]);
    var order;
    var labels;

    if (match[2] !== undefined) {
      labels = splitTop(match[2], ',');
      order = labels.map(function (label) {
        var lower = label.toLowerCase();
        var index = -1;
        table.columns.forEach(function (col, position) {
          if (col.name.toLowerCase() === lower) { index = position; }
        });
        if (index === -1) {
          throw new Error('There is no column called ' + label + ' in ' + table.name + '.');
        }
        return index;
      });
    } else {
      order = table.columns.map(function (col, index) { return index; });
      labels = table.columns.map(function (col) { return col.name; });
    }

    var added = readTuples(match[3]).map(function (tuple, rowIndex) {
      var values = splitTop(tuple, ',');
      if (values.length !== order.length) {
        throw new Error('Row ' + (rowIndex + 1) + ' has ' + values.length + ' value' + plural(values.length) +
          ' but the table needs ' + order.length + ' (' + labels.join(', ') + ').');
      }

      var row = table.columns.map(function () { return null; });

      values.forEach(function (text, position) {
        var index = order[position];
        var col = table.columns[index];
        row[index] = coerceValue(literalValue(text), col.type, 'Column ' + col.name);
      });

      return row;
    });

    added.forEach(function (row) { table.rows.push(row); });
    rememberIfMine(table.name);

    return {
      columns: table.columns.map(function (col) { return col.name; }),
      rows: added,
      countText: added.length + ' row' + plural(added.length) + ' added',
      message: 'Added ' + added.length + ' row' + plural(added.length) + ' to ' + table.name + '. It now has ' +
        table.rows.length + ' row' + plural(table.rows.length) + '.' + extraNote(table.name)
    };
  }

  function extraNote(name) {
    return isMine(name) ? '' : ' Reload the page to go back to the first data of this table.';
  }

  /* ---------------- WHERE part ---------------- */

  function conditionTokens(text) {
    var tokens = [];
    var i = 0;

    while (i < text.length) {
      var ch = text[i];

      if (/\s/.test(ch)) { i++; continue; }

      if (ch === "'") {
        var textValue = '';
        var closed = false;
        i++;
        while (i < text.length) {
          if (text[i] === "'" && text[i + 1] === "'") { textValue += "'"; i += 2; continue; }
          if (text[i] === "'") { i++; closed = true; break; }
          textValue += text[i];
          i++;
        }
        if (!closed) { throw new Error('A text value has no closing quote in the WHERE part.'); }
        tokens.push({ kind: 'value', value: textValue });
        continue;
      }

      if (/[0-9]/.test(ch) || (ch === '-' && /[0-9]/.test(text[i + 1] || ''))) {
        var start = i;
        if (text[i] === '-') { i++; }
        while (/[0-9]/.test(text[i] || '')) { i++; }
        if (text[i] === '.' && /[0-9]/.test(text[i + 1] || '')) {
          i++;
          while (/[0-9]/.test(text[i] || '')) { i++; }
        }
        tokens.push({ kind: 'value', value: Number(text.slice(start, i)) });
        continue;
      }

      if (/[A-Za-z_]/.test(ch)) {
        var wordStart = i;
        while (/[A-Za-z0-9_]/.test(text[i] || '')) { i++; }
        var word = text.slice(wordStart, i);
        tokens.push({ kind: 'word', value: word, upper: word.toUpperCase() });
        continue;
      }

      var two = text.substr(i, 2);
      if (two === '<=' || two === '>=' || two === '<>' || two === '!=') {
        tokens.push({ kind: 'op', value: two === '!=' ? '<>' : two });
        i += 2;
        continue;
      }

      if ('=<>'.indexOf(ch) !== -1) { tokens.push({ kind: 'op', value: ch }); i++; continue; }
      if ('(),.'.indexOf(ch) !== -1) { tokens.push({ kind: 'punct', value: ch }); i++; continue; }

      throw new Error('The part "' + ch + '" is not clear in the WHERE part.');
    }

    tokens.push({ kind: 'end' });
    return tokens;
  }

  function likeMatches(value, pattern) {
    if (value === null || pattern === null) { return false; }
    var source = '^';
    var text = String(pattern);
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (ch === '%') { source += '.*'; }
      else if (ch === '_') { source += '.'; }
      else { source += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    }
    source += '$';
    return new RegExp(source, 'i').test(String(value));
  }

  function sameValue(a, b) {
    if (a === null || b === null) { return false; }
    if (typeof a === 'number' && typeof b === 'number') { return Math.abs(a - b) < 1e-9; }
    if (typeof a === 'number' || typeof b === 'number') {
      var na = Number(a);
      var nb = Number(b);
      if (!isNaN(na) && !isNaN(nb)) { return Math.abs(na - nb) < 1e-9; }
    }
    return String(a).toLowerCase() === String(b).toLowerCase();
  }

  function orderValues(a, b) {
    if (typeof a === 'number' && typeof b === 'number') { return a - b; }
    if (typeof a === 'number' || typeof b === 'number') {
      var na = Number(a);
      var nb = Number(b);
      if (!isNaN(na) && !isNaN(nb)) { return na - nb; }
    }
    var sa = String(a).toLowerCase();
    var sb = String(b).toLowerCase();
    if (sa < sb) { return -1; }
    if (sa > sb) { return 1; }
    return 0;
  }

  /* Build a test for one row from a WHERE part. */
  function makeFilter(text, table) {
    var tokens = conditionTokens(text);
    var pos = 0;

    function peek(offset) { return tokens[Math.min(pos + (offset || 0), tokens.length - 1)]; }
    function next() { var tok = peek(); if (tok.kind !== 'end') { pos++; } return tok; }
    function isWord(word, offset) {
      var tok = peek(offset);
      return tok.kind === 'word' && tok.upper === word;
    }
    function isPunct(ch, offset) {
      var tok = peek(offset);
      return tok.kind === 'punct' && tok.value === ch;
    }

    function columnIndex(name) {
      var lower = String(name).toLowerCase();
      var index = -1;
      table.columns.forEach(function (col, position) {
        if (col.name.toLowerCase() === lower) { index = position; }
      });
      if (index === -1) {
        throw new Error('There is no column called ' + name + ' in ' + table.name + '.');
      }
      return index;
    }

    function parseValue() {
      var tok = peek();
      if (tok.kind === 'value') { next(); return { literal: true, value: tok.value }; }
      if (tok.kind === 'word') {
        if (tok.upper === 'NULL') { next(); return { literal: true, value: null }; }
        next();
        var name = tok.value;
        if (isPunct('.')) {
          next();
          var col = next();
          if (col.kind !== 'word') { throw new Error('After a dot, write a column name.'); }
          name = col.value;
        }
        return { literal: false, index: columnIndex(name) };
      }
      throw new Error('A value is missing in the WHERE part.');
    }

    function readValue(getter) {
      return function (row) {
        var parsed = getter;
        return parsed.literal ? parsed.value : row[parsed.index];
      };
    }

    function parseOr() {
      var left = parseAnd();
      while (isWord('OR')) {
        next();
        (function (a, b) {
          left = function (row) { return a(row) || b(row); };
        })(left, parseAnd());
      }
      return left;
    }

    function parseAnd() {
      var left = parseNot();
      while (isWord('AND')) {
        next();
        (function (a, b) {
          left = function (row) { return a(row) && b(row); };
        })(left, parseNot());
      }
      return left;
    }

    function parseNot() {
      if (isWord('NOT')) {
        next();
        var inner = parseNot();
        return function (row) { return !inner(row); };
      }
      return parseComparison();
    }

    function parseComparison() {
      if (isPunct('(')) {
        next();
        var inner = parseOr();
        if (!isPunct(')')) { throw new Error('A bracket in the WHERE part is not closed.'); }
        next();
        return inner;
      }

      var getLeft = readValue(parseValue());

      if (isWord('IS')) {
        next();
        var negated = false;
        if (isWord('NOT')) { next(); negated = true; }
        if (!isWord('NULL')) { throw new Error('After IS, write NULL, like email IS NULL.'); }
        next();
        return function (row) {
          var value = getLeft(row);
          var isNull = value === null || value === undefined;
          return negated ? !isNull : isNull;
        };
      }

      if (isWord('IN') || (isWord('NOT', 0) && isWord('IN', 1))) {
        var notIn = false;
        if (isWord('NOT')) { next(); notIn = true; }
        next();
        if (!isPunct('(')) { throw new Error('After IN, write the values in brackets, like IN (1, 2, 3).'); }
        next();
        var choices = [];
        if (!isPunct(')')) {
          choices.push(readValue(parseValue()));
          while (isPunct(',')) { next(); choices.push(readValue(parseValue())); }
        }
        if (!isPunct(')')) { throw new Error('The list after IN needs a closing bracket.'); }
        next();

        return function (row) {
          var value = getLeft(row);
          if (value === null || value === undefined) { return false; }
          var hit = choices.some(function (read) { return sameValue(value, read(row)); });
          return notIn ? !hit : hit;
        };
      }

      if (isWord('LIKE') || (isWord('NOT', 0) && isWord('LIKE', 1))) {
        var notLike = false;
        if (isWord('NOT')) { next(); notLike = true; }
        next();
        var getLike = readValue(parseValue());
        return function (row) {
          var hit = likeMatches(getLeft(row), getLike(row));
          return notLike ? !hit : hit;
        };
      }

      if (isPunct('=') || peek().kind === 'op') {
        var op = next().value;
        var getRight = readValue(parseValue());

        return function (row) {
          var a = getLeft(row);
          var b = getRight(row);
          if (a === null || b === null) { return false; }
          if (op === '=') { return sameValue(a, b); }
          if (op === '<>') { return !sameValue(a, b); }
          if (op === '<') { return orderValues(a, b) < 0; }
          if (op === '>') { return orderValues(a, b) > 0; }
          if (op === '<=') { return orderValues(a, b) <= 0; }
          return orderValues(a, b) >= 0;
        };
      }

      throw new Error('This part of WHERE is not complete. Write a comparison like id = 1.');
    }

    var test = parseOr();
    if (peek().kind !== 'end') {
      throw new Error('The WHERE part is not complete. Check the words and the operators.');
    }
    return test;
  }

  /* ---------------- UPDATE ---------------- */

  function updateByQuery(sql) {
    var match = /^UPDATE\s+([A-Za-z_][A-Za-z0-9_]*)\s+SET\s+([\s\S]+)$/i.exec(sql);
    if (!match) {
      throw new Error('Write it like this: UPDATE notes SET body = \'New text\' WHERE id = 1;');
    }

    var table = findTable(match[1]);
    var wherePart = splitTopKeyword(match[2], 'WHERE');
    var setPart = wherePart ? wherePart.before : match[2];
    var where = wherePart ? wherePart.after : null;

    var changes = splitTop(setPart, ',').map(function (piece) {
      var parts = piece.split('=');
      if (parts.length < 2) { throw new Error('Write the change like SET city = \'Leeds\'.'); }
      var colName = parts[0].trim().replace(/^['"]|['"]$/g, '');
      var index = -1;
      table.columns.forEach(function (col, position) {
        if (col.name.toLowerCase() === colName.toLowerCase()) { index = position; }
      });
      if (index === -1) { throw new Error('There is no column called ' + colName + ' in ' + table.name + '.'); }

      var raw = parts.slice(1).join('=').trim();
      var value = coerceValue(literalValue(raw), table.columns[index].type, 'Column ' + table.columns[index].name);
      return { index: index, value: value };
    });

    if (!changes.length) { throw new Error('Write at least one column to change.'); }

    var test = where ? makeFilter(where, table) : function () { return true; };
    var changed = 0;

    table.rows.forEach(function (row) {
      if (!test(row)) { return; }
      changes.forEach(function (change) { row[change.index] = change.value; });
      changed++;
    });

    rememberIfMine(table.name);

    return {
      columns: table.columns.map(function (col) { return col.name; }),
      rows: table.rows,
      countText: table.rows.length + ' row' + plural(table.rows.length),
      message: changed === 0
        ? 'No row matched the WHERE part, so nothing changed in ' + table.name + '.'
        : 'Changed ' + changed + ' row' + plural(changed) + ' in ' + table.name + '.' + extraNote(table.name)
    };
  }

  /* ---------------- DELETE ---------------- */

  function deleteByQuery(sql) {
    var from = /^DELETE\s+FROM\s+([A-Za-z_][A-Za-z0-9_]*)\s*([\s\S]*)$/i.exec(sql);
    if (!from) { throw new Error('Write it like this: DELETE FROM notes WHERE id = 1;'); }

    var table = findTable(from[1]);
    var parts = splitTopKeyword(from[2], 'WHERE');
    var where = parts ? parts.after : null;
    var test = where ? makeFilter(where, table) : function () { return true; };

    var before = table.rows.length;
    table.rows = table.rows.filter(function (row) { return !test(row); });
    var removed = before - table.rows.length;

    rememberIfMine(table.name);

    return {
      columns: table.columns.map(function (col) { return col.name; }),
      rows: table.rows,
      countText: table.rows.length + ' row' + plural(table.rows.length),
      message: removed === 0
        ? 'No row matched the WHERE part, so nothing left ' + table.name + '.'
        : 'Deleted ' + removed + ' row' + plural(removed) + ' from ' + table.name + '. ' +
          table.rows.length + ' row' + plural(table.rows.length) + ' left.' + extraNote(table.name)
    };
  }

  /* ---------------- tables panel ---------------- */

  function openTables() {
    renderTables();
    showPanel('tables');
    scrollToPanel(els.tablesPanel);
  }

  function tableNames() {
    return Object.keys(SQL.tables);
  }

  function renderTables() {
    els.tablesList.innerHTML = tableNames().map(function (name) {
      var table = SQL.tables[name];
      var mine = isMine(name);
      var cols = table.columns.map(function (col) {
        return escapeHTML(col.name) + ' <span class="col-type">' + escapeHTML(col.type) + '</span>';
      }).join(' &middot; ');

      return '<article class="table-card">' +
        '<div class="table-card-head">' +
        '<div class="table-card-id">' +
        '<h3>' + escapeHTML(name) + '</h3>' +
        '<span class="tag' + (mine ? ' own' : '') + '">' + (mine ? 'Your table' : 'Ready table') + '</span>' +
        '<span class="row-count">' + table.rows.length + ' rows</span>' +
        '</div>' +
        '<div class="table-card-actions">' +
        '<button type="button" class="btn small" data-insert="' + escapeHTML(name) + '">Use in query</button>' +
        (mine ? '<button type="button" class="btn small danger" data-drop="' + escapeHTML(name) + '">Delete</button>' : '') +
        '</div>' +
        '</div>' +
        '<p class="table-cols">' + cols + '</p>' +
        (table.rows.length ? tableHTML(table.columns.map(function (col) { return col.name; }), table.rows) :
          '<p class="empty-note">This table has no rows yet. Add rows with INSERT INTO ' + escapeHTML(name) + ' VALUES (...);</p>') +
        '</article>';
    }).join('');
  }

  function onTablesClick(event) {
    var use = event.target.closest('[data-insert]');
    if (use) {
      goDashboard();
      insertTableName(use.getAttribute('data-insert'));
      return;
    }

    var drop = event.target.closest('[data-drop]');
    if (!drop) { return; }
    var name = drop.getAttribute('data-drop');
    if (!isMine(name)) { return; }

    delete SQL.tables[name];
    myTables = myTables.filter(function (table) { return table.name !== name; });
    saveUserTables();
    renderTables();
  }

  /* ---------------- new table panel ---------------- */

  function openNewTable() {
    /* This page starts clean: the old query and the old result stay on the dashboard. */
    if (els.sql.value.trim()) { savedQuery = els.sql.value; }
    els.sql.value = '';
    syncKind();

    draft = {
      columns: [{ name: 'id', type: 'INTEGER' }, { name: 'name', type: 'TEXT' }],
      rows: [[null, null], [null, null], [null, null]]
    };
    els.name.value = '';
    setMessage(els.formMessage, '');
    renderForm();
    showPanel('new');
    scrollToPanel(els.newPanel);
    els.name.focus();
  }

  function renderForm() {
    els.columnRows.innerHTML = draft.columns.map(function (col, index) {
      return '<tr>' +
        '<td><input type="text" class="cell-input" data-col-name="' + index + '" value="' + escapeHTML(col.name) + '"' +
        ' autocomplete="off" spellcheck="false" placeholder="column"></td>' +
        '<td>' +
        '<select class="cell-select" data-col-type="' + index + '">' +
        ['INTEGER', 'REAL', 'TEXT'].map(function (type) {
          return '<option value="' + type + '"' + (col.type === type ? ' selected' : '') + '>' + type + '</option>';
        }).join('') +
        '</select>' +
        '</td>' +
        '<td><button type="button" class="btn small" data-col-remove="' + index + '"' +
        (draft.columns.length < 2 ? ' disabled' : '') + '>Remove</button></td>' +
        '</tr>';
    }).join('');

    renderRowGrid();
  }

  function renderRowGrid() {
    els.rowHead.innerHTML = draft.columns.map(function (col) {
      return '<th>' + escapeHTML(col.name || 'column') + '</th>';
    }).join('') + '<th></th>';

    els.dataRows.innerHTML = draft.rows.map(function (row, r) {
      return '<tr>' + draft.columns.map(function (col, c) {
        return '<td><input type="text" class="cell-input" data-row="' + r + '" data-col="' + c + '" value="' +
          escapeHTML(row[c] === null || row[c] === undefined ? '' : row[c]) + '"' +
          ' autocomplete="off" spellcheck="false" placeholder="' + (col.type === 'TEXT' ? 'text' : 'number') + '"></td>';
      }).join('') +
        '<td><button type="button" class="btn small" data-row-remove="' + r + '">Remove</button></td>' +
        '</tr>';
    }).join('');
  }

  function syncColumns() {
    Array.prototype.forEach.call(els.columnRows.querySelectorAll('[data-col-name]'), function (input) {
      var index = Number(input.getAttribute('data-col-name'));
      draft.columns[index].name = input.value.trim();
    });
    Array.prototype.forEach.call(els.columnRows.querySelectorAll('[data-col-type]'), function (select) {
      var index = Number(select.getAttribute('data-col-type'));
      draft.columns[index].type = select.value;
    });
    els.rowHead.innerHTML = draft.columns.map(function (col) {
      return '<th>' + escapeHTML(col.name || 'column') + '</th>';
    }).join('') + '<th></th>';
  }

  function syncRows() {
    Array.prototype.forEach.call(els.dataRows.querySelectorAll('[data-row]'), function (input) {
      var r = Number(input.getAttribute('data-row'));
      var c = Number(input.getAttribute('data-col'));
      if (!draft.rows[r]) { draft.rows[r] = []; }
      draft.rows[r][c] = input.value;
    });
  }

  function addColumn() {
    syncRows();
    syncColumns();
    draft.columns.push({ name: 'col' + (draft.columns.length + 1), type: 'TEXT' });
    draft.rows.forEach(function (row) { row.push(null); });
    renderForm();
  }

  function onColumnClick(event) {
    var button = event.target.closest('[data-col-remove]');
    if (!button || draft.columns.length < 2) { return; }
    syncRows();
    syncColumns();
    var index = Number(button.getAttribute('data-col-remove'));
    draft.columns.splice(index, 1);
    draft.rows.forEach(function (row) { row.splice(index, 1); });
    renderForm();
  }

  function addRow() {
    syncRows();
    syncColumns();
    if (draft.rows.length >= 200) { return; }
    draft.rows.push(draft.columns.map(function () { return null; }));
    renderRowGrid();
  }

  function onRowClick(event) {
    var button = event.target.closest('[data-row-remove]');
    if (!button || draft.rows.length < 2) { return; }
    syncRows();
    var index = Number(button.getAttribute('data-row-remove'));
    draft.rows.splice(index, 1);
    renderRowGrid();
  }

  function convertValue(text, type, rowLabel, colName) {
    var raw = String(text === null || text === undefined ? '' : text).trim();
    if (raw === '') { return null; }
    if (type === 'TEXT') { return raw; }

    var num = Number(raw);
    if (isNaN(num)) {
      throw new Error('Row ' + rowLabel + ', column ' + colName + ' needs a number.');
    }
    if (type === 'INTEGER' && Math.floor(num) !== num) {
      throw new Error('Row ' + rowLabel + ', column ' + colName + ' needs a whole number.');
    }
    return num;
  }

  function createTable(event) {
    event.preventDefault();
    syncRows();
    syncColumns();

    var name = els.name.value.trim().toLowerCase();
    if (!name) {
      setMessage(els.formMessage, 'Write a table name.', 'bad');
      els.name.focus();
      return;
    }
    if (!NAME_PATTERN.test(name)) {
      setMessage(els.formMessage, 'Use letters, numbers and underscores only, and start with a letter.', 'bad');
      els.name.focus();
      return;
    }
    if (KEYWORDS.indexOf(name.toUpperCase()) !== -1 || SQL.tables[name]) {
      setMessage(els.formMessage, 'A table called ' + name + ' already exists. Choose another name.', 'bad');
      els.name.focus();
      return;
    }

    var columns = [];
    var seen = {};
    for (var i = 0; i < draft.columns.length; i++) {
      var colName = String(draft.columns[i].name || '').trim().toLowerCase();
      if (!colName) {
        setMessage(els.formMessage, 'Every column needs a name.', 'bad');
        return;
      }
      if (!NAME_PATTERN.test(colName)) {
        setMessage(els.formMessage, 'Column names use letters, numbers and underscores only.', 'bad');
        return;
      }
      if (seen[colName]) {
        setMessage(els.formMessage, 'There are two columns called ' + colName + '.', 'bad');
        return;
      }
      seen[colName] = true;
      columns.push({ name: colName, type: draft.columns[i].type || 'TEXT' });
    }

    var rows = [];
    try {
      draft.rows.forEach(function (row, index) {
        var values = columns.map(function (col, c) {
          return convertValue(row[c], col.type, index + 1, col.name);
        });
        var empty = values.every(function (value) { return value === null; });
        if (!empty) { rows.push(values); }
      });
    } catch (error) {
      setMessage(els.formMessage, error.message, 'bad');
      return;
    }

    var table = { name: name, columns: columns, rows: rows };
    addToEngine(table);
    myTables.push(table);
    saveUserTables();

    showPanel(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMessage(els.message, 'Table ' + name + ' is ready with ' + rows.length + ' row' + plural(rows.length) +
      '. Write a query on it and press Run query.', 'info');
    els.sql.focus();
  }

  window.SQLApp = { init: init };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
