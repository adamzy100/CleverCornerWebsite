// Quiz: reveal the reasoning after a pick.
(() => {
  const quiz = document.getElementById('quiz');
  if (!quiz) return;
  const why = quiz.querySelector('.quiz-why');
  const reasons = [
    'Not quite: "although" and "but" never go together. Pick one joining word.',
    'Yes. "Although" leads the first clause, a comma closes it, and nothing else changes.',
    'Close, but "is" changes the tense. The meaning and tense must stay exactly the same.'
  ];
  quiz.querySelectorAll('.quiz-opts button').forEach((b, i, all) => {
    b.addEventListener('click', () => {
      all.forEach((x) => x.classList.remove('ok', 'no'));
      b.classList.add(b.dataset.ok === '1' ? 'ok' : 'no');
      why.textContent = reasons[i];
      why.hidden = false;
    });
  });
})();

// Trial form: open WhatsApp with the details filled in.
(() => {
  const f = document.getElementById('trialForm');
  if (!f) return;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(f);
    const text = `Hi Clever Corner, I'd like to book a free trial lesson.\nName: ${d.get('name')}\nChild's level: ${d.get('level')}\nPreferred: ${d.get('mode')}\n${d.get('msg') ? 'Help with: ' + d.get('msg') : ''}`;
    window.open('https://wa.me/6587659188?text=' + encodeURIComponent(text.trim()), '_blank', 'noopener');
  });
})();

// Menu button for phones and tablets.
(() => {
  const top = document.querySelector('.top');
  const btn = top && top.querySelector('.menu-btn');
  if (!btn) return;
  const set = (open) => {
    top.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => set(!top.classList.contains('open')));
  top.querySelectorAll('.nav a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', (e) => { if (!top.contains(e.target)) set(false); });
})();
