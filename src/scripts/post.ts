const body = document.getElementById('body')!;

// contents: open next to the text when theres room, folded on small screens
const toc = document.querySelector<HTMLDetailsElement>('.toc');
const wide = matchMedia('(min-width: 1180px)');
if (toc) {
  const sync = () => { toc.open = wide.matches; };
  sync(); wide.addEventListener('change', sync);
  const links = new Map([...toc.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));
  const heads = [...body.querySelectorAll<HTMLElement>('h2[id], h3[id]')].filter((h) => links.has(h.id));
  const mark = () => {
    let cur = heads[0];
    for (const h of heads) if (h.getBoundingClientRect().top < 140) cur = h;
    links.forEach((a, id) => a.toggleAttribute('data-on', id === cur?.id));
  };
  addEventListener('scroll', mark, { passive: true }); mark();
  toc.addEventListener('click', (e) => { if (!wide.matches && (e.target as Element).closest('a')) toc.open = false; });
}

// footnotes also sit in the margin on wide screens (css picks which copy shows)
body.querySelectorAll<HTMLAnchorElement>('a[data-footnote-ref]').forEach((ref) => {
  const li = document.getElementById(decodeURIComponent(ref.hash.slice(1)));
  if (!li) return;
  const note = document.createElement('span');
  note.className = 'side';
  note.setAttribute('aria-hidden', 'true');
  note.innerHTML = `<b>${ref.textContent}</b> ` + [...li.querySelectorAll('p')].map((p) => p.innerHTML).join('<br>');
  note.querySelectorAll('[data-footnote-backref]').forEach((b) => b.remove());
  note.querySelectorAll('a').forEach((a) => (a.tabIndex = -1));
  (ref.closest('sup') ?? ref).after(note);
});

// copy button on code
body.querySelectorAll<HTMLElement>('pre').forEach((pre) => {
  const box = document.createElement('div');
  box.className = 'code';
  if (pre.dataset.title) box.dataset.title = pre.dataset.title;
  pre.replaceWith(box); box.append(pre);
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = 'Copy';
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(pre.innerText); b.textContent = 'Copied'; } catch { b.textContent = 'Press Ctrl+C'; getSelection()?.selectAllChildren(pre); }
    setTimeout(() => (b.textContent = 'Copy'), 1600);
  });
  box.append(b);
});
