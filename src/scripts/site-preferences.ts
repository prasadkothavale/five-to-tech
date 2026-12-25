import { buildContents } from './page-contents';

const readingLevels = ['age-5', 'general', 'technical'] as const;
type ReadingLevel = (typeof readingLevels)[number];
const age5Themes = ['sea', 'landscape', 'sky'] as const;
type Age5Theme = (typeof age5Themes)[number];

const readingLevelLabels: Record<ReadingLevel, string> = {
  'age-5': 'Age 5',
  general: 'General',
  technical: 'Technical',
};

const preferenceKey = 'five-to-tech-reading-level';

function isReadingLevel(value: string | null): value is ReadingLevel {
  return value !== null && readingLevels.includes(value as ReadingLevel);
}

function isAge5Theme(value: string | undefined): value is Age5Theme {
  return value !== undefined && age5Themes.includes(value as Age5Theme);
}

function applyReadingLevel(preferred: ReadingLevel) {
  document.querySelectorAll<HTMLInputElement>('[data-reading-level]').forEach((input) => {
    input.checked = input.value === preferred;
  });

  const article = document.querySelector<HTMLElement>('[data-article-content]');
  const articleTheme = article?.dataset.age5Theme;
  document.documentElement.dataset.theme =
    preferred === 'age-5' ? (isAge5Theme(articleTheme) ? articleTheme : 'sea') : preferred;

  if (!article) return;

  const available = new Set(article.dataset.availableLevels?.split(' ') ?? []);
  const sections = [...article.querySelectorAll<HTMLElement>('[data-depth]')];
  const sectionLevels = new Set(sections.map((section) => section.dataset.depth));
  const supported = readingLevels.filter((level) => available.has(level) && sectionLevels.has(level));
  const preferredIndex = readingLevels.indexOf(preferred);
  const resolved =
    (supported.includes(preferred) ? preferred : undefined) ??
    [...readingLevels.slice(0, preferredIndex)].reverse().find((level) => supported.includes(level)) ??
    supported.find((level) => readingLevels.indexOf(level) > preferredIndex);

  sections.forEach((section) => {
    const selected = section.dataset.depth === resolved;
    section.hidden = !selected;
    section.setAttribute('aria-hidden', String(!selected));
  });

  const message = document.querySelector<HTMLElement>('[data-level-fallback]');
  if (!message) return;

  if (!resolved) {
    message.textContent = 'This topic does not have a reading level ready yet.';
    message.hidden = false;
  } else if (resolved !== preferred) {
    message.textContent = `This topic is not available at ${readingLevelLabels[preferred]} yet. Showing ${readingLevelLabels[resolved]} instead.`;
    message.hidden = false;
  } else {
    message.textContent = '';
    message.hidden = true;
  }
}

function showLevel(level: ReadingLevel) {
  applyReadingLevel(level);
  buildContents();
}

document.querySelectorAll<HTMLInputElement>('[data-reading-level]').forEach((input) => {
  input.addEventListener('change', () => {
    if (!input.checked || !isReadingLevel(input.value)) return;

    localStorage.setItem(preferenceKey, input.value);
    const level = input.value;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still && document.startViewTransition) {
      document.startViewTransition(() => showLevel(level));
    } else {
      showLevel(level);
    }
  });
});

const savedLevel = localStorage.getItem(preferenceKey);
showLevel(isReadingLevel(savedLevel) ? savedLevel : 'general');
