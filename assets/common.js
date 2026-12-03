/* Shared helpers for the DSCI 573 interactive notes */
{
  const LECTURES = [
    ['../index.html', 'All lectures'],
    ['../lecture1/index.html', 'L1 Classification metrics'],
    ['../lecture2/index.html', 'L2 Regression metrics'],
    ['../lecture3/index.html', 'L3 Feature engineering'],
    ['../lecture4/index.html', 'L4 Feature selection'],
    ['../lecture5/index.html', 'L5 Regularization'],
    ['../lecture6/index.html', 'L6 Ensembles']
  ];
  const nav = document.getElementById('lnav');
  if (nav) {
    const cur = +nav.dataset.l;
    nav.innerHTML = LECTURES.map((l, i) => '<a href="' + l[0] + '"' + (i === cur ? ' class="on" aria-current="page"' : '') + '>' + l[1] + '</a>').join('');
  }
  window.$ = id => document.getElementById(id);
  window.pct = (x, d = 1) => (x * 100).toFixed(d) + '%';
  window.seg = (btns, fn) => btns.forEach(b => b.addEventListener('click', () => { btns.forEach(x => x.classList.toggle('on', x === b)); fn(b); }));
  window.quiz = (id, QZ) => {
    const box = document.getElementById(id);
    box.innerHTML = QZ.map((q, i) => '<div class="q" id="' + id + 'q' + i + '"><b>' + q[0] + '</b><div class="opts">' + q[1].map((o, j) => '<button data-q="' + i + '" data-o="' + j + '">' + String.fromCharCode(65 + j) + '. ' + o + '</button>').join('') + '</div><div class="exp">' + q[3] + '</div></div>').join('');
    box.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.q, q = document.getElementById(id + 'q' + i), right = QZ[i][2];
      const ok = Array.isArray(right) ? right : [right];
      q.querySelectorAll('button').forEach(x => x.classList.remove('good', 'bad'));
      b.classList.add(ok.includes(+b.dataset.o) ? 'good' : 'bad');
      ok.forEach(k => q.querySelectorAll('button')[k].classList.add('good'));
      q.classList.add('done');
    }));
  };
  const label = () => {
    for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
      let i = 0, p = c; while (p = p.previousElementSibling) i += p.colSpan;
      c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
    }
  };
  label();
  const labelObs = new MutationObserver(label);
  labelObs.observe(document.body, { childList: true, subtree: true });
}
