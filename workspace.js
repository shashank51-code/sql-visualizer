/* Browser-only presentation. Rows and step order come directly from the runner. */
(function () {
  'use strict';
  const byId = id => document.getElementById(id);
  const icons = {
    terminal:'M4 5l7 7-7 7M13 19h7',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    calendar:'M3 5h18v16H3zM3 10h18M7 3v4m10-4v4M8 15h3',
    table:'M3 4h18v16H3zM3 10h18M3 15h18M10 10v10',
    moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',sun:'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    database:'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
    plus:'M12 5v14M5 12h14',search:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0M15 15l6 6',
    upload:'M4 16v4h16v-4M12 15V3m-5 5 5-5 5 5',download:'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',
    code:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
    layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
    clock:'M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2',
    run:'M6 4v16l13-8z',align:'M4 5h16M9 10h11M9 15h11M4 20h16M3 9l3 3-3 3',
    copy:'M9 9h11v12H9zM15 6V3H4v12h2',share:'M12 12l8-8M13 4h7v7M9 5H4v15h15v-5',
    trash:'M3 6h18m-15 0 1 15h10l1-15M9 6V3h6v3M10 10v7m4-7v7',
    flow:'M2 3h7v6H2zM15 15h7v6h-7zM9 6h6q3 0 3 3v6M6 9v6q0 3 3 3h6',
    arrow:'M4 12h16m-6-6 6 6-6 6',filter:'M3 4h18l-7 8v6l-4 2v-8z',sort:'M3 6h10M3 11h7M3 16h4M17 4v16m-4-4 4 4 4-4',
    limit:'M3 5h18M3 10h18M3 15h12M3 20h7',chevron:'m9 6 6 6-6 6'
  };
  function icon(name) {
    return '<svg class="icon-svg" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="'+(name==='run'?'currentColor':'none')+'"><path d="'+icons[name]+'"/></svg>';
  }
  const editor = byId('sql-input');
  const highlight = byId('highlight');
  const numbers = byId('numbers');
  const tree = byId('tree');
  const pipeline = byId('pipeline');
  const escape = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const token = /(--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*')|(\b(?:SELECT|FROM|WHERE|AS|BY|GROUP|ORDER|LIMIT|OFFSET|ASC|DESC|HAVING|AND|OR|JOIN|ON|WITH|OVER|PARTITION|DISTINCT|NULL|IS|IN|LIKE|CASE|WHEN|THEN|ELSE|END|LEFT|RIGHT|OUTER|INNER|UNION|INSERT|INTO|UPDATE|SET|DELETE|VALUES|CREATE|TABLE|BETWEEN)\b)|(\b\d+(?:\.\d+)?)|(\b\w+(?=\s*\())|[<>&]/gi;
  function highlightSQL(text) {
    return text.replace(token,(raw,str,key,num,fn) => {
      const kind = str ? (str.startsWith("'") ? 'string' : 'comment') : key ? 'key' : num ? 'number' : fn ? 'fn' : '';
      return kind ? '<span class="tok-'+kind+'">'+escape(raw)+'</span>' : escape(raw);
    });
  }
  function syncScroll() {
    highlight.scrollTop = numbers.scrollTop = editor.scrollTop;
    highlight.scrollLeft = editor.scrollLeft;
  }
  function sync() {
    const text = editor.value;
    highlight.innerHTML = (text.length <= 32000 ? highlightSQL(text) : escape(text)) + '\n';
    numbers.textContent = Array.from({length:text.split('\n').length},(_,i)=>i+1).join('\n')+'\n';
    syncScroll();
    requestAnimationFrame(syncScroll);
  }
  function schema() {
    const filter = byId('table-filter').value.toLowerCase().trim();
    const tables = Object.values(SQLVisualizer.tables).filter(t=>t.name.toLowerCase().includes(filter));
    const expanded = new Set(Array.from(tree.querySelectorAll('details[open]'),el=>el.dataset.name));
    if (!tree.children.length) expanded.add('students');
    byId('table-total').textContent = tables.length;
    tree.innerHTML = tables.map(t=>'<details data-name="'+escape(t.name)+'" '+(expanded.has(t.name)||filter?'open':'')+'>'+
      '<summary>'+icon('chevron')+icon('table')+'<span>'+escape(t.name)+'</span><small>'+t.rows.length+'</small></summary>'+
      t.columns.map(c=>'<button data-column="'+escape(c.name)+'" title="Insert column">'+
        '<span>'+escape(c.name)+'</span><small>'+escape(c.type)+'</small></button>').join('')+
        '<button class="preview" data-preview="'+escape(t.name)+'">View rows '+icon('arrow')+'</button></details>').join('') || '<p class="hint">No matching tables</p>';
  }
  function flow(steps) {
    const names = {'FROM':'database','WHERE':'filter','HAVING':'filter','SELECT':'table','ORDER BY':'sort','LIMIT':'limit'};
    pipeline.innerHTML = steps.map((s,i)=>'<button data-step-index="'+i+'" style="--i:'+Math.min(i,8)+'">'+
      '<span class="step-icon" data-kind="'+(names[s.key]||'layers')+'">'+icon(names[s.key]||'layers')+'</span><span>'+escape(s.key)+
      '<small>'+escape(s.countLabel)+'</small></span></button>').join(icon('arrow'));
  }
  function init(actions) {
    document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
    if (/Mac/.test(navigator.platform)) byId('shortcut').textContent = '⌘ ↵';
    byId('home').onclick = byId('playground').onclick = actions.home;
    const themeButton = byId('theme');
    const themeKey = 'sql-visualizer-theme';
    function applyTheme(theme, remember) {
      const dark = theme !== 'light';
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      themeButton.setAttribute('aria-pressed', String(dark));
      themeButton.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
      themeButton.setAttribute('aria-label', themeButton.title);
      themeButton.innerHTML = icon(dark ? 'sun' : 'moon');
      if (remember) { try { localStorage.setItem(themeKey, dark ? 'dark' : 'light'); } catch (_) {} }
    }
    let theme = 'dark';
    try { if (localStorage.getItem(themeKey) === 'light') theme = 'light'; } catch (_) {}
    applyTheme(theme, false);
    themeButton.onclick = () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
    byId('import-csv').onclick = ()=>byId('csv-input').click();
    byId('import-progress').onclick = ()=>byId('import-progress-input').click();
    byId('cancel').onclick = actions.cancel;
    byId('table-filter').oninput = schema;
    byId('browse-filter').oninput = function () {
      document.querySelectorAll('.table-card').forEach(card=>card.hidden = !card.querySelector('h3').textContent.toLowerCase().includes(this.value.trim().toLowerCase()));
    };
    tree.onclick = e=>{
      const target = e.target.closest('button');
      if (!target) return;
      if (target.dataset.column) actions.insert(target.dataset.column);
      if (target.dataset.preview) {
        byId('btn-tables').click();
        byId('browse-filter').value = target.dataset.preview;
        byId('browse-filter').oninput();
      }
    };
    pipeline.onclick = e=>{
      const btn = e.target.closest('button');
      if (btn) actions.inspect(Number(btn.dataset.stepIndex));
    };
    editor.addEventListener('scroll',syncScroll);
    document.addEventListener('keydown',e=>{
      if (e.key==='Escape') {
        if (!byId('cancel').hidden) actions.cancel();
        else if (!byId('viz-panel').hidden) byId('btn-viz-back').click();
        else if (document.body.classList.contains('in-subpage')) actions.home();
      }
      if (e.target.getAttribute('role')==='tab' && ['ArrowLeft','ArrowRight'].includes(e.key)) {
        const next = byId(e.target.id==='tab-lessons'?'tab-practice':'tab-lessons');
        next.click(); next.focus(); e.preventDefault();
      }
      if (e.target.id==='practice-answer' && e.key==='Enter' && (e.ctrlKey||e.metaKey)) {
        e.preventDefault(); byId('btn-check-task').click();
      }
    });
    schema(); sync();
  }
  window.workspace = {init,sync,schema,flow,highlightSQL};
})();
