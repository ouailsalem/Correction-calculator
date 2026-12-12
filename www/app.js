(() => {
  const $ = id => document.getElementById(id);
  let entries = [];
  const total = () => entries.reduce((sum, n) => sum + n, 0);
  const fmt = n => Number(n.toFixed(2)).toString();
  const render = () => {
    const sum = total();
    $('total').textContent = fmt(sum);
    $('count').textContent = `${entries.length} ${entries.length === 1 ? 'addition' : 'additions'}`;
    $('historyCount').textContent = entries.length ? `${entries.length} entries` : 'No entries yet';
    $('progress').style.width = `${Math.min(100, sum / 20 * 100)}%`;
    $('undoBtn').disabled = entries.length === 0;
    $('resetBtn').disabled = entries.length === 0;
    const history = $('history');
    history.replaceChildren();
    if (!entries.length) {
      const empty = document.createElement('div'); empty.className = 'empty'; empty.textContent = 'Your added points will appear here.'; history.append(empty); return;
    }
    const chips = document.createElement('div'); chips.className = 'chips';
    entries.forEach((value, index) => {
      const chip = document.createElement('button'); chip.className = 'chip';
      chip.textContent = `${fmt(value)} ×`;
      chip.setAttribute('aria-label', `Remove ${fmt(value)} points`);
      chip.addEventListener('click', () => { entries.splice(index, 1); render(); });
      chips.append(chip);
    });
    history.append(chips);
  };
  document.querySelectorAll('[data-value]').forEach(button => button.addEventListener('click', () => { entries.push(Number(button.dataset.value)); render(); }));
  $('undoBtn').addEventListener('click', () => { entries.pop(); render(); });
  $('resetBtn').addEventListener('click', () => { entries = []; render(); });
  const applyTheme = theme => { document.documentElement.classList.toggle('light', theme === 'light'); $('themeBtn').textContent = theme === 'light' ? '☾' : '☼'; };
  const savedTheme = localStorage.getItem('cc-theme');
  applyTheme(savedTheme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  $('themeBtn').addEventListener('click', () => { const next = document.documentElement.classList.contains('light') ? 'dark' : 'light'; localStorage.setItem('cc-theme', next); applyTheme(next); });
  render();
})();
