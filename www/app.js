(() => {
  const $ = id => document.getElementById(id);
  const DEFAULTS = [0.25, 0.5, 0.75, 1, 1.25, 1.5];
  const MAX_BUTTONS = 16;
  const fmt = n => Number(n.toFixed(2)).toString();

  const loadValues = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('cc-buttons'));
      if (Array.isArray(saved) && saved.length && saved.every(v => typeof v === 'number' && v > 0)) return saved;
    } catch (e) {}
    return DEFAULTS.slice();
  };
  let values = loadValues();
  let entries = [];
  const total = () => entries.reduce((sum, n) => sum + n, 0);

  const renderButtons = () => {
    const grid = $('pointsGrid');
    grid.replaceChildren();
    const cols = values.length <= 6 ? 2 : values.length <= 12 ? 3 : 4;
    grid.style.setProperty('--cols', cols);
    values.forEach(value => {
      const b = document.createElement('button');
      b.className = 'point-btn';
      b.textContent = `+${fmt(value)}`;
      b.addEventListener('click', () => { entries.push(value); render(); });
      grid.append(b);
    });
  };

  const render = () => {
    const sum = total();
    $('total').textContent = fmt(sum);
    $('count').textContent = `${entries.length} ${entries.length === 1 ? 'addition' : 'additions'}`;
    $('progress').style.width = `${Math.min(100, sum / 20 * 100)}%`;
    $('undoBtn').disabled = entries.length === 0;
    $('resetBtn').disabled = entries.length === 0;
    const history = $('history');
    history.replaceChildren();
    if (!entries.length) {
      const empty = document.createElement('div'); empty.className = 'empty'; empty.textContent = 'Added points appear here. Tap one to remove it.'; history.append(empty); return;
    }
    entries.forEach((value, index) => {
      const chip = document.createElement('button'); chip.className = 'chip';
      chip.textContent = `${fmt(value)} ×`;
      chip.setAttribute('aria-label', `Remove ${fmt(value)} points`);
      chip.addEventListener('click', () => { entries.splice(index, 1); render(); });
      history.append(chip);
    });
    history.scrollLeft = history.scrollWidth;
  };

  // Edit buttons modal
  const editList = $('editList');
  const addRow = value => {
    if (editList.children.length >= MAX_BUTTONS) { $('editError').textContent = `Up to ${MAX_BUTTONS} buttons.`; return; }
    const row = document.createElement('div'); row.className = 'edit-row';
    const plus = document.createElement('span'); plus.textContent = '+';
    const input = document.createElement('input');
    input.type = 'number'; input.inputMode = 'decimal'; input.step = '0.25'; input.min = '0';
    input.value = value === undefined ? '' : fmt(value);
    const del = document.createElement('button'); del.className = 'del-btn'; del.textContent = '×'; del.setAttribute('aria-label', 'Delete button');
    del.addEventListener('click', () => { row.remove(); $('editError').textContent = ''; });
    row.append(plus, input, del);
    editList.append(row);
    if (value === undefined) input.focus();
  };
  const openEdit = list => {
    editList.replaceChildren();
    $('editError').textContent = '';
    list.forEach(v => addRow(v));
    $('editModal').hidden = false;
  };
  const closeEdit = () => { $('editModal').hidden = true; };
  $('editBtn').addEventListener('click', () => openEdit(values));
  $('addRowBtn').addEventListener('click', () => addRow());
  $('defaultsBtn').addEventListener('click', () => openEdit(DEFAULTS));
  $('cancelBtn').addEventListener('click', closeEdit);
  $('editModal').addEventListener('click', e => { if (e.target === $('editModal')) closeEdit(); });
  $('saveBtn').addEventListener('click', () => {
    const raw = [...editList.querySelectorAll('input')].map(i => i.value.trim().replace(',', '.')).filter(v => v !== '');
    const nums = raw.map(Number);
    if (nums.some(n => !isFinite(n) || n <= 0 || n > 100)) { $('editError').textContent = 'Each value must be a number above 0.'; return; }
    if (!nums.length) { $('editError').textContent = 'Keep at least one button.'; return; }
    values = [...new Set(nums.map(n => Math.round(n * 100) / 100))].sort((a, b) => a - b);
    localStorage.setItem('cc-buttons', JSON.stringify(values));
    renderButtons();
    closeEdit();
  });

  $('undoBtn').addEventListener('click', () => { entries.pop(); render(); });
  $('resetBtn').addEventListener('click', () => { entries = []; render(); });

  const applyTheme = theme => { document.documentElement.classList.toggle('light', theme === 'light'); $('themeBtn').textContent = theme === 'light' ? '☾' : '☼'; };
  const savedTheme = localStorage.getItem('cc-theme');
  applyTheme(savedTheme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  $('themeBtn').addEventListener('click', () => { const next = document.documentElement.classList.contains('light') ? 'dark' : 'light'; localStorage.setItem('cc-theme', next); applyTheme(next); });

  renderButtons();
  render();
})();
