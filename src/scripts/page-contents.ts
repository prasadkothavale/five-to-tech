// Builds the "On this page" panel from the headings visible at the current reading level.
let headings: HTMLElement[] = [];
let links: HTMLAnchorElement[] = [];

function headerHeight() {
  return document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
}

function markCurrent() {
  const line = headerHeight() + 40;
  let current = 0;
  headings.forEach((heading, index) => {
    if (heading.getBoundingClientRect().top <= line) current = index;
  });
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

export function buildContents() {
  const list = document.querySelector<HTMLElement>('[data-toc]');
  if (!list) return;

  headings = [...document.querySelectorAll<HTMLElement>('article :is(h1, h2, h3)')].filter(
    (heading) => !heading.closest('[hidden]'),
  );
  links = headings.map((heading, index) => {
    heading.id ||= `section-${index}`;
    // The inner box lets the Technical theme cut the hatching out behind the text.
    if (heading.matches('.article-content h2') && !heading.querySelector('.ink')) {
      const ink = document.createElement('span');
      ink.className = 'ink';
      ink.append(...heading.childNodes);
      heading.append(ink);
    }
    const link = document.createElement('a');
    link.className = 'sidebar-link toc-link';
    link.href = `#${heading.id}`;
    link.dataset.level = heading.tagName.slice(1);
    link.textContent = heading.textContent?.trim() ?? '';
    return link;
  });
  list.replaceChildren(
    ...links.map((link) => {
      const item = document.createElement('li');
      item.append(link);
      return item;
    }),
  );
  markCurrent();
}

const header = document.querySelector<HTMLElement>('.site-header');
if (header) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--header-h', `${headerHeight()}px`);
  }).observe(header);
}
window.addEventListener('scroll', markCurrent, { passive: true });
