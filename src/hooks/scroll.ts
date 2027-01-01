/** Scrolls to a section; jumps instantly if the viewer ignores smooth scrolling. */
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const before = el.getBoundingClientRect().top;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => {
    if (Math.abs(el.getBoundingClientRect().top - before) < 2 && Math.abs(before) > 80) el.scrollIntoView();
  }, 400);
}

/** Routes every in-page "#section" link through goTo (hash navigation is blocked in some embeds). */
export function hashLinks(e: MouseEvent) {
  const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
  const id = link?.getAttribute('href')?.slice(1);
  if (!id) return;
  e.preventDefault();
  setTimeout(() => goTo(id), 60); // let an open menu close first
}
