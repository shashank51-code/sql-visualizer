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
  var viz = { cards: [], flows: [], chips: [], links: [], index: -1, playing: false, timer: null, speed: '1', sql: '', output: null, fromPractice: false, fromDaily: false };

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
    els.queryPanel = document.getElementById('query-panel');
    els.resultPanel = document.getElementById('result-panel');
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
    els.vizScrub = document.getElementById('viz-scrub');
    els.formatBtn = document.getElementById('btn-format');
    els.copyQueryBtn = document.getElementById('btn-copy-query');
    els.shareBtn = document.getElementById('btn-share');
    els.exportBtn = document.getElementById('btn-export-csv');
    els.csvInput = document.getElementById('csv-input');
    els.sampleSelect = document.getElementById('sample-select');
    els.historySelect = document.getElementById('history-select');
    els.copyResultBtn = document.getElementById('btn-copy-result');
    els.learnPanel = document.getElementById('learn-panel');
    els.lessonList = document.getElementById('lesson-list');
    els.lessonKicker = document.getElementById('lesson-kicker');
    els.lessonTitle = document.getElementById('lesson-title');
    els.lessonText = document.getElementById('lesson-text');
    els.lessonPoints = document.getElementById('lesson-points');
    els.lessonCode = document.getElementById('lesson-code');
    els.lessonDoneBadge = document.getElementById('lesson-done-badge');
    els.lessonWhereWrap = document.getElementById('lesson-where-wrap');
    els.lessonWhere = document.getElementById('lesson-where');
    els.lessonExampleNote = document.getElementById('lesson-example-note');
    els.lessonItems = document.getElementById('lesson-items');
    els.lessonMainExample = document.getElementById('lesson-main-example');
    els.practiceList = document.getElementById('practice-list');
    els.practiceKicker = document.getElementById('practice-kicker');
    els.practiceTitle = document.getElementById('practice-title');
    els.practiceTask = document.getElementById('practice-task');
    els.practiceDiff = document.getElementById('practice-diff');
    els.practiceHint = document.getElementById('practice-hint');
    els.practiceAnswer = document.getElementById('practice-answer');
    els.practiceMsg = document.getElementById('practice-message');
    els.practiceExpected = document.getElementById('practice-expected');
    els.practiceDoneBadge = document.getElementById('practice-done-badge');
    els.practiceTables = document.getElementById('practice-tables');
    els.practiceSource = document.getElementById('practice-source');
    els.practiceTestsMeta = document.getElementById('practice-tests-meta');
    els.practiceOutput = document.getElementById('practice-output');
    els.practiceResults = document.getElementById('practice-results');
    els.practiceTests = document.getElementById('practice-tests');
    els.practiceDetail = document.getElementById('practice-detail');
    els.practiceVizBtn = document.getElementById('btn-practice-viz');
    els.practiceSections = document.getElementById('practice-sections');
    els.learnProgressText = document.getElementById('learn-progress-text');
    els.learnProgressFill = document.getElementById('learn-progress-fill');
    els.learnProgressTrack = document.querySelector('.learn-progress-track');
    els.learnLessonsMeta = document.getElementById('learn-lessons-meta');
    els.topicList = document.getElementById('lesson-list');
    els.learnPracticeMeta = document.getElementById('learn-practice-meta');
    els.dailyTitle = document.getElementById('daily-title');
    els.dailySource = document.getElementById('daily-source');
    els.dailyTables = document.getElementById('daily-tables');
    els.dailyDate = document.getElementById('daily-date');
    els.dailyTask = document.getElementById('daily-task');
    els.dailyHint = document.getElementById('daily-hint');
    els.dailyAnswer = document.getElementById('daily-answer');
    els.dailyMsg = document.getElementById('daily-message');
    els.dailyExpected = document.getElementById('daily-expected');
    els.dailyOutput = document.getElementById('daily-output');
    els.dailyCompare = document.getElementById('daily-compare');
    els.dailyCompareDiff = document.getElementById('daily-compare-diff');
    els.dailyDoneBadge = document.getElementById('daily-done-badge');
    els.dailyNote = document.getElementById('daily-note');
    els.dailyQuote = document.getElementById('daily-quote');
    els.dailyPanel = document.getElementById('daily-panel');
    els.dailyCountdown = document.getElementById('daily-countdown');
    els.dailyTeaser = document.getElementById('daily-teaser');
    els.dailyTeaserDate = document.getElementById('daily-teaser-date');
    els.dailyTeaserState = document.getElementById('daily-teaser-state');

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
    if (els.formatBtn) { els.formatBtn.addEventListener('click', formatSQL); }
    if (els.copyQueryBtn) { els.copyQueryBtn.addEventListener('click', copyQuery); }
    if (els.shareBtn) { els.shareBtn.addEventListener('click', shareLink); }
    if (els.copyResultBtn) { els.copyResultBtn.addEventListener('click', copyResult); }
    if (els.exportBtn) { els.exportBtn.addEventListener('click', exportCSV); }
    if (els.csvInput) { els.csvInput.addEventListener('change', importCSV); }
    if (els.sampleSelect) { els.sampleSelect.addEventListener('change', loadSample); }
    if (els.historySelect) { els.historySelect.addEventListener('change', loadHistory); }
    if (els.vizScrub) {
      els.vizScrub.addEventListener('input', function () { vizStop(); vizShow(Number(els.vizScrub.value) - 1); });
    }
    if (els.learnPanel) {
      document.getElementById('btn-learn').addEventListener('click', openLearn);
      document.getElementById('btn-learn-back').addEventListener('click', goDashboard);
      var expBtn = document.getElementById('btn-export-progress');
      if (expBtn) { expBtn.addEventListener('click', exportProgress); }
      var impInput = document.getElementById('import-progress-input');
      if (impInput) { impInput.addEventListener('change', function () { var f = impInput.files && impInput.files[0]; importProgressFile(f); impInput.value = ''; }); }
      var sumBtn = document.getElementById('btn-copy-summary');
      if (sumBtn) { sumBtn.addEventListener('click', copyProgressSummary); }
      els.learnPanel.addEventListener('click', onLearnClick);
    }
    if (els.dailyPanel) {
      var dailyOpen = document.getElementById('btn-daily-open');
      if (dailyOpen) { dailyOpen.addEventListener('click', openDaily); }
      var dailyBack = document.getElementById('btn-daily-back');
      if (dailyBack) { dailyBack.addEventListener('click', goDashboard); }
      var dailyTeaserOpen = document.getElementById('btn-daily-teaser-open');
      if (dailyTeaserOpen) { dailyTeaserOpen.addEventListener('click', openDaily); }
    }
    document.addEventListener('keydown', vizKeyboard);
    loadFromHash();
    initLearn();
    initDaily();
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
    document.getElementById('btn-viz-back').addEventListener('click', closeViz);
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
    markReveals(document);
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

    var body = rows.map(function (row, ri) {
      return '<tr style="--row-delay:' + Math.min(ri, 12) * 28 + 'ms">' + row.map(function (value) {
        return '<td>' + cellHTML(value) + '</td>';
      }).join('') + '</tr>';
    }).join('');

    return '<div class="table-wrap ' + (size || 'small') + '"><table class="rows-table"><thead>' + head +
      '</thead><tbody>' + body + '</tbody></table></div>';
  }

  function setMessage(el, text, kind) {
    el.className = 'message';
    el.textContent = text || '';
    if (text) { el.className = 'message show ' + (kind || 'info'); replayAnim(el, 'msg-in'); }
  }

  function plural(n) { return n === 1 ? '' : 's'; }

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  function prefersReducedMotion() { return !!(reduceMotion && reduceMotion.matches); }
  function replayAnim(el, cls) {
    if (!el || prefersReducedMotion()) { return; }
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
  }
  var revealObserver = null;
  function revealNow(el) { el.classList.add('is-inview'); }
  function observeReveals(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var nodes = scope.querySelectorAll('[data-reveal]:not(.is-inview)');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      nodes.forEach(function (el) { revealNow(el); }); return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { revealNow(entry.target); revealObserver.unobserve(entry.target); }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -10px 0px' });
    }
    document.documentElement.classList.add('js-reveal');
    var vh = window.innerHeight || 800;
    nodes.forEach(function (el) {
      // Already on screen (or no layout yet): show now. Never leave a card invisible.
      var r = el.getBoundingClientRect();
      if (r.width === 0 || (r.bottom > 0 && r.top < vh)) { revealNow(el); }
      else { revealObserver.observe(el); }
    });
  }
  function markReveals(root) {
    var scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll('[data-reveal]').forEach(function (el, i) { el.style.setProperty('--reveal-delay', Math.min(i, 8) * 45 + 'ms'); });
    observeReveals(scope);
  }

  function showPanel(name) {
    viz.fromDaily = false;
    var wasHidden = els.learnPanel ? els.learnPanel.hidden : true;
    els.tablesPanel.hidden = name !== 'tables';
    els.newPanel.hidden = name !== 'new';
    if (els.learnPanel) { els.learnPanel.hidden = name !== 'learn'; }
    if (els.dailyPanel) { els.dailyPanel.hidden = name !== 'daily'; }
    if (els.dailyTeaser) { els.dailyTeaser.hidden = name !== null; }
    document.body.classList.toggle('in-subpage', name === 'tables' || name === 'new' || name === 'learn' || name === 'daily');
    document.getElementById('btn-tables').setAttribute('aria-expanded', String(name === 'tables'));
    document.getElementById('btn-new-table').setAttribute('aria-expanded', String(name === 'new'));
    var learnBtn = document.getElementById('btn-learn');
    if (learnBtn) { learnBtn.setAttribute('aria-expanded', String(name === 'learn')); }
    var dailyBtn = document.getElementById('btn-daily-open');
    if (dailyBtn) { dailyBtn.setAttribute('aria-expanded', String(name === 'daily')); }
    if (name) {
      var panel = document.getElementById(name + '-panel') || document.getElementById(name === 'learn' ? 'learn-panel' : name + '-panel');
      if (panel) { replayAnim(panel, 'panel-in'); markReveals(panel); }
    } else { replayAnim(els.queryPanel, 'panel-in'); replayAnim(els.resultPanel, 'panel-in'); }
    void wasHidden;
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
    if (document.body) { document.body.classList.remove('has-viz'); }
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

  function exampleTable(columns, rows, other) {
    if (!rows || !rows.length) { return '<p class="viz-none">No rows here.</p>'; }
    var shown = rows.slice(0, 8);
    var html = miniTable(columns, shown, other);
    if (rows.length > 8) {
      html += '<p class="viz-none">... and ' + (rows.length - 8) + ' more row' + plural(rows.length - 8) + '</p>';
    }
    return html;
  }

  function rowKeyOf(row) {
    return JSON.stringify(row.map(function (v) { return v === undefined ? null : v; }));
  }

  function miniTableDiff(columns, rows, other, isAfter) {
    if (!rows || !rows.length) { return '<p class="viz-none">No rows here.</p>'; }
    var otherKeys = {};
    if (other && other.rows) {
      other.rows.forEach(function (r) { otherKeys[rowKeyOf(r)] = true; });
    }
    var hasOther = other && other.rows;
    var head = '<tr>' + columns.map(function (name) { return '<th>' + escapeHTML(name) + '</th>'; }).join('') + '</tr>';
    var body = rows.slice(0, 8).map(function (row) {
      var k = rowKeyOf(row);
      var cls = '';
      if (hasOther) {
        if (isAfter && !otherKeys[k]) { cls = ' class="row-added"'; }
        if (!isAfter && !otherKeys[k]) { cls = ' class="row-removed"'; }
      }
      return '<tr' + cls + '>' + row.map(function (value) { return '<td>' + cellHTML(value) + '</td>'; }).join('') + '</tr>';
    }).join('');
    var html = '<div class="table-wrap xsmall"><table class="rows-table mini-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>';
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
            miniTableDiff(prev.columns, prev.rows, step, false) +
          '</div>' : '') +
        '<div class="viz-example-row">' +
          '<span class="viz-mini-label">' + (prev ? 'Table after' : 'Table') + ': ' + step.rows.length + ' row' + plural(step.rows.length) +
          ', ' + step.columns.length + ' column' + plural(step.columns.length) + '</span>' +
          miniTableDiff(step.columns, step.rows, prev, true) +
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
    viz.fromPractice = false;
    viz.fromDaily = false;
    if (els.vizQuery) { els.vizQuery.textContent = viz.sql || ''; }
    var backBtn = document.getElementById('btn-viz-back');
    if (backBtn) { backBtn.textContent = 'Back to dashboard'; }
    els.vizPanel.hidden = false;
    document.body.classList.remove('has-viz');
    vizStop();
    vizShow(0);
    scrollToPanel(els.vizPanel);
  }
  function openPracticeViz() {
    var t = TASKS[taskIndex];
    if (!t) { return; }
    savePracticeAnswer();
    var userSql = els.practiceAnswer ? els.practiceAnswer.value.trim() : '';
    if (!userSql) { setMessage(els.practiceMsg, 'Write a query first, then press Visualize.', 'bad'); if (els.practiceAnswer) { els.practiceAnswer.focus(); } return; }
    try {
      var got = runWithData(userSql, t.visible || {});
      if (!got || !got.steps || !got.steps.length) { setMessage(els.practiceMsg, 'This query has no steps to show. Press Run query to see the result.', 'info'); return; }
      buildViz(got, userSql);
      viz.fromPractice = true;
      viz.fromDaily = false;
      if (els.vizQuery) { els.vizQuery.textContent = userSql; }
      var backBtn2 = document.getElementById('btn-viz-back');
      if (backBtn2) { backBtn2.textContent = 'Back to practice'; }
      els.vizPanel.hidden = false;
      document.body.classList.add('has-viz');
      vizStop();
      vizShow(0);
      scrollToPanel(els.vizPanel);
    } catch (e) {
      setMessage(els.practiceMsg, 'That query has an error: ' + (e.message || String(e)), 'bad');
    }
  }
  function closeViz() {
    vizStop();
    document.body.classList.remove('has-viz');
    hideViz();
    if (viz.fromDaily) {
      viz.fromDaily = false;
      if (!els.dailyPanel || els.dailyPanel.hidden) { showPanel('daily'); }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (els.dailyAnswer) { els.dailyAnswer.focus(); }
      return;
    }
    if (viz.fromPractice) {
      viz.fromPractice = false;
      if (!els.learnPanel || els.learnPanel.hidden) { showPanel('learn'); setLearnTab('practice'); }
      else { setLearnTab('practice'); }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (els.practiceAnswer) { els.practiceAnswer.focus(); }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (els.sql) { els.sql.focus(); }
    }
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
    if (els.vizScrub) {
      els.vizScrub.max = String(total);
      els.vizScrub.value = String(index + 1);
    }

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

  function vizKeyboard(event) {
    if (!els.vizPanel || els.vizPanel.hidden) { return; }
    var tag = (event.target && event.target.tagName) || '';
    if (tag === 'TEXTAREA' || tag === 'INPUT' && event.target !== els.vizScrub || tag === 'SELECT') { return; }
    if (event.key === 'ArrowRight') { event.preventDefault(); vizStop(); vizShow(viz.index + 1); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); vizStop(); vizShow(viz.index - 1); }
    else if (event.key === ' ') { event.preventDefault(); toggleVizPlay(); }
  }

  /* ---------------- editor tools, CSV, samples, history ---------------- */

  var SAMPLES = [
    { name: 'Top students by GPA', sql: "SELECT name, gpa FROM students WHERE gpa >= 3.5 ORDER BY gpa DESC LIMIT 3;" },
    { name: 'Average grade by course', sql: "SELECT c.title, AVG(e.grade) AS avg_grade FROM enrollments e JOIN courses c ON e.course_id = c.id GROUP BY c.title ORDER BY avg_grade DESC;" },
    { name: 'Students from Bristol', sql: "SELECT * FROM students WHERE city = 'Bristol';" },
    { name: 'Count by city', sql: "SELECT city, COUNT(*) AS n FROM students GROUP BY city ORDER BY n DESC;" },
    { name: 'Subquery in FROM', sql: "SELECT city, n FROM (SELECT city, COUNT(*) AS n FROM students GROUP BY city) GROUP BY city;" },
    { name: 'EXISTS example', sql: "SELECT name FROM students s WHERE EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = s.id);" },
    { name: 'CASE example', sql: "SELECT name, CASE WHEN gpa >= 3.5 THEN 'Excellent' ELSE 'Okay' END AS band FROM students;" },
    { name: 'ROLLUP example', sql: "SELECT city, COUNT(*) AS n FROM students GROUP BY ROLLUP (city);" }
  ];

  var TOPICS = (window.SQLTopics && window.SQLTopics.topics) || [];
  function topicLesson(t) { return (t.lessons && t.lessons[0]) || {}; }
  var LESSONS = TOPICS.map(function (t) {
    var l = topicLesson(t);
    return {
      name: t.title,
      sub: t.description || '',
      text: l.description || t.description || '',
      points: l.explanationPoints || [],
      sql: l.exampleQuery || '',
      whereToUse: l.whereToUse || '',
      exampleNote: l.exampleNote || '',
      items: t.items || []
    };
  });
  var TASKS = [];
  TOPICS.forEach(function (t) {
    (t.practiceQuestions || []).forEach(function (q) {
      var check = q.check || q.query || q.exampleQuery || '';
      TASKS.push({
        topicId: t.id,
        topicIndex: TOPICS.indexOf(t),
        name: q.title || q.name || 'Practice question',
        sub: t.title || '',
        difficulty: q.difficulty || 'Easy',
        lc: q.lc || '',
        task: q.task || '',
        hint: q.hint || '',
        check: check,
        answer: q.answer || q.exampleQuery || check,
        tables: q.tables || [],
        visible: q.visible || null,
        hiddenKey: q.hiddenKey || '',
        section: q.section || ''
      });
    });
  });

  function formatSQL() {
    var value = els.sql.value.trim();
    if (!value) { return; }
    var parts = value.split(/\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|JOIN|LEFT JOIN|RIGHT JOIN|FULL OUTER JOIN|INNER JOIN|CROSS JOIN|ON|AND|OR|UNION|UNION ALL|INTERSECT|EXCEPT|WITH)\b/gi);
    var out = '';
    parts.forEach(function (part, i) {
      if (i % 2 === 1) {
        var kw = part.toUpperCase();
        if (out && !/\n\s*$/.test(out)) { out += '\n'; }
        if (kw === 'ON' || kw === 'AND' || kw === 'OR') { out += '  ' + kw + ' '; }
        else if (kw.indexOf('JOIN') !== -1) { out += '\n' + kw + ' '; }
        else { out += kw + ' '; }
      } else {
        out += part;
      }
    });
    out = out.replace(/, /g, ',\n  ').replace(/\n{3,}/g, '\n\n').trim();
    // collapse extra newlines inside simple select lists is fine for readability
    els.sql.value = out;
    syncKind();
    els.sql.focus();
  }

  function copyText(text, okMsg) {
    function done() { setMessage(els.message, okMsg, 'ok'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }
  function copyQuery() { copyText(els.sql.value, 'Query copied.'); }
  function copyResult() {
    if (!viz.output || !viz.output.result) { setMessage(els.message, 'Run a query first.', 'bad'); return; }
    var cols = viz.output.result.columns;
    var lines = [cols.join(',')];
    viz.output.result.rows.forEach(function (r) { lines.push(r.map(function (v) { return v === null ? '' : String(v); }).join(',')); });
    copyText(lines.join('\n'), 'Result copied.');
  }
  function shareLink() {
    var q = els.sql.value.trim();
    if (!q) { setMessage(els.message, 'Write a query first.', 'bad'); return; }
    var url = window.location.origin + window.location.pathname + '#q=' + encodeURIComponent(q);
    if (url.length > 2000) { copyText(q, 'Query too long for a link. Query copied instead. Paste it anywhere.'); return; }
    if (window.history && window.history.replaceState) { window.history.replaceState(null, '', '#q=' + encodeURIComponent(q)); }
    copyText(url, 'Link copied. Share it to open this query.');
  }
  function loadFromHash() {
    try {
      var m = /#q=([^&]*)/.exec(window.location.hash || '');
      if (m) {
        var q = decodeURIComponent(m[1]);
        if (q) { els.sql.value = q; syncKind(); }
      }
    } catch (e) { /* ignore */ }
  }

  function exportCSV() {
    var data = null;
    if (viz.output && viz.output.result) { data = viz.output.result; }
    else {
      var box = els.resultBox;
      if (!box || !box.querySelector('table')) { setMessage(els.message, 'Run a query first.', 'bad'); return; }
      data = null;
    }
    if (!data) { setMessage(els.message, 'Run a query first.', 'bad'); return; }
    var csv = toCSV(data.columns, data.rows);
    download('result.csv', csv, 'text/csv');
  }
  function toCSV(cols, rows) {
    function esc(v) {
      if (v === null || v === undefined) { return ''; }
      var s = String(v);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }
    var lines = [cols.map(esc).join(',')];
    rows.forEach(function (r) { lines.push(r.map(esc).join(',')); });
    return lines.join('\n');
  }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 500);
  }

  function parseCSV(text) {
    var rows = [];
    var row = [];
    var cell = '';
    var inQ = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (inQ) {
        if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') { inQ = false; }
        else { cell += ch; }
      } else if (ch === '"') { inQ = true; }
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n') { i++; }
        row.push(cell); cell = '';
        if (row.length > 1 || row[0] !== '') { rows.push(row); }
        row = [];
      } else { cell += ch; }
    }
    if (inQ) { throw new Error('A quoted CSV value is missing its closing quote.'); }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.length && !(r.length === 1 && r[0] === ''); });
  }

  function importCSV() {
    var file = els.csvInput && els.csvInput.files && els.csvInput.files[0];
    if (!file) { return; }
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var text = String(reader.result || '');
        var rows = parseCSV(text);
        if (rows.length < 1) { setMessage(els.message, 'The CSV file looks empty.', 'bad'); return; }
        var usedHeaders = Object.create(null);
        var headers = rows[0].map(function (h, i) {
          var clean = String(h).trim().toLowerCase().replace(/[^A-Za-z0-9_]/g, '_').replace(/^(?=\d)/, 'col_');
          if (!clean || clean === '_') { clean = 'col' + (i + 1); }
          if (KEYWORDS.indexOf(clean.toUpperCase()) !== -1) { clean += '_column'; }
          var base = clean;
          var suffix = 2;
          while (usedHeaders[clean]) { clean = base + '_' + suffix++; }
          usedHeaders[clean] = true;
          return clean;
        });
        var dataRows = rows.slice(1).map(function (r) {
          if (r.length > headers.length) { throw new Error('A CSV row has more values than the header row.'); }
          var out = [];
          for (var c = 0; c < headers.length; c++) {
            var v = r[c] === undefined ? '' : String(r[c]).trim();
            if (v === '') { out.push(null); }
            else if (/^-?\d+(\.\d+)?$/.test(v)) { out.push(Number(v)); }
            else { out.push(v); }
          }
          return out;
        });
        var base = file.name.replace(/\.csv$/i, '').toLowerCase().replace(/[^A-Za-z0-9_]/g, '_').replace(/^(?=\d)/, 'table_') || 'imported';
        if (KEYWORDS.indexOf(base.toUpperCase()) !== -1) { base += '_imported'; }
        var name = base;
        var k = 2;
        while (SQL.tables[name.toLowerCase()]) { name = base + '_' + k; k++; }
        var table = { name: name, columns: headers.map(function (h) { return { name: h, type: 'TEXT' }; }), rows: dataRows };
        SQL.tables[name] = table;
        if (!isMine(name)) { myTables.push(table); saveUserTables(); }
        setMessage(els.message, 'Imported as table ' + name + ' with ' + dataRows.length + ' rows.', 'ok');
        renderTables();
      } catch (e) {
        setMessage(els.message, e && e.message ? e.message : 'Could not read that CSV file.', 'bad');
      }
    };
    reader.readAsText(file);
    els.csvInput.value = '';
  }

  function fillSelect(sel, items) {
    if (!sel) { return; }
    sel.innerHTML = '';
    items.forEach(function (item, i) {
      var opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = item.name || item;
      sel.appendChild(opt);
    });
  }

  function loadSample() {
    if (!els.sampleSelect || els.sampleSelect.value === '') { return; }
    var i = Number(els.sampleSelect.value);
    var s = SAMPLES[i];
    if (s) { els.sql.value = s.sql; syncKind(); els.sql.focus(); }
    els.sampleSelect.value = '';
  }

  var HISTORY_KEY = 'sqlvis.history.v1';
  function getHistory() {
    try { var h = JSON.parse(window.localStorage.getItem(HISTORY_KEY) || '[]'); return Array.isArray(h) ? h : []; } catch (e) { return []; }
  }
  function pushHistory(sql) {
    if (!sql || !String(sql).trim()) { return; }
    var h = getHistory().filter(function (q) { return q !== sql; });
    h.unshift(sql);
    h = h.slice(0, 20);
    try { window.localStorage.setItem(HISTORY_KEY, JSON.stringify(h)); } catch (e) { /* ignore */ }
    refreshHistory();
  }
  function refreshHistory() {
    if (!els.historySelect) { return; }
    var h = getHistory();
    els.historySelect.innerHTML = '<option value="">History...</option>';
    h.forEach(function (q, i) {
      var opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = q.length > 60 ? q.slice(0, 60) + '...' : q;
      els.historySelect.appendChild(opt);
    });
  }
  function loadHistory() {
    if (!els.historySelect || els.historySelect.value === '') { return; }
    var h = getHistory();
    var q = h[Number(els.historySelect.value)];
    if (q) { els.sql.value = q; syncKind(); els.sql.focus(); }
    els.historySelect.value = '';
  }

  /* ---------------- progress backup + summary (v67) ---------------- */
  function readLS(key, fallback) { try { return JSON.parse(window.localStorage.getItem(key) || 'null'); } catch (e) { return fallback; } }
  function progressCounts() {
    var ld = 0; LESSONS.forEach(function (_, i) { if (isLessonDone(i)) { ld++; } });
    var td = 0; TASKS.forEach(function (_, i) { if (isTaskDone(i)) { td++; } });
    var streak = 0; try { streak = Object.keys((dailyState && dailyState.doneDates) || {}).length; } catch (e) { streak = 0; }
    return { lessons: ld, lessonsTotal: LESSONS.length, solved: td, solvedTotal: TASKS.length, dailyDays: streak, tables: myTables.length };
  }
  function exportProgress() {
    var data = {
      app: 'sql-visualizer', backupVersion: 1, exportedAt: new Date().toISOString(),
      userTables: myTables || [],
      learn: learnState || null,
      daily: dailyState || null,
      history: getHistory()
    };
    download('sql-progress.json', JSON.stringify(data, null, 2), 'application/json');
    setMessage(els.message, 'Progress file saved. Keep it safe. Import it on any device to restore.', 'ok');
  }
  function importProgressFile(file) {
    if (!file) { return; }
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || ''));
        if (!data || data.app !== 'sql-visualizer') { setMessage(els.message, 'That file is not a progress file.', 'bad'); return; }
        if (Array.isArray(data.userTables)) {
          myTables = data.userTables.filter(function (t) { return t && typeof t.name === 'string' && Array.isArray(t.columns) && Array.isArray(t.rows); });
          saveUserTables();
          var oldNames = Object.keys(SQL.tables);
          oldNames.forEach(function (n) { if (!myTables.some(function (t) { return t.name === n; }) && !SQL.tables[n].name) { /* keep ready tables */ } });
          myTables.forEach(addToEngine);
        }
        if (data.learn && typeof data.learn === 'object') { learnState.lessonsDone = data.learn.lessonsDone || {}; learnState.tasksDone = data.learn.tasksDone || {}; learnState.answers = data.learn.answers || {}; learnState.itemsDone = data.learn.itemsDone || {}; saveLearnState(); }
        if (data.daily && typeof data.daily === 'object') { dailyState = data.daily; try { window.localStorage.setItem(DAILY_KEY, JSON.stringify(dailyState)); } catch (e) { /* ignore */ } }
        if (Array.isArray(data.history)) { try { window.localStorage.setItem(HISTORY_KEY, JSON.stringify(data.history.slice(0, 20))); } catch (e) { /* ignore */ } refreshHistory(); }
        renderTables(); renderLearnProgress(); renderLearnLists(); renderDaily(); renderDailyStreak();
        setMessage(els.message, 'Progress restored. Your lessons, answers, tables and streak are back.', 'ok');
      } catch (e) { setMessage(els.message, 'Could not read that file. Pick the progress file you exported.', 'bad'); }
    };
    reader.readAsText(file);
  }
  function copyProgressSummary() {
    var c = progressCounts();
    var pct = c.solvedTotal ? Math.round((c.solved / c.solvedTotal) * 100) : 0;
    var text = 'My SQL progress: lessons ' + c.lessons + '/' + c.lessonsTotal + ', solved ' + c.solved + '/' + c.solvedTotal + ' (' + pct + '%), daily days ' + c.dailyDays + ', my tables ' + c.tables + '. Date: ' + new Date().toLocaleDateString();
    copyText(text, 'Summary copied. Paste it to your teacher.');
  }
  function unsupportedHint(sql) {
    var t = String(sql || '');
    if (/COUNT\s*\(\s*DISTINCT/i.test(t)) { return ' This is not supported yet. Use GROUP BY, then COUNT(*) on the groups.'; }
    if (/\bUSING\s*\(/i.test(t)) { return ' This is not supported yet. Use ON with equal ids, like ON a.id = b.id.'; }
    return '';
  }
  function hiddenTestHint(task) {
    var h = String((task && task.hint) || '');
    if (h) { return ' Hint: ' + h; }
    return ' Hint: test your query on edge rows. Check NULL values, empty results, ties, and sort order.';
  }
  var LEARN_KEY = 'sqlvis.learn.v1';
  var lessonIndex = 0;
  var taskIndex = 0;
  var learnTab = 'lessons';
  var lessonItemIndex = 0;
  var practiceTopicIndex = 0;
  var learnState = { lessonsDone: {}, tasksDone: {}, answers: {} };

  function loadLearnState() {
    try {
      var saved = JSON.parse(window.localStorage.getItem(LEARN_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        learnState.lessonsDone = saved.lessonsDone && typeof saved.lessonsDone === 'object' ? saved.lessonsDone : {};
        learnState.tasksDone = saved.tasksDone && typeof saved.tasksDone === 'object' ? saved.tasksDone : {};
        learnState.answers = saved.answers && typeof saved.answers === 'object' ? saved.answers : {};
        learnState.itemsDone = saved.itemsDone && typeof saved.itemsDone === 'object' ? saved.itemsDone : {};
      }
    } catch (e) { /* ignore */ }
  }
  function saveLearnState() {
    try { window.localStorage.setItem(LEARN_KEY, JSON.stringify(learnState)); } catch (e) { /* ignore */ }
  }
  function clampLearnIndex(value, total) {
    value = Number(value || 0);
    if (!isFinite(value)) { return 0; }
    return Math.max(0, Math.min(Math.floor(value), Math.max(0, total - 1)));
  }
  function isLessonDone(i) { return !!learnState.lessonsDone[String(i)]; }
  function isTaskDone(i) { return !!learnState.tasksDone[String(i)]; }
  function itemDoneKey(topicIdx, itemIdx){ return topicIdx + ':' + itemIdx; }
  function isItemDone(topicIdx, itemIdx){ return !!(learnState.itemsDone && learnState.itemsDone[itemDoneKey(topicIdx,itemIdx)]); }
  function setItemDone(topicIdx, itemIdx, val){ if(!learnState.itemsDone) learnState.itemsDone = {}; var k=itemDoneKey(topicIdx,itemIdx); if(val) learnState.itemsDone[k]=true; else delete learnState.itemsDone[k]; saveLearnState(); }
  function topicDoneFor(t, topicIdx){ if(t.items && t.items.length){ var n=0; t.items.forEach(function(_,i){ if(isItemDone(topicIdx,i)) n++; }); return n; } return isLessonDone(topicIdx)?1:0; }
  function topicTotalFor(t){ return (t.items && t.items.length) ? t.items.length : 1; }
  function learnDoneCount() {
    var n = 0;
    LESSONS.forEach(function (_, i) { if (isLessonDone(i)) { n++; } });
    TASKS.forEach(function (_, i) { if (isTaskDone(i)) { n++; } });
    return n;
  }
  function animateCount(el, value, suffix) {
    if (!el) { return; }
    if (prefersReducedMotion()) { el.textContent = value + suffix; return; }
    var start = parseInt(el.textContent, 10) || 0; var abs = value;
    if (start === abs) { el.textContent = abs + suffix; return; }
    var t0 = null;
    function step(ts) {
      if (!t0) { t0 = ts; }
      var k = Math.min(1, (ts - t0) / 420); var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(start + (abs - start) * eased) + suffix;
      if (k < 1) { window.requestAnimationFrame(step); }
    }
    window.requestAnimationFrame(step);
  }
  /* Simple English layers (v62). Keys: topicId:itemId, topicId:_lesson. No Telugu. Max 10 words per sentence. */
  var SIMPLE_EN = {
   "operators:eq": {
    "simple": "= means exactly same.",
    "real": "Think of a shop. You say 'Give me red shirt'. Shopkeeper only gives red shirt. He does not give blue shirt. = works the same way.",
    "happens": "This query shows only students who live in Bristol. Others are hidden.",
    "story": "Ravi has 5 mangoes. Rani has 5 mangoes. Ravi = Rani. Both have same count 5.",
    "line": "So, = is like a matching game. Same = Keep. Not same = Remove.",
    "before": [
     [
      "Ravi",
      "Bristol"
     ],
     [
      "Priya",
      "Chennai"
     ]
    ],
    "after": [
     [
      "Ravi",
      "Bristol"
     ]
    ],
    "q": "If city = 'Hyderabad', which student will be shown?",
    "a": "A) Ravi from Hyderabad",
    "b": "B) Priya from Chennai",
    "ans": "a",
    "why": "Ravi city is same. Priya city is not same."
   },
   "operators:gte": {
    "simple": ">= means same or bigger.",
    "real": "Think of a film show. You must be 12 or more years old. Age 12 gets in. Age 11 goes home. >= works the same way.",
    "happens": "This query shows students with GPA 3.5 or more. Others are hidden.",
    "story": "Ravi got 8 marks. Rani got 6 marks. Pass mark is 8. Ravi passes. Rani fails.",
    "line": "So, >= keeps same or big. Small values go away.",
    "before": [
     [
      "Ravi",
      "8"
     ],
     [
      "Rani",
      "6"
     ]
    ],
    "after": [
     [
      "Ravi",
      "8"
     ]
    ],
    "q": "If marks >= 8, who passes?",
    "a": "A) Ravi with 8 marks",
    "b": "B) Rani with 6 marks",
    "ans": "a",
    "why": "8 is same as pass mark. 6 is small."
   },
   "operators:neq": {
    "simple": "!= means not same.",
    "real": "Think of a class photo. Teacher says 'Not Ravi'. Ravi goes out. All other students stay. != works the same way.",
    "happens": "This query hides Leeds students. All other students are shown.",
    "story": "Ravi is in Leeds. Rani is in York. We need not Leeds. Ravi goes. Rani stays.",
    "line": "So, != removes one value. All others stay.",
    "before": [
     [
      "Ravi",
      "Leeds"
     ],
     [
      "Rani",
      "York"
     ]
    ],
    "after": [
     [
      "Rani",
      "York"
     ]
    ],
    "q": "If city != 'Leeds', who is shown?",
    "a": "A) Ravi from Leeds",
    "b": "B) Rani from York",
    "ans": "b",
    "why": "Ravi city is Leeds. So Ravi is removed."
   },
   "operators:and": {
    "simple": "AND means both must be true.",
    "real": "Think of two locks on one door. You need two keys. One key alone will not open it. AND works the same way.",
    "happens": "This query shows Bristol students with high marks. All others are hidden.",
    "story": "Ravi is from Bristol. He has high marks. Rani is from Bristol. She has low marks. Only Ravi stays.",
    "line": "So, AND needs both. One true is not enough.",
    "before": [
     [
      "Ravi",
      "Bristol, high"
     ],
     [
      "Rani",
      "Bristol, low"
     ]
    ],
    "after": [
     [
      "Ravi",
      "Bristol, high"
     ]
    ],
    "q": "If city is Bristol AND marks are high, who stays?",
    "a": "A) Ravi from Bristol with high marks",
    "b": "B) Rani from Bristol with low marks",
    "ans": "a",
    "why": "Ravi has both. Rani has only one."
   },
   "operators:or": {
    "simple": "OR means at least one is true.",
    "real": "Think of two bus passes. You need pass A or pass B. Any one pass is enough. OR works the same way.",
    "happens": "This query shows students from Bristol or York. Other students are hidden.",
    "story": "Ravi is from Bristol. Rani is from York. Sita is from Leeds. Ravi and Rani stay. Sita goes.",
    "line": "So, OR needs one. One true is enough.",
    "before": [
     [
      "Ravi",
      "Bristol"
     ],
     [
      "Sita",
      "Leeds"
     ]
    ],
    "after": [
     [
      "Ravi",
      "Bristol"
     ]
    ],
    "q": "If city is Bristol OR York, who stays?",
    "a": "A) Ravi from Bristol",
    "b": "B) Sita from Leeds",
    "ans": "a",
    "why": "Bristol is in list. Leeds is not in list."
   },
   "operators:between": {
    "simple": "BETWEEN means inside a range.",
    "real": "Think of a height ride rule. You must be between 100 cm and 150 cm. Both ends are okay. BETWEEN works the same way.",
    "happens": "This query shows students with GPA 3.0 to 3.8. Others are hidden.",
    "story": "Ravi GPA is 3.5. Rani GPA is 2.5. Ravi is inside. Rani is outside.",
    "line": "So, BETWEEN keeps inside values. Outside values go away.",
    "before": [
     [
      "Ravi",
      "3.5"
     ],
     [
      "Rani",
      "2.5"
     ]
    ],
    "after": [
     [
      "Ravi",
      "3.5"
     ]
    ],
    "q": "If GPA is BETWEEN 3.0 AND 3.8, who stays?",
    "a": "A) Ravi with 3.5",
    "b": "B) Rani with 2.5",
    "ans": "a",
    "why": "3.5 is inside. 2.5 is below."
   },
   "operators:in": {
    "simple": "IN means value is in a list.",
    "real": "Think of a guest list at a door. Your name is in list. Guard lets you in. IN works the same way.",
    "happens": "This query shows students from Bristol or York. Others are hidden.",
    "story": "Ravi city is Bristol. Rani city is Leeds. List has Bristol. Only Ravi stays.",
    "line": "So, IN checks the list. In list = Keep. Not in list = Remove.",
    "before": [
     [
      "Ravi",
      "Bristol"
     ],
     [
      "Rani",
      "Leeds"
     ]
    ],
    "after": [
     [
      "Ravi",
      "Bristol"
     ]
    ],
    "q": "If city IN ('Bristol','York'), who stays?",
    "a": "A) Ravi from Bristol",
    "b": "B) Rani from Leeds",
    "ans": "a",
    "why": "Bristol is in list. Leeds is not."
   },
   "operators:like": {
    "simple": "LIKE checks text start or pattern.",
    "real": "Think of finding books. You know book starts with A. You pick all A books. LIKE works the same way.",
    "happens": "This query shows names that start with A. Others are hidden.",
    "story": "Ana name starts with A. Ben name starts with B. Only Ana stays.",
    "line": "So, LIKE checks pattern. A% means starts with A.",
    "before": [
     [
      "Ana",
      "starts A"
     ],
     [
      "Ben",
      "starts B"
     ]
    ],
    "after": [
     [
      "Ana",
      "starts A"
     ]
    ],
    "q": "If name LIKE 'A%', whose name stays?",
    "a": "A) Ana",
    "b": "B) Ben",
    "ans": "a",
    "why": "Ana starts with A. Ben does not."
   },
   "operators:is-null": {
    "simple": "IS NULL finds empty value.",
    "real": "Think of a box with no toy inside. Box is empty. You check which boxes are empty. IS NULL works the same way.",
    "happens": "This query shows students with no GPA value. Others are hidden.",
    "story": "Ravi GPA box is empty. Rani GPA box has 3.5. Only Ravi stays.",
    "line": "So, IS NULL finds empty values. Empty = Keep.",
    "before": [
     [
      "Ravi",
      "empty"
     ],
     [
      "Rani",
      "3.5"
     ]
    ],
    "after": [
     [
      "Ravi",
      "empty"
     ]
    ],
    "q": "If gpa IS NULL, who is shown?",
    "a": "A) Ravi with empty GPA",
    "b": "B) Rani with 3.5",
    "ans": "a",
    "why": "Ravi GPA is empty. Rani GPA is not empty."
   },
   "aggregate:count-star": {
    "simple": "COUNT(*) counts all rows.",
    "real": "Think of counting pens in a box. You count each pen. Colour does not matter. COUNT(*) works the same way.",
    "happens": "This query counts students in each city. It shows one count per city.",
    "story": "Ravi class has 3 boys. Rani class has 2 boys. Count shows 3 and 2.",
    "line": "So, COUNT(*) counts all rows. Empty values still count.",
    "before": [
     [
      "Bristol",
      "3 boys"
     ],
     [
      "York",
      "2 boys"
     ]
    ],
    "after": [
     [
      "Bristol",
      "3 boys"
     ],
     [
      "York",
      "2 boys"
     ]
    ],
    "q": "If COUNT(*) per city, what will you see?",
    "a": "A) One count for each city",
    "b": "B) Student names only",
    "ans": "a",
    "why": "COUNT(*) gives one number per city."
   },
   "aggregate:count-col": {
    "simple": "COUNT(gpa) counts non-empty values.",
    "real": "Think of counting filled forms. Blank forms do not count. COUNT(gpa) works the same way.",
    "happens": "This query counts students who have a GPA value. Empty rows are not counted.",
    "story": "Ravi gave GPA. Rani left GPA blank. Count picks Ravi only.",
    "line": "So, COUNT(gpa) skips empty values. COUNT(*) counts all.",
    "before": [
     [
      "Ravi",
      "GPA yes"
     ],
     [
      "Rani",
      "GPA blank"
     ]
    ],
    "after": [
     [
      "Ravi",
      "GPA yes"
     ]
    ],
    "q": "If COUNT(gpa), which row counts?",
    "a": "A) Ravi with GPA",
    "b": "B) Rani with blank GPA",
    "ans": "a",
    "why": "Rani GPA is blank. So Rani is skipped."
   },
   "aggregate:sum": {
    "simple": "SUM adds numbers and gives total.",
    "real": "Think of adding money in a piggy bank. You add coin after coin. SUM works the same way.",
    "happens": "This query adds all GPA values. It shows one total number.",
    "story": "Ravi has 5 rupees. Rani has 3 rupees. Total is 8 rupees.",
    "line": "So, SUM adds numbers. It gives one total.",
    "before": [
     [
      "Ravi",
      "5"
     ],
     [
      "Rani",
      "3"
     ]
    ],
    "after": [
     [
      "Ravi",
      "5"
     ],
     [
      "Rani",
      "3"
     ],
     [
      "Total",
      "8"
     ]
    ],
    "q": "If SUM of 5 and 3, what comes?",
    "a": "A) 8",
    "b": "B) 2",
    "ans": "a",
    "why": "5 plus 3 is 8."
   },
   "aggregate:avg": {
    "simple": "AVG gives the middle value.",
    "real": "Think of marks of 3 friends. You add all marks. Then you divide by 3. AVG works the same way.",
    "happens": "This query shows average GPA for each city. It shows one average per city.",
    "story": "Ravi has 8 marks. Rani has 6 marks. Average is 7 marks.",
    "line": "So, AVG adds all. Then it divides by count.",
    "before": [
     [
      "Ravi",
      "8"
     ],
     [
      "Rani",
      "6"
     ],
     [
      "Average",
      "7"
     ]
    ],
    "after": [
     [
      "Average",
      "7"
     ]
    ],
    "q": "If marks are 8 and 6, AVG is?",
    "a": "A) 7",
    "b": "B) 14",
    "ans": "a",
    "why": "(8 + 6) divide by 2 is 7."
   },
   "aggregate:min": {
    "simple": "MIN finds the smallest value.",
    "real": "Think of heights of 3 friends. You find the shortest friend. MIN works the same way.",
    "happens": "This query shows the smallest GPA value. It shows one number only.",
    "story": "Ravi GPA is 3.0. Rani GPA is 3.8. Smallest is 3.0.",
    "line": "So, MIN picks smallest. It gives one value.",
    "before": [
     [
      "Ravi",
      "3.0"
     ],
     [
      "Rani",
      "3.8"
     ]
    ],
    "after": [
     [
      "Smallest",
      "3.0"
     ]
    ],
    "q": "If GPA values are 3.0 and 3.8, MIN is?",
    "a": "A) 3.0",
    "b": "B) 3.8",
    "ans": "a",
    "why": "3.0 is smaller than 3.8."
   },
   "aggregate:max": {
    "simple": "MAX finds the biggest value.",
    "real": "Think of heights of 3 friends. You find the tallest friend. MAX works the same way.",
    "happens": "This query shows the biggest GPA value. It shows one number only.",
    "story": "Ravi GPA is 3.0. Rani GPA is 3.8. Biggest is 3.8.",
    "line": "So, MAX picks biggest. It gives one value.",
    "before": [
     [
      "Ravi",
      "3.0"
     ],
     [
      "Rani",
      "3.8"
     ]
    ],
    "after": [
     [
      "Biggest",
      "3.8"
     ]
    ],
    "q": "If GPA values are 3.0 and 3.8, MAX is?",
    "a": "A) 3.0",
    "b": "B) 3.8",
    "ans": "b",
    "why": "3.8 is bigger than 3.0."
   },
   "order-by:asc": {
    "simple": "ASC means small to big order.",
    "real": "Think of kids standing by height. Shortest kid stands first. ASC works the same way.",
    "happens": "This query puts the lowest GPA student first. Others come after.",
    "story": "Ravi GPA is 2.5. Rani GPA is 3.5. Ravi comes first.",
    "line": "So, ASC is small to big. First row is smallest.",
    "before": [
     [
      "Rani",
      "3.5"
     ],
     [
      "Ravi",
      "2.5"
     ]
    ],
    "after": [
     [
      "Ravi",
      "2.5"
     ],
     [
      "Rani",
      "3.5"
     ]
    ],
    "q": "If ORDER BY gpa ASC, who is first?",
    "a": "A) Ravi with 2.5",
    "b": "B) Rani with 3.5",
    "ans": "a",
    "why": "2.5 is small. ASC puts small first."
   },
   "order-by:desc": {
    "simple": "DESC means big to small order.",
    "real": "Think of exam toppers list. Highest marks student name comes first. DESC works the same way.",
    "happens": "This query puts the highest GPA student first. Others come after.",
    "story": "Ravi GPA is 2.5. Rani GPA is 3.5. Rani comes first.",
    "line": "So, DESC is big to small. First row is biggest.",
    "before": [
     [
      "Ravi",
      "2.5"
     ],
     [
      "Rani",
      "3.5"
     ]
    ],
    "after": [
     [
      "Rani",
      "3.5"
     ],
     [
      "Ravi",
      "2.5"
     ]
    ],
    "q": "If ORDER BY gpa DESC, who is first?",
    "a": "A) Ravi with 2.5",
    "b": "B) Rani with 3.5",
    "ans": "b",
    "why": "3.5 is big. DESC puts big first."
   },
   "order-by:multi": {
    "simple": "Sort by first, then by second.",
    "real": "Think of sorting exam papers. First sort by class. Then sort by marks. It works the same way.",
    "happens": "This query sorts by GPA first. Then it sorts by name.",
    "story": "Ravi and Rani both have 3.5 GPA. Ana comes before Ben by name.",
    "line": "So, first column decides order. Second column breaks tie.",
    "before": [
     [
      "Ben",
      "3.5"
     ],
     [
      "Ana",
      "3.5"
     ]
    ],
    "after": [
     [
      "Ana",
      "3.5"
     ],
     [
      "Ben",
      "3.5"
     ]
    ],
    "q": "If GPA ties, name ASC decides. Who is first?",
    "a": "A) Ana",
    "b": "B) Ben",
    "ans": "a",
    "why": "Ana name comes before Ben."
   },
   "order-by:topn": {
    "simple": "LIMIT keeps only first rows.",
    "real": "Think of first 3 kids in a queue. Others go home. LIMIT works the same way.",
    "happens": "This query shows only top 3 rows. Other rows are hidden.",
    "story": "Five kids stand in line. Teacher calls first 3 only.",
    "line": "So, LIMIT cuts the list. Only top rows stay.",
    "before": [
     [
      "1st",
      "Rani"
     ],
     [
      "4th",
      "Sita"
     ]
    ],
    "after": [
     [
      "1st",
      "Rani"
     ],
     [
      "2nd",
      "Ravi"
     ],
     [
      "3rd",
      "Ana"
     ]
    ],
    "q": "If LIMIT 3, how many rows stay?",
    "a": "A) 3 rows",
    "b": "B) 5 rows",
    "ans": "a",
    "why": "LIMIT 3 keeps only 3 rows."
   },
   "group-by:group-basics": {
    "simple": "GROUP BY makes groups of same value.",
    "real": "Think of fruits in baskets. All apples go in one basket. GROUP BY works the same way.",
    "happens": "This query makes one group per city. It shows one row per city.",
    "story": "Ravi and Rani are in Bristol. Sita is in York. Two groups are made.",
    "line": "So, GROUP BY collects same values. Each group is one set.",
    "before": [
     [
      "Ravi",
      "Bristol"
     ],
     [
      "Sita",
      "York"
     ]
    ],
    "after": [
     [
      "Bristol",
      "group"
     ],
     [
      "York",
      "group"
     ]
    ],
    "q": "If GROUP BY city, what is made?",
    "a": "A) One group per city",
    "b": "B) One group for all",
    "ans": "a",
    "why": "Same city rows go in one group."
   },
   "group-by:group-count": {
    "simple": "GROUP BY + COUNT counts per group.",
    "real": "Think of counting students class by class. Each class count is separate. It works the same way.",
    "happens": "This query counts courses in each department. It shows count per department.",
    "story": "Science has 3 courses. Maths has 2 courses. Counts are 3 and 2.",
    "line": "So, first make groups. Then count inside each group.",
    "before": [
     [
      "Science",
      "3 courses"
     ],
     [
      "Maths",
      "2 courses"
     ]
    ],
    "after": [
     [
      "Science",
      "3"
     ],
     [
      "Maths",
      "2"
     ]
    ],
    "q": "If GROUP BY dept + COUNT, what comes?",
    "a": "A) Count per department",
    "b": "B) All course names",
    "ans": "a",
    "why": "COUNT gives number per group."
   },
   "group-by:having": {
    "simple": "HAVING filters groups after grouping.",
    "real": "Think of team scores. First make teams. Then keep teams with 10+ points. HAVING works the same way.",
    "happens": "This query shows only cities with 2 or more students. Small cities are hidden.",
    "story": "Bristol has 3 students. York has 1 student. Only Bristol stays.",
    "line": "So, HAVING checks group totals. WHERE checks single rows.",
    "before": [
     [
      "Bristol",
      "3 students"
     ],
     [
      "York",
      "1 student"
     ]
    ],
    "after": [
     [
      "Bristol",
      "3 students"
     ]
    ],
    "q": "If HAVING COUNT(*) >= 2, who stays?",
    "a": "A) Bristol with 3",
    "b": "B) York with 1",
    "ans": "a",
    "why": "3 is 2 or more. 1 is less than 2."
   },
   "group-by:where-vs-having": {
    "simple": "WHERE checks rows. HAVING checks groups.",
    "real": "Think of picking players first. Then you check team scores. WHERE and HAVING work the same way.",
    "happens": "This query first keeps GPA 3.0+ rows. Then it keeps groups with 2+ rows.",
    "story": "Ravi GPA is 3.5. Rani GPA is 2.0. Ravi row stays first.",
    "line": "So, WHERE runs before groups. HAVING runs after groups.",
    "before": [
     [
      "Ravi",
      "GPA 3.5"
     ],
     [
      "Rani",
      "GPA 2.0"
     ]
    ],
    "after": [
     [
      "Ravi",
      "GPA 3.5"
     ]
    ],
    "q": "WHERE checks GPA. HAVING checks what?",
    "a": "A) Group count or total",
    "b": "B) Single row name",
    "ans": "a",
    "why": "HAVING checks values of whole group."
   },
   "case:case-basic": {
    "simple": "CASE checks IF, then ELSE.",
    "real": "Think of ticket price. If child, price is low. Else price is full. CASE works the same way.",
    "happens": "This query gives Excellent label for GPA 3.5+. Others get Okay.",
    "story": "Ravi GPA is 3.8. Rani GPA is 3.0. Ravi gets Excellent.",
    "line": "So, CASE checks top to bottom. First true test wins.",
    "before": [
     [
      "Ravi",
      "GPA 3.8"
     ],
     [
      "Rani",
      "GPA 3.0"
     ]
    ],
    "after": [
     [
      "Ravi",
      "Excellent"
     ],
     [
      "Rani",
      "Okay"
     ]
    ],
    "q": "If GPA is 3.8, what label comes?",
    "a": "A) Excellent",
    "b": "B) Okay",
    "ans": "a",
    "why": "3.8 is 3.5 or more. So Excellent comes."
   },
   "case:case-multi": {
    "simple": "Many WHEN lines, first true wins.",
    "real": "Think of grade chart. 90+ is A. 80+ is B. First match is your grade. CASE works the same way.",
    "happens": "This query gives one grade per student. Grade comes from first true WHEN.",
    "story": "Ravi GPA is 3.9. Rani GPA is 3.6. Ravi gets A. Rani gets B.",
    "line": "So, SQL checks lines in order. It stops at first true line.",
    "before": [
     [
      "Ravi",
      "3.9"
     ],
     [
      "Rani",
      "3.6"
     ]
    ],
    "after": [
     [
      "Ravi",
      "A"
     ],
     [
      "Rani",
      "B"
     ]
    ],
    "q": "If GPA is 3.6, what grade comes?",
    "a": "A) A",
    "b": "B) B",
    "ans": "b",
    "why": "3.6 is not 3.8+. Next line gives B."
   },
   "case:case-else": {
    "simple": "ELSE gives value when no test is true.",
    "real": "Think of default gift. If no birthday match, you get common gift. CASE works the same way.",
    "happens": "This query gives Home city for Bristol. All others get Other city.",
    "story": "Ravi is from Bristol. Rani is from York. Ravi gets Home city.",
    "line": "So, ELSE is the last option. It runs when no WHEN is true.",
    "before": [
     [
      "Ravi",
      "Bristol"
     ],
     [
      "Rani",
      "York"
     ]
    ],
    "after": [
     [
      "Ravi",
      "Home city"
     ],
     [
      "Rani",
      "Other city"
     ]
    ],
    "q": "If city is York, what label comes?",
    "a": "A) Home city",
    "b": "B) Other city",
    "ans": "b",
    "why": "York is not Bristol. So ELSE gives Other city."
   },
   "case:case-band": {
    "simple": "CASE turns numbers into words.",
    "real": "Think of weather words. Hot, warm, cold. Numbers become simple words. CASE works the same way.",
    "happens": "This query shows High, Medium, or Low word. Word comes from GPA value.",
    "story": "Ravi GPA is 3.9. Rani GPA is 3.1. Ravi is High. Rani is Medium.",
    "line": "So, CASE makes easy words. Original number stays.",
    "before": [
     [
      "Ravi",
      "3.9"
     ],
     [
      "Rani",
      "3.1"
     ]
    ],
    "after": [
     [
      "Ravi",
      "High"
     ],
     [
      "Rani",
      "Medium"
     ]
    ],
    "q": "If GPA is 3.1, what word comes?",
    "a": "A) High",
    "b": "B) Medium",
    "ans": "b",
    "why": "3.1 is 3.0+. So Medium comes."
   },
   "window:row-number": {
    "simple": "ROW_NUMBER gives 1, 2, 3 in order.",
    "real": "Think of token numbers in a line. Each person gets new number. ROW_NUMBER works the same way.",
    "happens": "This query gives rank number to each row. Rows stay separate.",
    "story": "Rani is first. Ravi is second. Numbers are 1 and 2.",
    "line": "So, each row gets different number. No repeat numbers.",
    "before": [
     [
      "Rani",
      "3.5 GPA"
     ],
     [
      "Ravi",
      "3.0 GPA"
     ]
    ],
    "after": [
     [
      "Rani",
      "1"
     ],
     [
      "Ravi",
      "2"
     ]
    ],
    "q": "If ROW_NUMBER DESC, who gets 1?",
    "a": "A) Rani with 3.5",
    "b": "B) Ravi with 3.0",
    "ans": "a",
    "why": "DESC puts big GPA first. So Rani gets 1."
   },
   "window:rank": {
    "simple": "RANK gives same rank for tie.",
    "real": "Think of race result. Two kids tie at rank 1. Next kid gets rank 3. RANK works the same way.",
    "happens": "This query gives rank per GPA order. Tied rows share rank.",
    "story": "Ravi and Rani both get 1. Next student gets 3.",
    "line": "So, tie shares rank. Next number skips one.",
    "before": [
     [
      "Ravi",
      "3.5"
     ],
     [
      "Rani",
      "3.5"
     ],
     [
      "Sita",
      "3.0"
     ]
    ],
    "after": [
     [
      "Ravi",
      "1"
     ],
     [
      "Rani",
      "1"
     ],
     [
      "Sita",
      "3"
     ]
    ],
    "q": "If two students tie at 1, next rank is?",
    "a": "A) 2",
    "b": "B) 3",
    "ans": "b",
    "why": "RANK skips 2 after tie. Next is 3."
   },
   "window:partition": {
    "simple": "PARTITION BY restarts rank per group.",
    "real": "Think of class-wise race. Each class has its own rank 1. PARTITION BY works the same way.",
    "happens": "This query ranks inside each city. Rank restarts per city.",
    "story": "Ravi is top in Bristol. Rani is top in York. Both get rank 1.",
    "line": "So, each group has own ranks. Groups do not mix.",
    "before": [
     [
      "Ravi",
      "Bristol top"
     ],
     [
      "Rani",
      "York top"
     ]
    ],
    "after": [
     [
      "Ravi",
      "1 in Bristol"
     ],
     [
      "Rani",
      "1 in York"
     ]
    ],
    "q": "If PARTITION BY city, who gets 1?",
    "a": "A) One student overall",
    "b": "B) Top student per city",
    "ans": "b",
    "why": "Rank restarts in each city group."
   },
   "window:running-sum": {
    "simple": "SUM OVER adds running total.",
    "real": "Think of piggy bank savings. Each day total grows. SUM OVER works the same way.",
    "happens": "This query shows total up to each row. Total grows row by row.",
    "story": "Ravi saves 5. Rani saves 3. Totals are 5, then 8.",
    "line": "So, each row shows total till now. Total keeps growing.",
    "before": [
     [
      "Ravi",
      "5"
     ],
     [
      "Rani",
      "3"
     ]
    ],
    "after": [
     [
      "Ravi",
      "5"
     ],
     [
      "Rani",
      "8"
     ]
    ],
    "q": "If Ravi 5, Rani 3, second total is?",
    "a": "A) 3",
    "b": "B) 8",
    "ans": "b",
    "why": "5 plus 3 is 8. Running total is 8."
   },
   "ranking:rn": {
    "simple": "ROW_NUMBER gives 1, 2, 3, no tie.",
    "real": "Think of queue tokens again. Each person gets next token. ROW_NUMBER works the same way.",
    "happens": "This query numbers every row one by one. No two rows share number.",
    "story": "Ravi is first. Rani is second. Numbers are 1 and 2.",
    "line": "So, ROW_NUMBER never repeats number. Tie still gets new number.",
    "before": [
     [
      "Ravi",
      "3.5"
     ],
     [
      "Rani",
      "3.5"
     ]
    ],
    "after": [
     [
      "Ravi",
      "1"
     ],
     [
      "Rani",
      "2"
     ]
    ],
    "q": "If both GPA tie, ROW_NUMBER gives?",
    "a": "A) 1 and 1",
    "b": "B) 1 and 2",
    "ans": "b",
    "why": "ROW_NUMBER gives new number each row."
   },
   "ranking:rank2": {
    "simple": "RANK shares rank, then skips.",
    "real": "Think of exam ranks. Two students score same. Both share rank 1. RANK works the same way.",
    "happens": "This query shares rank for equal GPA. Next rank skips numbers.",
    "story": "Ravi and Ravi friend tie at 1. Next student gets 3.",
    "line": "So, tie = same rank. Next number is skipped.",
    "before": [
     [
      "Ravi",
      "3.5"
     ],
     [
      "Ana",
      "3.5"
     ],
     [
      "Ben",
      "3.0"
     ]
    ],
    "after": [
     [
      "Ravi",
      "1"
     ],
     [
      "Ana",
      "1"
     ],
     [
      "Ben",
      "3"
     ]
    ],
    "q": "If tie at rank 1, next rank is?",
    "a": "A) 3",
    "b": "B) 2",
    "ans": "a",
    "why": "RANK skips 2 after tie at 1."
   },
   "ranking:dense": {
    "simple": "DENSE_RANK shares rank, no skip.",
    "real": "Think of exam ranks again. Two tie at 1. Next student gets 2. DENSE_RANK works the same way.",
    "happens": "This query shares rank for tie. Next rank does not skip.",
    "story": "Ravi and Ana tie at 1. Ben gets rank 2.",
    "line": "So, tie shares rank. Next rank is just plus one.",
    "before": [
     [
      "Ravi",
      "3.5"
     ],
     [
      "Ana",
      "3.5"
     ],
     [
      "Ben",
      "3.0"
     ]
    ],
    "after": [
     [
      "Ravi",
      "1"
     ],
     [
      "Ana",
      "1"
     ],
     [
      "Ben",
      "2"
     ]
    ],
    "q": "If tie at rank 1, next DENSE_RANK is?",
    "a": "A) 2",
    "b": "B) 3",
    "ans": "a",
    "why": "DENSE_RANK does not skip. Next is 2."
   },
   "ranking:rank-group": {
    "simple": "Rank restarts inside each group.",
    "real": "Think of class rank list. Each class has its own first rank. It works the same way.",
    "happens": "This query ranks inside each city. Each city gets own ranks.",
    "story": "Ravi is rank 1 in Bristol. Rani is rank 1 in York.",
    "line": "So, PARTITION BY restarts ranks. Each group is separate.",
    "before": [
     [
      "Ravi",
      "Bristol"
     ],
     [
      "Rani",
      "York"
     ]
    ],
    "after": [
     [
      "Ravi",
      "1"
     ],
     [
      "Rani",
      "1"
     ]
    ],
    "q": "If rank per city, top in York gets?",
    "a": "A) 1 in York",
    "b": "B) Overall rank",
    "ans": "a",
    "why": "Each city group restarts ranks."
   },
   "joins:inner": {
    "simple": "JOIN keeps only matching rows.",
    "real": "Think of socks pair. Left sock needs right sock. No pair, no show. JOIN works the same way.",
    "happens": "This query shows student name with course title. Only matched pairs show.",
    "story": "Ravi enrolled in Maths. Sita has no course. Only Ravi shows.",
    "line": "So, INNER JOIN needs match in both tables. No match = remove.",
    "before": [
     [
      "Ravi",
      "Maths"
     ],
     [
      "Sita",
      "no course"
     ]
    ],
    "after": [
     [
      "Ravi",
      "Maths"
     ]
    ],
    "q": "If Sita has no course, JOIN shows her?",
    "a": "A) Yes, with blank",
    "b": "B) No, she is removed",
    "ans": "b",
    "why": "INNER JOIN keeps only matched rows."
   },
   "joins:left-join": {
    "simple": "LEFT JOIN keeps all left rows.",
    "real": "Think of class list. Every name stays. Course is there if joined. LEFT JOIN works the same way.",
    "happens": "This query shows all students. Students with no course show blank course.",
    "story": "Ravi has Maths course. Sita has no course. Both names stay.",
    "line": "So, LEFT JOIN keeps left rows. Missing match shows blank.",
    "before": [
     [
      "Ravi",
      "Maths"
     ],
     [
      "Sita",
      "no course"
     ]
    ],
    "after": [
     [
      "Ravi",
      "Maths"
     ],
     [
      "Sita",
      "blank"
     ]
    ],
    "q": "If student has no course, LEFT JOIN shows?",
    "a": "A) Student with blank",
    "b": "B) Nothing, row removed",
    "ans": "a",
    "why": "LEFT JOIN keeps all left rows."
   },
   "joins:multi-join": {
    "simple": "Two JOINs link three tables.",
    "real": "Think of chain of three hands. First joins second. Second joins third. JOINs work the same way.",
    "happens": "This query joins students and courses tables. It shows name with title.",
    "story": "Ravi id joins enrolment. Enrolment joins Maths course.",
    "line": "So, each JOIN adds one table. Each JOIN needs one ON match.",
    "before": [
     [
      "Ravi",
      "id 1"
     ],
     [
      "Maths",
      "id 1"
     ]
    ],
    "after": [
     [
      "Ravi",
      "Maths"
     ]
    ],
    "q": "How many tables in two JOINs?",
    "a": "A) Three tables",
    "b": "B) Two tables",
    "ans": "a",
    "why": "First table plus two JOINs = three."
   },
   "joins:alias": {
    "simple": "Alias is short name for table.",
    "real": "Think of nickname for a friend. You call him short name. Alias works the same way.",
    "happens": "This query uses s for students table. It shows s.name and s.gpa.",
    "story": "Students table nickname is s. So we write s.name.",
    "line": "So, alias saves typing. s means students table.",
    "before": [
     [
      "students",
      "table"
     ]
    ],
    "after": [
     [
      "s",
      "students"
     ]
    ],
    "q": "If alias is s for students, s.name means?",
    "a": "A) Student name",
    "b": "B) Course name",
    "ans": "a",
    "why": "s means students. So s.name is student name."
   },
   "joins:join-on": {
    "simple": "ON says how rows match.",
    "real": "Think of key and lock pair. Key number must match lock number. ON works the same way.",
    "happens": "This query shows only rows with matching id. ON checks student_id = id.",
    "story": "Ravi id is 1. Enrolment student_id is 1. They match.",
    "line": "So, ON is match rule. Usually it checks id numbers.",
    "before": [
     [
      "Enrolment",
      "student 1"
     ],
     [
      "Student",
      "id 1"
     ]
    ],
    "after": [
     [
      "Matched",
      "row shows"
     ]
    ],
    "q": "Without ON, JOIN can match rows?",
    "a": "A) No, ON is needed",
    "b": "B) Yes, always",
    "ans": "a",
    "why": "ON tells SQL how rows match."
   },
   "set-operators:union": {
    "simple": "UNION joins lists, removes copies.",
    "real": "Think of two lines merged in bank. Duplicate names appear once. UNION works the same way.",
    "happens": "This query joins cities and departments. Each value shows once.",
    "story": "Bristol is in both lists. UNION shows Bristol one time.",
    "line": "So, UNION puts lists together. Copies are removed.",
    "before": [
     [
      "Bristol",
      "in both"
     ],
     [
      "York",
      "in one"
     ]
    ],
    "after": [
     [
      "Bristol",
      "once"
     ],
     [
      "York",
      "once"
     ]
    ],
    "q": "If Bristol is in both lists, UNION shows?",
    "a": "A) Bristol once",
    "b": "B) Bristol two times",
    "ans": "a",
    "why": "UNION removes duplicate rows."
   },
   "set-operators:intersect": {
    "simple": "INTERSECT keeps common rows.",
    "real": "Think of common friends of Ravi and Rani. Friend in both lists stays. INTERSECT works the same way.",
    "happens": "This query shows cities in both results. Only common cities stay.",
    "story": "Bristol is in both lists. Leeds is in one list. Only Bristol stays.",
    "line": "So, INTERSECT keeps both-side rows. One-side rows go away.",
    "before": [
     [
      "Bristol",
      "in both"
     ],
     [
      "Leeds",
      "in one"
     ]
    ],
    "after": [
     [
      "Bristol",
      "common"
     ]
    ],
    "q": "If Leeds is in one list only, INTERSECT?",
    "a": "A) Leeds stays",
    "b": "B) Leeds removed",
    "ans": "b",
    "why": "INTERSECT needs rows in both lists."
   },
   "set-operators:except": {
    "simple": "EXCEPT keeps first list only rows.",
    "real": "Think of Ravi bag minus Rani bag. Items only in Ravi bag stay. EXCEPT works the same way.",
    "happens": "This query shows cities not in second result. Second result rows are removed.",
    "story": "Bristol is in both. York is in first only. Only York stays.",
    "line": "So, EXCEPT subtracts second list. First-only rows remain.",
    "before": [
     [
      "Bristol",
      "in both"
     ],
     [
      "York",
      "first only"
     ]
    ],
    "after": [
     [
      "York",
      "first only"
     ]
    ],
    "q": "If city is in both lists, EXCEPT shows?",
    "a": "A) Yes",
    "b": "B) No",
    "ans": "b",
    "why": "EXCEPT removes second-list rows."
   },
   "set-operators:set-rules": {
    "simple": "Both sides need same columns.",
    "real": "Think of two plates of same size cups. Plates must match to join. Set rules work the same way.",
    "happens": "This query joins names and titles lists. Both sides have one column.",
    "story": "Student list has 1 column. Course list has 1 column. Join works.",
    "line": "So, column count must match. Column order must also match.",
    "before": [
     [
      "Names",
      "1 column"
     ],
     [
      "Titles",
      "1 column"
     ]
    ],
    "after": [
     [
      "Joined",
      "one list"
     ]
    ],
    "q": "If sides have 1 and 2 columns, join works?",
    "a": "A) No, counts differ",
    "b": "B) Yes, always",
    "ans": "a",
    "why": "Both sides need same column count."
   },
   "subqueries:scalar": {
    "simple": "Inner query gives one value.",
    "real": "Think of asking class average first. Then you compare your marks. Subquery works the same way.",
    "happens": "This query shows students above average GPA. Average comes from inner query.",
    "story": "Class average is 3.2. Ravi GPA is 3.5. Ravi stays.",
    "line": "So, inner query runs first. Outer query uses that value.",
    "before": [
     [
      "Ravi",
      "3.5"
     ],
     [
      "Average",
      "3.2"
     ]
    ],
    "after": [
     [
      "Ravi",
      "above"
     ]
    ],
    "q": "If average is 3.2, GPA 3.5 student stays?",
    "a": "A) Yes",
    "b": "B) No",
    "ans": "a",
    "why": "3.5 is above average 3.2."
   },
   "subqueries:in-sub": {
    "simple": "IN subquery gives list to check.",
    "real": "Think of toppers list from teacher. Only names in list get prize. IN subquery works the same way.",
    "happens": "This query shows enrollments of high GPA students. List comes from inner query.",
    "story": "Ravi id is in topper list. Sita id is not. Only Ravi stays.",
    "line": "So, inner query makes list. Outer query checks list.",
    "before": [
     [
      "Ravi",
      "in list"
     ],
     [
      "Sita",
      "not in list"
     ]
    ],
    "after": [
     [
      "Ravi",
      "in list"
     ]
    ],
    "q": "If id is in inner list, row stays?",
    "a": "A) Yes",
    "b": "B) No",
    "ans": "a",
    "why": "IN keeps rows matching inner list."
   },
   "subqueries:from-sub": {
    "simple": "FROM subquery makes temp table.",
    "real": "Think of first make small table. Then sort that small table. FROM subquery works the same way.",
    "happens": "This query counts per city first. Outer query sorts that count.",
    "story": "Inner query gives city counts. Outer query sorts counts big to small.",
    "line": "So, inner result acts like table. Outer query reads it.",
    "before": [
     [
      "City counts",
      "inner"
     ],
     [
      "Sort",
      "outer"
     ]
    ],
    "after": [
     [
      "Sorted",
      "counts"
     ]
    ],
    "q": "FROM subquery result acts like?",
    "a": "A) Temp table",
    "b": "B) Single value",
    "ans": "a",
    "why": "FROM subquery result is like a table."
   },
   "subqueries:nested-filter": {
    "simple": "Outer query uses inner value to filter.",
    "real": "Think of pass mark from teacher. Teacher note decides who passes. It works the same way.",
    "happens": "This query shows students at or above average. Average comes from inner query.",
    "story": "Average GPA is 3.2. Ravi GPA is 3.5. Ravi stays.",
    "line": "So, filter value can come from another query. It need not be fixed.",
    "before": [
     [
      "Ravi",
      "3.5"
     ],
     [
      "Average",
      "3.2"
     ]
    ],
    "after": [
     [
      "Ravi",
      "stays"
     ]
    ],
    "q": "If GPA >= average, 3.5 vs 3.2 stays?",
    "a": "A) Yes",
    "b": "B) No",
    "ans": "a",
    "why": "3.5 is equal or above 3.2."
   },
   "single-row-functions:upper": {
    "simple": "UPPER makes text big letters.",
    "real": "Think of shouting name in caps lock. Small letters become big. UPPER works the same way.",
    "happens": "This query shows names in big letters. Original names change case.",
    "story": "Ravi name is Ravi. UPPER shows RAVI.",
    "line": "So, UPPER works per row. It returns one value per row.",
    "before": [
     [
      "Ravi",
      "Ravi"
     ],
     [
      "Rani",
      "Rani"
     ]
    ],
    "after": [
     [
      "RAVI",
      "big letters"
     ],
     [
      "RANI",
      "big letters"
     ]
    ],
    "q": "If name is Ravi, UPPER(name) gives?",
    "a": "A) RAVI",
    "b": "B) ravi",
    "ans": "a",
    "why": "UPPER makes all big letters."
   },
   "single-row-functions:lower": {
    "simple": "LOWER makes text small letters.",
    "real": "Think of whisper mode button. Big letters become small. LOWER works the same way.",
    "happens": "This query shows names in small letters. Original names change case.",
    "story": "Rani name is RANI. LOWER shows rani.",
    "line": "So, LOWER works per row. It returns one value per row.",
    "before": [
     [
      "RANI",
      "big"
     ],
     [
      "RAVI",
      "big"
     ]
    ],
    "after": [
     [
      "rani",
      "small"
     ],
     [
      "ravi",
      "small"
     ]
    ],
    "q": "If name is RANI, LOWER(name) gives?",
    "a": "A) rani",
    "b": "B) RANI",
    "ans": "a",
    "why": "LOWER makes all small letters."
   },
   "single-row-functions:length": {
    "simple": "LENGTH counts characters in text.",
    "real": "Think of counting letters in a word. You count each letter. LENGTH works the same way.",
    "happens": "This query shows name length number. Longer names can come first.",
    "story": "Ravi has 4 letters. Ana has 3 letters.",
    "line": "So, LENGTH gives count number. It counts each character.",
    "before": [
     [
      "Ravi",
      "4"
     ],
     [
      "Ana",
      "3"
     ]
    ],
    "after": [
     [
      "Ravi",
      "4"
     ],
     [
      "Ana",
      "3"
     ]
    ],
    "q": "If name is Ana, LENGTH gives?",
    "a": "A) 3",
    "b": "B) 1",
    "ans": "a",
    "why": "A-n-a is 3 characters."
   },
   "single-row-functions:round": {
    "simple": "ROUND cuts decimal places.",
    "real": "Think of money rounded to rupees. 3.6 becomes 4. ROUND works the same way.",
    "happens": "This query rounds GPA to one decimal. Values look clean.",
    "story": "GPA 3.56 rounds to 3.6. GPA 3.54 rounds to 3.5.",
    "line": "So, ROUND(gpa,1) keeps one decimal. ROUND(gpa,0) gives whole number.",
    "before": [
     [
      "3.56",
      "GPA"
     ],
     [
      "3.54",
      "GPA"
     ]
    ],
    "after": [
     [
      "3.6",
      "rounded"
     ],
     [
      "3.5",
      "rounded"
     ]
    ],
    "q": "If ROUND(3.56,1), value is?",
    "a": "A) 3.6",
    "b": "B) 3.5",
    "ans": "a",
    "why": "Second decimal 6 rounds up."
   },
   "single-row-functions:concat": {
    "simple": "CONCAT joins texts together.",
    "real": "Think of joining name tag pieces. Name plus city in one tag. CONCAT works the same way.",
    "happens": "This query shows name and city in one column. Texts join into one.",
    "story": "Ravi plus Bristol becomes Ravi - Bristol.",
    "line": "So, CONCAT joins columns and words. Result is one text.",
    "before": [
     [
      "Ravi",
      "name"
     ],
     [
      "Bristol",
      "city"
     ]
    ],
    "after": [
     [
      "Ravi - Bristol",
      "one text"
     ]
    ],
    "q": "If CONCAT(name, city), result is?",
    "a": "A) One joined text",
    "b": "B) Two columns",
    "ans": "a",
    "why": "CONCAT joins into one text value."
   },
   "operators:_lesson": {
    "simple": "Operators check values and pick rows.",
    "real": "Think of a shop filter. You pick red shirt only. Operators work the same way.",
    "happens": "This topic teaches =, >=, !=, AND, OR and more. Pick any card below.",
    "story": "Ravi wants red shirt. Shop shows red shirt only.",
    "line": "So, operators test values. SQL keeps the row when test is true.",
    "before": [
     [
      "Red shirt",
      "keep"
     ],
     [
      "Blue shirt",
      "remove"
     ]
    ],
    "after": [
     [
      "Red shirt",
      "keep"
     ]
    ],
    "q": "If price = 500, price 500 item stays?",
    "a": "A) Yes",
    "b": "B) No",
    "ans": "a",
    "why": "500 is exactly same. So it stays."
   },
   "aggregate:_lesson": {
    "simple": "Aggregate joins many rows into one number.",
    "real": "Think of class total marks. Many numbers become one total. Aggregate works the same way.",
    "happens": "COUNT counts rows. SUM adds values. AVG gives average value.",
    "story": "Three students marks add to one total.",
    "line": "So, aggregate works on group of rows. Result is one number.",
    "before": [
     [
      "3 rows",
      "in"
     ],
     [
      "1 number",
      "out"
     ]
    ],
    "after": [
     [
      "1 number",
      "out"
     ]
    ],
    "q": "If SUM of 2 and 3, result is?",
    "a": "A) 5",
    "b": "B) 1",
    "ans": "a",
    "why": "2 plus 3 is 5."
   },
   "order-by:_lesson": {
    "simple": "ORDER BY sorts rows in order.",
    "real": "Think of kids by height line. Shortest first or tallest first. ORDER BY works the same way.",
    "happens": "ASC sorts small to big. DESC sorts big to small.",
    "story": "Ravi is short. Rani is tall. Order changes by ASC or DESC.",
    "line": "So, ORDER BY fixes row order. LIMIT then cuts rows.",
    "before": [
     [
      "Ravi",
      "small"
     ],
     [
      "Rani",
      "big"
     ]
    ],
    "after": [
     [
      "Ravi",
      "first in ASC"
     ]
    ],
    "q": "If ASC, smallest row comes?",
    "a": "A) First",
    "b": "B) Last",
    "ans": "a",
    "why": "ASC puts small first."
   },
   "group-by:_lesson": {
    "simple": "GROUP BY puts same value rows together.",
    "real": "Think of fruit baskets by fruit name. Each basket is one group. GROUP BY works the same way.",
    "happens": "COUNT, SUM, AVG work per group. HAVING filters finished groups.",
    "story": "Apples go in one basket. Mangoes go in next basket.",
    "line": "So, GROUP BY makes groups. Then group functions run.",
    "before": [
     [
      "Apples",
      "basket 1"
     ],
     [
      "Mangoes",
      "basket 2"
     ]
    ],
    "after": [
     [
      "Apples",
      "group"
     ],
     [
      "Mangoes",
      "group"
     ]
    ],
    "q": "If GROUP BY city, groups are?",
    "a": "A) Per city",
    "b": "B) All rows one",
    "ans": "a",
    "why": "Same city rows form one group."
   },
   "case:_lesson": {
    "simple": "CASE checks IF, then ELSE.",
    "real": "Think of price by age. Child price or full price. CASE works the same way.",
    "happens": "First true WHEN gives value. ELSE gives last value.",
    "story": "Child gets low price. Adult gets full price.",
    "line": "So, WHEN is test. THEN is answer. ELSE is fallback.",
    "before": [
     [
      "Child",
      "low price"
     ],
     [
      "Adult",
      "full price"
     ]
    ],
    "after": [
     [
      "Child",
      "low"
     ],
     [
      "Adult",
      "full"
     ]
    ],
    "q": "If no WHEN true, ELSE runs?",
    "a": "A) Yes",
    "b": "B) No",
    "ans": "a",
    "why": "ELSE is last fallback value."
   },
   "window:_lesson": {
    "simple": "Window gives rank, rows stay separate.",
    "real": "Think of class rank list. Each student row stays. Window works the same way.",
    "happens": "OVER says which rows form window. PARTITION BY splits windows.",
    "story": "Each city has own rank list. Rows still stay separate.",
    "line": "So, window adds number per row. Rows do not merge.",
    "before": [
     [
      "Ravi",
      "row 1"
     ],
     [
      "Rani",
      "row 2"
     ]
    ],
    "after": [
     [
      "Ravi",
      "rank 1"
     ],
     [
      "Rani",
      "rank 2"
     ]
    ],
    "q": "Window function merges rows?",
    "a": "A) No, rows stay",
    "b": "B) Yes, one row",
    "ans": "a",
    "why": "Window keeps each row separate."
   },
   "ranking:_lesson": {
    "simple": "Ranking gives number rank per row.",
    "real": "Think of sports rank list. First, second, third places. Ranking works the same way.",
    "happens": "ROW_NUMBER gives 1,2,3. RANK shares rank then skips.",
    "story": "Two kids tie at rank 1. Next rank depends on function.",
    "line": "So, ranking numbers rows in order. Tie rule differs.",
    "before": [
     [
      "Tie",
      "rank 1"
     ],
     [
      "Next",
      "rank ?"
     ]
    ],
    "after": [
     [
      "Tie",
      "1 and 1"
     ]
    ],
    "q": "ROW_NUMBER tie gives same number?",
    "a": "A) No, new number",
    "b": "B) Yes, same",
    "ans": "a",
    "why": "ROW_NUMBER never repeats number."
   },
   "joins:_lesson": {
    "simple": "JOIN links two tables by id.",
    "real": "Think of student card plus course card. Id joins both cards. JOIN works the same way.",
    "happens": "ON says how rows match. LEFT JOIN keeps left rows.",
    "story": "Ravi id 1 matches enrolment id 1.",
    "line": "So, JOIN needs shared id. ON tells match rule.",
    "before": [
     [
      "Student",
      "id 1"
     ],
     [
      "Course",
      "id 1"
     ]
    ],
    "after": [
     [
      "Joined",
      "row"
     ]
    ],
    "q": "JOIN links tables by?",
    "a": "A) Shared id",
    "b": "B) Row number",
    "ans": "a",
    "why": "ON matches using shared id."
   },
   "set-operators:_lesson": {
    "simple": "Set operators join two query results.",
    "real": "Think of two lists joined in one page. Common rules apply. Set operators work the same way.",
    "happens": "UNION joins and removes copies. INTERSECT keeps common rows.",
    "story": "Two lists join into one page.",
    "line": "So, both sides must match columns. Then lists combine.",
    "before": [
     [
      "List A",
      "result"
     ],
     [
      "List B",
      "result"
     ]
    ],
    "after": [
     [
      "Combined",
      "result"
     ]
    ],
    "q": "UNION removes copies?",
    "a": "A) Yes",
    "b": "B) No",
    "ans": "a",
    "why": "UNION removes duplicate rows."
   },
   "subqueries:_lesson": {
    "simple": "Subquery is query inside query.",
    "real": "Think of asking average first. Then compare your marks. Subquery works the same way.",
    "happens": "Inner query runs first. Outer query uses its result.",
    "story": "Teacher finds average. Then students compare marks.",
    "line": "So, inner runs first. Outer uses inner result.",
    "before": [
     [
      "Inner",
      "first"
     ],
     [
      "Outer",
      "second"
     ]
    ],
    "after": [
     [
      "Outer",
      "uses result"
     ]
    ],
    "q": "Which runs first, inner or outer?",
    "a": "A) Inner query",
    "b": "B) Outer query",
    "ans": "a",
    "why": "Inner query runs first."
   },
   "single-row-functions:_lesson": {
    "simple": "Function works on one row at a time.",
    "real": "Think of stamping each form one by one. Each form gets stamp. Function works the same way.",
    "happens": "UPPER, LOWER change case. LENGTH counts characters.",
    "story": "Each name gets big letters one by one.",
    "line": "So, one row in, one value out.",
    "before": [
     [
      "Ravi",
      "RAVI"
     ],
     [
      "Rani",
      "RANI"
     ]
    ],
    "after": [
     [
      "RAVI",
      "row 1"
     ],
     [
      "RANI",
      "row 2"
     ]
    ],
    "q": "UPPER works on how many rows?",
    "a": "A) One row at a time",
    "b": "B) All rows together",
    "ans": "a",
    "why": "Single row function works one by one."
   }
  };
  function simpleFor(topicId, itemId) {
    var k = String(topicId || '') + ':' + String(itemId || '_lesson');
    return SIMPLE_EN[k] || SIMPLE_EN[String(topicId || '') + ':_lesson'] || null;
  }
  function simpleSentences(text) {
    var out = []; var cur = '';
    String(text || '').split(/(?<=[.!?])\s+/).forEach(function (s) { var t = String(s || '').trim(); if (t) { out.push(t); } });
    return out;
  }
  function simpleHTML(text) {
    return simpleSentences(text).map(function (s) { return '<p>' + escapeHTML(s) + '</p>'; }).join('');
  }
  function cleanForQuiz(text) {
    return String(text || '')
      .replace(/\bcondition(s)?\b/gi, 'test')
      .replace(/\bevaluates?\b/gi, 'checks')
      .replace(/\bpredicate\b/gi, 'test')
      .replace(/\boperand\b/gi, 'value');
  }
  function shorten10(text, fallback) {
    var sents = simpleSentences(cleanForQuiz(text));
    var picked = [];
    for (var i = 0; i < sents.length; i++) {
      var w = sents[i].split(/\s+/).filter(Boolean);
      if (w.length > 10) { w = w.slice(0, 10); if (w[w.length - 1].slice(-1) !== '.') { w[w.length - 1] += '.'; } picked.push(w.join(' ')); }
      else { picked.push(sents[i]); }
    }
    var joined = picked.join(' ').trim();
    return joined || String(fallback || '').trim();
  }
  function quizOptionsHTML(d) {
    if (!d) { return ''; }
    return '<button type="button" class="btn small ghost simple-quiz-opt" data-quiz-opt="a">' + escapeHTML(d.a) + '</button>' +
      '<button type="button" class="btn small ghost simple-quiz-opt" data-quiz-opt="b">' + escapeHTML(d.b) + '</button>';
  }
  function simpleBoxHTML(d, kindLabel) {
    if (!d) { return ''; }
    var head = kindLabel ? '<p class="panel-label">' + escapeHTML(kindLabel) + '</p>' : '';
    return '<div class="simple-layer simple-layer--' + kindLabel.toLowerCase().replace(/[^a-z]+/g, '-') + '">' + head + simpleHTML(d) + '</div>';
  }
  var simpleConfusedOpen = false;
  var simpleQuizPicked = null;
  function resetSimpleState() { simpleConfusedOpen = false; simpleQuizPicked = null; }
  function renderSimpleLayers(detailEl, data) {
    if (!detailEl || !data) { return; }
    var host = detailEl.querySelector('[data-simple-layers]');
    if (!host) { return; }
    var open = simpleConfusedOpen;
    var picked = simpleQuizPicked;
    var beforeRows = (data.before || []).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + escapeHTML(c) + '</td>'; }).join('') + '</tr>'; }).join('');
    var afterRows = (data.after || []).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + escapeHTML(c) + '</td>'; }).join('') + '</tr>'; }).join('');
    var quizMsg = '';
    var quizClass = '';
    if (picked) {
      var right = picked === data.ans;
      quizClass = right ? ' is-right' : ' is-wrong';
      quizMsg = '<p class="simple-quiz-why">' + escapeHTML((right ? 'Correct. ' : 'Not correct. ') + data.why) + '</p>';
    }
    host.innerHTML =
      '<div class="simple-layer simple-layer--real"><p class="panel-label">Real Life Example</p>' + simpleHTML(data.real) + '</div>' +
      '<div class="simple-layer simple-layer--happens"><p class="panel-label">What Happens in Query</p>' + simpleHTML(data.happens) + '</div>' +
      '<button type="button" class="btn small ghost simple-confused-btn" id="btn-simple-confused" aria-expanded="' + String(open) + '" aria-controls="simple-confused-box">' +
        (open ? 'Got it! Hide Example' : 'Still Confused? Click for Easiest Example \u{1F914}') +
      '</button>' +
      '<div class="simple-confused-box" id="simple-confused-box" data-open="' + String(open) + '"' + (open ? '' : ' hidden') + '>' +
        '<div class="simple-layer"><p class="panel-label">Small Story</p>' + simpleHTML(data.story) + '</div>' +
        '<div class="simple-before-after">' +
          '<div><p class="panel-label">Before</p><div class="table-wrap small"><table class="rows-table simple-mini-table"><tbody>' + beforeRows + '</tbody></table></div></div>' +
          '<div><p class="panel-label">After</p><div class="table-wrap small"><table class="rows-table simple-mini-table"><tbody>' + afterRows + '</tbody></table></div></div>' +
        '</div>' +
        simpleHTML(data.line) +
      '</div>' +
      '<div class="simple-quiz' + quizClass + '"><p class="panel-label">Check Understanding</p>' +
        '<p class="simple-quiz-q">' + escapeHTML(data.q) + '</p>' +
        '<div class="simple-quiz-opts" role="group" aria-label="Check understanding answers">' + quizOptionsHTML(data) + '</div>' +
        quizMsg +
      '</div>';
    var btn = host.querySelector('#btn-simple-confused');
    if (btn) { btn.addEventListener('click', function () { simpleConfusedOpen = !simpleConfusedOpen; renderSimpleLayers(detailEl, data); }); }
    host.querySelectorAll('[data-quiz-opt]').forEach(function (opt) {
      opt.addEventListener('click', function () { simpleQuizPicked = opt.getAttribute('data-quiz-opt'); renderSimpleLayers(detailEl, data); });
    });
  }

  var CONCEPT_ICONS = { '=': '\u{1F3AF}', '>=': '\u{1F4C8}', '!=': '\u{1F6AB}', 'AND': '\u{2795}', 'OR': '\u{1F500}', 'LIKE': '\u{1F50D}', 'IN': '\u{1F4CB}', 'BETWEEN': '\u{2194}\u{FE0F}', 'IS NULL': '\u{2753}', 'COUNT': '\u{1F522}', 'SUM': '\u{2795}', 'AVG': '\u{2696}\u{FE0F}', 'MIN': '\u{2B07}\u{FE0F}', 'MAX': '\u{2B06}\u{FE0F}', 'CASE': '\u{1F500}', 'JOIN': '\u{1F517}', 'UNION': '\u{2B50}' };
  function conceptIcon(title) {
    var t = String(title || '').toUpperCase();
    var keys = Object.keys(CONCEPT_ICONS).sort(function (a, b) { return b.length - a.length; });
    for (var i = 0; i < keys.length; i++) { if (t.indexOf(keys[i]) !== -1) { return CONCEPT_ICONS[keys[i]] + ' '; } }
    return '';
  }
  function simpleSummary(text, fallback) {
    var s = String(text || '').trim();
    if (s) { var m = s.match(/^[^.!?]+[.!?]?/); if (m && m[0].trim()) { return m[0].trim(); } }
    return String(fallback || '').trim();
  }
  function scrollActiveIntoList(listEl, instant) {
    if (!listEl || !listEl.querySelector) { return; }
    var active = listEl.querySelector('.is-on');
    if (!active) { return; }
    if (active.scrollIntoView) {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      try { active.scrollIntoView({ block: 'nearest', inline: 'start', behavior: (instant || reduce) ? 'auto' : 'smooth' }); } catch (e) { active.scrollIntoView(); }
    }
  }
  function updateListFade(listEl) {
    if (!listEl) { return; }
    var hasMore = false;
    try { hasMore = (listEl.scrollHeight - listEl.scrollTop - listEl.clientHeight > 8) || (listEl.scrollWidth - listEl.scrollLeft - listEl.clientWidth > 8); } catch (e) { hasMore = false; }
    listEl.classList.toggle('no-fade', !hasMore);
  }
  function refreshListFade(listEl) { updateListFade(listEl); }
  function currentLessonIds() {
    var les = LESSONS[lessonIndex] || {};
    var topic = TOPICS[lessonIndex] || {};
    var item = (les.items && les.items[lessonItemIndex]) || null;
    return { topicId: topic.id || '', itemId: item ? (item.id || '') : '_lesson', les: les, item: item, topic: topic };
  }
  function simpleDataFor(ids) {
    var d = simpleFor(ids.topicId, ids.itemId);
    if (d) { return d; }
    var title = ids.item ? ids.item.title : (ids.les.name || ids.topic.title || 'Topic');
    var fallbackReal = "Think of a shop. You pick only what you need. SQL picks rows the same way.";
    var note = ids.item ? (ids.item.exampleNote || ids.item.short || '') : (ids.les.exampleNote || ids.les.text || '');
    return { simple: title + ' checks rows and picks needed rows.', real: fallbackReal, happens: shorten10(note, 'This query shows only needed rows. Others are hidden.'), story: 'Ravi has 5 mangoes. Rani has 5 mangoes. Both counts are same.', line: 'So, same value = Keep. Different value = Remove.', before: [['Ravi','keep'],['Rani','remove']], after: [['Ravi','keep']], q: "If city = 'Hyderabad', who is shown?", a: 'A) Ravi from Hyderabad', b: 'B) Priya from Chennai', ans: 'a', why: 'Ravi city is same. Priya city is not same.' };
  }
  function ensureSimpleLayers(detailEl) {
    if (!detailEl) { return null; }
    var host = detailEl.querySelector('[data-simple-layers]');
    if (host) { return host; }
    host = document.createElement('div');
    host.setAttribute('data-simple-layers', '');
    host.className = 'simple-layers';
    var anchor = detailEl.querySelector('#lesson-items') || detailEl.querySelector('#lesson-main-example');
    if (anchor && anchor.parentNode === detailEl) { detailEl.insertBefore(host, anchor); }
    else if (els.lessonText && els.lessonText.parentNode === detailEl) { detailEl.insertBefore(host, els.lessonText.nextSibling); }
    else { detailEl.appendChild(host); }
    return host;
  }

  function renderLearnProgress() {
    var total = LESSONS.length + TASKS.length;
    var done = learnDoneCount();
    var pct = total ? Math.round((done / total) * 100) : 0;
    if (els.learnProgressText) { animateCount(els.learnProgressText, done, ' / ' + total + ' done'); }
    if (els.learnLessonsMeta) {
      var ld = 0;
      LESSONS.forEach(function (_, i) { if (isLessonDone(i)) { ld++; } });
      els.learnLessonsMeta.textContent = ld + ' / ' + LESSONS.length + ' done';
    }
    if (els.learnPracticeMeta) {
      var td = 0;
      TASKS.forEach(function (_, i) { if (isTaskDone(i)) { td++; } });
      els.learnPracticeMeta.textContent = td + ' / ' + TASKS.length + ' solved';
    }
    if (els.learnProgressFill) { els.learnProgressFill.style.width = pct + '%'; if (pct > 0 && pct < 100) { els.learnProgressFill.classList.add('tick'); } else { els.learnProgressFill.classList.remove('tick'); } }
    if (els.learnProgressTrack) { els.learnProgressTrack.setAttribute('aria-valuenow', String(pct)); }
  }
  function learnCardHTML(kind, item, i, done) {
    var state = done ? (kind === 'lesson' ? 'Done' : 'Solved') : (kind === 'lesson' ? 'Start' : item.difficulty);
    return '<button type="button" class="learn-card' + (done ? ' is-done' : '') + '" data-learn-kind="' + kind + '" data-learn-index="' + i + '">' +
      '<span class="learn-card-num">' + (done ? '&#10003;' : (i + 1)) + '</span>' +
      '<span class="learn-card-main"><span class="learn-card-name">' + escapeHTML(item.name) + '</span>' +
      '<span class="learn-card-sub">' + escapeHTML(item.sub || '') + '</span></span>' +
      '<span class="learn-card-state' + (done ? ' is-done' : '') + '">' + escapeHTML(state) + '</span></button>';
  }
  function topicDoneCount(t, i) { return isLessonDone(i) ? 1 : 0; }
  function topicStateText(t, i) {
    if (isLessonDone(i)) { return 'Done'; }
    if (i === lessonIndex) { return 'In Progress'; }
    return 'Start';
  }
  function renderLessonList() {
    if (!els.lessonList) { return; }
    els.lessonList.innerHTML = TOPICS.map(function (t, i) {
      var total = topicTotalFor(t);
      var doneN = topicDoneFor(t, i);
      var done = doneN >= total && total > 0;
      var state = done ? 'Done' : (i === lessonIndex ? 'In Progress' : (doneN > 0 ? 'In Progress' : 'Start'));
      var meta = (t.items && t.items.length) ? (doneN + ' / ' + total + ' done') : (isLessonDone(i) ? '1 / 1 done' : '0 / 1 done');
      return '<button type="button" class="learn-topic-card' + (done ? ' is-done' : '') + '" style="--reveal-delay:' + (i * 50) + 'ms" data-reveal is-inview data-learn-kind="lesson" data-learn-index="' + i + '">' +
        '<span class="learn-card-num">' + (done ? '&#10003;' : (i + 1)) + '</span>' +
        '<span class="learn-card-main"><span class="learn-card-name">' + escapeHTML(t.title) + '</span>' +
        '<span class="learn-card-sub">' + escapeHTML(t.description || '') + '</span></span>' +
        '<span class="learn-topic-side"><span class="learn-card-state' + (done ? ' is-done' : (state === 'In Progress' ? ' is-progress' : '')) + '">' + escapeHTML(state) + '</span>' +
        '<span class="learn-card-coding">' + escapeHTML(meta) + '</span></span></button>';
    }).join('');
    Array.prototype.forEach.call(els.lessonList.querySelectorAll('.learn-topic-card'), function (btn) {
      btn.classList.toggle('is-on', Number(btn.getAttribute('data-learn-index')) === lessonIndex);
    });
    markReveals(els.lessonList);
    if (typeof window !== 'undefined') { window.requestAnimationFrame(function () { scrollActiveIntoList(els.lessonList); refreshListFade(els.lessonList); }); }
  }
  function renderPracticeList() {
    if (!els.practiceList) { return; }
    els.practiceList.innerHTML = TOPICS.map(function (t, i) {
      var qs = t.practiceQuestions || [];
      var solved = 0;
      qs.forEach(function (_, qi) {
        var gi = topicTaskStart(i) + qi;
        if (isTaskDone(gi)) { solved++; }
      });
      var doneAll = qs.length > 0 && solved >= qs.length;
      var isActive = practiceTopicIndex === i;
      return '<button type="button" class="learn-topic-card learn-topic-card--practice' + (doneAll ? ' is-done' : '') + (isActive ? ' is-on' : '') + '" style="--reveal-delay:' + (i * 50) + 'ms" data-reveal is-inview data-practice-topic="' + i + '">' +
        '<span class="learn-card-num">' + (doneAll ? '&#10003;' : (i + 1)) + '</span>' +
        '<span class="learn-card-main"><span class="learn-card-name">' + escapeHTML(t.title) + '</span>' +
        '<span class="learn-card-sub">' + escapeHTML(t.description || '') + '</span></span>' +
        '<span class="learn-topic-side"><span class="learn-card-state' + (doneAll ? ' is-done' : '') + '">' + (doneAll ? 'Done' : (solved > 0 ? 'In Progress' : 'Start')) + '</span>' +
        '<span class="learn-card-coding">' + solved + ' / ' + qs.length + ' solved</span></span></button>';
    }).join('');
    renderPracticeSections();
    markReveals(els.practiceList);
    if (typeof window !== 'undefined') { window.requestAnimationFrame(function () { scrollActiveIntoList(els.practiceList); refreshListFade(els.practiceList); }); }
  }
  function renderPracticeSections() {
    var host = els.practiceSections; if (!host) { return; }
    var topic = TOPICS[practiceTopicIndex]; if (!topic) { host.innerHTML=''; return; }
    var qs = topic.practiceQuestions || [];
    // group by section, keep first-seen order
    var order=[]; var groups={};
    qs.forEach(function (q, qi) {
      var sec = q.section || 'Practice'; if (!groups[sec]) { groups[sec]=[]; order.push(sec); }
      groups[sec].push({ q: q, qi: qi });
    });
    var start = topicTaskStart(practiceTopicIndex);
    host.innerHTML = order.map(function (sec) {
      var items = groups[sec].map(function (it) {
        var gi = start + it.qi; var done = isTaskDone(gi);
        var active = gi === taskIndex;
        return '<button type="button" class="practice-q-card' + (done ? ' is-done' : '') + (active ? ' is-on' : '') + '" data-practice-q="' + gi + '">' +
          '<span class="practice-q-num">' + (done ? '&#10003;' : (it.qi + 1)) + '</span>' +
          '<span class="practice-q-main"><span class="practice-q-name">' + escapeHTML(it.q.title || it.q.name || 'Question') + '</span>' +
          '<span class="practice-q-meta">' + escapeHTML(it.q.difficulty || 'Easy') + (it.q.lc ? ' · ' + escapeHTML(it.q.lc) : '') + '</span></span></button>';
      }).join('');
      return '<div class="practice-section-group"><p class="panel-label practice-section-title">' + escapeHTML(sec) + '</p>' + items + '</div>';
    }).join('');
    host.scrollTop = 0;
    var activeQuestion = host.querySelector('.practice-q-card.is-on');
    if (activeQuestion && typeof window !== 'undefined') {
      window.requestAnimationFrame(function () {
        var questionTop = activeQuestion.getBoundingClientRect().top;
        var listTop = host.getBoundingClientRect().top;
        host.scrollTop = Math.max(0, host.scrollTop + questionTop - listTop - 76);
      });
    }
  }
  function topicTaskStart(topicIdx) {
    var n = 0;
    for (var i = 0; i < topicIdx && i < TOPICS.length; i++) { n += (TOPICS[i].practiceQuestions || []).length; }
    return n;
  }
  function practiceIdxForTopic(topicIdx) {
    var start = topicTaskStart(topicIdx);
    var count = (TOPICS[topicIdx].practiceQuestions || []).length;
    for (var i = 0; i < count; i++) { if (!isTaskDone(start + i)) { return start + i; } }
    return start;
  }
  function renderLearnLists() { renderLessonList(); renderPracticeList(); renderLearnProgress(); }
  function setLearnTab(tab) {
    learnTab = tab === 'practice' ? 'practice' : 'lessons';
    var lessonsOn = learnTab === 'lessons';
    var tabLessons = document.getElementById('tab-lessons');
    var tabPractice = document.getElementById('tab-practice');
    var paneLessons = document.getElementById('learn-lessons-pane');
    var panePractice = document.getElementById('learn-practice-pane');
    if (tabLessons) { tabLessons.classList.toggle('is-on', lessonsOn); tabLessons.setAttribute('aria-selected', String(lessonsOn)); }
    if (tabPractice) { tabPractice.classList.toggle('is-on', !lessonsOn); tabPractice.setAttribute('aria-selected', String(!lessonsOn)); }
    if (paneLessons) { paneLessons.hidden = !lessonsOn; }
    if (panePractice) { panePractice.hidden = lessonsOn; }
    window.requestAnimationFrame(function () {
      if (!lessonsOn) { markReveals(panePractice); } else { markReveals(paneLessons); }
    });
  }
  function renderExpected(task) {
    if (!els.practiceExpected || !task) { return; }
    try {
      var out = task.visible ? runWithData(task.check, task.visible) : (ADV ? ADV.run(task.check, SQL) : SQL.run(task.check));
      var cols = out.result.columns;
      var rows = out.result.rows;
      els.practiceExpected.innerHTML = rows.length
        ? tableHTML(cols, rows, 'small') + '<p class="muted">' + rows.length + ' row' + plural(rows.length) + '</p>'
        : '<p class="empty-note">The expected result has no rows.</p>';
    } catch (e) {
      els.practiceExpected.innerHTML = '<p class="empty-note">Expected result could not be made for this question.</p>';
    }
  }
  function openLearn() {
    vizStop();
    hideViz();
    savedQuery = els.sql.value;
    showPanel('learn');
    setLearnTab(learnTab);
    renderLearnLists();
    showLesson();
    showTask();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function onLearnClick(event) {
    var tab = event.target.closest('[data-learn-tab]');
    if (tab) { setLearnTab(tab.getAttribute('data-learn-tab')); return; }
    var itemCard = event.target.closest('[data-item-index]');
    if (itemCard && els.lessonItems && els.lessonItems.contains(itemCard)) {
      lessonItemIndex = Number(itemCard.getAttribute('data-item-index')) || 0;
      itemCard.classList.remove('pop'); void itemCard.offsetWidth; itemCard.classList.add('pop');
      showLesson();
      return;
    }
    var practiceQCard = event.target.closest('[data-practice-q]');
    if (practiceQCard) {
      savePracticeAnswer();
      taskIndex = clampLearnIndex(Number(practiceQCard.getAttribute('data-practice-q')) || 0, TASKS.length);
      showTask(); return;
    }
    var practiceTopicCard = event.target.closest('[data-practice-topic]');
    if (practiceTopicCard) {
      practiceTopicIndex = clampLearnIndex(Number(practiceTopicCard.getAttribute('data-practice-topic')) || 0, TOPICS.length);
      taskIndex = practiceIdxForTopic(practiceTopicIndex);
      showTask();
      return;
    }
    var card = event.target.closest('.learn-card, .learn-topic-card');
    if (card) {
      var idx = Number(card.getAttribute('data-learn-index'));
      if (card.getAttribute('data-learn-kind') === 'lesson') { lessonIndex = clampLearnIndex(idx, LESSONS.length); lessonItemIndex = 0; showLesson(); }
      else { taskIndex = clampLearnIndex(idx, TASKS.length); showTask(); }
      return;
    }
    var id = event.target.id;
    if (id === 'btn-lesson-prev') { lessonIndex = clampLearnIndex(lessonIndex - 1, LESSONS.length); lessonItemIndex = 0; showLesson(); }
    else if (id === 'btn-lesson-next') { lessonIndex = clampLearnIndex(lessonIndex + 1, LESSONS.length); lessonItemIndex = 0; showLesson(); }
    else if (id === 'btn-lesson-done') { toggleLessonDone(); }
    else if (id === 'btn-lesson-load') { loadLessonToPlayground(); }
    else if (id === 'btn-item-load') { loadLessonItemToPlayground(); }
    else if (id === 'btn-item-done') { toggleLessonItemDone(); }
    else if (id === 'btn-item-load') { loadLessonItemToPlayground(); }
    else if (id === 'btn-item-done') { toggleLessonItemDone(); }
    else if (id === 'btn-practice-hint') { togglePracticeHint(); }
    else if (id === 'btn-practice-run') { runPracticeQuery(); }
    else if (id === 'btn-practice-viz') { openPracticeViz(); }
    else if (id === 'btn-practice-prev') { savePracticeAnswer(); taskIndex = clampLearnIndex(taskIndex - 1, TASKS.length); showTask(); }
    else if (id === 'btn-practice-next') { savePracticeAnswer(); taskIndex = clampLearnIndex(taskIndex + 1, TASKS.length); showTask(); }
    else if (id === 'btn-check-task') { checkTask(); }
    else if (id === 'btn-practice-reset') { resetTaskAnswer(); }
    else if (id === 'btn-toggle-expected') { togglePracticeExpected(); }
    else if (id === 'btn-practice-load') { loadTask(); }
    else if (id === 'btn-practice-to-lessons') { setLearnTab('lessons'); showLesson(); }
  }
  function togglePracticeHint() {
    var btn = document.getElementById('btn-practice-hint');
    if (!els.practiceHint) { return; }
    var open = els.practiceHint.hidden;
    els.practiceHint.hidden = !open;
    if (btn) { btn.textContent = open ? 'Hide hint' : 'Show hint'; btn.setAttribute('aria-expanded', String(open)); }
  }
  function celebrateDone() {
    if (prefersReducedMotion()) { return; }
    var host = document.getElementById('lesson-detail') || els.learnPanel;
    if (!host || !host.getBoundingClientRect) { return; }
    var colors = ['#2f9e6e', '#e6b800', '#2f6f8f', '#7a3ea8'];
    for (var i = 0; i < 10; i++) {
      var bit = document.createElement('span');
      bit.className = 'confetti-bit';
      bit.style.background = colors[i % colors.length];
      bit.style.left = '12px'; bit.style.top = '12px';
      bit.style.setProperty('--cx', ((i - 5) * 14) + 'px');
      bit.style.setProperty('--cy', (-18 - (i % 3) * 10) + 'px');
      bit.style.position = 'absolute';
      if (getComputedStyle(host).position === 'static') { host.style.position = 'relative'; }
      host.appendChild(bit);
      (function (el) { window.setTimeout(function () { if (el.parentNode) { el.parentNode.removeChild(el); } }, 750); })(bit);
    }
  }
  function toggleLessonDone() {
    var key = String(lessonIndex);
    if (learnState.lessonsDone[key]) { delete learnState.lessonsDone[key]; }
    else { learnState.lessonsDone[key] = true; }
    saveLearnState();
    if (learnState.lessonsDone[key]) { celebrateDone(); }
    renderLearnLists();
    showLesson();
  }
  function goToPlayground(sql, btn) {
    if (!sql) { return; }
    var oldText = btn ? btn.textContent : '';
    if (btn) { btn.textContent = 'Loading...'; btn.disabled = true; }
    window.setTimeout(function () {
      if (btn) { btn.textContent = oldText; btn.disabled = false; }
    els.sql.value = sql;
    syncKind();
    savedQuery = null;
    showPanel(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    els.sql.focus();
    setMessage(els.message, 'Loaded from Learn & practice. Press Run query to see the result.', 'info');
    }, 300);
  }
  function loadLessonItemToPlayground() {
    var les = LESSONS[lessonIndex];
    if (!les || !les.items || !les.items.length) { loadLessonToPlayground(); return; }
    var it = les.items[lessonItemIndex] || les.items[0];
    setItemDone(lessonIndex, lessonItemIndex, true);
    renderLearnLists();
    showLesson();
    goToPlayground(it.exampleQuery || '', document.getElementById('btn-item-load'));
  }
  function toggleLessonItemDone() {
    var les = LESSONS[lessonIndex];
    if (!les || !les.items || !les.items.length) { toggleLessonDone(); return; }
    setItemDone(lessonIndex, lessonItemIndex, !isItemDone(lessonIndex, lessonItemIndex));
    if (isItemDone(lessonIndex, lessonItemIndex)) { celebrateDone(); }
    renderLearnLists();
    showLesson();
  }
  function loadLessonToPlayground() {
    var les = LESSONS[lessonIndex];
    if (!les) { return; }
    learnState.lessonsDone[String(lessonIndex)] = true;
    saveLearnState();
    renderLearnLists();
    showLesson();
    goToPlayground(les.sql, document.getElementById('btn-lesson-load'));
  }
  function initLearn() {
    loadLearnState();
    lessonIndex = clampLearnIndex(lessonIndex, LESSONS.length);
    taskIndex = clampLearnIndex(taskIndex, TASKS.length);
    setLearnTab('lessons');
    renderLearnLists();
    showLesson();
    showTask();
    if (els.practiceAnswer) {
      els.practiceAnswer.addEventListener('input', function () {
        learnState.answers[String(taskIndex)] = els.practiceAnswer.value;
        saveLearnState();
      });
    }
    [els.lessonList, els.practiceList].forEach(function (lst) {
      if (lst && !lst.__fadeBound) { lst.__fadeBound = true; lst.addEventListener('scroll', function () { refreshListFade(lst); }, { passive: true }); }
    });
    if (els.sampleSelect) {
      els.sampleSelect.innerHTML = '<option value="">Sample queries...</option>';
      SAMPLES.forEach(function (s, i) {
        var opt = document.createElement('option');
        opt.value = String(i);
        opt.textContent = s.name;
        els.sampleSelect.appendChild(opt);
      });
    }
    refreshHistory();
  }
  function renderLessonItems(les) {
    if (!els.lessonItems) return;
    var items = les.items || [];
    if (!items.length) { els.lessonItems.hidden = true; els.lessonItems.innerHTML = ''; if (els.lessonMainExample) els.lessonMainExample.hidden = false; return; }
    els.lessonItems.hidden = false;
    if (els.lessonMainExample) els.lessonMainExample.hidden = true;
    if (lessonItemIndex >= items.length) lessonItemIndex = 0;
    var active = items[lessonItemIndex] || items[0];
    var cards = items.map(function(it, i){
      var done = isItemDone(lessonIndex, i);
      return '<button type="button" class="op-card' + (i===lessonItemIndex?' is-on':'') + (done?' is-done':'') + '" data-item-index="'+i+'">' +
        '<span class="op-card-top"><span class="op-card-title"><span class="op-emoji" aria-hidden="true">'+escapeHTML(conceptIcon(it.title))+'</span>'+escapeHTML(it.title)+'</span>' +
        '<span class="op-card-state'+(done?' is-done':'')+'">'+(done?'Done':'Learn')+'</span></span>' +
        '<span class="op-card-short">'+escapeHTML(shorten10(it.short||'', ''))+'</span></button>';
    }).join('');
    var done = isItemDone(lessonIndex, lessonItemIndex);
    els.lessonItems.innerHTML =
      '<div class="op-cards">'+cards+'</div>' +
      '<div class="op-detail">' +
        '<div class="learn-detail-top"><span class="learn-kicker">'+escapeHTML(active.title)+'</span>' +
        '<span class="learn-done-badge"'+(done?'':' hidden')+'>Done</span></div>' +
        '<p class="learn-detail-text">'+escapeHTML(shorten10(active.explanation||'', ''))+'</p>' +
        '<div class="learn-block"><p class="panel-label">Where to use</p><p class="learn-detail-text learn-block-text">'+escapeHTML(shorten10(active.whereToUse||'', ''))+'</p></div>' +
        '<div class="learn-example"><div class="learn-example-head"><span class="panel-label">Example query</span>' +
        '<button type="button" class="btn small" id="btn-item-load">Try in playground</button></div>' +
        '<pre class="learn-code"><code id="lesson-code">'+escapeHTML(active.exampleQuery||'')+'</code></pre>' +
        (active.exampleNote?'<p class="learn-example-note">'+escapeHTML(shorten10(active.exampleNote, ''))+'</p>':'') +
        '</div>' +
        '<div class="learn-detail-actions">' +
          '<button type="button" class="btn small primary" id="btn-item-done">'+(done?'Done - tap to undo':'Mark as done')+'</button>' +
        '</div>' +
      '</div>';
    els.lessonCode = document.getElementById('lesson-code');
    var detailHost = document.getElementById('lesson-detail');
    if (detailHost) {
      var ids = currentLessonIds();
      var data = simpleDataFor(ids);
      var st = detailHost.querySelector('#lesson-simple-text');
      if (st) { st.textContent = conceptIcon(data.simple) + data.simple; }
      ensureSimpleLayers(detailHost);
      renderSimpleLayers(detailHost, data);
    }
  }

  function renderLessonItems(les) {
    if (!els.lessonItems) return;
    var items = les.items || [];
    var detailHost = document.getElementById('lesson-detail');
    var simpleBox = detailHost ? detailHost.querySelector('.learn-simple-box') : null;
    var simpleLayers = detailHost ? detailHost.querySelector('[data-simple-layers]') : null;
    if (!items.length) {
      els.lessonItems.hidden = true; els.lessonItems.innerHTML = '';
      if (els.lessonMainExample) els.lessonMainExample.hidden = false;
      if (detailHost && simpleBox && els.lessonItems) { detailHost.insertBefore(simpleBox, els.lessonItems); }
      if (detailHost && simpleLayers && els.lessonItems) { detailHost.insertBefore(simpleLayers, els.lessonItems); }
      return;
    }
    els.lessonItems.hidden = false;
    if (els.lessonMainExample) els.lessonMainExample.hidden = true;
    if (lessonItemIndex >= items.length) lessonItemIndex = 0;
    var active = items[lessonItemIndex] || items[0];
    var cards = items.map(function(it, i){
      var done = isItemDone(lessonIndex, i);
      return '<button type="button" class="op-card' + (i===lessonItemIndex?' is-on':'') + (done?' is-done':'') + '" data-item-index="'+i+'">' +
        '<span class="op-card-top"><span class="op-card-title">'+escapeHTML(it.title)+'</span>' +
        '<span class="op-card-state'+(done?' is-done':'')+'">'+(done?'Done':'Learn')+'</span></span>' +
        '<span class="op-card-short">'+escapeHTML(shorten10(it.short||'', ''))+'</span></button>';
    }).join('');
    var done = isItemDone(lessonIndex, lessonItemIndex);
    els.lessonItems.innerHTML =
      '<p class="panel-label op-cards-label">Subtopics</p>' +
      '<div class="op-cards">'+cards+'</div>' +
      '<div class="op-detail">' +
        '<div class="learn-detail-top"><span class="learn-kicker">'+escapeHTML(active.title)+'</span>' +
        '<span class="learn-done-badge"'+(done?'':' hidden')+'>Done</span></div>' +
        '<div class="op-simple-slot" data-op-simple-slot></div>' +
        '<p class="learn-detail-text">'+escapeHTML(shorten10(active.explanation||'', ''))+'</p>' +
        '<div class="learn-block"><p class="panel-label">Where to use</p><p class="learn-detail-text learn-block-text">'+escapeHTML(shorten10(active.whereToUse||'', ''))+'</p></div>' +
        '<div class="learn-example"><div class="learn-example-head"><span class="panel-label">Example query</span>' +
        '<button type="button" class="btn small" id="btn-item-load">Try in playground</button></div>' +
        '<pre class="learn-code"><code id="lesson-code">'+escapeHTML(active.exampleQuery||'')+'</code></pre>' +
        (active.exampleNote?'<p class="learn-example-note">'+escapeHTML(shorten10(active.exampleNote, ''))+'</p>':'') +
        '</div>' +
        '<div class="learn-detail-actions">' +
          '<button type="button" class="btn small primary" id="btn-item-done">'+(done?'Done - tap to undo':'Mark as done')+'</button>' +
        '</div>' +
      '</div>';
    els.lessonCode = document.getElementById('lesson-code');
    if (detailHost) {
      var ids = currentLessonIds();
      var data = simpleDataFor(ids);
      var slot = els.lessonItems.querySelector('[data-op-simple-slot]');
      if (simpleBox) {
        if (slot) { slot.appendChild(simpleBox); }
        else { els.lessonItems.insertBefore(simpleBox, els.lessonItems.querySelector('.op-detail')); }
      }
      if (simpleLayers) {
        if (slot) { slot.appendChild(simpleLayers); }
        else if (simpleBox && simpleBox.parentNode) { simpleBox.parentNode.insertBefore(simpleLayers, simpleBox.nextSibling); }
      }
      var st = (simpleBox || detailHost).querySelector('#lesson-simple-text');
      if (st) { st.textContent = conceptIcon(data.simple) + data.simple; }
      renderSimpleLayers(detailHost, data);
    }
  }

  function showLesson() {
    resetSimpleState();
    lessonIndex = clampLearnIndex(lessonIndex, LESSONS.length);
    var les = LESSONS[lessonIndex];
    if (!les) { return; }
    if (els.lessonKicker) { els.lessonKicker.textContent = 'Topic ' + (lessonIndex + 1) + ' of ' + TOPICS.length; }
    if (els.lessonTitle) { els.lessonTitle.textContent = les.name; }
    if (els.lessonText) { els.lessonText.textContent = shorten10(les.text, les.name + ' checks rows and shows needed rows.'); }
    if (els.lessonPoints) {
      els.lessonPoints.innerHTML = (les.points || []).map(function (p) {
        return '<p class="learn-point"><span class="learn-point-dot" aria-hidden="true"></span><span>' + escapeHTML(shorten10(p, '')) + '</span></p>';
      }).join('');
    }
    var hasItems = les.items && les.items.length;
    if (els.lessonWhereWrap) { els.lessonWhereWrap.hidden = !!hasItems || !les.whereToUse; }
    if (els.lessonWhere) { els.lessonWhere.textContent = shorten10(les.whereToUse || '', ''); }
    if (els.lessonExampleNote) { els.lessonExampleNote.hidden = !!hasItems || !les.exampleNote; els.lessonExampleNote.textContent = shorten10(les.exampleNote || '', ''); }
    if (els.lessonCode) { els.lessonCode.textContent = les.sql; }
    if (els.lessonMainExample) { els.lessonMainExample.hidden = !!hasItems; }
    var detailEl = document.getElementById('lesson-detail');
    if (detailEl) {
      var simpleHost = detailEl.querySelector('.learn-simple-box');
      var simpleTextEl = detailEl.querySelector('#lesson-simple-text');
      if (simpleTextEl && simpleTextEl.parentNode) { simpleHost = simpleTextEl.parentNode; }
      if (!simpleHost) {
        simpleHost = document.createElement('div');
        simpleHost.className = 'learn-simple-box';
        var afterTop = detailEl.querySelector('.learn-detail-top');
        if (afterTop && afterTop.nextSibling) { detailEl.insertBefore(simpleHost, afterTop.nextSibling); }
        else if (afterTop) { detailEl.appendChild(simpleHost); }
        else { detailEl.insertBefore(simpleHost, detailEl.firstChild); }
      }
      var ids0 = currentLessonIds();
      var simpleData0 = simpleDataFor(ids0);
      if (simpleTextEl) { simpleTextEl.textContent = conceptIcon(simpleData0.simple) + simpleData0.simple; }
      else { simpleHost.innerHTML = '<span class="learn-simple-title">In Simple Words</span>' + escapeHTML(conceptIcon(simpleData0.simple) + simpleData0.simple); }
      var oldRl = detailEl.querySelector('.lesson-real-life');
      if (oldRl && oldRl.parentNode) { oldRl.parentNode.removeChild(oldRl); }
      ensureSimpleLayers(detailEl);
      renderSimpleLayers(detailEl, simpleData0);
    }
    replayAnim(detailEl, 'detail-in');
    if (detailEl && !prefersReducedMotion()) { detailEl.classList.remove('lesson-fade'); void detailEl.offsetWidth; detailEl.classList.add('lesson-fade'); }
    renderLessonItems(les);
    if (els.lessonDoneBadge) { els.lessonDoneBadge.hidden = hasItems ? !(topicDoneFor(les, lessonIndex) >= topicTotalFor(les)) : !isLessonDone(lessonIndex); }
    var doneBtn = document.getElementById('btn-lesson-done');
    if (doneBtn) { doneBtn.style.display = hasItems ? 'none' : ''; doneBtn.textContent = isLessonDone(lessonIndex) ? 'Done - tap to undo' : 'Mark as done'; }
    var prevBtn = document.getElementById('btn-lesson-prev');
    var nextBtn = document.getElementById('btn-lesson-next');
    if (prevBtn) { prevBtn.disabled = lessonIndex <= 0; }
    if (nextBtn) { nextBtn.disabled = lessonIndex >= LESSONS.length - 1; }
    renderLessonList();
    renderLearnProgress();
  }

  function applyPracticeTables(obj) {
    var saved = {};
    Object.keys(obj || {}).forEach(function (name) {
      var key = String(name).toLowerCase();
      saved[key] = SQL.tables[key] ? { tablesKey: key, table: SQL.tables[key] } : { tablesKey: key, table: null };
      var t = obj[name];
      SQL.tables[key] = {
        name: key,
        columns: (t.cols || []).map(function (c) { return { name: c, type: 'TEXT' }; }),
        rows: (t.rows || []).map(function (r) { return r.slice(); })
      };
    });
    return saved;
  }
  function restorePracticeTables(saved) {
    Object.keys(saved || {}).forEach(function (k) {
      var entry = saved[k];
      if (entry && entry.table) { SQL.tables[entry.tablesKey] = entry.table; }
      else { delete SQL.tables[entry.tablesKey]; }
    });
  }
  function runWithData(sql, dataObj) {
    var saved = applyPracticeTables(dataObj || {});
    try { return ADV ? ADV.run(sql, SQL) : SQL.run(sql); }
    finally { restorePracticeTables(saved); }
  }
  function renderPracticeTables(task) {
    if (!els.practiceTables) { return; }
    var names = task.tables && task.tables.length ? task.tables : Object.keys(task.visible || {});
    if (!names.length) { els.practiceTables.innerHTML = '<p class="empty-note">No table data for this question.</p>'; return; }
    els.practiceTables.innerHTML = names.map(function (tableName) {
      var key = String(tableName).toLowerCase();
      var src = (task.visible && task.visible[tableName]) || (task.visible && task.visible[key]) || null;
      var table = null;
      if (src) { table = { columns: src.cols.map(function (c) { return { name: c }; }), rows: src.rows || [] }; }
      else { table = SQL.tables[key] || null; }
      if (!table) { return '<p class="empty-note">Table ' + escapeHTML(tableName) + ' is not available.</p>'; }
      var cols = table.columns.map(function (col) { return col.name; });
      var rows = table.rows || [];
      return '<div class="daily-input-table practice-input-table"><p class="panel-label">' + escapeHTML(tableName) + ' &middot; ' + rows.length + ' row' + plural(rows.length) + '</p>' +
        (rows.length ? tableHTML(cols, rows, 'small') : '<p class="empty-note">This table has no rows.</p>') + '</div>';
    }).join('');
  }

  var hiddenCache = null; var hiddenPromise = null;
  function loadHiddenData() {
    if (hiddenCache) { return Promise.resolve(hiddenCache); }
    if (hiddenPromise) { return hiddenPromise; }
    hiddenPromise = new Promise(function (resolve) {
      var done = function (data) { hiddenCache = data || {}; resolve(hiddenCache); };
      if (!window.SQLHidden) {
        var sc = document.createElement('script');
        sc.src = 'hidden-data.js?v=59';
        sc.onload = function () { done(window.SQLHidden || {}); };
        sc.onerror = function () { done({}); };
        document.head.appendChild(sc);
        return;
      }
      done(window.SQLHidden);
    });
    return hiddenPromise;
  }
  function hiddenFor(task) {
    if (!task || !task.hiddenKey || !hiddenCache) { return []; }
    var rows = hiddenCache[task.hiddenKey] || [];
    return rows.map(function (h) { return { tables: (h && h.tables) || {} }; });
  }
  function renderHiddenTests(task, userSql) {
    if (!els.practiceTests) { return ''; }
    var list = hiddenFor(task);
    if (!list.length) { els.practiceTests.innerHTML = '<p class="muted">No hidden tests for this question.</p>'; return ''; }
    var passed = 0;
    var html = list.map(function (h, i) {
      var ok = false; var note = '';
      try {
        var exp = runWithData(task.check, h.tables);
        var got = runWithData(userSql, h.tables);
        var sameCols = JSON.stringify(exp.result.columns) === JSON.stringify(got.result.columns);
        var a = normalizeRows(exp.result.rows); var b = normalizeRows(got.result.rows);
        var needsOrder = /ORDER\s+BY/i.test(task.check || '');
        ok = sameCols && (rowsEqualOrdered(a, b) || (!needsOrder && rowsEqualUnordered(a, b)));
        note = ok ? 'Passed' : 'Failed';
      } catch (e) { ok = false; note = 'Error'; }
      if (ok) { passed++; }
      return '<div class="practice-test-row' + (ok ? ' is-pass' : ' is-fail') + '">' +
        '<span class="practice-test-icon">' + (ok ? '&#10003;' : '&#10007;') + '</span>' +
        '<span class="practice-test-main"><span class="practice-test-name">Hidden test ' + (i + 1) + '</span>' +
        '<span class="practice-test-note">' + escapeHTML(note) + '</span></span></div>';
    }).join('');
    els.practiceTests.innerHTML = html;
    return passed + '/' + list.length;
  }
  function showTask() {
    taskIndex = clampLearnIndex(taskIndex, TASKS.length);
    var t = TASKS[taskIndex];
    if (!t) { return; }
    practiceTopicIndex = t.topicIndex || 0;
    if (els.practiceKicker) { els.practiceKicker.textContent = 'Question ' + (taskIndex + 1) + ' of ' + TASKS.length + ' · ' + (t.sub || ''); }
    if (els.practiceTitle) { els.practiceTitle.textContent = t.name; }
    if (els.practiceTask) { els.practiceTask.textContent = t.task; }
    if (els.practiceDiff) {
      els.practiceDiff.textContent = t.difficulty || 'Easy';
      els.practiceDiff.className = 'learn-diff' + (t.difficulty === 'Hard' ? ' is-hard' : t.difficulty === 'Medium' ? ' is-medium' : '');
    }
    if (els.practiceSource) { els.practiceSource.textContent = t.lc || 'Practice'; }
    if (els.practiceTestsMeta) { els.practiceTestsMeta.textContent = t.hiddenKey ? '3 tests · hidden included' : '1 test'; }
    if (els.practiceDoneBadge) { els.practiceDoneBadge.hidden = !isTaskDone(taskIndex); }
    if (els.practiceHint) {
      els.practiceHint.textContent = t.hint || '';
      els.practiceHint.hidden = true;
      var hintBtn = document.getElementById('btn-practice-hint');
      if (hintBtn) { hintBtn.textContent = 'Show hint'; hintBtn.setAttribute('aria-expanded', 'false'); }
    }
    if (els.practiceAnswer) {
      var saved = learnState.answers[String(taskIndex)];
      els.practiceAnswer.value = typeof saved === 'string' ? saved : '';
    }
    if (els.practiceMsg) { setMessage(els.practiceMsg, '', 'info'); }
    if (els.practiceResults) { els.practiceResults.hidden = true; }
    if (els.practiceOutput) { els.practiceOutput.innerHTML = ''; }
    if (els.practiceTests) { els.practiceTests.innerHTML = ''; }
    var expWrap = document.getElementById('practice-expected-wrap');
    var expBtn = document.getElementById('btn-toggle-expected');
    if (expWrap) { expWrap.hidden = false; }
    if (expBtn) { expBtn.textContent = 'Hide expected result'; expBtn.setAttribute('aria-expanded', 'true'); }
    replayAnim(els.practiceDetail, 'detail-in');
    renderPracticeTables(t);
    renderExpected(t);
    var prevBtn = document.getElementById('btn-practice-prev');
    var nextBtn = document.getElementById('btn-practice-next');
    if (prevBtn) { prevBtn.disabled = taskIndex <= 0; }
    if (nextBtn) { nextBtn.disabled = taskIndex >= TASKS.length - 1; }
    renderPracticeList();
    renderLearnProgress();
  }
  function loadTask() {
    var t = TASKS[taskIndex];
    if (!t) { return; }
    savePracticeAnswer();
    var current = els.practiceAnswer ? els.practiceAnswer.value.trim() : '';
    if (!current) {
      if (els.practiceMsg) { setMessage(els.practiceMsg, 'Write your query first, then press Try in playground. No solution is shown.', 'info'); }
      if (els.practiceAnswer) { els.practiceAnswer.focus(); }
      return;
    }
    goToPlayground(current, document.getElementById('btn-practice-load'));
  }
  function resetTaskAnswer() {
    if (els.practiceAnswer) { els.practiceAnswer.value = ''; }
    delete learnState.answers[String(taskIndex)];
    saveLearnState();
    if (els.practiceMsg) { setMessage(els.practiceMsg, 'Answer cleared. Write a new query.', 'info'); }
    if (els.practiceAnswer) { els.practiceAnswer.focus(); }
  }
  function showSolution() {
    // No solution query is shown in Practice. The expected result table is visible above.
    if (els.practiceMsg) { setMessage(els.practiceMsg, 'Look at the expected result table above. Write a query that gives that result.', 'info'); }
  }
  function togglePracticeExpected() {
    var wrap = document.getElementById('practice-expected-wrap');
    var btn = document.getElementById('btn-toggle-expected');
    if (!wrap || !btn) { return; }
    var open = !wrap.hidden;
    wrap.hidden = open;
    btn.textContent = open ? 'Show expected result' : 'Hide expected result';
    btn.setAttribute('aria-expanded', String(!open));
  }
  function savePracticeAnswer() {
    if (!els.practiceAnswer) { return; }
    learnState.answers[String(taskIndex)] = els.practiceAnswer.value;
    saveLearnState();
  }
  function normalizeRows(rows) {
    return (rows || []).map(function (r) { return r.map(function (v) { return v === undefined ? null : v; }); });
  }
  function rowsEqualOrdered(a, b) {
    if (a.length !== b.length) { return false; }
    for (var i = 0; i < a.length; i++) { if (JSON.stringify(a[i]) !== JSON.stringify(b[i])) { return false; } }
    return true;
  }
  function rowsEqualUnordered(a, b) {
    if (a.length !== b.length) { return false; }
    var used = {};
    for (var i = 0; i < a.length; i++) {
      var key = JSON.stringify(a[i]);
      used[key] = (used[key] || 0) + 1;
    }
    for (var j = 0; j < b.length; j++) {
      var key2 = JSON.stringify(b[j]);
      if (!used[key2]) { return false; }
      used[key2]--;
    }
    return true;
  }
  function runPracticeQuery() {
    var t = TASKS[taskIndex];
    if (!t) { return; }
    savePracticeAnswer();
    var userSql = els.practiceAnswer ? els.practiceAnswer.value.trim() : '';
    if (!userSql) { setMessage(els.practiceMsg, 'Write a query first.', 'bad'); if (els.practiceAnswer) { els.practiceAnswer.focus(); } return; }
    try {
      var got = runWithData(userSql, t.visible || {});
      if (els.practiceResults) { els.practiceResults.hidden = false; }
      if (els.practiceOutput) {
        els.practiceOutput.innerHTML = got.result.rows.length
          ? tableHTML(got.result.columns, got.result.rows, 'small') + '<p class="muted">' + got.result.rows.length + ' row' + plural(got.result.rows.length) + '</p>'
          : '<p class="empty-note">Your query ran and returned no rows.</p>';
      }
      replayAnim(els.practiceResults, 'result-in');
      setMessage(els.practiceMsg, 'Query ran. Press Check answer to test it.', 'info');
    } catch (e) {
      if (els.practiceResults) { els.practiceResults.hidden = false; }
      if (els.practiceOutput) { els.practiceOutput.innerHTML = '<p class="empty-note">Your query has an error.</p>'; }
      setMessage(els.practiceMsg, 'That query has an error: ' + (e.message || String(e)), 'bad');
    }
  }
  function checkTask() {
    var t = TASKS[taskIndex];
    if (!t) { return; }
    savePracticeAnswer();
    var userSql = els.practiceAnswer ? els.practiceAnswer.value.trim() : '';
    if (!userSql) { setMessage(els.practiceMsg, 'Write a query first.', 'bad'); if (els.practiceAnswer) { els.practiceAnswer.focus(); } return; }
    if (t.hiddenKey && !hiddenCache) {
      if (els.practiceMsg) { setMessage(els.practiceMsg, 'Checking…', 'info'); }
      loadHiddenData().then(function () { checkTask(); });
      return;
    }
    try {
      var expected = runWithData(t.check, t.visible || {});
      var got = runWithData(userSql, t.visible || {});
      var a = normalizeRows(expected.result.rows);
      var b = normalizeRows(got.result.rows);
      var sameCols = JSON.stringify(expected.result.columns) === JSON.stringify(got.result.columns);
      var sameOrdered = rowsEqualOrdered(a, b);
      var sameUnordered = rowsEqualUnordered(a, b);
      var needsOrder = /ORDER\s+BY/i.test(t.check || '');
      var visibleOk = sameOrdered || (!needsOrder && sameUnordered && sameCols);
      var hiddenScore = renderHiddenTests(t, userSql);
      var hiddenTotal = hiddenFor(t).length;
      var hiddenPassed = hiddenTotal ? parseInt(hiddenScore.split('/')[0], 10) : 0;
      var hiddenOk = hiddenTotal === 0 || hiddenPassed === hiddenTotal;
      if (els.practiceResults) { els.practiceResults.hidden = false; }
      if (els.practiceOutput) {
        els.practiceOutput.innerHTML = got.result.rows.length
          ? tableHTML(got.result.columns, got.result.rows, 'small') + '<p class="muted">' + got.result.rows.length + ' row' + plural(got.result.rows.length) + '</p>'
          : '<p class="empty-note">Your query ran and returned no rows.</p>';
      }
      replayAnim(els.practiceResults, 'result-in');
      if (visibleOk && hiddenOk) {
        learnState.tasksDone[String(taskIndex)] = true;
        saveLearnState();
        renderLearnLists();
        showTask();
        if (els.practiceResults) { els.practiceResults.hidden = false; }
        if (els.practiceOutput) { els.practiceOutput.innerHTML = got.result.rows.length ? tableHTML(got.result.columns, got.result.rows, 'small') : '<p class="empty-note">Your query ran and returned no rows.</p>'; }
        renderHiddenTests(t, userSql);
        renderExpected(t);
        replayAnim(els.practiceResults, 'result-in');
        setMessage(els.practiceMsg, 'Correct. Visible test and all hidden tests passed. Pick the next question when you are ready.', 'ok');
      } else if (!sameCols) {
        setMessage(els.practiceMsg, 'Close. The columns do not match yet. Check the column names in your SELECT.', 'bad');
      } else if (sameUnordered && !sameOrdered && needsOrder) {
        setMessage(els.practiceMsg, 'Close. The rows match, but the order is wrong. Check ORDER BY.', 'bad');
      } else if (!visibleOk) {
        setMessage(els.practiceMsg, 'Not quite. Expected ' + expected.result.rows.length + ' rows, you got ' + got.result.rows.length + '. Check your WHERE or ORDER BY.', 'bad');
      } else {
        setMessage(els.practiceMsg, 'Visible test passed, but a hidden test failed. Your query works on the shown table, but not on new data.' + hiddenTestHint(t), 'bad');
      }
    } catch (e) {
      setMessage(els.practiceMsg, 'That query has an error: ' + (e.message || String(e)), 'bad');
    }
  }


  /* ---------------- daily question ---------------- */

  var DAILY_KEY = 'sqlvis.daily.v1';
  var dailyState = { date: '', done: false, answer: '', doneDates: {} };
  var dailyCurrentKey = '';
  var dailyTimer = null;

  var DAILY = [
    { source: "LeetCode 1667 · Fix Names in a Table (Easy)", topic: "single-row-functions", tables: ["users"], name: "Fix Names in a Table", task: "Fix the names in the users table: show each name with the first letter upper case and the rest lower case, and show users sorted by user_id. Use UPPER and LOWER.", hint: "Combine UPPER(LEFT(name, 1)) with LOWER(SUBSTRING(name, 2)). This engine starts SUBSTRING at 2 for the rest of the name.", check: "SELECT user_id, CONCAT(UPPER(LEFT(name, 1)), LOWER(SUBSTRING(name, 2))) AS name FROM users ORDER BY user_id;", answer: "SELECT user_id, CONCAT(UPPER(LEFT(name, 1)), LOWER(SUBSTRING(name, 2))) AS name\nFROM users\nORDER BY user_id;" },
    { source: "LeetCode 196 · Delete Duplicate Emails (Easy)", topic: "subqueries", tables: ["person"], name: "Delete Duplicate Emails", task: "Remove every duplicate email, keeping only the smallest id for each email. Show the person table after the delete. In this app, write the SELECT that shows the final table.", hint: "LeetCode answer is DELETE FROM person WHERE id NOT IN (SELECT MIN(id) FROM person GROUP BY email). In this app, return the rows that stay after that delete.", check: "SELECT id, email FROM person WHERE id IN (SELECT MIN(id) FROM person GROUP BY email) ORDER BY id;", answer: "SELECT * FROM person WHERE id IN (SELECT MIN(id) FROM person GROUP BY email) ORDER BY id;" },
    { source: "LeetCode 197 · Rising Temperature (Easy)", topic: "joins", tables: ["weather"], name: "Rising Temperature", task: "Find ids of rows where the temperature is higher than the previous day. The weather table has id, recordDate and temperature.", hint: "This is the LeetCode self-join pattern: join each row to the previous day row and test temperature > yesterday temperature. In this app, compare each row with the row whose date is one day earlier.", check: "SELECT w1.id FROM weather w1 JOIN weather w2 ON w2.id = w1.id - 1 WHERE w1.temperature > w2.temperature;", answer: "SELECT w1.id\nFROM weather w1\nJOIN weather w2 ON w2.id = w1.id - 1\nWHERE w1.temperature > w2.temperature;" },
    { source: "LeetCode 1683 · Invalid Tweets (Easy)", topic: "single-row-functions", tables: ["tweets"], name: "Invalid Tweets", task: "Find the IDs of tweets that are invalid. A tweet is invalid if it has more than 15 characters.", hint: "Compare LENGTH(content) > 15. Return tweet_id.", check: "SELECT tweet_id FROM tweets WHERE LENGTH(content) > 15;", answer: "SELECT tweet_id\nFROM tweets\nWHERE LENGTH(content) > 15;" },
    { source: "LeetCode 1068 · Product Sales Analysis I (Easy)", topic: "joins", tables: ["sales","product"], name: "Product Sales Analysis I", task: "Write a query that reports the product_name, year and price for each sale_id in the sales table.", hint: "JOIN sales to product with product_id, then show p.product_name, s.year and s.price.", check: "SELECT p.product_name, s.year, s.price FROM sales s JOIN product p ON s.product_id = p.product_id;", answer: "SELECT p.product_name, s.year, s.price\nFROM sales s\nJOIN product p ON s.product_id = p.product_id;" },
    { source: "LeetCode 1581 · Customer Who Visited but Did Not Make Any Transactions (Easy)", topic: "joins", tables: ["visits","transactions"], name: "Customers Who Did Not Buy", task: "Find the IDs of customers who visited the store but did not make any transactions. Show visit_id and customer_id.", hint: "LEFT JOIN transactions on visit_id, then keep rows where the transaction id IS NULL.", check: "SELECT v.visit_id, v.customer_id FROM visits v LEFT JOIN transactions t ON v.visit_id = t.visit_id WHERE t.transaction_id IS NULL;", answer: "SELECT v.visit_id, v.customer_id\nFROM visits v\nLEFT JOIN transactions t ON v.visit_id = t.visit_id\nWHERE t.transaction_id IS NULL;" },
    { source: "Daily · Operators", topic: "operators", tables: ["dcustomers"], name: "Customers With No Referee", task: "Write a query to show the name of every customer whose referee_id is NULL.", hint: "Use IS NULL to find the empty cells: WHERE referee_id IS NULL.", check: "SELECT name FROM dcustomers WHERE referee_id IS NULL;", answer: "SELECT name\nFROM dcustomers\nWHERE referee_id IS NULL;", visible: {"dcustomers":{"cols":["id","name","referee_id"],"rows":[[1,"Ana",null],[2,"Ben",5],[3,"Cy",null]]}} },
    { source: "Daily · Aggregate", topic: "aggregate", tables: ["dstudents3"], name: "Average Score By City", task: "Write a query to show each city and the average score of its students. Name the average column avg_score.", hint: "GROUP BY city, then use AVG(score) AS avg_score.", check: "SELECT city, AVG(score) AS avg_score FROM dstudents3 GROUP BY city;", answer: "SELECT city, AVG(score) AS avg_score\nFROM dstudents3\nGROUP BY city;", visible: {"dstudents3":{"cols":["id","name","city","score"],"rows":[[1,"Ana","Goa",80],[2,"Ben","Goa",60],[3,"Cy","Pune",90],[4,"Dee","Pune",70]]}} },
    { source: "Daily · Order By", topic: "order-by", tables: ["dscores"], name: "Top Two Scores", task: "Write a query to show the name and score of the two students with the highest scores.", hint: "ORDER BY score DESC puts the biggest first. LIMIT 2 keeps only two rows.", check: "SELECT name, score FROM dscores ORDER BY score DESC LIMIT 2;", answer: "SELECT name, score\nFROM dscores\nORDER BY score DESC\nLIMIT 2;", visible: {"dscores":{"cols":["id","name","score"],"rows":[[1,"Ana",90],[2,"Ben",70],[3,"Cy",85],[4,"Dee",60]]}} },
    { source: "Daily · Group By", topic: "group-by", tables: ["demps"], name: "Departments With More Than One Person", task: "Write a query to show each department that has more than one person, with the count of people. Name the count column n.", hint: "GROUP BY dept, then HAVING COUNT(*) > 1 keeps only the big groups.", check: "SELECT dept, COUNT(*) AS n FROM demps GROUP BY dept HAVING COUNT(*) > 1;", answer: "SELECT dept, COUNT(*) AS n\nFROM demps\nGROUP BY dept\nHAVING COUNT(*) > 1;", visible: {"demps":{"cols":["id","name","dept"],"rows":[[1,"Ana","IT"],[2,"Ben","IT"],[3,"Cy","HR"]]}} },
    { source: "Daily · CASE", topic: "case", tables: ["dstudents2"], name: "Pass Or Fail", task: "Write a query to show each student name and a result: Pass when the score is 60 or more, else Fail.", hint: "Use CASE WHEN score >= 60 THEN 'Pass' ELSE 'Fail' END AS result.", check: "SELECT name, CASE WHEN score >= 60 THEN 'Pass' ELSE 'Fail' END AS result FROM dstudents2;", answer: "SELECT name, CASE WHEN score >= 60 THEN 'Pass' ELSE 'Fail' END AS result\nFROM dstudents2;", visible: {"dstudents2":{"cols":["id","name","score"],"rows":[[1,"Ana",75],[2,"Ben",40],[3,"Cy",60]]}} },
    { source: "Daily · Window", topic: "window", tables: ["dwinscores"], name: "Running Total", task: "Write a query to show each name, score, and a running total of scores in score order. Name the total running_total.", hint: "Use SUM(score) OVER (ORDER BY score) AS running_total.", check: "SELECT name, score, SUM(score) OVER (ORDER BY score) AS running_total FROM dwinscores;", answer: "SELECT name, score, SUM(score) OVER (ORDER BY score) AS running_total\nFROM dwinscores;", visible: {"dwinscores":{"cols":["id","name","score"],"rows":[[1,"Ana",10],[2,"Ben",20],[3,"Cy",30]]}} },
    { source: "Daily · Ranking", topic: "ranking", tables: ["drscores9"], name: "Rank By Score", task: "Write a query to show each name and score with its rank by score, biggest first. Name the rank column rnk.", hint: "Use RANK() OVER (ORDER BY score DESC) AS rnk.", check: "SELECT name, score, RANK() OVER (ORDER BY score DESC) AS rnk FROM drscores9;", answer: "SELECT name, score, RANK() OVER (ORDER BY score DESC) AS rnk\nFROM drscores9;", visible: {"drscores9":{"cols":["id","name","score"],"rows":[[1,"Ana",100],[2,"Ben",100],[3,"Cy",90],[4,"Dee",80]]}} },
    { source: "Daily · Set Operators", topic: "set-operators", tables: ["dnames1","dnames2"], name: "Names In Either List", task: "Write a query to show every name from list one and list two. Show each name only once.", hint: "Use UNION between the two SELECTs. UNION removes copies.", check: "SELECT name FROM dnames1 UNION SELECT name FROM dnames2;", answer: "SELECT name FROM dnames1\nUNION\nSELECT name FROM dnames2;", visible: {"dnames1":{"cols":["name"],"rows":[["Ana"],["Ben"]]},"dnames2":{"cols":["name"],"rows":[["Ben"],["Cy"]]}} }
  ];

  var QUOTES = [
    'One query a day keeps the streak alive.',
    'Small steps every day beat one big step once.',
    'You do not have to be perfect. You just have to show up.',
    'Every expert was once a beginner who refused to quit.',
    'Five minutes today is better than zero minutes tomorrow.',
    'Consistency turns practice into progress.',
    'A streak is built one day at a time.',
    'Hard queries get easy when you practice daily.',
    'Do not break the chain. Solve one more question.',
    'Progress is silent, but it is real.',
    'Your future self thanks you for today\'s effort.',
    'Mistakes are proof that you are trying.',
    'One good habit can change everything.',
    'Start small. Stay regular. Grow big.'
  ];

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function dailyKey(date) {
    var d = date || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function dailyIndexFor(key) {
    var parts = key.split('-');
    var days = Math.floor(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])) / 86400000);
    var idx = days % DAILY.length;
    return idx < 0 ? idx + DAILY.length : idx;
  }
  function currentDaily() {
    var key = dailyKey();
    return { key: key, item: DAILY[dailyIndexFor(key)] };
  }
  function dailyAnswerMatches(item, userSql) {
    if (!item || !userSql) { return false; }
    try {
      var expected = item.visible && Object.keys(item.visible).length ? runWithData(item.check, item.visible) : (ADV ? ADV.run(item.check, SQL) : SQL.run(item.check));
      var got = item.visible && Object.keys(item.visible).length ? runWithData(userSql, item.visible) : (ADV ? ADV.run(userSql, SQL) : SQL.run(userSql));
      if (!expected || !got) { return false; }
      var sameCols = JSON.stringify(expected.result.columns) === JSON.stringify(got.result.columns);
      var expectedRows = normalizeRows(expected.result.rows);
      var actualRows = normalizeRows(got.result.rows);
      var needsOrder = /ORDER\s+BY/i.test(item.check || '');
      return sameCols && (rowsEqualOrdered(expectedRows, actualRows) || (!needsOrder && rowsEqualUnordered(expectedRows, actualRows)));
    } catch (e) { return false; }
  }
  function loadDailyState() {
    try {
      var saved = JSON.parse(window.localStorage.getItem(DAILY_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        dailyState.date = typeof saved.date === 'string' ? saved.date : '';
        dailyState.done = !!saved.done;
        dailyState.answer = typeof saved.answer === 'string' ? saved.answer : '';
        dailyState.doneDates = saved.doneDates && typeof saved.doneDates === 'object' ? saved.doneDates : {};
        if (dailyState.date && dailyState.done) { dailyState.doneDates[dailyState.date] = true; }
      }
    } catch (e) { /* ignore */ }
  }
  function saveDailyState() {
    try { window.localStorage.setItem(DAILY_KEY, JSON.stringify(dailyState)); } catch (e) { /* ignore */ }
  }
  function dailyDaysNumber(key) {
    var parts = String(key || '').split('-');
    return Math.floor(Date.UTC(Number(parts[0]) || 0, (Number(parts[1]) || 1) - 1, Number(parts[2]) || 0) / 86400000);
  }
  function dailyKeyFromDays(days) {
    var d = new Date(days * 86400000);
    return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
  }
  function renderDailyQuote() {
    if (!els.dailyQuote || !QUOTES.length) { return; }
    var days = dailyDaysNumber(dailyKey());
    var idx = ((days + 3) % QUOTES.length + QUOTES.length) % QUOTES.length;
    els.dailyQuote.textContent = QUOTES[idx];
  }
  function computeDailyStreak() {
    var today = dailyDaysNumber(dailyKey());
    var start = null;
    if (dailyState.doneDates[dailyKeyFromDays(today)]) { start = today; }
    else if (dailyState.doneDates[dailyKeyFromDays(today - 1)]) { start = today - 1; }
    if (start === null) { return 0; }
    var count = 0;
    var cursor = start;
    while (dailyState.doneDates[dailyKeyFromDays(cursor)]) { count++; cursor--; }
    return count;
  }
  function renderDailyStreak() {
    var count = computeDailyStreak();
    var label = count + (count === 1 ? ' day streak' : ' days streak');
    var pills = document.querySelectorAll('.streak-pill');
    Array.prototype.forEach.call(pills, function (pill) {
      pill.classList.toggle('is-zero', count === 0);
      pill.setAttribute('aria-label', 'Streak: ' + label);
      var text = pill.querySelector('.streak-text');
      if (text) { text.textContent = label; }
    });
  }

  function dailyResultHTML(result) {
    var cols = result.columns || [];
    var rows = result.rows || [];
    if (!cols.length) { return '<p class="empty-note">Your query returned no columns.</p>'; }
    if (!rows.length) { return tableHTML(cols, rows, 'small') + '<p class="muted">0 rows</p>'; }
    return tableHTML(cols, rows, 'small') + '<p class="muted">' + rows.length + ' row' + plural(rows.length) + '</p>';
  }
  function dailyDiffTableHTML(got, expected) {
    var gCols = got.columns || [];
    var gRows = normalizeRows(got.rows || []);
    var eCols = expected.result.columns || [];
    var eRows = normalizeRows(expected.result.rows || []);
    var sameCols = JSON.stringify(gCols) === JSON.stringify(eCols);
    var head = '<tr>' + gCols.map(function (name, ci) {
      var badHead = !sameCols || !(ci < eCols.length && name === eCols[ci]);
      return '<th' + (badHead ? ' class="diff-head"' : '') + '>' + escapeHTML(name) + '</th>';
    }).join('') + '</tr>';
    var body = gRows.map(function (row, ri) {
      return '<tr>' + row.map(function (value, ci) {
        var expRow = ri < eRows.length ? eRows[ri] : null;
        var expVal = expRow && ci < expRow.length ? expRow[ci] : undefined;
        var isDiff = !expRow || ci >= expRow.length || JSON.stringify(value) !== JSON.stringify(expVal);
        var cls = isDiff ? ' class="diff-cell" title="Expected: ' + escapeHTML(expVal === undefined || expVal === null ? 'NULL' : String(expVal)) + '"' : '';
        return '<td' + cls + '>' + cellHTML(value) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    return '<div class="table-wrap small"><table class="rows-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' +
      '<p class="muted">' + gRows.length + ' row' + plural(gRows.length) + '</p>';
  }
  function hideDailyOutput() {
    if (els.dailyCompare) { els.dailyCompare.hidden = true; }
    if (els.dailyOutput) { els.dailyOutput.innerHTML = ''; }
    if (els.dailyCompareDiff) { els.dailyCompareDiff.textContent = ''; els.dailyCompareDiff.className = 'daily-compare-diff'; }
  }
  function showDailyOutput(got, expected, isCorrect) {
    if (!els.dailyOutput || !els.dailyCompare) { return; }
    els.dailyCompare.hidden = false;
    if (!got) { els.dailyOutput.innerHTML = '<p class="empty-note">Your query did not run. Fix the error above, then check again.</p>'; }
    else if (isCorrect || !expected) { els.dailyOutput.innerHTML = dailyResultHTML(got); }
    else { els.dailyOutput.innerHTML = dailyDiffTableHTML(got, expected); }
    var diff = '';
    var kind = 'is-ok';
    if (!got) { diff = 'Your query has an error. See the message above.'; kind = 'is-bad'; }
    else if (isCorrect) { diff = 'Your output matches the expected output.'; }
    else if (!expected) { diff = 'Expected output is not available.'; kind = 'is-bad'; }
    else {
      kind = 'is-bad';
      var sameCols = JSON.stringify(expected.result.columns) === JSON.stringify(got.columns);
      var a = normalizeRows(expected.result.rows);
      var b = normalizeRows(got.rows);
      var sameOrdered = rowsEqualOrdered(a, b);
      var sameUnordered = rowsEqualUnordered(a, b);
      if (!sameCols) { diff = 'Columns differ. Expected: ' + expected.result.columns.join(', ') + '. You got: ' + got.columns.join(', ') + '.'; }
      else if (sameUnordered && !sameOrdered) { diff = 'Same rows, wrong order. Compare the row order with the expected output.'; }
      else if (expected.result.rows.length !== got.rows.length) { diff = 'Expected ' + expected.result.rows.length + ' rows. You got ' + got.rows.length + ' rows.'; }
      else { diff = 'Same number of rows, but some values differ. Compare each row with the expected output.'; }
    }
    if (els.dailyCompareDiff) { els.dailyCompareDiff.textContent = diff; els.dailyCompareDiff.className = 'daily-compare-diff show ' + kind; }
  }
  function renderDailyTables(item) {
    if (!els.dailyTables || !item) { return; }
    var names = item.tables && item.tables.length ? item.tables : Object.keys(item.visible || {});
    if (!names.length) { els.dailyTables.innerHTML = '<p class="empty-note">No table data for this question.</p>'; return; }
    els.dailyTables.innerHTML = names.map(function (tableName) {
      var src = item.visible && (item.visible[tableName] || item.visible[String(tableName).toLowerCase()]);
      var table = src ? { columns: src.cols.map(function (c) { return { name: c }; }), rows: src.rows || [] } : (SQL && SQL.tables ? SQL.tables[tableName] : null);
      if (!table) { return '<p class="empty-note">Table ' + escapeHTML(tableName) + ' is not available.</p>'; }
      var cols = table.columns.map(function (col) { return col.name; });
      var rows = table.rows || [];
      return '<div class="daily-input-table"><p class="panel-label">' + escapeHTML(tableName) + ' &middot; ' + rows.length + ' row' + plural(rows.length) + '</p>' +
        (rows.length ? tableHTML(cols, rows, 'small') : '<p class="empty-note">This table has no rows.</p>') + '</div>';
    }).join('');
  }
  function renderDailyExpected(item) {
    if (!els.dailyExpected || !item) { return; }
    try {
      var out = item.visible && Object.keys(item.visible).length ? runWithData(item.check, item.visible) : (ADV ? ADV.run(item.check, SQL) : SQL.run(item.check));
      var cols = out.result.columns;
      var rows = out.result.rows;
      els.dailyExpected.innerHTML = rows.length
        ? tableHTML(cols, rows, 'small') + '<p class="muted">' + rows.length + ' row' + plural(rows.length) + '</p>'
        : '<p class="empty-note">The expected output has no rows.</p>';
    } catch (e) {
      els.dailyExpected.innerHTML = '<p class="empty-note">Expected output is not available.</p>';
    }
  }
  function dailyDateLabel(key) {
    var parts = key.split('-');
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  }

  function updateDailyCountdown() {
    if (!els.dailyCountdown) { return; }
    var now = new Date();
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
    var ms = next.getTime() - now.getTime();
    if (ms < 0) { ms = 0; }
    var totalSec = Math.floor(ms / 1000);
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var sec = totalSec % 60;
    els.dailyCountdown.textContent = 'Next question in ' + pad2(h) + ':' + pad2(m) + ':' + pad2(sec);
  }

  function openDaily() {
    vizStop();
    hideViz();
    savedQuery = els.sql.value;
    showPanel('daily');
    renderDaily();
    if (els.dailyTitle) { els.dailyTitle.focus(); }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderDaily() {
    var cur = currentDaily();
    dailyCurrentKey = cur.key;
    var item = cur.item;
    if (!item) { return; }
    var doneToday = dailyState.date === cur.key && dailyState.done;
    // Recheck saved completions so answers accepted by an older, looser checker
    // (which did not compare output columns) do not remain marked as complete.
    if (doneToday && !dailyAnswerMatches(item, dailyState.answer)) {
      dailyState.done = false;
      if (dailyState.doneDates) { delete dailyState.doneDates[cur.key]; }
      saveDailyState();
      doneToday = false;
    }
    if (els.dailyTitle) { els.dailyTitle.textContent = item.name; }
    if (els.dailySource) { els.dailySource.textContent = (item.topic ? 'Topic: ' + item.topic + ' \u00b7 ' : '') + (item.source || ''); }
    if (els.dailyDate) { els.dailyDate.textContent = dailyDateLabel(cur.key); }
    if (els.dailyTeaserDate) { els.dailyTeaserDate.textContent = dailyDateLabel(cur.key); }
    if (els.dailyTeaserState) {
      els.dailyTeaserState.textContent = doneToday ? 'Done for today. Come back at 12:00 am for a new one.' : 'A new question is ready. Open it and try to solve it.';
    }
    var teaserOpen = document.getElementById('btn-daily-teaser-open');
    if (teaserOpen) { teaserOpen.textContent = doneToday ? 'Open today\'s question' : 'Solve today\'s question'; }
    if (els.dailyTask) { els.dailyTask.textContent = item.task; }
    if (els.dailyHint) { els.dailyHint.textContent = item.hint || ''; els.dailyHint.hidden = true; }
    var hintBtn = document.getElementById('btn-daily-hint');
    if (hintBtn) { hintBtn.textContent = 'Show hint'; hintBtn.setAttribute('aria-expanded', 'false'); }
    if (els.dailyAnswer) { els.dailyAnswer.value = dailyState.date === cur.key ? (dailyState.answer || '') : ''; }
    if (els.dailyDoneBadge) { els.dailyDoneBadge.hidden = !doneToday; }
    if (els.dailyMsg) {
      if (doneToday) { setMessage(els.dailyMsg, 'Correct. You finished today\'s question. Come back at 12:00 am for a new question.', 'ok'); }
      else { setMessage(els.dailyMsg, '', 'info'); }
    }
    updateDailyCountdown();
    renderDailyQuote();
    renderDailyStreak();
    hideDailyOutput();
    renderDailyTables(item);
    renderDailyExpected(item);
  }
  function saveDailyAnswer() {
    if (!els.dailyAnswer) { return; }
    dailyState.date = dailyCurrentKey || dailyKey();
    dailyState.answer = els.dailyAnswer.value;
    saveDailyState();
  }
  function toggleDailyHint() {
    var btn = document.getElementById('btn-daily-hint');
    if (!els.dailyHint) { return; }
    var open = els.dailyHint.hidden;
    els.dailyHint.hidden = !open;
    if (btn) { btn.textContent = open ? 'Hide hint' : 'Show hint'; btn.setAttribute('aria-expanded', String(open)); }
  }
  function openDailyViz() {
    var item = currentDaily().item;
    if (!item) { return; }
    saveDailyAnswer();
    var userSql = els.dailyAnswer ? els.dailyAnswer.value.trim() : '';
    if (!userSql) { setMessage(els.dailyMsg, 'Write a query first, then press Visualize.', 'bad'); if (els.dailyAnswer) { els.dailyAnswer.focus(); } return; }
    try {
      var data = item.visible && Object.keys(item.visible).length ? item.visible : null;
      var got = data ? runWithData(userSql, data) : (ADV ? ADV.run(userSql, SQL) : SQL.run(userSql));
      if (!got || !got.steps || !got.steps.length) { setMessage(els.dailyMsg, 'This query has no steps to show. Press Check answer to see the result.', 'info'); return; }
      buildViz(got, userSql);
      viz.fromPractice = false;
      viz.fromDaily = true;
      if (els.vizQuery) { els.vizQuery.textContent = userSql; }
      var backBtn = document.getElementById('btn-viz-back');
      if (backBtn) { backBtn.textContent = 'Back to daily'; }
      els.vizPanel.hidden = false;
      document.body.classList.add('has-viz');
      vizStop();
      vizShow(0);
      scrollToPanel(els.vizPanel);
    } catch (e) {
      setMessage(els.dailyMsg, 'That query has an error: ' + (e.message || String(e)), 'bad');
    }
  }
  function checkDaily() {
    var cur = currentDaily();
    var item = cur.item;
    if (!item) { return; }
    if (cur.key !== dailyCurrentKey) { renderDaily(); }
    saveDailyAnswer();
    var userSql = els.dailyAnswer ? els.dailyAnswer.value.trim() : '';
    if (!userSql) { hideDailyOutput(); setMessage(els.dailyMsg, 'Write a query first.', 'bad'); if (els.dailyAnswer) { els.dailyAnswer.focus(); } return; }
    var expected = null;
    try { expected = item.visible && Object.keys(item.visible).length ? runWithData(item.check, item.visible) : (ADV ? ADV.run(item.check, SQL) : SQL.run(item.check)); } catch (expErr) { expected = null; }
    try {
      var got = item.visible && Object.keys(item.visible).length ? runWithData(userSql, item.visible) : (ADV ? ADV.run(userSql, SQL) : SQL.run(userSql));
      if (!expected) { setMessage(els.dailyMsg, 'Expected output is not available.', 'bad'); return; }
      var a = normalizeRows(expected.result.rows);
      var b = normalizeRows(got.result.rows);
      var sameCols = JSON.stringify(expected.result.columns) === JSON.stringify(got.result.columns);
      var sameOrdered = rowsEqualOrdered(a, b);
      var sameUnordered = rowsEqualUnordered(a, b);
      var needsOrder = /ORDER\s+BY/i.test(item.check);
      var correct = sameCols && (sameOrdered || (!needsOrder && sameUnordered));
      showDailyOutput(got.result, expected, correct);
      if (correct) {
        dailyState.date = cur.key;
        dailyState.done = true;
        dailyState.answer = els.dailyAnswer.value;
        if (!dailyState.doneDates) { dailyState.doneDates = {}; }
        dailyState.doneDates[cur.key] = true;
        saveDailyState();
        renderDailyStreak();
        if (els.dailyDoneBadge) { els.dailyDoneBadge.hidden = false; }
        if (els.dailyTeaserState) { els.dailyTeaserState.textContent = 'Done for today. Come back at 12:00 am for a new one.'; }
        setMessage(els.dailyMsg, 'Correct. You finished today\'s question. Come back tomorrow at 12:00 am for a new question.', 'ok');
      } else if (sameUnordered && !sameOrdered && needsOrder) {
        setMessage(els.dailyMsg, 'Close. The rows match, but the order is wrong. Check ORDER BY.', 'bad');
      } else if (!sameCols && !sameUnordered) {
        setMessage(els.dailyMsg, 'Close. The columns do not match yet. Check the column names in your SELECT.', 'bad');
      } else {
        setMessage(els.dailyMsg, 'Not quite. Expected ' + expected.result.rows.length + ' rows, you got ' + got.result.rows.length + '. Compare your output with the expected output, or press Show hint.', 'bad');
      }
    } catch (e) {
      showDailyOutput(null, expected, false);
      setMessage(els.dailyMsg, 'That query has an error: ' + (e.message || String(e)), 'bad');
    }
  }
  function loadDailyToPlayground() {
    var item = currentDaily().item;
    if (!item) { return; }
    saveDailyAnswer();
    var sql = els.dailyAnswer && els.dailyAnswer.value.trim() ? els.dailyAnswer.value : item.answer;
    if (!sql) { return; }
    els.sql.value = sql;
    syncKind();
    savedQuery = null;
    showPanel(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    els.sql.focus();
    setMessage(els.message, 'Loaded your daily answer. Press Run query to see the result.', 'info');
  }
  var dailyCountdownTimer = null;
  function scheduleDailyRollover() {
    window.clearTimeout(dailyTimer);
    var now = new Date();
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
    var wait = next.getTime() - now.getTime() + 300;
    dailyTimer = window.setTimeout(function () {
      renderDaily();
      scheduleDailyRollover();
    }, wait);
    window.clearInterval(dailyCountdownTimer);
    dailyCountdownTimer = window.setInterval(updateDailyCountdown, 1000);
  }
  function initDaily() {
    if (!els.dailyTask) { return; }
    loadDailyState();
    renderDailyQuote();
    renderDailyStreak();
    renderDaily();
    scheduleDailyRollover();
    var checkBtn = document.getElementById('btn-check-daily');
    if (checkBtn) { checkBtn.addEventListener('click', checkDaily); }
    var dailyVizBtn = document.getElementById('btn-daily-viz');
    if (dailyVizBtn) { dailyVizBtn.addEventListener('click', openDailyViz); }
    var loadBtn = document.getElementById('btn-daily-load');
    if (loadBtn) { loadBtn.addEventListener('click', loadDailyToPlayground); }
    var hintBtn = document.getElementById('btn-daily-hint');
    if (hintBtn) { hintBtn.addEventListener('click', toggleDailyHint); }
    if (els.dailyAnswer) {
      els.dailyAnswer.addEventListener('input', saveDailyAnswer);
      els.dailyAnswer.addEventListener('keydown', function (event) {
        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
          event.preventDefault();
          checkDaily();
        }
      });
    }
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && dailyKey() !== dailyCurrentKey) { renderDaily(); scheduleDailyRollover(); }
    });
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

      pushHistory(sql);

      hideViz();
      if (output.steps.length) {
        buildViz(output, sql);
        els.resultFoot.hidden = false;
      } else {
        els.resultFoot.hidden = true;
      }
    } catch (error) {
      clearOutput();
      setMessage(els.message, (error && error.message ? error.message : 'The query did not run. Check the SQL and try again.') + unsupportedHint(sql), 'bad');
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
      setMessage(els.message, (error && error.message ? error.message : 'The query did not run. Check the SQL and try again.') + unsupportedHint(sql), 'bad');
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

  var TABLE_TAGS = { students: 'Use for: WHERE and ORDER BY practice', courses: 'Use for: joins with enrollments', enrollments: 'Use for: joins and grades', products: 'Use for: Daily operators practice', world: 'Use for: Daily operators practice', customer: 'Use for: NULL practice', users: 'Use for: string functions', person: 'Use for: subquery practice', weather: 'Use for: self-join practice', cinema: 'Use for: Daily order practice', views: 'Use for: self-join practice', tweets: 'Use for: LENGTH practice', sales: 'Use for: joins practice', product: 'Use for: joins practice', employees: 'Use for: joins practice', employeeuni: 'Use for: LEFT JOIN practice', visits: 'Use for: join practice', transactions: 'Use for: join practice', person_dup: 'Use for: GROUP BY practice' };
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
        '<p class="table-cols">' + cols + '</p>' + '<p class="hint">' + escapeHTML(TABLE_TAGS[name] || 'Use for: free practice') + '</p>' +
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
