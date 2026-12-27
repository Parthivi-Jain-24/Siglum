# Siglum: Antigravity chat

## USER_EXPLICIT USER_INPUT

<USER_REQUEST>
Redesign the UI of Siglum. Edit only src/style.css, index.html and src/ui.ts (markup and classes only).
Do not touch parse.ts, rules.ts or tests. Keep all features. No libraries, no images, run nothing,
no browser, no explanation. Reply "Done".

THEME: light by default; remove the prefers-color-scheme dark theme.
Colours: page #FAF8F3, surface #FFFFFF, ink #111827, muted #5B6472, border #E7E2D6,
accent emerald #0F5C4D, highlight gold #B7892B. Status: green #146C43, amber #8A5A00, red #B42318,
each with a soft tinted background.
Fonts (Google Fonts): Fraunces for headings, IBM Plex Sans for text, IBM Plex Mono for identifiers.

LAYOUT (max width 1100px, generous whitespace):
1. Slim top bar: "Siglum" wordmark with a small CSS monogram, "Private: runs in your browser" pill.
2. Hero: large serif headline "Every identifier tells a story.", one-line subtitle, faint CSS dot-grid
   behind it. At >=900px, two columns: text left, anatomy card right.
3. Anatomy card: L17110MH1973PLC019786 split into 6 colour-coded blocks, each labelled.
4. Input card: large, soft layered shadow, toolbar with line count, "Try an example", "Clear",
   clear accent focus ring.
5. Summary: four stat cards with big numbers, clickable as filters, selected state obvious.
6. Results: clean table with sticky header, roomy rows, status pills with icons, hover state.
   Expanded row shows the segment blocks and error notes in a tinted panel.
7. Quiet footer: "Format check only. Not verified against MCA records."

MOBILE (<768px): single column, stacked result cards, 2x2 stat cards, full-width buttons,
no horizontal scroll at 360px, 44px touch targets.

MOTION: subtle 150-200ms fade/lift on results and buttons; off for prefers-reduced-motion.
Text contrast at least 4.5:1. Hide summary and results until there is input.
</USER_REQUEST>
<ADDITIONAL_METADATA>
The current local time is: 2026-12-27T09:52:15+05:30.
</ADDITIONAL_METADATA>
<USER_SETTINGS_CHANGE>
The user changed setting `Model Selection` from None to Gemini Hydrogen (Medium). No need to comment on this change if the user doesn't ask about it. If reporting what model you are, please use a human readable name instead of the exact string.
</USER_SETTINGS_CHANGE>

## MODEL PLANNER_RESPONSE

**Tool calls**

~~~~
[
  {
    "name": "read_file",
    "args": {
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\index.html"
    }
  },
  {
    "name": "read_file",
    "args": {
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\src\\style.css"
    }
  },
  {
    "name": "read_file",
    "args": {
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\src\\ui.ts"
    }
  }
]
~~~~

## MODEL GENERIC

Created At: 2026-12-27T09:52:19+05:30
Completed At: 2026-12-27T09:52:20+05:30
Showing lines 1-18 of 18
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Siglum — Read any CIN or LLPIN</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/ui.ts"></script>
  </body>
</html>

## MODEL GENERIC

Created At: 2026-12-27T09:52:19+05:30
Completed At: 2026-12-27T09:52:20+05:30
Showing lines 1-611 of 611
:root {
  --bg: #f7f6f2;
  --surface: #ffffff;
  --surface-subtle: #f2f0ea;
  --text: #14213d;
  --muted: #5c6578;
  --border: #e4e1d8;
  --accent: #2f4bce;
  --accent-soft: rgba(47, 75, 206, 0.1);
  --valid: #146c43;
  --valid-soft: rgba(20, 108, 67, 0.1);
  --check: #8a5a00;
  --check-soft: rgba(138, 90, 0, 0.1);
  --invalid: #b42318;
  --invalid-soft: rgba(180, 35, 24, 0.1);
  --shadow: 0 1px 3px rgba(20, 33, 61, 0.06), 0 6px 16px rgba(20, 33, 61, 0.04);
  --radius: 12px;
  --font-sans: 'IBM Plex Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #11151d;
    --surface: #181e29;
    --surface-subtle: #202736;
    --text: #eef1f7;
    --muted: #a4adc0;
    --border: #2a3344;
    --accent: #7a94ff;
    --accent-soft: rgba(122, 148, 255, 0.16);
    --valid: #4cc38a;
    --valid-soft: rgba(76, 195, 138, 0.14);
    --check: #f0b44c;
    --check-soft: rgba(240, 180, 76, 0.14);
    --invalid: #f47067;
    --invalid-soft: rgba(244, 112, 103, 0.14);
    --shadow: 0 1px 3px rgba(0, 0, 0, 0.35), 0 8px 20px rgba(0, 0, 0, 0.25);
  }
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.page {
  max-width: 1120px;
  margin: 0 auto;
  padding: 24px 16px 48px;
}

@media (min-width: 768px) {
  .page {
    padding: 40px 24px 64px;
  }
}

.header {
  margin-bottom: 24px;
}

.header-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px 16px;
}

.header h1 {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.header-subtitle {
  margin: 0;
  font-size: 16px;
  color: var(--muted);
  font-weight: 500;
}

.header-trust {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--muted);
}

.card {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.input-section {
  padding: 16px;
  margin-bottom: 24px;
}

@media (min-width: 768px) {
  .input-section {
    padding: 24px;
  }
}

.input-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-bottom: 12px;
}

.input-label-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.input-label {
  font-size: 14px;
  font-weight: 600;
}

.line-badge {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
  background-color: var(--surface-subtle);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 2px 10px;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  min-width: 44px;
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background-color: var(--surface);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.btn:hover:not(:disabled) {
  background-color: var(--surface-subtle);
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.btn-primary {
  background-color: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}

.btn-primary:hover:not(:disabled) {
  background-color: var(--accent);
  opacity: 0.92;
}

.textarea {
  width: 100%;
  min-height: 160px;
  padding: 12px 16px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1.6;
  resize: vertical;
}

.textarea::placeholder {
  color: var(--muted);
}

.cap-banner {
  margin-top: 12px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--check);
  background-color: var(--check-soft);
  color: var(--check);
  font-size: 14px;
  font-weight: 500;
}

.results-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
  margin-bottom: 16px;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background-color: var(--surface);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.chip:hover {
  background-color: var(--surface-subtle);
}

.chip[aria-pressed='true'] {
  border-color: var(--accent);
  background-color: var(--accent-soft);
  color: var(--accent);
}

.chip-count {
  font-family: var(--font-mono);
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 999px;
  background-color: var(--surface-subtle);
  color: var(--text);
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}

.status-pill svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

.status-valid {
  background-color: var(--valid-soft);
  color: var(--valid);
}

.status-check {
  background-color: var(--check-soft);
  color: var(--check);
}

.status-invalid {
  background-color: var(--invalid-soft);
  color: var(--invalid);
}

/* Desktop Table (>=768px) */
.desktop-table-wrap {
  display: none;
}

@media (min-width: 768px) {
  .desktop-table-wrap {
    display: block;
    overflow-x: auto;
  }
}

.results-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 14px;
}

.results-table th {
  padding: 12px 16px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
  border-bottom: 1px solid var(--border);
  background-color: var(--surface-subtle);
}

.results-table td {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
}

.result-row {
  cursor: pointer;
}

.result-row:hover {
  background-color: var(--surface-subtle);
}

.result-row[aria-expanded='true'] {
  background-color: var(--surface-subtle);
}

.mono {
  font-family: var(--font-mono);
}

.id-cell {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.id-text {
  font-family: var(--font-mono);
  font-weight: 500;
  word-break: break-all;
}

.expand-cell {
  padding: 0 !important;
  background-color: var(--bg);
}

.row-details {
  padding: 16px;
  border-bottom: 1px solid var(--border);
}

/* Mobile Cards (<768px) */
.mobile-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (min-width: 768px) {
  .mobile-cards {
    display: none;
  }
}

.mobile-card {
  padding: 16px;
}

.mobile-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.mobile-card-meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 12px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  font-size: 13px;
}

.meta-label {
  display: block;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
}

.meta-value {
  font-weight: 500;
  word-break: break-word;
}

.card-expand-btn {
  margin-top: 12px;
  width: 100%;
}

/* Segment Breakdown */
.segments-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.segment-box {
  display: flex;
  flex-direction: column;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background-color: var(--surface);
  min-width: 64px;
}

.segment-box.seg-valid {
  border-color: var(--valid);
  background-color: var(--valid-soft);
}

.segment-box.seg-check {
  border-color: var(--check);
  background-color: var(--check-soft);
}

.segment-box.seg-invalid {
  border-color: var(--invalid);
  background-color: var(--invalid-soft);
}

.segment-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
  margin-bottom: 2px;
}

.segment-value {
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 600;
}

.char-preview {
  font-family: var(--font-mono);
  font-size: 15px;
  letter-spacing: 0.04em;
  margin-bottom: 12px;
  word-break: break-all;
}

.char-bad {
  color: var(--invalid);
  text-decoration: underline wavy var(--invalid);
  text-underline-offset: 4px;
  font-weight: 600;
}

.detail-list {
  margin: 0;
  padding-left: 20px;
  font-size: 14px;
}

.detail-list li + li {
  margin-top: 6px;
}

.suggestion-text {
  color: var(--muted);
  display: block;
  margin-top: 2px;
}

.raw-line-box {
  margin-top: 12px;
  font-size: 13px;
  color: var(--muted);
  word-break: break-all;
}

.inline-link-btn {
  background: none;
  border: none;
  color: var(--accent);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  padding: 4px 8px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

/* Empty State Anatomy */
.empty-state {
  padding: 24px;
}

.empty-state h2 {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 600;
}

.empty-state p {
  margin: 0 0 16px;
  color: var(--muted);
  font-size: 14px;
}

.anatomy-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 8px;
  margin-top: 16px;
}

.anatomy-item {
  padding: 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background-color: var(--bg);
}

.anatomy-code {
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 600;
  color: var(--accent);
}

.anatomy-title {
  font-size: 13px;
  font-weight: 600;
  margin-top: 4px;
}

.anatomy-desc {
  font-size: 12px;
  color: var(--muted);
  margin-top: 2px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.001ms !important;
    animation-duration: 0.001ms !important;
  }
}

## MODEL GENERIC

Created At: 2026-12-27T09:52:19+05:30
Completed At: 2026-12-27T09:52:20+05:30
Showing lines 1-581 of 581
import './style.css';
import { parseInput, type BatchResult, type ParsedItem, type Status } from './parse';

type FilterKind = 'All' | Status;

const EXAMPLE_INPUT = [
  'L17110MH1973PLC019786',
  '  1. "u72900 ka 2019 ptc 123456",  ',
  'Reliance Retail: U01100MH1999PLC120563 (active)',
  'AAA-1234',
  'L17110MH1973PTC019786',
  'L17110MH197OPLC019786',
  'L17110CG1973PLC019786',
  'AAA1234',
  'F12345',
  'L17110MH1973PLC01978',
  'L17110MH1973PLC019786',
].join('\n');

const TRUNCATE_LIMIT = 80;

let currentFilter: FilterKind = 'All';
let currentBatch: BatchResult = parseInput('');
const expandedLines = new Set<number>();
const expandedRawLines = new Set<number>();

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createStatusIcon(status: Status): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(ns, 'path');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.75');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');

  if (status === 'Valid') {
    path.setAttribute('d', 'M3.5 8.5L6.5 11.5L12.5 4.5');
  } else if (status === 'Check') {
    path.setAttribute('d', 'M8 4.5V8.5M8 11.5H8.01');
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', '8');
    circle.setAttribute('cy', '8');
    circle.setAttribute('r', '6.25');
    circle.setAttribute('stroke', 'currentColor');
    circle.setAttribute('stroke-width', '1.5');
    svg.appendChild(circle);
  } else {
    path.setAttribute('d', 'M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5');
  }

  svg.appendChild(path);
  return svg;
}

function createStatusPill(status: Status): HTMLElement {
  const cls =
    status === 'Valid' ? 'status-valid' : status === 'Check' ? 'status-check' : 'status-invalid';
  const pill = el('span', `status-pill ${cls}`);
  pill.appendChild(createStatusIcon(status));
  pill.appendChild(el('span', undefined, status));
  return pill;
}

function formatIdentifierText(value: string, lineNumber: number): HTMLElement {
  const wrap = el('span', 'id-text');
  if (value.length <= TRUNCATE_LIMIT || expandedRawLines.has(lineNumber)) {
    wrap.textContent = value;
    return wrap;
  }
  wrap.textContent = `${value.slice(0, TRUNCATE_LIMIT)}…`;
  return wrap;
}

function createCharPreview(item: ParsedItem): HTMLElement {
  const container = el('div', 'char-preview');
  const badIndices = new Set<number>();

  for (const err of item.errors) {
    if (err.severity === 'check') continue;
    for (let i = err.start; i < err.end; i++) {
      badIndices.add(i);
    }
  }

  const text = item.normalized;
  for (let i = 0; i < text.length; i++) {
    const ch = el('span', badIndices.has(i) ? 'char-bad' : undefined, text[i]);
    container.appendChild(ch);
  }
  return container;
}

function createDetailsPanel(item: ParsedItem): HTMLElement {
  const panel = el('div', 'row-details');

  if (item.segments.length > 0) {
    const segGrid = el('div', 'segments-grid');
    for (const seg of item.segments) {
      const box = el('div', `segment-box seg-${seg.status}`);
      box.appendChild(el('span', 'segment-label', seg.label));
      box.appendChild(el('span', 'segment-value', seg.value));
      segGrid.appendChild(box);
    }
    panel.appendChild(segGrid);
  }

  if (item.normalized.length > 0) {
    panel.appendChild(createCharPreview(item));
  }

  if (item.errors.length > 0) {
    const list = el('ul', 'detail-list');
    for (const err of item.errors) {
      const li = el('li');
      li.appendChild(el('span', undefined, err.message));
      if (err.suggestion) {
        li.appendChild(el('span', 'suggestion-text', `Suggestion: ${err.suggestion}`));
      }
      list.appendChild(li);
    }
    panel.appendChild(list);
  }

  if (item.notes.length > 0) {
    const notesEl = el('div', 'raw-line-box', `Cleaned: ${item.notes.join(' · ')}`);
    panel.appendChild(notesEl);
  }

  if (item.raw !== item.normalized) {
    const rawWrap = el('div', 'raw-line-box');
    const isLong = item.raw.length > TRUNCATE_LIMIT;
    const showFull = expandedRawLines.has(item.lineNumber);
    const displayRaw =
      isLong && !showFull ? `${item.raw.slice(0, TRUNCATE_LIMIT)}…` : item.raw;
    rawWrap.appendChild(el('span', 'mono', `Original: ${displayRaw}`));

    if (isLong) {
      const toggleBtn = el(
        'button',
        'inline-link-btn',
        showFull ? 'Show less' : 'Show full line',
      );
      toggleBtn.type = 'button';
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (expandedRawLines.has(item.lineNumber)) {
          expandedRawLines.delete(item.lineNumber);
        } else {
          expandedRawLines.add(item.lineNumber);
        }
        renderResults();
      });
      rawWrap.appendChild(toggleBtn);
    }
    panel.appendChild(rawWrap);
  }

  return panel;
}

function createEmptyState(): HTMLElement {
  const card = el('section', 'card empty-state');
  card.appendChild(el('h2', undefined, 'Anatomy of a CIN & LLPIN'));
  card.appendChild(
    el(
      'p',
      undefined,
      'Paste one CIN or LLPIN per line above. Example: L17110MH1973PLC019786 (21 characters) or AAA-1234 (LLPIN).',
    ),
  );

  const exampleSegments = [
    { code: 'L', title: '1 · Listing', desc: 'L = Listed, U = Unlisted' },
    { code: '17110', title: '2–6 · NIC Code', desc: '5-digit industry activity' },
    { code: 'MH', title: '7–8 · State / UT', desc: '2-letter MCA jurisdiction' },
    { code: '1973', title: '9–12 · Year', desc: 'Incorporation year (1850–now)' },
    { code: 'PLC', title: '13–15 · Type', desc: 'PLC, PTC, OPC, NPL, etc.' },
    { code: '019786', title: '16–21 · Serial', desc: '6-digit registration number' },
  ];

  const grid = el('div', 'anatomy-list');
  for (const seg of exampleSegments) {
    const item = el('div', 'anatomy-item');
    item.appendChild(el('div', 'anatomy-code', seg.code));
    item.appendChild(el('div', 'anatomy-title', seg.title));
    item.appendChild(el('div', 'anatomy-desc', seg.desc));
    grid.appendChild(item);
  }
  card.appendChild(grid);
  return card;
}

function csvCell(value: string): string {
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  const escaped = safe.replace(/"/g, '""');
  return `"${escaped}"`;
}

function buildCsv(items: ParsedItem[]): string {
  const headers = [
    'Line',
    'Identifier',
    'Status',
    'Kind',
    'Listing',
    'State',
    'Year',
    'Type',
    'Messages',
  ];
  const rows = [headers.map(csvCell).join(',')];

  for (const item of items) {
    const msgs = item.errors.map((e) => e.message).join('; ');
    rows.push(
      [
        String(item.lineNumber),
        item.normalized,
        item.status,
        item.kind,
        item.listing,
        item.state,
        item.year,
        item.type,
        msgs,
      ]
        .map(csvCell)
        .join(','),
    );
  }
  return rows.join('\r\n');
}

function buildCopyText(items: ParsedItem[]): string {
  return items
    .map((item) => {
      const msgs = item.errors.map((e) => e.message).join('; ');
      return [
        `Line ${item.lineNumber}`,
        item.normalized,
        item.status,
        item.kind,
        item.listing,
        item.state,
        item.year,
        item.type,
        msgs,
      ]
        .filter(Boolean)
        .join('\t');
    })
    .join('\n');
}

const app = document.getElementById('app')!;
const page = el('main', 'page');

// Header
const header = el('header', 'header');
const titleRow = el('div', 'header-title-row');
titleRow.appendChild(el('h1', undefined, 'Siglum'));
titleRow.appendChild(el('p', 'header-subtitle', 'Read any CIN or LLPIN'));
header.appendChild(titleRow);
header.appendChild(
  el(
    'p',
    'header-trust',
    'Checks format only, not MCA records. Your list never leaves this browser.',
  ),
);
page.appendChild(header);

// Input card
const inputCard = el('section', 'card input-section');
const inputToolbar = el('div', 'input-toolbar');
const labelGroup = el('div', 'input-label-group');
const textareaLabel = el('label', 'input-label', 'Identifiers');
textareaLabel.htmlFor = 'identifier-input';
const lineBadge = el('span', 'line-badge', '0 lines');
labelGroup.appendChild(textareaLabel);
labelGroup.appendChild(lineBadge);
inputToolbar.appendChild(labelGroup);

const inputButtons = el('div', 'button-group');
const exampleBtn = el('button', 'btn', 'Try an example');
exampleBtn.type = 'button';
const clearBtn = el('button', 'btn', 'Clear');
clearBtn.type = 'button';
inputButtons.appendChild(exampleBtn);
inputButtons.appendChild(clearBtn);
inputToolbar.appendChild(inputButtons);
inputCard.appendChild(inputToolbar);

const textarea = el('textarea', 'textarea');
textarea.id = 'identifier-input';
textarea.placeholder = 'Paste one CIN or LLPIN per line…\ne.g. L17110MH1973PLC019786\nAAA-1234';
textarea.spellcheck = false;
inputCard.appendChild(textarea);

const capBanner = el('div', 'cap-banner');
capBanner.hidden = true;
inputCard.appendChild(capBanner);
page.appendChild(inputCard);

// Results toolbar (chips + export)
const resultsToolbar = el('div', 'results-toolbar');
const chipsContainer = el('div', 'chips');
chipsContainer.setAttribute('aria-live', 'polite');

const exportButtons = el('div', 'button-group');
const copyBtn = el('button', 'btn', 'Copy results');
copyBtn.type = 'button';
const downloadBtn = el('button', 'btn', 'Download CSV');
downloadBtn.type = 'button';
exportButtons.appendChild(copyBtn);
exportButtons.appendChild(downloadBtn);

resultsToolbar.appendChild(chipsContainer);
resultsToolbar.appendChild(exportButtons);
page.appendChild(resultsToolbar);

const resultsMount = el('div');
page.appendChild(resultsMount);

app.appendChild(page);

function getFilteredItems(): ParsedItem[] {
  if (currentFilter === 'All') return currentBatch.items;
  return currentBatch.items.filter((item) => item.status === currentFilter);
}

function toggleExpand(lineNumber: number): void {
  if (expandedLines.has(lineNumber)) {
    expandedLines.delete(lineNumber);
  } else {
    expandedLines.add(lineNumber);
  }
  renderResults();
}

function renderChips(): void {
  chipsContainer.textContent = '';
  const defs: Array<{ key: FilterKind; label: string; count: number }> = [
    { key: 'All', label: 'Total', count: currentBatch.counts.total },
    { key: 'Valid', label: 'Valid', count: currentBatch.counts.valid },
    { key: 'Check', label: 'Check', count: currentBatch.counts.check },
    { key: 'Invalid', label: 'Invalid', count: currentBatch.counts.invalid },
  ];

  for (const def of defs) {
    const chip = el('button', 'chip');
    chip.type = 'button';
    chip.setAttribute('aria-pressed', String(currentFilter === def.key));
    chip.appendChild(el('span', undefined, def.label));
    chip.appendChild(el('span', 'chip-count', String(def.count)));
    chip.addEventListener('click', () => {
      currentFilter = def.key;
      renderChips();
      renderResults();
    });
    chipsContainer.appendChild(chip);
  }

  const hasItems = currentBatch.items.length > 0;
  copyBtn.disabled = !hasItems;
  downloadBtn.disabled = !hasItems;
}

function renderResults(): void {
  resultsMount.textContent = '';

  if (currentBatch.items.length === 0) {
    resultsMount.appendChild(createEmptyState());
    return;
  }

  const items = getFilteredItems();
  if (items.length === 0) {
    const emptyFilter = el('section', 'card empty-state');
    emptyFilter.appendChild(el('p', undefined, `No ${currentFilter.toLowerCase()} identifiers.`));
    resultsMount.appendChild(emptyFilter);
    return;
  }

  // Desktop table
  const tableWrap = el('div', 'card desktop-table-wrap');
  const table = el('table', 'results-table');
  const thead = el('thead');
  const headRow = el('tr');
  for (const col of ['Line', 'Identifier', 'Status', 'Kind', 'Listing', 'State', 'Year', 'Type']) {
    headRow.appendChild(el('th', undefined, col));
  }
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = el('tbody');
  for (const item of items) {
    const isExpanded = expandedLines.has(item.lineNumber);
    const tr = el('tr', 'result-row');
    tr.tabIndex = 0;
    tr.setAttribute('aria-expanded', String(isExpanded));

    tr.appendChild(el('td', 'mono', String(item.lineNumber)));

    const idTd = el('td');
    const idWrap = el('div', 'id-cell');
    idWrap.appendChild(formatIdentifierText(item.normalized, item.lineNumber));
    idTd.appendChild(idWrap);
    tr.appendChild(idTd);

    const statusTd = el('td');
    statusTd.appendChild(createStatusPill(item.status));
    tr.appendChild(statusTd);

    tr.appendChild(el('td', undefined, item.kind));
    tr.appendChild(el('td', undefined, item.listing));
    tr.appendChild(el('td', undefined, item.state));
    tr.appendChild(el('td', 'mono', item.year));
    tr.appendChild(el('td', undefined, item.type));

    tr.addEventListener('click', () => toggleExpand(item.lineNumber));
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleExpand(item.lineNumber);
      }
    });

    tbody.appendChild(tr);

    if (isExpanded) {
      const detailTr = el('tr');
      const detailTd = el('td', 'expand-cell');
      detailTd.colSpan = 8;
      detailTd.appendChild(createDetailsPanel(item));
      detailTr.appendChild(detailTd);
      tbody.appendChild(detailTr);
    }
  }
  table.appendChild(tbody);
  tableWrap.appendChild(table);
  resultsMount.appendChild(tableWrap);

  // Mobile cards
  const cardsWrap = el('div', 'mobile-cards');
  for (const item of items) {
    const isExpanded = expandedLines.has(item.lineNumber);
    const card = el('article', 'card mobile-card');

    const cardHeader = el('div', 'mobile-card-header');
    const left = el('div');
    left.appendChild(el('div', 'meta-label', `Line ${item.lineNumber}`));
    left.appendChild(formatIdentifierText(item.normalized, item.lineNumber));
    cardHeader.appendChild(left);
    cardHeader.appendChild(createStatusPill(item.status));
    card.appendChild(cardHeader);

    const meta = el('div', 'mobile-card-meta');
    const fields: Array<[string, string]> = [
      ['Kind', item.kind],
      ['Listing', item.listing],
      ['State', item.state],
      ['Year', item.year],
      ['Type', item.type],
    ];
    for (const [label, value] of fields) {
      const cell = el('div');
      cell.appendChild(el('span', 'meta-label', label));
      cell.appendChild(el('span', 'meta-value', value));
      meta.appendChild(cell);
    }
    card.appendChild(meta);

    const expandBtn = el(
      'button',
      'btn card-expand-btn',
      isExpanded ? 'Hide breakdown' : 'Inspect segments & notes',
    );
    expandBtn.type = 'button';
    expandBtn.setAttribute('aria-expanded', String(isExpanded));
    expandBtn.addEventListener('click', () => toggleExpand(item.lineNumber));
    card.appendChild(expandBtn);

    if (isExpanded) {
      card.appendChild(createDetailsPanel(item));
    }
    cardsWrap.appendChild(card);
  }
  resultsMount.appendChild(cardsWrap);
}

function updateLineCount(): void {
  const raw = textarea.value;
  const count = raw.length === 0 ? 0 : raw.split(/\r?\n/).length;
  lineBadge.textContent = `${count} ${count === 1 ? 'line' : 'lines'}`;
}

function runCheck(): void {
  currentBatch = parseInput(textarea.value);
  if (currentBatch.capped) {
    capBanner.hidden = false;
    capBanner.textContent = `Input capped at 2,000 non-blank lines (${currentBatch.omittedCount} additional lines omitted).`;
  } else {
    capBanner.hidden = true;
    capBanner.textContent = '';
  }
  renderChips();
  renderResults();
}

let debounceTimer: number | undefined;
textarea.addEventListener('input', () => {
  updateLineCount();
  window.clearTimeout(debounceTimer);
  debounceTimer = window.setTimeout(runCheck, 250);
});

exampleBtn.addEventListener('click', () => {
  textarea.value = EXAMPLE_INPUT;
  expandedLines.clear();
  updateLineCount();
  runCheck();
});

clearBtn.addEventListener('click', () => {
  textarea.value = '';
  currentFilter = 'All';
  expandedLines.clear();
  expandedRawLines.clear();
  updateLineCount();
  runCheck();
  textarea.focus();
});

copyBtn.addEventListener('click', async () => {
  const items = getFilteredItems();
  if (items.length === 0) return;
  try {
    await navigator.clipboard.writeText(buildCopyText(items));
    const original = copyBtn.textContent;
    copyBtn.textContent = 'Copied';
    window.setTimeout(() => {
      copyBtn.textContent = original;
    }, 1500);
  } catch {
    // Clipboard unavailable
  }
});

downloadBtn.addEventListener('click', () => {
  const items = getFilteredItems();
  if (items.length === 0) return;
  const csv = buildCsv(items);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'siglum-results.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

updateLineCount();
runCheck();

## MODEL PLANNER_RESPONSE

**Thinking**

~~~~
Reviewing boundary constraints restricts modifications exclusively to styling and UI markup files while preserving all existing functional features. Initial assumption suggests logic layers need adjustment, but constraints explicitly prohibit touching core parsing modules. Directing focus solely toward presentation updates in the designated layout files.

Theme requires shifting away from system dark modes to a strict light palette featuring specific surface and ink hex values. Contrast calculations confirm muted text and accent shades meet the minimum 4.5:1 threshold against background colors. Typography updates demand integrating Fraunces for headings alongside the existing monospace and sans-serif font families.

Gold accent hex `#B7892B` falls short of the 4.5:1 ratio threshold against light backgrounds, requiring restriction to borders and decorative badges rather than small text elements. Layout structure requires a 1100px container width featuring a minimal top bar with privacy indicator and a hero section anchored by a serif heading over a subtle dot-grid background.

Hero section structure requires a two-column layout pairing introductory text with a dedicated anatomy card visualizing corporate identifier segments. Colour-coding each segment demands verifying all soft tint backgrounds maintain a strict 4.5:1 text contrast ratio. 

Initial assumption kept output metrics visible constantly, but conditional rendering rules dictate hiding summary stats and result lists until active input arrives. Adjusting visibility bindings to suppress the results region during empty states.

Blank inputs or whitespace-only lines must trigger conditional hiding of both the summary metrics and results display to maintain clean empty states. Responsive styling rules demand transitioning stat cards from a four-column grid to a two-column layout on mobile viewports under 768 pixels. Table elements require sticky headers and expandable detail panels featuring dedicated views for segment blocks and raw line toggles.

Enforcing accessibility standards requires a minimum touch target size of 44 pixels alongside responsive layout constraints down to 360 pixels. Motion design specifications mandate 150 to 200 millisecond transitions for interactive elements, with explicit fallback rules disabling animations for motion-sensitive preferences. Typography imports must be updated to load the variable optical size variants for the serif heading font. Structuring the application shell requires wrapping the constrained container within a full-width header featuring a clean bottom border.

Drafting the top bar elements with an emerald monogram and a privacy badge indicator. The hero section pairs a serif heading with an anatomy card detailing the structural segments of corporate identifiers.

Structuring the input toolbar with line count tracking alongside sample population and clear controls. Configuring the results section with interactive statistical filter cards, export actions, and dual desktop table or mobile card layouts.


~~~~

**Tool calls**

~~~~
[
  {
    "name": "edit_file",
    "args": {
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\index.html",
      "Replacement": "    <link\n      href=\"https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap\"\n      rel=\"stylesheet\"\n    />",
      "Target": "    <link\n      href=\"https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap\"\n      rel=\"stylesheet\"\n    />"
    }
  },
  {
    "name": "write_file",
    "args": {
      "Content": ":root {\n  --bg: #faf8f3;\n  --surface: #ffffff;\n  --surface-subtle: #f4f1ea;\n  --surface-tinted: #f7f5ef;\n  --ink: #111827;\n  --muted: #5b6472;\n  --border: #e7e2d6;\n  --accent: #0f5c4d;\n  --accent-hover: #0c4b3f;\n  --accent-soft: rgba(15, 92, 77, 0.08);\n  --gold: #b7892b;\n  --gold-soft: rgba(183, 137, 43, 0.12);\n  --valid: #146c43;\n  --valid-soft: #ebf6f0;\n  --check: #8a5a00;\n  --check-soft: #fdf5e4;\n  --invalid: #b42318;\n  --invalid-soft: #fdedec;\n  --shadow-card:\n    0 1px 2px rgba(17, 24, 39, 0.04),\n    0 8px 24px rgba(17, 24, 39, 0.05),\n    0 20px 48px rgba(17, 24, 39, 0.04);\n  --shadow-sm: 0 1px 2px rgba(17, 24, 39, 0.04), 0 4px 12px rgba(17, 24, 39, 0.03);\n  --radius: 14px;\n  --radius-sm: 10px;\n  --font-serif: 'Fraunces', Georgia, Cambria, 'Times New Roman', serif;\n  --font-sans: 'IBM Plex Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n  --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n}\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\nhtml,\nbody {\n  margin: 0;\n  padding: 0;\n  background-color: var(--bg);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 16px;\n  line-height: 1.55;\n  -webkit-font-smoothing: antialiased;\n  overflow-x: hidden;\n}\n\n:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n\n/* Top Bar */\n.topbar {\n  border-bottom: 1px solid var(--border);\n  background-color: rgba(250, 248, 243, 0.92);\n  backdrop-filter: blur(8px);\n}\n\n.topbar-inner {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 12px 16px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px 16px;\n}\n\n@media (min-width: 768px) {\n  .topbar-inner {\n    padding: 14px 24px;\n  }\n}\n\n.brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.monogram {\n  width: 28px;\n  height: 28px;\n  border-radius: 7px;\n  background-color: var(--accent);\n  color: #ffffff;\n  font-family: var(--font-serif);\n  font-size: 16px;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  letter-spacing: -0.02em;\n  box-shadow: inset 0 0 0 1.5px rgba(183, 137, 43, 0.65);\n  flex-shrink: 0;\n}\n\n.wordmark {\n  font-family: var(--font-serif);\n  font-size: 20px;\n  font-weight: 600;\n  letter-spacing: -0.02em;\n  color: var(--ink);\n}\n\n.privacy-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  border: 1px solid var(--border);\n  background-color: var(--surface);\n  color: var(--muted);\n  font-size: 13px;\n  font-weight: 500;\n}\n\n.privacy-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background-color: var(--accent);\n  flex-shrink: 0;\n}\n\n/* Hero */\n.hero {\n  position: relative;\n  border-bottom: 1px solid var(--border);\n  background-color: var(--bg);\n  background-image: radial-gradient(rgba(17, 24, 39, 0.1) 1px, transparent 1px);\n  background-size: 20px 20px;\n}\n\n.hero-inner {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 36px 16px 40px;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 28px;\n  align-items: center;\n}\n\n@media (min-width: 768px) {\n  .hero-inner {\n    padding: 48px 24px 52px;\n  }\n}\n\n@media (min-width: 900px) {\n  .hero-inner {\n    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);\n    gap: 40px;\n    padding: 56px 24px 60px;\n  }\n}\n\n.hero-copy {\n  min-width: 0;\n}\n\n.hero-title {\n  margin: 0;\n  font-family: var(--font-serif);\n  font-size: clamp(32px, 5vw, 48px);\n  font-weight: 600;\n  line-height: 1.12;\n  letter-spacing: -0.025em;\n  color: var(--ink);\n}\n\n.hero-subtitle {\n  margin: 14px 0 0;\n  font-size: 17px;\n  line-height: 1.5;\n  color: var(--muted);\n  max-width: 48ch;\n}\n\n/* Anatomy Card */\n.anatomy-card {\n  background-color: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  box-shadow: var(--shadow-sm);\n  padding: 18px;\n  min-width: 0;\n}\n\n@media (min-width: 768px) {\n  .anatomy-card {\n    padding: 20px 22px;\n  }\n}\n\n.anatomy-header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 6px 12px;\n  margin-bottom: 14px;\n}\n\n.anatomy-title {\n  font-size: 12px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--muted);\n}\n\n.anatomy-sample {\n  font-family: var(--font-mono);\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--muted);\n}\n\n.anatomy-blocks {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n\n@media (min-width: 480px) {\n  .anatomy-blocks {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n\n.anatomy-block {\n  display: flex;\n  flex-direction: column;\n  padding: 10px 12px;\n  border-radius: var(--radius-sm);\n  border: 1px solid var(--border);\n  border-top-width: 3px;\n  min-width: 0;\n}\n\n.anatomy-block-1 {\n  background-color: #eef6f4;\n  border-color: #c7dfd8;\n  border-top-color: #0f5c4d;\n}\n\n.anatomy-block-2 {\n  background-color: #faf4e6;\n  border-color: #e9d9b4;\n  border-top-color: #b7892b;\n}\n\n.anatomy-block-3 {\n  background-color: #eef2f9;\n  border-color: #cdd8ec;\n  border-top-color: #2f5597;\n}\n\n.anatomy-block-4 {\n  background-color: #f3eff8;\n  border-color: #dad0e8;\n  border-top-color: #5b4386;\n}\n\n.anatomy-block-5 {\n  background-color: #ebf6f0;\n  border-color: #c2e0cf;\n  border-top-color: #146c43;\n}\n\n.anatomy-block-6 {\n  background-color: #f5f2eb;\n  border-color: #ddd6c5;\n  border-top-color: #5b6472;\n}\n\n.anatomy-code {\n  font-family: var(--font-mono);\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--ink);\n  letter-spacing: 0.02em;\n}\n\n.anatomy-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--ink);\n  margin-top: 4px;\n}\n\n.anatomy-hint {\n  font-size: 11px;\n  color: var(--muted);\n  margin-top: 1px;\n}\n\n.anatomy-footnote {\n  margin: 12px 0 0;\n  font-size: 12px;\n  color: var(--muted);\n}\n\n/* Main Page */\n.page {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 28px 16px 64px;\n}\n\n@media (min-width: 768px) {\n  .page {\n    padding: 36px 24px 80px;\n  }\n}\n\n.card {\n  background-color: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  box-shadow: var(--shadow-sm);\n}\n\n/* Input Card */\n.input-section {\n  padding: 18px;\n  box-shadow: var(--shadow-card);\n  margin-bottom: 32px;\n}\n\n@media (min-width: 768px) {\n  .input-section {\n    padding: 24px 28px;\n    margin-bottom: 40px;\n  }\n}\n\n.input-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px 16px;\n  margin-bottom: 14px;\n}\n\n.input-label-group {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.input-label {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--ink);\n}\n\n.line-badge {\n  font-family: var(--font-mono);\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--muted);\n  background-color: var(--surface-subtle);\n  border: 1px solid var(--border);\n  border-radius: 999px;\n  padding: 2px 10px;\n}\n\n.button-group {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  width: 100%;\n}\n\n@media (min-width: 768px) {\n  .button-group {\n    width: auto;\n  }\n}\n\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  min-width: 44px;\n  width: 100%;\n  padding: 10px 18px;\n  border-radius: var(--radius-sm);\n  border: 1px solid var(--border);\n  background-color: var(--surface);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 14px;\n  font-weight: 500;\n  cursor: pointer;\n  transition:\n    background-color 0.16s ease,\n    border-color 0.16s ease,\n    transform 0.16s ease,\n    box-shadow 0.16s ease;\n}\n\n@media (min-width: 768px) {\n  .btn {\n    width: auto;\n  }\n}\n\n.btn:hover:not(:disabled) {\n  background-color: var(--surface-subtle);\n  border-color: #d6cfc0;\n  transform: translateY(-1px);\n}\n\n.btn:active:not(:disabled) {\n  transform: translateY(0);\n}\n\n.btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n.btn-accent {\n  background-color: var(--accent);\n  border-color: var(--accent);\n  color: #ffffff;\n}\n\n.btn-accent:hover:not(:disabled) {\n  background-color: var(--accent-hover);\n  border-color: var(--accent-hover);\n}\n\n.textarea {\n  width: 100%;\n  min-height: 170px;\n  padding: 14px 16px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-sm);\n  background-color: var(--bg);\n  color: var(--ink);\n  font-family: var(--font-mono);\n  font-size: 14px;\n  line-height: 1.65;\n  resize: vertical;\n  transition:\n    border-color 0.16s ease,\n    box-shadow 0.16s ease,\n    background-color 0.16s ease;\n}\n\n.textarea::placeholder {\n  color: var(--muted);\n}\n\n.textarea:focus {\n  outline: none;\n  background-color: var(--surface);\n  border-color: var(--accent);\n  box-shadow: 0 0 0 4px rgba(15, 92, 77, 0.14);\n}\n\n.cap-banner {\n  margin-top: 14px;\n  padding: 10px 14px;\n  border-radius: var(--radius-sm);\n  border: 1px solid rgba(138, 90, 0, 0.3);\n  background-color: var(--check-soft);\n  color: var(--check);\n  font-size: 14px;\n  font-weight: 500;\n}\n\n/* Workspace Results (hidden until input) */\n.workspace-results {\n  animation: fadeLift 0.18s ease-out;\n}\n\n.workspace-results[hidden] {\n  display: none;\n}\n\n@keyframes fadeLift {\n  from {\n    opacity: 0;\n    transform: translateY(6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n/* Summary Stat Cards */\n.summary-section {\n  margin-bottom: 28px;\n}\n\n.summary-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n\n@media (min-width: 768px) {\n  .summary-grid {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n    gap: 16px;\n  }\n}\n\n.stat-card {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  text-align: left;\n  min-height: 44px;\n  padding: 16px 18px;\n  border-radius: var(--radius);\n  border: 1px solid var(--border);\n  background-color: var(--surface);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n  font-family: var(--font-sans);\n  transition:\n    border-color 0.16s ease,\n    background-color 0.16s ease,\n    transform 0.16s ease,\n    box-shadow 0.16s ease;\n}\n\n.stat-card:hover {\n  border-color: #cfc8b8;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(17, 24, 39, 0.06);\n}\n\n.stat-card-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  margin-bottom: 8px;\n}\n\n.stat-label {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--muted);\n}\n\n.stat-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background-color: var(--muted);\n}\n\n.stat-card-valid .stat-dot {\n  background-color: var(--valid);\n}\n\n.stat-card-check .stat-dot {\n  background-color: var(--check);\n}\n\n.stat-card-invalid .stat-dot {\n  background-color: var(--invalid);\n}\n\n.stat-value {\n  font-family: var(--font-serif);\n  font-size: 32px;\n  font-weight: 600;\n  line-height: 1.1;\n  color: var(--ink);\n  font-variant-numeric: tabular-nums;\n}\n\n.stat-card[aria-pressed='true'] {\n  border-width: 2px;\n  border-color: var(--accent);\n  background-color: var(--accent-soft);\n  padding: 15px 17px;\n  box-shadow: 0 4px 14px rgba(15, 92, 77, 0.1);\n}\n\n.stat-card[aria-pressed='true'] .stat-label {\n  color: var(--accent);\n}\n\n.stat-card-valid[aria-pressed='true'] {\n  border-color: var(--valid);\n  background-color: var(--valid-soft);\n}\n\n.stat-card-valid[aria-pressed='true'] .stat-label {\n  color: var(--valid);\n}\n\n.stat-card-check[aria-pressed='true'] {\n  border-color: var(--check);\n  background-color: var(--check-soft);\n}\n\n.stat-card-check[aria-pressed='true'] .stat-label {\n  color: var(--check);\n}\n\n.stat-card-invalid[aria-pressed='true'] {\n  border-color: var(--invalid);\n  background-color: var(--invalid-soft);\n}\n\n.stat-card-invalid[aria-pressed='true'] .stat-label {\n  color: var(--invalid);\n}\n\n/* Results Toolbar */\n.results-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px 16px;\n  margin-bottom: 16px;\n}\n\n.results-heading {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.results-title {\n  margin: 0;\n  font-family: var(--font-serif);\n  font-size: 20px;\n  font-weight: 600;\n  color: var(--ink);\n}\n\n.results-meta {\n  font-size: 13px;\n  color: var(--muted);\n}\n\n/* Status Pills */\n.status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 11px;\n  border-radius: 999px;\n  font-size: 13px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.status-pill svg {\n  width: 15px;\n  height: 15px;\n  flex-shrink: 0;\n}\n\n.status-valid {\n  background-color: var(--valid-soft);\n  color: var(--valid);\n}\n\n.status-check {\n  background-color: var(--check-soft);\n  color: var(--check);\n}\n\n.status-invalid {\n  background-color: var(--invalid-soft);\n  color: var(--invalid);\n}\n\n/* Desktop Table (>=768px) */\n.desktop-table-wrap {\n  display: none;\n}\n\n@media (min-width: 768px) {\n  .desktop-table-wrap {\n    display: block;\n    overflow: auto;\n    max-height: 680px;\n  }\n}\n\n.results-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 14px;\n}\n\n.results-table thead th {\n  position: sticky;\n  top: 0;\n  z-index: 1;\n  padding: 14px 18px;\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--muted);\n  border-bottom: 1px solid var(--border);\n  background-color: var(--surface-subtle);\n}\n\n.results-table td {\n  padding: 15px 18px;\n  border-bottom: 1px solid var(--border);\n  vertical-align: middle;\n}\n\n.result-row {\n  cursor: pointer;\n  transition: background-color 0.15s ease;\n}\n\n.result-row:hover {\n  background-color: var(--surface-tinted);\n}\n\n.result-row[aria-expanded='true'] {\n  background-color: var(--surface-tinted);\n}\n\n.mono {\n  font-family: var(--font-mono);\n}\n\n.id-cell {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n\n.id-text {\n  font-family: var(--font-mono);\n  font-weight: 500;\n  color: var(--ink);\n  word-break: break-all;\n}\n\n.expand-cell {\n  padding: 0 !important;\n  background-color: var(--surface-tinted);\n}\n\n.row-details {\n  padding: 18px 20px;\n  background-color: var(--surface-tinted);\n  border-bottom: 1px solid var(--border);\n  animation: fadeLift 0.16s ease-out;\n}\n\n/* Mobile Cards (<768px) */\n.mobile-cards {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n@media (min-width: 768px) {\n  .mobile-cards {\n    display: none;\n  }\n}\n\n.mobile-card {\n  padding: 16px;\n  animation: fadeLift 0.18s ease-out;\n}\n\n.mobile-card-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.mobile-card-id-wrap {\n  min-width: 0;\n}\n\n.mobile-card-meta {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px 12px;\n  margin-top: 14px;\n  padding-top: 12px;\n  border-top: 1px solid var(--border);\n  font-size: 13px;\n}\n\n.meta-label {\n  display: block;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: var(--muted);\n}\n\n.meta-value {\n  font-weight: 500;\n  color: var(--ink);\n  word-break: break-word;\n}\n\n.card-expand-btn {\n  margin-top: 14px;\n  width: 100%;\n}\n\n.mobile-card .row-details {\n  margin-top: 14px;\n  border-radius: var(--radius-sm);\n  border: 1px solid var(--border);\n  padding: 14px;\n}\n\n/* Segment Breakdown */\n.segments-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 14px;\n}\n\n.segment-box {\n  display: flex;\n  flex-direction: column;\n  padding: 8px 12px;\n  border-radius: var(--radius-sm);\n  border: 1px solid var(--border);\n  background-color: var(--surface);\n  min-width: 64px;\n}\n\n.segment-box.seg-valid {\n  border-color: rgba(20, 108, 67, 0.35);\n  background-color: var(--valid-soft);\n}\n\n.segment-box.seg-check {\n  border-color: rgba(138, 90, 0, 0.35);\n  background-color: var(--check-soft);\n}\n\n.segment-box.seg-invalid {\n  border-color: rgba(180, 35, 24, 0.35);\n  background-color: var(--invalid-soft);\n}\n\n.segment-label {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--muted);\n  margin-bottom: 2px;\n}\n\n.segment-value {\n  font-family: var(--font-mono);\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--ink);\n}\n\n.char-preview {\n  font-family: var(--font-mono);\n  font-size: 15px;\n  letter-spacing: 0.05em;\n  margin-bottom: 12px;\n  word-break: break-all;\n}\n\n.char-bad {\n  color: var(--invalid);\n  text-decoration: underline wavy var(--invalid);\n  text-underline-offset: 4px;\n  font-weight: 600;\n}\n\n.detail-list {\n  margin: 0;\n  padding-left: 20px;\n  font-size: 14px;\n  color: var(--ink);\n}\n\n.detail-list li + li {\n  margin-top: 6px;\n}\n\n.suggestion-text {\n  color: var(--muted);\n  display: block;\n  margin-top: 2px;\n}\n\n.raw-line-box {\n  margin-top: 12px;\n  font-size: 13px;\n  color: var(--muted);\n  word-break: break-all;\n}\n\n.inline-link-btn {\n  background: none;\n  border: none;\n  color: var(--accent);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 4px 8px;\n  min-height: 44px;\n  display: inline-flex;\n  align-items: center;\n}\n\n.empty-filter {\n  padding: 24px;\n  text-align: center;\n  color: var(--muted);\n  font-size: 14px;\n}\n\n.empty-filter p {\n  margin: 0;\n}\n\n/* Quiet Footer */\n.site-footer {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 20px 16px 36px;\n  border-top: 1px solid var(--border);\n  color: var(--muted);\n  font-size: 13px;\n  text-align: center;\n}\n\n@media (min-width: 768px) {\n  .site-footer {\n    padding: 24px 24px 44px;\n    text-align: left;\n  }\n}\n\n.site-footer p {\n  margin: 0;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    transition-duration: 0.001ms !important;\n    animation-duration: 0.001ms !important;\n  }\n}\n",
      "Overwrite": true,
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\src\\style.css"
    }
  },
  {
    "name": "write_file",
    "args": {
      "Content": "import './style.css';\nimport { parseInput, type BatchResult, type ParsedItem, type Status } from './parse';\n\ntype FilterKind = 'All' | Status;\n\nconst EXAMPLE_INPUT = [\n  'L17110MH1973PLC019786',\n  '  1. \"u72900 ka 2019 ptc 123456\",  ',\n  'Reliance Retail: U01100MH1999PLC120563 (active)',\n  'AAA-1234',\n  'L17110MH1973PTC019786',\n  'L17110MH197OPLC019786',\n  'L17110CG1973PLC019786',\n  'AAA1234',\n  'F12345',\n  'L17110MH1973PLC01978',\n  'L17110MH1973PLC019786',\n].join('\\n');\n\nconst TRUNCATE_LIMIT = 80;\n\nlet currentFilter: FilterKind = 'All';\nlet currentBatch: BatchResult = parseInput('');\nconst expandedLines = new Set<number>();\nconst expandedRawLines = new Set<number>();\n\nfunction el<K extends keyof HTMLElementTagNameMap>(\n  tag: K,\n  className?: string,\n  text?: string,\n): HTMLElementTagNameMap[K] {\n  const node = document.createElement(tag);\n  if (className) node.className = className;\n  if (text !== undefined) node.textContent = text;\n  return node;\n}\n\nfunction createStatusIcon(status: Status): SVGSVGElement {\n  const ns = 'http://www.w3.org/2000/svg';\n  const svg = document.createElementNS(ns, 'svg');\n  svg.setAttribute('viewBox', '0 0 16 16');\n  svg.setAttribute('fill', 'none');\n  svg.setAttribute('aria-hidden', 'true');\n\n  const path = document.createElementNS(ns, 'path');\n  path.setAttribute('stroke', 'currentColor');\n  path.setAttribute('stroke-width', '1.75');\n  path.setAttribute('stroke-linecap', 'round');\n  path.setAttribute('stroke-linejoin', 'round');\n\n  if (status === 'Valid') {\n    path.setAttribute('d', 'M3.5 8.5L6.5 11.5L12.5 4.5');\n  } else if (status === 'Check') {\n    path.setAttribute('d', 'M8 4.5V8.5M8 11.5H8.01');\n    const circle = document.createElementNS(ns, 'circle');\n    circle.setAttribute('cx', '8');\n    circle.setAttribute('cy', '8');\n    circle.setAttribute('r', '6.25');\n    circle.setAttribute('stroke', 'currentColor');\n    circle.setAttribute('stroke-width', '1.5');\n    svg.appendChild(circle);\n  } else {\n    path.setAttribute('d', 'M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5');\n  }\n\n  svg.appendChild(path);\n  return svg;\n}\n\nfunction createStatusPill(status: Status): HTMLElement {\n  const cls =\n    status === 'Valid' ? 'status-valid' : status === 'Check' ? 'status-check' : 'status-invalid';\n  const pill = el('span', `status-pill ${cls}`);\n  pill.appendChild(createStatusIcon(status));\n  pill.appendChild(el('span', undefined, status));\n  return pill;\n}\n\nfunction formatIdentifierText(value: string, lineNumber: number): HTMLElement {\n  const wrap = el('span', 'id-text');\n  if (value.length <= TRUNCATE_LIMIT || expandedRawLines.has(lineNumber)) {\n    wrap.textContent = value;\n    return wrap;\n  }\n  wrap.textContent = `${value.slice(0, TRUNCATE_LIMIT)}…`;\n  return wrap;\n}\n\nfunction createCharPreview(item: ParsedItem): HTMLElement {\n  const container = el('div', 'char-preview');\n  const badIndices = new Set<number>();\n\n  for (const err of item.errors) {\n    if (err.severity === 'check') continue;\n    for (let i = err.start; i < err.end; i++) {\n      badIndices.add(i);\n    }\n  }\n\n  const text = item.normalized;\n  for (let i = 0; i < text.length; i++) {\n    const ch = el('span', badIndices.has(i) ? 'char-bad' : undefined, text[i]);\n    container.appendChild(ch);\n  }\n  return container;\n}\n\nfunction createDetailsPanel(item: ParsedItem): HTMLElement {\n  const panel = el('div', 'row-details');\n\n  if (item.segments.length > 0) {\n    const segGrid = el('div', 'segments-grid');\n    for (const seg of item.segments) {\n      const box = el('div', `segment-box seg-${seg.status}`);\n      box.appendChild(el('span', 'segment-label', seg.label));\n      box.appendChild(el('span', 'segment-value', seg.value));\n      segGrid.appendChild(box);\n    }\n    panel.appendChild(segGrid);\n  }\n\n  if (item.normalized.length > 0) {\n    panel.appendChild(createCharPreview(item));\n  }\n\n  if (item.errors.length > 0) {\n    const list = el('ul', 'detail-list');\n    for (const err of item.errors) {\n      const li = el('li');\n      li.appendChild(el('span', undefined, err.message));\n      if (err.suggestion) {\n        li.appendChild(el('span', 'suggestion-text', `Suggestion: ${err.suggestion}`));\n      }\n      list.appendChild(li);\n    }\n    panel.appendChild(list);\n  }\n\n  if (item.notes.length > 0) {\n    const notesEl = el('div', 'raw-line-box', `Cleaned: ${item.notes.join(' · ')}`);\n    panel.appendChild(notesEl);\n  }\n\n  if (item.raw !== item.normalized) {\n    const rawWrap = el('div', 'raw-line-box');\n    const isLong = item.raw.length > TRUNCATE_LIMIT;\n    const showFull = expandedRawLines.has(item.lineNumber);\n    const displayRaw =\n      isLong && !showFull ? `${item.raw.slice(0, TRUNCATE_LIMIT)}…` : item.raw;\n    rawWrap.appendChild(el('span', 'mono', `Original: ${displayRaw}`));\n\n    if (isLong) {\n      const toggleBtn = el(\n        'button',\n        'inline-link-btn',\n        showFull ? 'Show less' : 'Show full line',\n      );\n      toggleBtn.type = 'button';\n      toggleBtn.addEventListener('click', (e) => {\n        e.stopPropagation();\n        if (expandedRawLines.has(item.lineNumber)) {\n          expandedRawLines.delete(item.lineNumber);\n        } else {\n          expandedRawLines.add(item.lineNumber);\n        }\n        renderResults();\n      });\n      rawWrap.appendChild(toggleBtn);\n    }\n    panel.appendChild(rawWrap);\n  }\n\n  return panel;\n}\n\nfunction createAnatomyCard(): HTMLElement {\n  const card = el('aside', 'anatomy-card');\n  const header = el('div', 'anatomy-header');\n  header.appendChild(el('span', 'anatomy-title', 'Anatomy of a CIN'));\n  header.appendChild(el('span', 'anatomy-sample', 'L17110MH1973PLC019786'));\n  card.appendChild(header);\n\n  const blocks = [\n    { code: 'L', label: 'Listing', hint: 'L or U', cls: 'anatomy-block-1' },\n    { code: '17110', label: 'NIC Code', hint: '5-digit activity', cls: 'anatomy-block-2' },\n    { code: 'MH', label: 'State / UT', hint: 'MCA jurisdiction', cls: 'anatomy-block-3' },\n    { code: '1973', label: 'Year', hint: 'Incorporation', cls: 'anatomy-block-4' },\n    { code: 'PLC', label: 'Type', hint: 'PLC, PTC, OPC…', cls: 'anatomy-block-5' },\n    { code: '019786', label: 'Serial', hint: '6-digit number', cls: 'anatomy-block-6' },\n  ];\n\n  const grid = el('div', 'anatomy-blocks');\n  for (const b of blocks) {\n    const block = el('div', `anatomy-block ${b.cls}`);\n    block.appendChild(el('span', 'anatomy-code', b.code));\n    block.appendChild(el('span', 'anatomy-label', b.label));\n    block.appendChild(el('span', 'anatomy-hint', b.hint));\n    grid.appendChild(block);\n  }\n  card.appendChild(grid);\n  card.appendChild(\n    el('p', 'anatomy-footnote', 'Also supports 7-character LLPINs such as AAA-1234.'),\n  );\n  return card;\n}\n\nfunction csvCell(value: string): string {\n  const safe = /^[=+\\-@]/.test(value) ? `'${value}` : value;\n  const escaped = safe.replace(/\"/g, '\"\"');\n  return `\"${escaped}\"`;\n}\n\nfunction buildCsv(items: ParsedItem[]): string {\n  const headers = [\n    'Line',\n    'Identifier',\n    'Status',\n    'Kind',\n    'Listing',\n    'State',\n    'Year',\n    'Type',\n    'Messages',\n  ];\n  const rows = [headers.map(csvCell).join(',')];\n\n  for (const item of items) {\n    const msgs = item.errors.map((e) => e.message).join('; ');\n    rows.push(\n      [\n        String(item.lineNumber),\n        item.normalized,\n        item.status,\n        item.kind,\n        item.listing,\n        item.state,\n        item.year,\n        item.type,\n        msgs,\n      ]\n        .map(csvCell)\n        .join(','),\n    );\n  }\n  return rows.join('\\r\\n');\n}\n\nfunction buildCopyText(items: ParsedItem[]): string {\n  return items\n    .map((item) => {\n      const msgs = item.errors.map((e) => e.message).join('; ');\n      return [\n        `Line ${item.lineNumber}`,\n        item.normalized,\n        item.status,\n        item.kind,\n        item.listing,\n        item.state,\n        item.year,\n        item.type,\n        msgs,\n      ]\n        .filter(Boolean)\n        .join('\\t');\n    })\n    .join('\\n');\n}\n\nconst app = document.getElementById('app')!;\n\n// Top bar\nconst topbar = el('header', 'topbar');\nconst topbarInner = el('div', 'topbar-inner');\nconst brand = el('div', 'brand');\nbrand.appendChild(el('span', 'monogram', 'S'));\nbrand.appendChild(el('span', 'wordmark', 'Siglum'));\ntopbarInner.appendChild(brand);\n\nconst privacyPill = el('span', 'privacy-pill');\nprivacyPill.appendChild(el('span', 'privacy-dot'));\nprivacyPill.appendChild(el('span', undefined, 'Private: runs in your browser'));\ntopbarInner.appendChild(privacyPill);\ntopbar.appendChild(topbarInner);\napp.appendChild(topbar);\n\n// Hero\nconst hero = el('section', 'hero');\nconst heroInner = el('div', 'hero-inner');\nconst heroCopy = el('div', 'hero-copy');\nheroCopy.appendChild(el('h1', 'hero-title', 'Every identifier tells a story.'));\nheroCopy.appendChild(\n  el(\n    'p',\n    'hero-subtitle',\n    'Decode and validate Indian CINs and LLPINs in your browser — structure, jurisdiction, year, and entity type.',\n  ),\n);\nheroInner.appendChild(heroCopy);\nheroInner.appendChild(createAnatomyCard());\nhero.appendChild(heroInner);\napp.appendChild(hero);\n\n// Main page\nconst page = el('main', 'page');\n\n// Input card\nconst inputCard = el('section', 'card input-section');\nconst inputToolbar = el('div', 'input-toolbar');\nconst labelGroup = el('div', 'input-label-group');\nconst textareaLabel = el('label', 'input-label', 'Identifiers');\ntextareaLabel.htmlFor = 'identifier-input';\nconst lineBadge = el('span', 'line-badge', '0 lines');\nlabelGroup.appendChild(textareaLabel);\nlabelGroup.appendChild(lineBadge);\ninputToolbar.appendChild(labelGroup);\n\nconst inputButtons = el('div', 'button-group');\nconst exampleBtn = el('button', 'btn btn-accent', 'Try an example');\nexampleBtn.type = 'button';\nconst clearBtn = el('button', 'btn', 'Clear');\nclearBtn.type = 'button';\ninputButtons.appendChild(exampleBtn);\ninputButtons.appendChild(clearBtn);\ninputToolbar.appendChild(inputButtons);\ninputCard.appendChild(inputToolbar);\n\nconst textarea = el('textarea', 'textarea');\ntextarea.id = 'identifier-input';\ntextarea.placeholder = 'Paste one CIN or LLPIN per line…\\ne.g. L17110MH1973PLC019786\\nAAA-1234';\ntextarea.spellcheck = false;\ninputCard.appendChild(textarea);\n\nconst capBanner = el('div', 'cap-banner');\ncapBanner.hidden = true;\ninputCard.appendChild(capBanner);\npage.appendChild(inputCard);\n\n// Summary & Results wrapper (hidden until there is input)\nconst workspaceResults = el('div', 'workspace-results');\nworkspaceResults.hidden = true;\n\nconst summarySection = el('section', 'summary-section');\nconst summaryGrid = el('div', 'summary-grid');\nsummaryGrid.setAttribute('aria-live', 'polite');\nsummarySection.appendChild(summaryGrid);\nworkspaceResults.appendChild(summarySection);\n\nconst resultsToolbar = el('div', 'results-toolbar');\nconst resultsHeading = el('div', 'results-heading');\nresultsHeading.appendChild(el('h2', 'results-title', 'Results'));\nconst resultsMeta = el('span', 'results-meta');\nresultsHeading.appendChild(resultsMeta);\n\nconst exportButtons = el('div', 'button-group');\nconst copyBtn = el('button', 'btn', 'Copy results');\ncopyBtn.type = 'button';\nconst downloadBtn = el('button', 'btn', 'Download CSV');\ndownloadBtn.type = 'button';\nexportButtons.appendChild(copyBtn);\nexportButtons.appendChild(downloadBtn);\n\nresultsToolbar.appendChild(resultsHeading);\nresultsToolbar.appendChild(exportButtons);\nworkspaceResults.appendChild(resultsToolbar);\n\nconst resultsMount = el('div');\nworkspaceResults.appendChild(resultsMount);\npage.appendChild(workspaceResults);\napp.appendChild(page);\n\n// Quiet footer\nconst footer = el('footer', 'site-footer');\nfooter.appendChild(el('p', undefined, 'Format check only. Not verified against MCA records.'));\napp.appendChild(footer);\n\nfunction getFilteredItems(): ParsedItem[] {\n  if (currentFilter === 'All') return currentBatch.items;\n  return currentBatch.items.filter((item) => item.status === currentFilter);\n}\n\nfunction toggleExpand(lineNumber: number): void {\n  if (expandedLines.has(lineNumber)) {\n    expandedLines.delete(lineNumber);\n  } else {\n    expandedLines.add(lineNumber);\n  }\n  renderResults();\n}\n\nfunction renderChips(): void {\n  summaryGrid.textContent = '';\n  const defs: Array<{ key: FilterKind; label: string; count: number; cls: string }> = [\n    { key: 'All', label: 'Total', count: currentBatch.counts.total, cls: 'stat-card-all' },\n    { key: 'Valid', label: 'Valid', count: currentBatch.counts.valid, cls: 'stat-card-valid' },\n    { key: 'Check', label: 'Check', count: currentBatch.counts.check, cls: 'stat-card-check' },\n    { key: 'Invalid', label: 'Invalid', count: currentBatch.counts.invalid, cls: 'stat-card-invalid' },\n  ];\n\n  for (const def of defs) {\n    const cardBtn = el('button', `stat-card ${def.cls}`);\n    cardBtn.type = 'button';\n    cardBtn.setAttribute('aria-pressed', String(currentFilter === def.key));\n\n    const top = el('div', 'stat-card-top');\n    top.appendChild(el('span', 'stat-label', def.label));\n    top.appendChild(el('span', 'stat-dot'));\n    cardBtn.appendChild(top);\n    cardBtn.appendChild(el('span', 'stat-value', String(def.count)));\n\n    cardBtn.addEventListener('click', () => {\n      currentFilter = def.key;\n      renderChips();\n      renderResults();\n    });\n    summaryGrid.appendChild(cardBtn);\n  }\n\n  const hasItems = currentBatch.items.length > 0;\n  workspaceResults.hidden = !hasItems;\n  copyBtn.disabled = !hasItems;\n  downloadBtn.disabled = !hasItems;\n}\n\nfunction renderResults(): void {\n  resultsMount.textContent = '';\n\n  if (currentBatch.items.length === 0) {\n    resultsMeta.textContent = '';\n    return;\n  }\n\n  const items = getFilteredItems();\n  resultsMeta.textContent =\n    currentFilter === 'All'\n      ? `${items.length} ${items.length === 1 ? 'identifier' : 'identifiers'}`\n      : `Showing ${items.length} of ${currentBatch.items.length} (${currentFilter})`;\n\n  if (items.length === 0) {\n    const emptyFilter = el('section', 'card empty-filter');\n    emptyFilter.appendChild(el('p', undefined, `No ${currentFilter.toLowerCase()} identifiers.`));\n    resultsMount.appendChild(emptyFilter);\n    return;\n  }\n\n  // Desktop table\n  const tableWrap = el('div', 'card desktop-table-wrap');\n  const table = el('table', 'results-table');\n  const thead = el('thead');\n  const headRow = el('tr');\n  for (const col of ['Line', 'Identifier', 'Status', 'Kind', 'Listing', 'State', 'Year', 'Type']) {\n    headRow.appendChild(el('th', undefined, col));\n  }\n  thead.appendChild(headRow);\n  table.appendChild(thead);\n\n  const tbody = el('tbody');\n  for (const item of items) {\n    const isExpanded = expandedLines.has(item.lineNumber);\n    const tr = el('tr', 'result-row');\n    tr.tabIndex = 0;\n    tr.setAttribute('aria-expanded', String(isExpanded));\n\n    tr.appendChild(el('td', 'mono', String(item.lineNumber)));\n\n    const idTd = el('td');\n    const idWrap = el('div', 'id-cell');\n    idWrap.appendChild(formatIdentifierText(item.normalized, item.lineNumber));\n    idTd.appendChild(idWrap);\n    tr.appendChild(idTd);\n\n    const statusTd = el('td');\n    statusTd.appendChild(createStatusPill(item.status));\n    tr.appendChild(statusTd);\n\n    tr.appendChild(el('td', undefined, item.kind));\n    tr.appendChild(el('td', undefined, item.listing));\n    tr.appendChild(el('td', undefined, item.state));\n    tr.appendChild(el('td', 'mono', item.year));\n    tr.appendChild(el('td', undefined, item.type));\n\n    tr.addEventListener('click', () => toggleExpand(item.lineNumber));\n    tr.addEventListener('keydown', (e) => {\n      if (e.key === 'Enter' || e.key === ' ') {\n        e.preventDefault();\n        toggleExpand(item.lineNumber);\n      }\n    });\n\n    tbody.appendChild(tr);\n\n    if (isExpanded) {\n      const detailTr = el('tr');\n      const detailTd = el('td', 'expand-cell');\n      detailTd.colSpan = 8;\n      detailTd.appendChild(createDetailsPanel(item));\n      detailTr.appendChild(detailTd);\n      tbody.appendChild(detailTr);\n    }\n  }\n  table.appendChild(tbody);\n  tableWrap.appendChild(table);\n  resultsMount.appendChild(tableWrap);\n\n  // Mobile cards\n  const cardsWrap = el('div', 'mobile-cards');\n  for (const item of items) {\n    const isExpanded = expandedLines.has(item.lineNumber);\n    const card = el('article', 'card mobile-card');\n\n    const cardHeader = el('div', 'mobile-card-header');\n    const left = el('div', 'mobile-card-id-wrap');\n    left.appendChild(el('div', 'meta-label', `Line ${item.lineNumber}`));\n    left.appendChild(formatIdentifierText(item.normalized, item.lineNumber));\n    cardHeader.appendChild(left);\n    cardHeader.appendChild(createStatusPill(item.status));\n    card.appendChild(cardHeader);\n\n    const meta = el('div', 'mobile-card-meta');\n    const fields: Array<[string, string]> = [\n      ['Kind', item.kind],\n      ['Listing', item.listing],\n      ['State', item.state],\n      ['Year', item.year],\n      ['Type', item.type],\n    ];\n    for (const [label, value] of fields) {\n      const cell = el('div');\n      cell.appendChild(el('span', 'meta-label', label));\n      cell.appendChild(el('span', 'meta-value', value));\n      meta.appendChild(cell);\n    }\n    card.appendChild(meta);\n\n    const expandBtn = el(\n      'button',\n      'btn card-expand-btn',\n      isExpanded ? 'Hide breakdown' : 'Inspect segments & notes',\n    );\n    expandBtn.type = 'button';\n    expandBtn.setAttribute('aria-expanded', String(isExpanded));\n    expandBtn.addEventListener('click', () => toggleExpand(item.lineNumber));\n    card.appendChild(expandBtn);\n\n    if (isExpanded) {\n      card.appendChild(createDetailsPanel(item));\n    }\n    cardsWrap.appendChild(card);\n  }\n  resultsMount.appendChild(cardsWrap);\n}\n\nfunction updateLineCount(): void {\n  const raw = textarea.value;\n  const count = raw.length === 0 ? 0 : raw.split(/\\r?\\n/).length;\n  lineBadge.textContent = `${count} ${count === 1 ? 'line' : 'lines'}`;\n}\n\nfunction runCheck(): void {\n  currentBatch = parseInput(textarea.value);\n  if (currentBatch.capped) {\n    capBanner.hidden = false;\n    capBanner.textContent = `Input capped at 2,000 non-blank lines (${currentBatch.omittedCount} additional lines omitted).`;\n  } else {\n    capBanner.hidden = true;\n    capBanner.textContent = '';\n  }\n  renderChips();\n  renderResults();\n}\n\nlet debounceTimer: number | undefined;\ntextarea.addEventListener('input', () => {\n  updateLineCount();\n  window.clearTimeout(debounceTimer);\n  debounceTimer = window.setTimeout(runCheck, 250);\n});\n\nexampleBtn.addEventListener('click', () => {\n  textarea.value = EXAMPLE_INPUT;\n  expandedLines.clear();\n  updateLineCount();\n  runCheck();\n});\n\nclearBtn.addEventListener('click', () => {\n  textarea.value = '';\n  currentFilter = 'All';\n  expandedLines.clear();\n  expandedRawLines.clear();\n  updateLineCount();\n  runCheck();\n  textarea.focus();\n});\n\ncopyBtn.addEventListener('click', async () => {\n  const items = getFilteredItems();\n  if (items.length === 0) return;\n  try {\n    await navigator.clipboard.writeText(buildCopyText(items));\n    const original = copyBtn.textContent;\n    copyBtn.textContent = 'Copied';\n    window.setTimeout(() => {\n      copyBtn.textContent = original;\n    }, 1500);\n  } catch {\n    // Clipboard unavailable\n  }\n});\n\ndownloadBtn.addEventListener('click', () => {\n  const items = getFilteredItems();\n  if (items.length === 0) return;\n  const csv = buildCsv(items);\n  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });\n  const url = URL.createObjectURL(blob);\n  const a = document.createElement('a');\n  a.href = url;\n  a.download = 'siglum-results.csv';\n  document.body.appendChild(a);\n  a.click();\n  a.remove();\n  URL.revokeObjectURL(url);\n});\n\nupdateLineCount();\nrunCheck();\n",
      "Overwrite": true,
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\src\\ui.ts"
    }
  }
]
~~~~

## MODEL GENERIC

Created At: 2026-12-27T09:52:45+05:30
Completed At: 2026-12-27T09:53:29+05:30
Made 1 replacement in c:\Users\Parthivi Jain\Desktop\Projects\Siglum\index.html starting at line 9 (+1/-1 lines).

## MODEL GENERIC

Created At: 2026-12-27T09:53:08+05:30
Completed At: 2026-12-27T09:53:29+05:30
Created file.

## MODEL GENERIC

Created At: 2026-12-27T09:53:28+05:30
Completed At: 2026-12-27T09:53:29+05:30
Created file.

## MODEL PLANNER_RESPONSE

Done

## USER_EXPLICIT USER_INPUT

<USER_REQUEST>
Turn Siglum from a landing page into a serious work tool for CAs and lawyers checking client lists.
Vanilla TS and CSS, no libraries. Keep existing parse behaviour and tests passing. Edit existing
files; run nothing, no browser, no explanation. Reply "Done".

REMOVE: hero headline, dot grid, big stat cards, gradients, emoji, decorative shadows, slogans,
centred marketing layout.

STYLE: dense and crisp, like accounting or developer software. Light theme. Background #F6F5F2,
white panels, 1px #DEDBD3 borders, 6px radius, ink #16181D, one accent #0F5C4D. IBM Plex Sans 14px,
IBM Plex Mono for identifiers. Small consistent inline SVG icons. Status colours only for status.

LAYOUT (desktop): 56px top bar (wordmark; tabs "Check" and "Code reference"; privacy note).
Below, a full-height workspace: left 340px input panel, right results panel.

INPUT PANEL: editor with line numbers and a red/amber dot beside each bad line; paste button; upload
or drag-drop .txt/.csv (read locally, extract identifiers); sample list; clear with undo.

RESULTS PANEL:
- Compact summary line: counts as filter tabs (All, Valid, Check, Invalid).
- Search box; filters for kind, listing, state and type; sortable columns.
- Dense table with sticky header, row checkboxes, copy button per identifier.
- Clicking a row opens a right-side detail drawer: segmented identifier, every field with a
  plain-English meaning, errors with exact positions, "Apply suggestion" (user-triggered, rechecks,
  can undo), copy summary, link to https://www.mca.gov.in to verify the company.
- Breakdown strip: counts by state, type and decade; clicking one filters.
- Export selected or filtered rows as CSV; "Print report" with a clean print stylesheet showing date,
  totals and table.

CODE REFERENCE TAB: searchable tables of CIN positions, state codes and company types from rules.ts,
with a note that codes come from third-party sources.

KEYBOARD: "/" search, up/down move rows, Enter opens, Esc closes.

EMPTY STATE (results panel): three short actions (paste, upload, try sample) and a small annotated
example CIN.

MOBILE (<768px): "Input" and "Results" tabs, compact cards, detail as a bottom sheet, filters in a
collapsible panel, 44px targets, no horizontal scroll at 360px.

Keep user text rendered via textContent, CSV formula protection, visible focus, contrast 4.5:1.
</USER_REQUEST>
<ADDITIONAL_METADATA>
The current local time is: 2026-12-27T10:01:56+05:30.
</ADDITIONAL_METADATA>

## MODEL PLANNER_RESPONSE

**Tool calls**

~~~~
[
  {
    "name": "read_file",
    "args": {
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\src\\rules.ts"
    }
  },
  {
    "name": "read_file",
    "args": {
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\src\\parse.ts"
    }
  }
]
~~~~

## MODEL GENERIC

Created At: 2026-12-27T10:01:59+05:30
Completed At: 2026-12-27T10:02:00+05:30
Showing lines 1-75 of 75
export const CIN_LENGTH = 21;
export const LLPIN_LENGTH = 8;
export const MIN_YEAR = 1850;
export const MAX_LINES = 2000;

export const LISTING_CODES: Record<string, string> = {
  L: 'Listed',
  U: 'Unlisted',
};

export const STATE_CODES: Record<string, string> = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CH: 'Chandigarh',
  CT: 'Chhattisgarh',
  DD: 'Dadra and Nagar Haveli and Daman and Diu',
  DL: 'Delhi',
  DN: 'Dadra and Nagar Haveli',
  GA: 'Goa',
  GJ: 'Gujarat',
  HP: 'Himachal Pradesh',
  HR: 'Haryana',
  JH: 'Jharkhand',
  JK: 'Jammu and Kashmir',
  KA: 'Karnataka',
  KL: 'Kerala',
  LA: 'Ladakh',
  LH: 'Ladakh',
  LD: 'Lakshadweep',
  MH: 'Maharashtra',
  ML: 'Meghalaya',
  MN: 'Manipur',
  MP: 'Madhya Pradesh',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OD: 'Odisha',
  OR: 'Odisha',
  PB: 'Punjab',
  PN: 'Maharashtra (Pune)',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TG: 'Telangana',
  TN: 'Tamil Nadu',
  TR: 'Tripura',
  TS: 'Telangana',
  TZ: 'Tamil Nadu (Coimbatore)',
  UP: 'Uttar Pradesh',
  UR: 'Uttarakhand',
  UT: 'Uttarakhand',
  WB: 'West Bengal',
};

export const STATE_SUGGESTIONS: Record<string, { code: string; name: string }> = {
  CG: { code: 'CT', name: 'Chhattisgarh' },
  UK: { code: 'UT', name: 'Uttarakhand' },
};

export const COMPANY_TYPES: Record<string, string> = {
  PLC: 'Public limited',
  PTC: 'Private limited',
  OPC: 'One person company',
  NPL: 'Section 8 not-for-profit',
  GOI: 'Central government company',
  SGC: 'State government company',
  FTC: 'Private subsidiary of a foreign company',
  GAP: 'Public guarantee/association',
  GAT: 'Private guarantee/association',
  ULL: 'Public unlimited',
  ULT: 'Private unlimited',
  FLC: 'Financial lease company',
};

## MODEL GENERIC

Created At: 2026-12-27T10:01:59+05:30
Completed At: 2026-12-27T10:02:00+05:30
Showing lines 1-588 of 588
import {
  CIN_LENGTH,
  COMPANY_TYPES,
  LISTING_CODES,
  MAX_LINES,
  MIN_YEAR,
  STATE_CODES,
  STATE_SUGGESTIONS,
} from './rules';

export type Status = 'Valid' | 'Check' | 'Invalid';
export type Kind = 'Company' | 'LLP' | 'Unknown';
export type ErrorSeverity = 'error' | 'check';

export interface ParseError {
  start: number;
  end: number;
  message: string;
  suggestion?: string;
  severity?: ErrorSeverity;
}

export interface Segment {
  label: string;
  value: string;
  start: number;
  end: number;
  status: 'valid' | 'check' | 'invalid';
}

export interface ParsedItem {
  lineNumber: number;
  raw: string;
  normalized: string;
  notes: string[];
  status: Status;
  kind: Kind;
  listing: string;
  state: string;
  year: string;
  type: string;
  isDuplicate: boolean;
  duplicateOfLine: number | null;
  segments: Segment[];
  errors: ParseError[];
}

export interface BatchResult {
  items: ParsedItem[];
  counts: {
    total: number;
    valid: number;
    check: number;
    invalid: number;
  };
  capped: boolean;
  omittedCount: number;
}

const INVISIBLE_RE = /[\u200B-\u200D\uFEFF\u00AD\u2060\u180E]/g;
const NBSP_RE = /\u00A0/g;
const LIST_PREFIX_RE = /^(?:\(\d+\)|\d+[.)]|[-*•])\s+/;
const TRAILING_COMMA_RE = /[,;]+$/;
const QUOTE_CHARS = new Set(['"', "'", '`']);

function isCandidateToken(token: string): boolean {
  if (/^[A-Z]{3}-?\d{4}$/.test(token)) return true;
  if (/^F\d{5}$/.test(token)) return true;
  if (/^[A-Z0-9]{21}$/.test(token) && /\d/.test(token)) return true;
  if (/^[LU][A-Z0-9]{14,24}$/.test(token) && /\d{4,}/.test(token)) return true;
  return false;
}

export function normalizeLine(raw: string): { normalized: string; notes: string[] } {
  const notes: string[] = [];
  let s = raw;

  if (INVISIBLE_RE.test(s) || NBSP_RE.test(s)) {
    s = s.replace(INVISIBLE_RE, '').replace(NBSP_RE, ' ');
    notes.push('Removed invisible characters');
  }

  const trimmed = s.trim();
  if (trimmed !== s) {
    s = trimmed;
    notes.push('Trimmed whitespace');
  }

  const noList = s.replace(LIST_PREFIX_RE, '');
  if (noList !== s) {
    s = noList.trimStart();
    notes.push('Removed list numbering');
  }

  const noTrailing = s.replace(TRAILING_COMMA_RE, '').trimEnd();
  if (noTrailing !== s) {
    s = noTrailing;
    notes.push('Removed trailing comma');
  }

  if (
    s.length >= 2 &&
    ((QUOTE_CHARS.has(s[0]) && s[s.length - 1] === s[0]) ||
      (QUOTE_CHARS.has(s[0]) && QUOTE_CHARS.has(s[s.length - 1])))
  ) {
    s = s.slice(1, -1).trim();
    notes.push('Removed quotes');
  } else {
    let quoteRemoved = false;
    if (s.length > 0 && QUOTE_CHARS.has(s[0])) {
      s = s.slice(1).trimStart();
      quoteRemoved = true;
    }
    if (s.length > 0 && QUOTE_CHARS.has(s[s.length - 1])) {
      s = s.slice(0, -1).trimEnd();
      quoteRemoved = true;
    }
    if (quoteRemoved) {
      notes.push('Removed quotes');
    }
  }

  const upper = s.toUpperCase();
  if (upper !== s) {
    s = upper;
    notes.push('Converted to uppercase');
  }

  const withoutSpaces = s.replace(/\s+/g, '');
  if (/^[A-Z0-9-]+$/.test(withoutSpaces)) {
    if (withoutSpaces !== s) {
      s = withoutSpaces;
      notes.push('Removed inner spaces');
    }
    return { normalized: s, notes };
  }

  const tokens = s
    .split(/[\s,;:|()\[\]{}<>="']+/)
    .map((t) => t.replace(/^[-]+|[-]+$/g, ''))
    .filter(Boolean);

  const candidates = tokens.filter(isCandidateToken);
  if (candidates.length === 1) {
    notes.push('Extracted identifier from surrounding text');
    return { normalized: candidates[0], notes };
  }

  if (withoutSpaces !== s) {
    s = withoutSpaces;
    notes.push('Removed inner spaces');
  }

  return { normalized: s, notes };
}

function suggestDigitFixes(rawSegment: string): string | null {
  let changed = false;
  let fixed = '';
  for (const ch of rawSegment) {
    if (ch === 'O') {
      fixed += '0';
      changed = true;
    } else if (ch === 'I') {
      fixed += '1';
      changed = true;
    } else {
      fixed += ch;
    }
  }
  return changed ? fixed : null;
}

function isWrongLengthCin(id: string): boolean {
  if (id.length === CIN_LENGTH) return false;
  if (id.length < 15 || id.length > 25) return false;
  return /^[LU][A-Z0-9]+$/.test(id) && /\d{4,}/.test(id);
}

export function parseLine(
  rawLine: string,
  lineNumber = 1,
  currentYear = new Date().getFullYear(),
): ParsedItem {
  const { normalized, notes } = normalizeLine(rawLine);
  const errors: ParseError[] = [];
  const segments: Segment[] = [];

  // 1. FCRN: F + 5 digits
  if (/^F\d{5}$/.test(normalized)) {
    errors.push({
      start: 0,
      end: normalized.length,
      message: 'This looks like a foreign company number (FCRN), not a CIN or LLPIN.',
      suggestion: 'FCRNs start with F followed by 5 digits and are not validated as CINs or LLPINs.',
      severity: 'error',
    });
    return {
      lineNumber,
      raw: rawLine,
      normalized,
      notes,
      status: 'Invalid',
      kind: 'Unknown',
      listing: '—',
      state: '—',
      year: '—',
      type: '—',
      isDuplicate: false,
      duplicateOfLine: null,
      segments: [
        {
          label: 'FCRN',
          value: normalized,
          start: 0,
          end: normalized.length,
          status: 'invalid',
        },
      ],
      errors,
    };
  }

  // 2. LLPIN with hyphen: AAA-1234
  if (/^[A-Z]{3}-\d{4}$/.test(normalized)) {
    return {
      lineNumber,
      raw: rawLine,
      normalized,
      notes,
      status: 'Valid',
      kind: 'LLP',
      listing: 'Unlisted',
      state: 'Not encoded in LLPIN',
      year: 'Not encoded in LLPIN',
      type: 'LLP',
      isDuplicate: false,
      duplicateOfLine: null,
      segments: [
        { label: 'Prefix', value: normalized.slice(0, 3), start: 0, end: 3, status: 'valid' },
        { label: 'Hyphen', value: '-', start: 3, end: 4, status: 'valid' },
        { label: 'Serial', value: normalized.slice(4, 8), start: 4, end: 8, status: 'valid' },
      ],
      errors,
    };
  }

  // 3. LLPIN missing hyphen: AAA1234
  if (/^[A-Z]{3}\d{4}$/.test(normalized)) {
    const suggested = `${normalized.slice(0, 3)}-${normalized.slice(3)}`;
    errors.push({
      start: 3,
      end: 3,
      message: 'LLPIN is missing the hyphen between the 3 letters and 4 digits.',
      suggestion: `Insert a hyphen: ${suggested}`,
      severity: 'error',
    });
    return {
      lineNumber,
      raw: rawLine,
      normalized,
      notes,
      status: 'Invalid',
      kind: 'LLP',
      listing: 'Unlisted',
      state: 'Not encoded in LLPIN',
      year: 'Not encoded in LLPIN',
      type: 'LLP',
      isDuplicate: false,
      duplicateOfLine: null,
      segments: [
        { label: 'Prefix', value: normalized.slice(0, 3), start: 0, end: 3, status: 'invalid' },
        { label: 'Serial', value: normalized.slice(3, 7), start: 3, end: 7, status: 'invalid' },
      ],
      errors,
    };
  }

  // 4. Wrong-length CIN candidate (skip segment checks)
  if (isWrongLengthCin(normalized)) {
    errors.push({
      start: 0,
      end: normalized.length,
      message: `CIN must be ${CIN_LENGTH} characters long, but got ${normalized.length} characters.`,
      suggestion:
        normalized.length < CIN_LENGTH
          ? `Add ${CIN_LENGTH - normalized.length} missing character(s).`
          : `Remove ${normalized.length - CIN_LENGTH} extra character(s).`,
      severity: 'error',
    });
    return {
      lineNumber,
      raw: rawLine,
      normalized,
      notes,
      status: 'Invalid',
      kind: 'Company',
      listing: '—',
      state: '—',
      year: '—',
      type: '—',
      isDuplicate: false,
      duplicateOfLine: null,
      segments: [
        {
          label: 'Wrong length',
          value: normalized,
          start: 0,
          end: normalized.length,
          status: 'invalid',
        },
      ],
      errors,
    };
  }

  // 5. Full 21-character CIN validation
  if (normalized.length === CIN_LENGTH) {
    const listingCode = normalized.slice(0, 1);
    const nicCode = normalized.slice(1, 6);
    const stateCode = normalized.slice(6, 8);
    const yearStr = normalized.slice(8, 12);
    const typeCode = normalized.slice(12, 15);
    const serialCode = normalized.slice(15, 21);

    // Position 1: Listing
    let listing = 'Unknown';
    let listingStatus: Segment['status'] = 'valid';
    if (LISTING_CODES[listingCode]) {
      listing = LISTING_CODES[listingCode];
    } else {
      listingStatus = 'invalid';
      errors.push({
        start: 0,
        end: 1,
        message: `Position 1 (listing) must be 'L' (Listed) or 'U' (Unlisted), found '${listingCode}'.`,
        suggestion: "Use 'L' for Listed or 'U' for Unlisted.",
        severity: 'error',
      });
    }
    segments.push({ label: 'Listing', value: listingCode, start: 0, end: 1, status: listingStatus });

    // Positions 2-6: NIC code
    let nicStatus: Segment['status'] = 'valid';
    if (!/^\d{5}$/.test(nicCode)) {
      nicStatus = 'invalid';
      const fixed = suggestDigitFixes(nicCode);
      errors.push({
        start: 1,
        end: 6,
        message: `Positions 2–6 (NIC code) must be 5 digits, found '${nicCode}'.`,
        suggestion: fixed ? `Replace O with 0 or I with 1: ${fixed}` : 'Enter 5 numeric digits (0–9).',
        severity: 'error',
      });
    }
    segments.push({ label: 'NIC', value: nicCode, start: 1, end: 6, status: nicStatus });

    // Positions 7-8: State
    let state = 'Unknown';
    let stateStatus: Segment['status'] = 'valid';
    if (STATE_CODES[stateCode]) {
      state = STATE_CODES[stateCode];
    } else {
      stateStatus = 'invalid';
      const suggested = STATE_SUGGESTIONS[stateCode];
      errors.push({
        start: 6,
        end: 8,
        message: `Positions 7–8 (state) '${stateCode}' is not a recognised MCA state or UT code.`,
        suggestion: suggested
          ? `Did you mean '${suggested.code}' (${suggested.name})?`
          : 'Use a valid 2-letter MCA state or UT code.',
        severity: 'error',
      });
    }
    segments.push({ label: 'State', value: stateCode, start: 6, end: 8, status: stateStatus });

    // Positions 9-12: Year
    let year = 'Unknown';
    let yearStatus: Segment['status'] = 'valid';
    if (!/^\d{4}$/.test(yearStr)) {
      yearStatus = 'invalid';
      const fixed = suggestDigitFixes(yearStr);
      errors.push({
        start: 8,
        end: 12,
        message: `Positions 9–12 (year) must be 4 digits, found '${yearStr}'.`,
        suggestion: fixed ? `Replace O with 0 or I with 1: ${fixed}` : 'Enter a 4-digit incorporation year.',
        severity: 'error',
      });
    } else {
      const yearNum = Number(yearStr);
      year = yearStr;
      if (yearNum < MIN_YEAR || yearNum > currentYear) {
        yearStatus = 'invalid';
        errors.push({
          start: 8,
          end: 12,
          message: `Positions 9–12 (year) '${yearStr}' is out of range (must be between ${MIN_YEAR} and ${currentYear}).`,
          suggestion: `Verify the incorporation year (${MIN_YEAR}–${currentYear}).`,
          severity: 'error',
        });
      }
    }
    segments.push({ label: 'Year', value: yearStr, start: 8, end: 12, status: yearStatus });

    // Positions 13-15: Company type
    let type = 'Unknown';
    let typeStatus: Segment['status'] = 'valid';
    if (COMPANY_TYPES[typeCode]) {
      type = COMPANY_TYPES[typeCode];
      if (typeCode === 'FLC') {
        typeStatus = 'check';
        errors.push({
          start: 12,
          end: 15,
          message: "Positions 13–15 (type) 'FLC' (Financial lease company) is an unusual/legacy classification.",
          suggestion: 'Confirm this entity classification against MCA records.',
          severity: 'check',
        });
      } else if (listingCode === 'L' && (typeCode === 'PTC' || typeCode === 'OPC')) {
        typeStatus = 'check';
        errors.push({
          start: 12,
          end: 15,
          message: `Listed ('L') company with '${typeCode}' (${type}) is unusual.`,
          suggestion: 'Private limited and One Person Companies are normally Unlisted (U).',
          severity: 'check',
        });
      }
    } else {
      typeStatus = 'invalid';
      errors.push({
        start: 12,
        end: 15,
        message: `Positions 13–15 (company type) '${typeCode}' is not a recognised MCA company type.`,
        suggestion: 'Expected PLC, PTC, OPC, NPL, GOI, SGC, FTC, GAP, GAT, ULL, ULT, or FLC.',
        severity: 'error',
      });
    }
    segments.push({ label: 'Type', value: typeCode, start: 12, end: 15, status: typeStatus });

    // Positions 16-21: Serial number
    let serialStatus: Segment['status'] = 'valid';
    if (!/^\d{6}$/.test(serialCode)) {
      serialStatus = 'invalid';
      const fixed = suggestDigitFixes(serialCode);
      errors.push({
        start: 15,
        end: 21,
        message: `Positions 16–21 (serial number) must be 6 digits, found '${serialCode}'.`,
        suggestion: fixed ? `Replace O with 0 or I with 1: ${fixed}` : 'Enter 6 numeric digits (0–9).',
        severity: 'error',
      });
    } else if (serialCode === '000000') {
      serialStatus = 'check';
      errors.push({
        start: 15,
        end: 21,
        message: "Positions 16–21 (serial number) is '000000', which is unusual.",
        suggestion: 'Double-check the 6-digit registration serial number.',
        severity: 'check',
      });
    }
    segments.push({ label: 'Serial', value: serialCode, start: 15, end: 21, status: serialStatus });

    const hasHardError = errors.some((e) => e.severity !== 'check');
    const hasCheck = errors.some((e) => e.severity === 'check');
    const status: Status = hasHardError ? 'Invalid' : hasCheck ? 'Check' : 'Valid';

    return {
      lineNumber,
      raw: rawLine,
      normalized,
      notes,
      status,
      kind: 'Company',
      listing,
      state,
      year,
      type,
      isDuplicate: false,
      duplicateOfLine: null,
      segments,
      errors,
    };
  }

  // 6. Anything else = Unrecognised
  errors.push({
    start: 0,
    end: normalized.length,
    message: 'Unrecognised identifier format. Expected a 21-character CIN or an LLPIN (AAA-1234).',
    severity: 'error',
  });

  return {
    lineNumber,
    raw: rawLine,
    normalized,
    notes,
    status: 'Invalid',
    kind: 'Unknown',
    listing: '—',
    state: '—',
    year: '—',
    type: '—',
    isDuplicate: false,
    duplicateOfLine: null,
    segments: [
      {
        label: 'Unrecognised',
        value: normalized,
        start: 0,
        end: normalized.length,
        status: 'invalid',
      },
    ],
    errors,
  };
}

export function parseInput(
  input: string,
  currentYear = new Date().getFullYear(),
): BatchResult {
  const rawLines = input.split(/\r?\n/);
  const nonBlankLines: Array<{ lineNumber: number; text: string }> = [];

  for (let i = 0; i < rawLines.length; i++) {
    const cleaned = rawLines[i].replace(INVISIBLE_RE, '').replace(NBSP_RE, ' ').trim();
    if (cleaned.length > 0) {
      nonBlankLines.push({ lineNumber: i + 1, text: rawLines[i] });
    }
  }

  const capped = nonBlankLines.length > MAX_LINES;
  const omittedCount = capped ? nonBlankLines.length - MAX_LINES : 0;
  const slice = capped ? nonBlankLines.slice(0, MAX_LINES) : nonBlankLines;

  const seen = new Map<string, number>();
  const items: ParsedItem[] = [];

  for (const entry of slice) {
    const item = parseLine(entry.text, entry.lineNumber, currentYear);
    if (item.normalized.length > 0) {
      const firstLine = seen.get(item.normalized);
      if (firstLine !== undefined) {
        item.isDuplicate = true;
        item.duplicateOfLine = firstLine;
        item.errors.push({
          start: 0,
          end: item.normalized.length,
          message: `Duplicate identifier (first seen on line ${firstLine}).`,
          suggestion: 'Confirm whether this duplicate entry is intentional.',
          severity: 'check',
        });
        if (item.status === 'Valid') {
          item.status = 'Check';
        }
      } else {
        seen.set(item.normalized, item.lineNumber);
      }
    }
    items.push(item);
  }

  let valid = 0;
  let check = 0;
  let invalid = 0;
  for (const item of items) {
    if (item.status === 'Valid') valid++;
    else if (item.status === 'Check') check++;
    else invalid++;
  }

  return {
    items,
    counts: {
      total: items.length,
      valid,
      check,
      invalid,
    },
    capped,
    omittedCount,
  };
}

## MODEL PLANNER_RESPONSE

**Thinking**

~~~~
Requirements necessitate restricting modifications strictly to the presentation and interface layers (`index.html`, `src/style.css`, `src/ui.ts`), bypassing parser and logic files entirely to preserve existing test suites. Initial focus centers on stripping out legacy layout elements—specifically the hero headline, background grid patterns, and oversized display components—while mapping out the structural updates needed for the remaining feature set.

Targeting an accounting-software aesthetic requires replacing decorative serif headings and soft gradient elements with a crisp light theme featuring high-contrast borders and monospace typography. Implementing a fixed top bar and a side-by-side workspace layout partitions the viewport into dedicated control and output panes. A synchronized line-number gutter paired with the primary input surface enables inline status indicators for validation feedback.

Exact typography metrics and padding alignment across both input surfaces secure strict vertical synchronization for line numbers and status dots. Disabling text wrapping prevents line-break discrepancies, while scroll-event listeners bind the gutter position directly to the viewport offset. Integrating clipboard reading and file-drop handlers enables local data ingestion, parsing CSV structures and raw text efficiently to extract target identifiers.

Robust handling for CSV structures must accommodate varying column headers such as pin or identifier by intelligently filtering non-empty cells. Integrating an undo stack for clearing actions ensures safety when managing bulk inputs. Detailed results panels require multi-column sorting capabilities and dynamic filtering across extracted metadata properties.

Dense tabular layouts demand sticky headers, bulk selection checkboxes, and individual copy triggers alongside visual sort indicators. Implementing a responsive detail drawer surfaces segmented metadata, human-readable entity classifications, and precise error character ranges with auto-fix capabilities.

Applying targeted corrections for common character ambiguities and obsolete state codes within identifier strings enables automatic sanitization. Binding an undo-safe replacement routine to the interactive suggestion trigger updates the source text directly and re-triggers validation checks. Generating summary statistics for states, types, and decades populates an interactive breakdown strip that filters the tabular view upon selection.

Integrating a searchable reference tab exposes internal code structures, state directories, and structural schemas directly within the interface. Keyboard shortcut handlers map navigation keys to row selections, drawer toggles, and global search focusing without conflicting with active input fields. Responsive layout rules adapt table structures into compact cards on narrow viewports while transforming the detail drawer into a bottom sheet.


~~~~

**Tool calls**

~~~~
[
  {
    "name": "edit_file",
    "args": {
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\index.html",
      "Replacement": "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>Siglum — CIN &amp; LLPIN Validator</title>\n    <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\" />\n    <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin />\n    <link\n      href=\"https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap\"\n      rel=\"stylesheet\"\n    />",
      "Target": "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>Siglum — Read any CIN or LLPIN</title>\n    <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\" />\n    <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin />\n    <link\n      href=\"https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap\"\n      rel=\"stylesheet\"\n    />"
    }
  },
  {
    "name": "write_file",
    "args": {
      "Content": ":root {\n  --bg: #f6f5f2;\n  --surface: #ffffff;\n  --surface-alt: #faf9f6;\n  --surface-hover: #f1efe9;\n  --ink: #16181d;\n  --muted: #555b66;\n  --border: #dedbd3;\n  --border-strong: #c8c3b8;\n  --accent: #0f5c4d;\n  --accent-hover: #0b473b;\n  --accent-soft: #e8f2ef;\n  --valid: #146c43;\n  --valid-soft: #eaf5ef;\n  --check: #8a5a00;\n  --check-soft: #fcf4e3;\n  --invalid: #b42318;\n  --invalid-soft: #fdebeb;\n  --radius: 6px;\n  --font-sans: 'IBM Plex Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n  --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n}\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\nhtml,\nbody {\n  margin: 0;\n  padding: 0;\n  height: 100%;\n  background-color: var(--bg);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 14px;\n  line-height: 1.45;\n  -webkit-font-smoothing: antialiased;\n  overflow-x: hidden;\n}\n\n:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n\n[hidden] {\n  display: none !important;\n}\n\n.app-shell {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n}\n\n@media (min-width: 768px) {\n  .app-shell {\n    height: 100vh;\n    overflow: hidden;\n  }\n}\n\n/* Top Bar (56px) */\n.topbar {\n  height: 56px;\n  flex-shrink: 0;\n  background-color: var(--surface);\n  border-bottom: 1px solid var(--border);\n  padding: 0 12px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n@media (min-width: 768px) {\n  .topbar {\n    padding: 0 20px;\n  }\n}\n\n.topbar-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  min-width: 0;\n}\n\n.brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 600;\n  font-size: 15px;\n  color: var(--ink);\n  letter-spacing: -0.01em;\n  flex-shrink: 0;\n}\n\n.brand-mark {\n  width: 22px;\n  height: 22px;\n  border-radius: 4px;\n  background-color: var(--accent);\n  color: #ffffff;\n  font-family: var(--font-mono);\n  font-size: 12px;\n  font-weight: 600;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.nav-tabs {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n\n.nav-tab {\n  min-height: 44px;\n  padding: 0 12px;\n  border: 1px solid transparent;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--muted);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.nav-tab:hover {\n  color: var(--ink);\n  background-color: var(--surface-hover);\n}\n\n.nav-tab[aria-selected='true'] {\n  color: var(--accent);\n  background-color: var(--accent-soft);\n  border-color: rgba(15, 92, 77, 0.2);\n  font-weight: 600;\n}\n\n.privacy-note {\n  display: none;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--muted);\n  white-space: nowrap;\n}\n\n@media (min-width: 900px) {\n  .privacy-note {\n    display: inline-flex;\n  }\n}\n\n.privacy-note svg {\n  width: 14px;\n  height: 14px;\n  color: var(--accent);\n}\n\n/* Mobile Workspace Switcher (<768px) */\n.mobile-view-tabs {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  background-color: var(--surface);\n  border-bottom: 1px solid var(--border);\n}\n\n@media (min-width: 768px) {\n  .mobile-view-tabs {\n    display: none;\n  }\n}\n\n.mobile-view-tab {\n  min-height: 44px;\n  border: none;\n  border-bottom: 2px solid transparent;\n  background: transparent;\n  color: var(--muted);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.mobile-view-tab[aria-selected='true'] {\n  color: var(--accent);\n  border-bottom-color: var(--accent);\n  background-color: var(--surface-alt);\n}\n\n/* Workspace Split */\n.workspace {\n  flex: 1;\n  min-height: 0;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n}\n\n@media (min-width: 768px) {\n  .workspace {\n    grid-template-columns: 340px minmax(0, 1fr);\n  }\n}\n\n.panel-hidden-mobile {\n  display: none;\n}\n\n@media (min-width: 768px) {\n  .panel-hidden-mobile {\n    display: flex;\n  }\n}\n\n/* Shared Buttons & Inputs */\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 44px;\n  padding: 0 12px;\n  border-radius: var(--radius);\n  border: 1px solid var(--border);\n  background-color: var(--surface);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n@media (min-width: 768px) {\n  .btn {\n    min-height: 32px;\n    padding: 0 10px;\n  }\n}\n\n.btn:hover:not(:disabled) {\n  background-color: var(--surface-hover);\n  border-color: var(--border-strong);\n}\n\n.btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n.btn-primary {\n  background-color: var(--accent);\n  border-color: var(--accent);\n  color: #ffffff;\n}\n\n.btn-primary:hover:not(:disabled) {\n  background-color: var(--accent-hover);\n  border-color: var(--accent-hover);\n}\n\n.btn-icon {\n  min-width: 44px;\n  min-height: 44px;\n  padding: 0 8px;\n}\n\n@media (min-width: 768px) {\n  .btn-icon {\n    min-width: 28px;\n    min-height: 28px;\n    padding: 0 6px;\n  }\n}\n\n.btn svg,\n.btn-icon svg {\n  width: 14px;\n  height: 14px;\n  flex-shrink: 0;\n}\n\n.input-control,\n.select-control {\n  min-height: 44px;\n  padding: 0 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background-color: var(--surface);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 13px;\n}\n\n@media (min-width: 768px) {\n  .input-control,\n  .select-control {\n    min-height: 32px;\n  }\n}\n\n/* Input Panel (Left 340px) */\n.input-panel {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  background-color: var(--surface);\n  border-bottom: 1px solid var(--border);\n}\n\n@media (min-width: 768px) {\n  .input-panel {\n    border-bottom: none;\n    border-right: 1px solid var(--border);\n  }\n}\n\n.input-panel.drag-over {\n  outline: 2px dashed var(--accent);\n  outline-offset: -4px;\n  background-color: var(--accent-soft);\n}\n\n.panel-header {\n  padding: 10px 12px;\n  border-bottom: 1px solid var(--border);\n  background-color: var(--surface-alt);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.panel-title-group {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.panel-title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--ink);\n}\n\n.line-count {\n  font-family: var(--font-mono);\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.input-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding: 8px 12px;\n  border-bottom: 1px solid var(--border);\n  background-color: var(--surface);\n}\n\n.editor-wrap {\n  flex: 1;\n  min-height: 300px;\n  display: flex;\n  position: relative;\n  overflow: hidden;\n  background-color: var(--surface);\n}\n\n.editor-gutter {\n  width: 46px;\n  flex-shrink: 0;\n  overflow: hidden;\n  padding: 10px 0;\n  background-color: var(--surface-alt);\n  border-right: 1px solid var(--border);\n  user-select: none;\n  font-family: var(--font-mono);\n  font-size: 12px;\n  line-height: 21px;\n  color: var(--muted);\n}\n\n.gutter-line {\n  height: 21px;\n  padding: 0 6px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 4px;\n}\n\n.gutter-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n\n.gutter-dot-invalid {\n  background-color: var(--invalid);\n}\n\n.gutter-dot-check {\n  background-color: var(--check);\n}\n\n.gutter-num {\n  margin-left: auto;\n}\n\n.editor-textarea {\n  flex: 1;\n  min-width: 0;\n  width: 100%;\n  border: none;\n  padding: 10px 12px;\n  margin: 0;\n  resize: none;\n  background-color: transparent;\n  color: var(--ink);\n  font-family: var(--font-mono);\n  font-size: 13px;\n  line-height: 21px;\n  white-space: pre;\n  overflow: auto;\n}\n\n.editor-textarea:focus {\n  outline: none;\n}\n\n.editor-textarea::placeholder {\n  color: var(--muted);\n}\n\n.input-footer {\n  padding: 8px 12px;\n  border-top: 1px solid var(--border);\n  background-color: var(--surface-alt);\n  font-size: 12px;\n  color: var(--muted);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.cap-banner {\n  padding: 8px 12px;\n  border-top: 1px solid var(--border);\n  background-color: var(--check-soft);\n  color: var(--check);\n  font-size: 12px;\n  font-weight: 500;\n}\n\n/* Results Panel (Right) */\n.results-panel {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  position: relative;\n  background-color: var(--bg);\n}\n\n.results-main-area {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  overflow: hidden;\n  position: relative;\n}\n\n.results-content {\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n\n/* Summary Strip */\n.summary-bar {\n  padding: 8px 12px;\n  background-color: var(--surface);\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px 12px;\n}\n\n@media (min-width: 768px) {\n  .summary-bar {\n    padding: 8px 16px;\n  }\n}\n\n.status-tabs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.status-tab {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 44px;\n  padding: 0 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background-color: var(--surface);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n}\n\n@media (min-width: 768px) {\n  .status-tab {\n    min-height: 30px;\n    padding: 0 10px;\n  }\n}\n\n.status-tab:hover {\n  background-color: var(--surface-hover);\n}\n\n.status-tab[aria-pressed='true'] {\n  border-color: var(--accent);\n  background-color: var(--accent-soft);\n  color: var(--accent);\n  font-weight: 600;\n}\n\n.status-tab-valid[aria-pressed='true'] {\n  border-color: var(--valid);\n  background-color: var(--valid-soft);\n  color: var(--valid);\n}\n\n.status-tab-check[aria-pressed='true'] {\n  border-color: var(--check);\n  background-color: var(--check-soft);\n  color: var(--check);\n}\n\n.status-tab-invalid[aria-pressed='true'] {\n  border-color: var(--invalid);\n  background-color: var(--invalid-soft);\n  color: var(--invalid);\n}\n\n.tab-count {\n  font-family: var(--font-mono);\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.export-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n/* Filter Bar */\n.filter-bar {\n  padding: 8px 12px;\n  background-color: var(--surface-alt);\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n@media (min-width: 768px) {\n  .filter-bar {\n    padding: 8px 16px;\n    flex-direction: row;\n    flex-wrap: wrap;\n    align-items: center;\n  }\n}\n\n.search-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n}\n\n.search-wrap {\n  position: relative;\n  flex: 1;\n  min-width: 180px;\n}\n\n.search-wrap svg {\n  position: absolute;\n  left: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 14px;\n  height: 14px;\n  color: var(--muted);\n  pointer-events: none;\n}\n\n.search-input {\n  width: 100%;\n  padding-left: 30px;\n  padding-right: 28px;\n}\n\n.search-shortcut {\n  display: none;\n  position: absolute;\n  right: 8px;\n  top: 50%;\n  transform: translateY(-50%);\n  font-family: var(--font-mono);\n  font-size: 11px;\n  color: var(--muted);\n  border: 1px solid var(--border);\n  border-radius: 4px;\n  padding: 0 5px;\n  pointer-events: none;\n}\n\n@media (min-width: 768px) {\n  .search-shortcut {\n    display: inline-block;\n  }\n}\n\n.mobile-filter-toggle {\n  display: inline-flex;\n}\n\n@media (min-width: 768px) {\n  .mobile-filter-toggle {\n    display: none;\n  }\n}\n\n.filter-controls {\n  display: none;\n  flex-wrap: wrap;\n  gap: 6px;\n  align-items: center;\n}\n\n.filter-controls.open {\n  display: flex;\n}\n\n@media (min-width: 768px) {\n  .filter-controls {\n    display: flex;\n  }\n}\n\n/* Breakdown Strip */\n.breakdown-strip {\n  padding: 6px 12px;\n  background-color: var(--surface);\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 12px;\n  font-size: 12px;\n}\n\n@media (min-width: 768px) {\n  .breakdown-strip {\n    padding: 6px 16px;\n  }\n}\n\n.breakdown-group {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px;\n}\n\n.breakdown-label {\n  color: var(--muted);\n  font-weight: 600;\n  margin-right: 2px;\n}\n\n.breakdown-chip {\n  min-height: 24px;\n  padding: 2px 7px;\n  border: 1px solid var(--border);\n  border-radius: 4px;\n  background-color: var(--surface-alt);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 12px;\n  cursor: pointer;\n}\n\n.breakdown-chip:hover {\n  background-color: var(--surface-hover);\n}\n\n.breakdown-chip[aria-pressed='true'] {\n  border-color: var(--accent);\n  background-color: var(--accent-soft);\n  color: var(--accent);\n  font-weight: 600;\n}\n\n/* Table & Cards */\n.table-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow: auto;\n  background-color: var(--surface);\n}\n\n.desktop-table-wrap {\n  display: none;\n}\n\n@media (min-width: 768px) {\n  .desktop-table-wrap {\n    display: block;\n  }\n}\n\n.results-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 13px;\n}\n\n.results-table thead th {\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  background-color: var(--surface-alt);\n  border-bottom: 1px solid var(--border);\n  padding: 8px 10px;\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--muted);\n  white-space: nowrap;\n}\n\n.sort-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 0;\n  border: none;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-transform: inherit;\n  letter-spacing: inherit;\n  cursor: pointer;\n}\n\n.sort-btn:hover {\n  color: var(--ink);\n}\n\n.results-table tbody td {\n  padding: 7px 10px;\n  border-bottom: 1px solid var(--border);\n  vertical-align: middle;\n}\n\n.result-row {\n  cursor: pointer;\n}\n\n.result-row:hover {\n  background-color: var(--surface-hover);\n}\n\n.result-row.active-row {\n  background-color: var(--accent-soft);\n}\n\n.mono {\n  font-family: var(--font-mono);\n}\n\n.id-cell {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  min-width: 0;\n}\n\n.id-text {\n  font-family: var(--font-mono);\n  font-weight: 500;\n  word-break: break-all;\n}\n\n.status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 4px;\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.status-pill svg {\n  width: 13px;\n  height: 13px;\n}\n\n.status-valid {\n  background-color: var(--valid-soft);\n  color: var(--valid);\n}\n\n.status-check {\n  background-color: var(--check-soft);\n  color: var(--check);\n}\n\n.status-invalid {\n  background-color: var(--invalid-soft);\n  color: var(--invalid);\n}\n\n/* Mobile Cards (<768px) */\n.mobile-cards {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 10px 12px 24px;\n}\n\n@media (min-width: 768px) {\n  .mobile-cards {\n    display: none;\n  }\n}\n\n.mobile-card {\n  background-color: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 10px 12px;\n}\n\n.mobile-card.active-row {\n  border-color: var(--accent);\n}\n\n.mobile-card-top {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.mobile-card-meta {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px 10px;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px solid var(--border);\n  font-size: 12px;\n}\n\n.meta-label {\n  display: block;\n  font-size: 11px;\n  color: var(--muted);\n}\n\n.mobile-card-actions {\n  display: flex;\n  gap: 6px;\n  margin-top: 8px;\n}\n\n.mobile-card-actions .btn {\n  flex: 1;\n}\n\n/* Detail Drawer (Desktop Right / Mobile Bottom Sheet) */\n.detail-backdrop {\n  position: fixed;\n  inset: 0;\n  background-color: rgba(22, 24, 29, 0.32);\n  z-index: 30;\n}\n\n@media (min-width: 768px) {\n  .detail-backdrop {\n    display: none;\n  }\n}\n\n.detail-drawer {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  max-height: 82vh;\n  z-index: 40;\n  background-color: var(--surface);\n  border-top: 1px solid var(--border);\n  border-radius: 10px 10px 0 0;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n\n@media (min-width: 768px) {\n  .detail-drawer {\n    position: static;\n    width: 380px;\n    max-height: none;\n    flex-shrink: 0;\n    border-top: none;\n    border-left: 1px solid var(--border);\n    border-radius: 0;\n    z-index: 5;\n  }\n}\n\n.drawer-header {\n  padding: 10px 14px;\n  border-bottom: 1px solid var(--border);\n  background-color: var(--surface-alt);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.drawer-title {\n  font-family: var(--font-mono);\n  font-size: 14px;\n  font-weight: 600;\n  word-break: break-all;\n}\n\n.drawer-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.drawer-section-title {\n  margin: 0 0 6px;\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: var(--muted);\n}\n\n.segments-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.segment-box {\n  display: flex;\n  flex-direction: column;\n  padding: 5px 8px;\n  border-radius: var(--radius);\n  border: 1px solid var(--border);\n  background-color: var(--surface-alt);\n}\n\n.segment-box.seg-valid {\n  border-color: rgba(20, 108, 67, 0.35);\n  background-color: var(--valid-soft);\n}\n\n.segment-box.seg-check {\n  border-color: rgba(138, 90, 0, 0.35);\n  background-color: var(--check-soft);\n}\n\n.segment-box.seg-invalid {\n  border-color: rgba(180, 35, 24, 0.35);\n  background-color: var(--invalid-soft);\n}\n\n.segment-label {\n  font-size: 10px;\n  font-weight: 600;\n  text-transform: uppercase;\n  color: var(--muted);\n}\n\n.segment-value {\n  font-family: var(--font-mono);\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.fields-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n\n.fields-table th,\n.fields-table td {\n  padding: 5px 0;\n  border-bottom: 1px solid var(--border);\n  vertical-align: top;\n}\n\n.fields-table th {\n  width: 90px;\n  font-weight: 600;\n  color: var(--muted);\n  text-align: left;\n}\n\n.field-meaning {\n  display: block;\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.char-preview {\n  font-family: var(--font-mono);\n  font-size: 14px;\n  letter-spacing: 0.04em;\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background-color: var(--surface-alt);\n  word-break: break-all;\n}\n\n.char-bad {\n  color: var(--invalid);\n  background-color: var(--invalid-soft);\n  font-weight: 600;\n  text-decoration: underline;\n}\n\n.error-list {\n  margin: 0;\n  padding-left: 18px;\n  font-size: 13px;\n}\n\n.error-list li + li {\n  margin-top: 8px;\n}\n\n.error-pos {\n  font-family: var(--font-mono);\n  font-size: 11px;\n  color: var(--muted);\n  margin-right: 6px;\n}\n\n.suggestion-line {\n  display: block;\n  margin-top: 2px;\n  color: var(--muted);\n  font-size: 12px;\n}\n\n.drawer-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.drawer-actions .btn,\n.drawer-actions a.btn {\n  text-decoration: none;\n}\n\n/* Empty State */\n.empty-state {\n  padding: 24px 16px;\n  max-width: 620px;\n}\n\n.empty-state h2 {\n  margin: 0 0 6px;\n  font-size: 15px;\n  font-weight: 600;\n}\n\n.empty-state p {\n  margin: 0 0 14px;\n  color: var(--muted);\n  font-size: 13px;\n}\n\n.empty-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n\n.annotated-example {\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background-color: var(--surface);\n  padding: 12px;\n}\n\n.annotated-code {\n  font-family: var(--font-mono);\n  font-size: 14px;\n  font-weight: 600;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 10px;\n}\n\n.annotated-part {\n  padding: 3px 7px;\n  border: 1px solid var(--border);\n  border-radius: 4px;\n  background-color: var(--surface-alt);\n}\n\n.annotated-legend {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px 12px;\n  font-size: 12px;\n  color: var(--muted);\n}\n\n@media (min-width: 768px) {\n  .annotated-legend {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n\n.annotated-legend strong {\n  color: var(--ink);\n  font-family: var(--font-mono);\n}\n\n/* Code Reference Tab */\n.ref-view {\n  flex: 1;\n  overflow-y: auto;\n  padding: 16px;\n}\n\n@media (min-width: 768px) {\n  .ref-view {\n    padding: 20px 24px;\n  }\n}\n\n.ref-container {\n  max-width: 980px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.ref-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.ref-note {\n  margin: 0;\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.ref-card {\n  background-color: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n\n.ref-card h2 {\n  margin: 0;\n  padding: 10px 14px;\n  font-size: 13px;\n  font-weight: 600;\n  background-color: var(--surface-alt);\n  border-bottom: 1px solid var(--border);\n}\n\n.ref-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n\n.ref-table th,\n.ref-table td {\n  padding: 7px 14px;\n  border-bottom: 1px solid var(--border);\n  text-align: left;\n}\n\n.ref-table th {\n  font-size: 11px;\n  text-transform: uppercase;\n  color: var(--muted);\n  font-weight: 600;\n}\n\n/* Print Stylesheet */\n.print-header {\n  display: none;\n}\n\n@media print {\n  body,\n  .app-shell,\n  .results-panel,\n  .results-main-area,\n  .results-content,\n  .table-scroll {\n    height: auto !important;\n    overflow: visible !important;\n    background: #ffffff !important;\n  }\n\n  .topbar,\n  .mobile-view-tabs,\n  .input-panel,\n  .filter-bar,\n  .breakdown-strip,\n  .export-actions,\n  .detail-drawer,\n  .detail-backdrop,\n  .mobile-cards,\n  .col-checkbox,\n  .col-copy,\n  .btn-icon {\n    display: none !important;\n  }\n\n  .workspace {\n    display: block !important;\n  }\n\n  .desktop-table-wrap {\n    display: block !important;\n  }\n\n  .print-header {\n    display: block;\n    margin-bottom: 14px;\n    padding-bottom: 10px;\n    border-bottom: 1px solid #000000;\n  }\n\n  .print-header h1 {\n    margin: 0 0 4px;\n    font-size: 18px;\n  }\n\n  .print-meta {\n    font-size: 12px;\n    color: #333333;\n  }\n\n  .summary-bar {\n    border: 1px solid #cccccc;\n    margin-bottom: 12px;\n  }\n\n  .results-table thead th {\n    position: static;\n  }\n}\n",
      "Overwrite": true,
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\src\\style.css"
    }
  },
  {
    "name": "write_file",
    "args": {
      "Content": "import './style.css';\nimport { parseInput, type BatchResult, type Kind, type ParsedItem, type Status } from './parse';\nimport { COMPANY_TYPES, STATE_CODES, STATE_SUGGESTIONS } from './rules';\n\ntype FilterKind = 'All' | Status;\ntype MainTab = 'check' | 'reference';\ntype MobileView = 'input' | 'results';\ntype SortKey = 'lineNumber' | 'normalized' | 'status' | 'kind' | 'listing' | 'state' | 'year' | 'type';\n\nconst EXAMPLE_INPUT = [\n  'L17110MH1973PLC019786',\n  '  1. \"u72900 ka 2019 ptc 123456\",  ',\n  'Reliance Retail: U01100MH1999PLC120563 (active)',\n  'AAA-1234',\n  'L17110MH1973PTC019786',\n  'L17110MH197OPLC019786',\n  'L17110CG1973PLC019786',\n  'AAA1234',\n  'F12345',\n  'L17110MH1973PLC01978',\n  'L17110MH1973PLC019786',\n].join('\\n');\n\nconst TRUNCATE_LIMIT = 64;\n\nlet activeMainTab: MainTab = 'check';\nlet activeMobileView: MobileView = 'input';\nlet currentStatusFilter: FilterKind = 'All';\nlet searchQuery = '';\nlet kindFilter = 'All';\nlet listingFilter = 'All';\nlet stateFilter = 'All';\nlet typeFilter = 'All';\nlet decadeFilter = 'All';\nlet sortKey: SortKey = 'lineNumber';\nlet sortAsc = true;\n\nlet currentBatch: BatchResult = parseInput('');\nlet selectedLineNumber: number | null = null;\nconst checkedLines = new Set<number>();\nconst undoStack: string[] = [];\n\nfunction el<K extends keyof HTMLElementTagNameMap>(\n  tag: K,\n  className?: string,\n  text?: string,\n): HTMLElementTagNameMap[K] {\n  const node = document.createElement(tag);\n  if (className) node.className = className;\n  if (text !== undefined) node.textContent = text;\n  return node;\n}\n\nfunction svgIcon(pathD: string, extraCircle?: boolean): SVGSVGElement {\n  const ns = 'http://www.w3.org/2000/svg';\n  const svg = document.createElementNS(ns, 'svg');\n  svg.setAttribute('viewBox', '0 0 16 16');\n  svg.setAttribute('fill', 'none');\n  svg.setAttribute('aria-hidden', 'true');\n\n  if (extraCircle) {\n    const circle = document.createElementNS(ns, 'circle');\n    circle.setAttribute('cx', '8');\n    circle.setAttribute('cy', '8');\n    circle.setAttribute('r', '6');\n    circle.setAttribute('stroke', 'currentColor');\n    circle.setAttribute('stroke-width', '1.5');\n    svg.appendChild(circle);\n  }\n\n  const path = document.createElementNS(ns, 'path');\n  path.setAttribute('d', pathD);\n  path.setAttribute('stroke', 'currentColor');\n  path.setAttribute('stroke-width', '1.5');\n  path.setAttribute('stroke-linecap', 'round');\n  path.setAttribute('stroke-linejoin', 'round');\n  svg.appendChild(path);\n  return svg;\n}\n\nfunction createStatusIcon(status: Status): SVGSVGElement {\n  if (status === 'Valid') return svgIcon('M3.5 8.5L6.5 11.5L12.5 4.5');\n  if (status === 'Check') return svgIcon('M8 4.8V8.4M8 11.2H8.01', true);\n  return svgIcon('M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5');\n}\n\nfunction createStatusPill(status: Status): HTMLElement {\n  const cls =\n    status === 'Valid' ? 'status-valid' : status === 'Check' ? 'status-check' : 'status-invalid';\n  const pill = el('span', `status-pill ${cls}`);\n  pill.appendChild(createStatusIcon(status));\n  pill.appendChild(el('span', undefined, status));\n  return pill;\n}\n\nfunction formatId(value: string): string {\n  return value.length > TRUNCATE_LIMIT ? `${value.slice(0, TRUNCATE_LIMIT)}…` : value;\n}\n\nfunction getDecade(year: string): string {\n  if (!/^\\d{4}$/.test(year)) return '';\n  return `${year.slice(0, 3)}0s`;\n}\n\nfunction csvCell(value: string): string {\n  const safe = /^[=+\\-@]/.test(value) ? `'${value}` : value;\n  const escaped = safe.replace(/\"/g, '\"\"');\n  return `\"${escaped}\"`;\n}\n\nfunction buildCsv(items: ParsedItem[]): string {\n  const headers = [\n    'Line',\n    'Identifier',\n    'Status',\n    'Kind',\n    'Listing',\n    'State',\n    'Year',\n    'Type',\n    'Messages',\n  ];\n  const rows = [headers.map(csvCell).join(',')];\n  for (const item of items) {\n    const msgs = item.errors.map((e) => e.message).join('; ');\n    rows.push(\n      [\n        String(item.lineNumber),\n        item.normalized,\n        item.status,\n        item.kind,\n        item.listing,\n        item.state,\n        item.year,\n        item.type,\n        msgs,\n      ]\n        .map(csvCell)\n        .join(','),\n    );\n  }\n  return rows.join('\\r\\n');\n}\n\nfunction parseCsvRows(text: string): string[][] {\n  const rows: string[][] = [];\n  let row: string[] = [];\n  let cell = '';\n  let inQuotes = false;\n\n  for (let i = 0; i < text.length; i++) {\n    const ch = text[i];\n    if (inQuotes) {\n      if (ch === '\"' && text[i + 1] === '\"') {\n        cell += '\"';\n        i++;\n      } else if (ch === '\"') {\n        inQuotes = false;\n      } else {\n        cell += ch;\n      }\n    } else if (ch === '\"') {\n      inQuotes = true;\n    } else if (ch === ',') {\n      row.push(cell.trim());\n      cell = '';\n    } else if (ch === '\\n' || ch === '\\r') {\n      if (ch === '\\r' && text[i + 1] === '\\n') i++;\n      row.push(cell.trim());\n      rows.push(row);\n      row = [];\n      cell = '';\n    } else {\n      cell += ch;\n    }\n  }\n  if (cell.length > 0 || row.length > 0) {\n    row.push(cell.trim());\n    rows.push(row);\n  }\n  return rows;\n}\n\nfunction extractIdentifiersFromFile(text: string, fileName: string): string {\n  const isCsv = fileName.toLowerCase().endsWith('.csv');\n  if (!isCsv) return text;\n\n  const rows = parseCsvRows(text);\n  const extracted: string[] = [];\n  const idLike = (v: string): boolean => {\n    const u = v.toUpperCase().replace(/\\s+/g, '');\n    return /^[LU][A-Z0-9]{14,24}$/.test(u) || /^[A-Z]{3}-?\\d{4}$/.test(u) || /^F\\d{5}$/.test(u);\n  };\n\n  for (let idx = 0; idx < rows.length; idx++) {\n    const cells = rows[idx].filter(Boolean);\n    if (cells.length === 0) continue;\n    const matches = cells.filter(idLike);\n    if (matches.length > 0) {\n      extracted.push(...matches);\n    } else if (idx === 0 && cells.some((c) => /^(cin|llpin|identifier|line|status)$/i.test(c))) {\n      continue;\n    } else if (cells.length === 1) {\n      extracted.push(cells[0]);\n    } else {\n      extracted.push(cells.join(' '));\n    }\n  }\n  return extracted.join('\\n');\n}\n\nfunction getSuggestedFix(item: ParsedItem): { fixed: string; label: string } | null {\n  const norm = item.normalized;\n  if (/^[A-Z]{3}\\d{4}$/.test(norm)) {\n    const fixed = `${norm.slice(0, 3)}-${norm.slice(3)}`;\n    return { fixed, label: `Apply ${fixed}` };\n  }\n  if (norm.length === 21) {\n    const chars = norm.split('');\n    let changed = false;\n    const fixDigits = (start: number, end: number) => {\n      for (let i = start; i < end; i++) {\n        if (chars[i] === 'O') {\n          chars[i] = '0';\n          changed = true;\n        } else if (chars[i] === 'I') {\n          chars[i] = '1';\n          changed = true;\n        }\n      }\n    };\n    fixDigits(1, 6);\n    fixDigits(8, 12);\n    fixDigits(15, 21);\n\n    const stateCode = norm.slice(6, 8);\n    if (STATE_SUGGESTIONS[stateCode]) {\n      const rep = STATE_SUGGESTIONS[stateCode].code;\n      chars[6] = rep[0];\n      chars[7] = rep[1];\n      changed = true;\n    }\n\n    if (changed) {\n      const fixed = chars.join('');\n      return { fixed, label: `Apply ${fixed}` };\n    }\n  }\n  return null;\n}\n\nfunction pushUndoState(value: string): void {\n  undoStack.push(value);\n  if (undoStack.length > 25) undoStack.shift();\n  undoBtn.disabled = undoStack.length === 0;\n}\n\nfunction getKindMeaning(kind: Kind): string {\n  if (kind === 'Company') return 'Company registered under the Companies Act';\n  if (kind === 'LLP') return 'Limited Liability Partnership';\n  return 'Unrecognised entity format';\n}\n\nfunction getListingMeaning(listing: string): string {\n  if (listing === 'Listed') return 'Shares listed on a recognised stock exchange';\n  if (listing === 'Unlisted') return 'Not listed on a stock exchange';\n  return 'Not applicable';\n}\n\nfunction buildItemSummaryText(item: ParsedItem): string {\n  const lines = [\n    `Identifier: ${item.normalized}`,\n    `Status: ${item.status}`,\n    `Kind: ${item.kind} (${getKindMeaning(item.kind)})`,\n    `Listing: ${item.listing}`,\n    `State: ${item.state}`,\n    `Year: ${item.year}`,\n    `Type: ${item.type}`,\n  ];\n  if (item.errors.length > 0) {\n    lines.push('Issues:');\n    for (const err of item.errors) {\n      lines.push(`- [${err.start + 1}..${err.end}] ${err.message}`);\n    }\n  }\n  return lines.join('\\n');\n}\n\n// Build Shell DOM\nconst app = document.getElementById('app')!;\nconst shell = el('div', 'app-shell');\n\n// Top bar\nconst topbar = el('header', 'topbar');\nconst topbarLeft = el('div', 'topbar-left');\nconst brand = el('div', 'brand');\nbrand.appendChild(el('span', 'brand-mark', 'S'));\nbrand.appendChild(el('span', undefined, 'Siglum'));\ntopbarLeft.appendChild(brand);\n\nconst navTabs = el('nav', 'nav-tabs');\nnavTabs.setAttribute('aria-label', 'Primary');\nconst checkTabBtn = el('button', 'nav-tab', 'Check');\ncheckTabBtn.type = 'button';\ncheckTabBtn.setAttribute('aria-selected', 'true');\nconst refTabBtn = el('button', 'nav-tab', 'Code reference');\nrefTabBtn.type = 'button';\nrefTabBtn.setAttribute('aria-selected', 'false');\nnavTabs.appendChild(checkTabBtn);\nnavTabs.appendChild(refTabBtn);\ntopbarLeft.appendChild(navTabs);\n\nconst privacyNote = el('div', 'privacy-note');\nprivacyNote.appendChild(svgIcon('M4 7V5a4 4 0 0 1 8 0v2M3 7h10v6H3V7Z'));\nprivacyNote.appendChild(el('span', undefined, 'Private · runs locally in your browser'));\n\ntopbar.appendChild(topbarLeft);\ntopbar.appendChild(privacyNote);\nshell.appendChild(topbar);\n\n// Mobile view switcher\nconst mobileViewTabs = el('div', 'mobile-view-tabs');\nconst mobileInputTab = el('button', 'mobile-view-tab', 'Input');\nmobileInputTab.type = 'button';\nmobileInputTab.setAttribute('aria-selected', 'true');\nconst mobileResultsTab = el('button', 'mobile-view-tab', 'Results');\nmobileResultsTab.type = 'button';\nmobileResultsTab.setAttribute('aria-selected', 'false');\nmobileViewTabs.appendChild(mobileInputTab);\nmobileViewTabs.appendChild(mobileResultsTab);\nshell.appendChild(mobileViewTabs);\n\n// Workspace (Check Tab)\nconst workspace = el('div', 'workspace');\n\n// Left Input Panel (340px)\nconst inputPanel = el('section', 'input-panel');\nconst inputHeader = el('div', 'panel-header');\nconst inputTitleGroup = el('div', 'panel-title-group');\ninputTitleGroup.appendChild(el('span', 'panel-title', 'Identifiers'));\nconst lineCountEl = el('span', 'line-count', '0 lines');\ninputTitleGroup.appendChild(lineCountEl);\ninputHeader.appendChild(inputTitleGroup);\ninputPanel.appendChild(inputHeader);\n\nconst inputActions = el('div', 'input-actions');\nconst pasteBtn = el('button', 'btn', 'Paste');\npasteBtn.type = 'button';\npasteBtn.prepend(svgIcon('M6 3h4v2H6V3ZM4 4H3v10h10V4h-1'));\n\nconst uploadBtn = el('button', 'btn', 'Upload');\nuploadBtn.type = 'button';\nuploadBtn.prepend(svgIcon('M8 10V3M5 6l3-3 3 3M3 12h10'));\n\nconst fileInput = el('input');\nfileInput.type = 'file';\nfileInput.accept = '.txt,.csv,text/plain,text/csv';\nfileInput.hidden = true;\n\nconst sampleBtn = el('button', 'btn', 'Sample');\nsampleBtn.type = 'button';\n\nconst clearBtn = el('button', 'btn', 'Clear');\nclearBtn.type = 'button';\n\nconst undoBtn = el('button', 'btn', 'Undo');\nundoBtn.type = 'button';\nundoBtn.disabled = true;\n\ninputActions.appendChild(pasteBtn);\ninputActions.appendChild(uploadBtn);\ninputActions.appendChild(sampleBtn);\ninputActions.appendChild(clearBtn);\ninputActions.appendChild(undoBtn);\ninputActions.appendChild(fileInput);\ninputPanel.appendChild(inputActions);\n\nconst editorWrap = el('div', 'editor-wrap');\nconst editorGutter = el('div', 'editor-gutter');\neditorGutter.setAttribute('aria-hidden', 'true');\nconst textarea = el('textarea', 'editor-textarea');\ntextarea.id = 'identifier-input';\ntextarea.setAttribute('aria-label', 'CIN or LLPIN list');\ntextarea.placeholder = 'Paste CINs or LLPINs (one per line)\\nor drop a .txt / .csv file here';\ntextarea.spellcheck = false;\neditorWrap.appendChild(editorGutter);\neditorWrap.appendChild(textarea);\ninputPanel.appendChild(editorWrap);\n\nconst capBanner = el('div', 'cap-banner');\ncapBanner.hidden = true;\ninputPanel.appendChild(capBanner);\n\nconst inputFooter = el('div', 'input-footer');\ninputFooter.appendChild(el('span', undefined, 'Drop .txt or .csv · max 2,000 lines'));\ninputPanel.appendChild(inputFooter);\n\nworkspace.appendChild(inputPanel);\n\n// Right Results Panel\nconst resultsPanel = el('section', 'results-panel');\n\n// Print Header (visible in @media print)\nconst printHeader = el('div', 'print-header');\nprintHeader.appendChild(el('h1', undefined, 'Siglum — Identifier Check Report'));\nconst printMeta = el('div', 'print-meta');\nprintHeader.appendChild(printMeta);\nresultsPanel.appendChild(printHeader);\n\n// Summary Bar\nconst summaryBar = el('div', 'summary-bar');\nconst statusTabs = el('div', 'status-tabs');\nstatusTabs.setAttribute('aria-live', 'polite');\n\nconst exportActions = el('div', 'export-actions');\nconst exportCsvBtn = el('button', 'btn', 'Export CSV');\nexportCsvBtn.type = 'button';\nexportCsvBtn.prepend(svgIcon('M8 3v7M5 7l3 3 3-3M3 12h10'));\n\nconst printBtn = el('button', 'btn', 'Print report');\nprintBtn.type = 'button';\nprintBtn.prepend(svgIcon('M4 6V3h8v3M4 11H3V7h10v4h-1M5 10h6v3H5v-3Z'));\n\nexportActions.appendChild(exportCsvBtn);\nexportActions.appendChild(printBtn);\nsummaryBar.appendChild(statusTabs);\nsummaryBar.appendChild(exportActions);\nresultsPanel.appendChild(summaryBar);\n\n// Filter Bar\nconst filterBar = el('div', 'filter-bar');\nconst searchRow = el('div', 'search-row');\nconst searchWrap = el('div', 'search-wrap');\nsearchWrap.appendChild(svgIcon('M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10ZM14 14l-3.2-3.2'));\nconst searchInput = el('input', 'input-control search-input');\nsearchInput.type = 'search';\nsearchInput.placeholder = 'Search identifier, state, type, message…';\nsearchInput.setAttribute('aria-label', 'Search results');\nsearchWrap.appendChild(searchInput);\nsearchWrap.appendChild(el('span', 'search-shortcut', '/'));\nsearchRow.appendChild(searchWrap);\n\nconst mobileFilterToggle = el('button', 'btn mobile-filter-toggle', 'Filters');\nmobileFilterToggle.type = 'button';\nmobileFilterToggle.setAttribute('aria-expanded', 'false');\nsearchRow.appendChild(mobileFilterToggle);\nfilterBar.appendChild(searchRow);\n\nconst filterControls = el('div', 'filter-controls');\nconst kindSelect = el('select', 'select-control');\nkindSelect.setAttribute('aria-label', 'Filter by kind');\nconst listingSelect = el('select', 'select-control');\nlistingSelect.setAttribute('aria-label', 'Filter by listing');\nconst stateSelect = el('select', 'select-control');\nstateSelect.setAttribute('aria-label', 'Filter by state');\nconst typeSelect = el('select', 'select-control');\ntypeSelect.setAttribute('aria-label', 'Filter by type');\nconst resetFiltersBtn = el('button', 'btn', 'Reset');\nresetFiltersBtn.type = 'button';\nresetFiltersBtn.hidden = true;\n\nfilterControls.appendChild(kindSelect);\nfilterControls.appendChild(listingSelect);\nfilterControls.appendChild(stateSelect);\nfilterControls.appendChild(typeSelect);\nfilterControls.appendChild(resetFiltersBtn);\nfilterBar.appendChild(filterControls);\nresultsPanel.appendChild(filterBar);\n\n// Breakdown Strip\nconst breakdownStrip = el('div', 'breakdown-strip');\nbreakdownStrip.hidden = true;\nresultsPanel.appendChild(breakdownStrip);\n\n// Main area: Table/Empty + Drawer\nconst resultsMainArea = el('div', 'results-main-area');\nconst resultsContent = el('div', 'results-content');\nconst tableScroll = el('div', 'table-scroll');\nresultsContent.appendChild(tableScroll);\nresultsMainArea.appendChild(resultsContent);\n\nconst detailBackdrop = el('div', 'detail-backdrop');\ndetailBackdrop.hidden = true;\nconst detailDrawer = el('aside', 'detail-drawer');\ndetailDrawer.hidden = true;\ndetailDrawer.setAttribute('aria-label', 'Identifier details');\n\nresultsMainArea.appendChild(detailBackdrop);\nresultsMainArea.appendChild(detailDrawer);\nresultsPanel.appendChild(resultsMainArea);\nworkspace.appendChild(resultsPanel);\nshell.appendChild(workspace);\n\n// Code Reference View\nconst refView = el('section', 'ref-view');\nrefView.hidden = true;\nshell.appendChild(refView);\n\napp.appendChild(shell);\n\n// Reference Tab Builder\nfunction renderCodeReference(query = ''): void {\n  refView.textContent = '';\n  const container = el('div', 'ref-container');\n\n  const toolbar = el('div', 'ref-toolbar');\n  const refSearch = el('input', 'input-control');\n  refSearch.type = 'search';\n  refSearch.placeholder = 'Filter code reference (e.g. MH, Chhattisgarh, PLC)…';\n  refSearch.value = query;\n  refSearch.style.minWidth = '260px';\n  refSearch.addEventListener('input', () => renderCodeReference(refSearch.value));\n\n  const note = el(\n    'p',\n    'ref-note',\n    'Reference codes are compiled from third-party / public MCA documentation and are not live-verified against MCA records.',\n  );\n  toolbar.appendChild(refSearch);\n  toolbar.appendChild(note);\n  container.appendChild(toolbar);\n\n  const q = query.trim().toLowerCase();\n\n  // 1. CIN Positions\n  const posCard = el('div', 'ref-card');\n  posCard.appendChild(el('h2', undefined, 'CIN & LLPIN Structure'));\n  const posTable = el('table', 'ref-table');\n  const posRows = [\n    ['1', 'Listing', 'L (Listed) or U (Unlisted)'],\n    ['2–6', 'NIC Code', '5-digit National Industrial Classification activity code'],\n    ['7–8', 'State / UT', '2-letter MCA RoC jurisdiction code'],\n    ['9–12', 'Year', '4-digit year of incorporation (1850–current year)'],\n    ['13–15', 'Company Type', '3-letter entity classification (PLC, PTC, OPC, etc.)'],\n    ['16–21', 'Serial Number', '6-digit RoC registration serial number'],\n    ['LLPIN', 'LLP Identifier', '3 letters + hyphen + 4 digits (e.g. AAA-1234)'],\n  ].filter((r) => !q || r.some((c) => c.toLowerCase().includes(q)));\n\n  const posThead = el('thead');\n  const posHr = el('tr');\n  for (const h of ['Positions', 'Segment', 'Meaning']) posHr.appendChild(el('th', undefined, h));\n  posThead.appendChild(posHr);\n  posTable.appendChild(posThead);\n  const posTbody = el('tbody');\n  for (const r of posRows) {\n    const tr = el('tr');\n    tr.appendChild(el('td', 'mono', r[0]));\n    tr.appendChild(el('td', undefined, r[1]));\n    tr.appendChild(el('td', undefined, r[2]));\n    posTbody.appendChild(tr);\n  }\n  posTable.appendChild(posTbody);\n  posCard.appendChild(posTable);\n  container.appendChild(posCard);\n\n  // 2. State Codes\n  const stateCard = el('div', 'ref-card');\n  stateCard.appendChild(el('h2', undefined, 'State & UT Codes'));\n  const stateTable = el('table', 'ref-table');\n  const stateThead = el('thead');\n  const stateHr = el('tr');\n  for (const h of ['Code', 'Jurisdiction', 'Notes']) stateHr.appendChild(el('th', undefined, h));\n  stateThead.appendChild(stateHr);\n  stateTable.appendChild(stateThead);\n\n  const stateTbody = el('tbody');\n  for (const [code, name] of Object.entries(STATE_CODES)) {\n    if (q && !code.toLowerCase().includes(q) && !name.toLowerCase().includes(q)) continue;\n    const tr = el('tr');\n    tr.appendChild(el('td', 'mono', code));\n    tr.appendChild(el('td', undefined, name));\n    tr.appendChild(el('td', undefined, 'Valid MCA code'));\n    stateTbody.appendChild(tr);\n  }\n  for (const [bad, sug] of Object.entries(STATE_SUGGESTIONS)) {\n    if (\n      q &&\n      !bad.toLowerCase().includes(q) &&\n      !sug.code.toLowerCase().includes(q) &&\n      !sug.name.toLowerCase().includes(q)\n    ) {\n      continue;\n    }\n    const tr = el('tr');\n    tr.appendChild(el('td', 'mono', bad));\n    tr.appendChild(el('td', undefined, sug.name));\n    tr.appendChild(el('td', undefined, `Common typo; use ${sug.code}`));\n    stateTbody.appendChild(tr);\n  }\n  stateTable.appendChild(stateTbody);\n  stateCard.appendChild(stateTable);\n  container.appendChild(stateCard);\n\n  // 3. Company Types\n  const typeCard = el('div', 'ref-card');\n  typeCard.appendChild(el('h2', undefined, 'Company Type Codes'));\n  const typeTable = el('table', 'ref-table');\n  const typeThead = el('thead');\n  const typeHr = el('tr');\n  for (const h of ['Code', 'Description']) typeHr.appendChild(el('th', undefined, h));\n  typeThead.appendChild(typeHr);\n  typeTable.appendChild(typeThead);\n  const typeTbody = el('tbody');\n  for (const [code, desc] of Object.entries(COMPANY_TYPES)) {\n    if (q && !code.toLowerCase().includes(q) && !desc.toLowerCase().includes(q)) continue;\n    const tr = el('tr');\n    tr.appendChild(el('td', 'mono', code));\n    tr.appendChild(el('td', undefined, desc));\n    typeTbody.appendChild(tr);\n  }\n  typeTable.appendChild(typeTbody);\n  typeCard.appendChild(typeTable);\n  container.appendChild(typeCard);\n\n  refView.appendChild(container);\n  if (document.activeElement !== refSearch && query !== '') {\n    refSearch.focus();\n    refSearch.setSelectionRange(query.length, query.length);\n  }\n}\n\n// Filtering & Sorting\nfunction getFilteredAndSortedItems(): ParsedItem[] {\n  const q = searchQuery.trim().toLowerCase();\n  const filtered = currentBatch.items.filter((item) => {\n    if (currentStatusFilter !== 'All' && item.status !== currentStatusFilter) return false;\n    if (kindFilter !== 'All' && item.kind !== kindFilter) return false;\n    if (listingFilter !== 'All' && item.listing !== listingFilter) return false;\n    if (stateFilter !== 'All' && item.state !== stateFilter) return false;\n    if (typeFilter !== 'All' && item.type !== typeFilter) return false;\n    if (decadeFilter !== 'All' && getDecade(item.year) !== decadeFilter) return false;\n    if (q) {\n      const haystack = [\n        item.normalized,\n        item.raw,\n        item.status,\n        item.kind,\n        item.listing,\n        item.state,\n        item.year,\n        item.type,\n        ...item.errors.map((e) => e.message),\n      ]\n        .join(' ')\n        .toLowerCase();\n      if (!haystack.includes(q)) return false;\n    }\n    return true;\n  });\n\n  const dir = sortAsc ? 1 : -1;\n  return [...filtered].sort((a, b) => {\n    if (sortKey === 'lineNumber') return (a.lineNumber - b.lineNumber) * dir;\n    const av = String(a[sortKey]);\n    const bv = String(b[sortKey]);\n    return av.localeCompare(bv) * dir;\n  });\n}\n\nfunction populateSelect(select: HTMLSelectElement, label: string, values: string[], current: string): void {\n  select.textContent = '';\n  const allOpt = el('option', undefined, `${label}: All`);\n  allOpt.value = 'All';\n  select.appendChild(allOpt);\n  for (const val of values) {\n    const opt = el('option', undefined, val);\n    opt.value = val;\n    select.appendChild(opt);\n  }\n  select.value = values.includes(current) ? current : 'All';\n}\n\nfunction renderFilterOptions(): void {\n  const kinds = Array.from(new Set(currentBatch.items.map((i) => i.kind))).sort();\n  const listings = Array.from(new Set(currentBatch.items.map((i) => i.listing))).sort();\n  const states = Array.from(new Set(currentBatch.items.map((i) => i.state))).sort();\n  const types = Array.from(new Set(currentBatch.items.map((i) => i.type))).sort();\n\n  populateSelect(kindSelect, 'Kind', kinds, kindFilter);\n  populateSelect(listingSelect, 'Listing', listings, listingFilter);\n  populateSelect(stateSelect, 'State', states, stateFilter);\n  populateSelect(typeSelect, 'Type', types, typeFilter);\n\n  const hasFilters =\n    searchQuery.trim() !== '' ||\n    kindFilter !== 'All' ||\n    listingFilter !== 'All' ||\n    stateFilter !== 'All' ||\n    typeFilter !== 'All' ||\n    decadeFilter !== 'All';\n  resetFiltersBtn.hidden = !hasFilters;\n}\n\nfunction renderGutter(): void {\n  const lines = textarea.value.split(/\\r?\\n/);\n  const count = Math.max(1, lines.length);\n  lineCountEl.textContent = `${textarea.value.length === 0 ? 0 : lines.length} ${lines.length === 1 ? 'line' : 'lines'}`;\n\n  const statusByLine = new Map<number, Status>();\n  for (const item of currentBatch.items) {\n    statusByLine.set(item.lineNumber, item.status);\n  }\n\n  editorGutter.textContent = '';\n  for (let i = 1; i <= count; i++) {\n    const row = el('div', 'gutter-line');\n    const st = statusByLine.get(i);\n    if (st === 'Invalid') {\n      row.appendChild(el('span', 'gutter-dot gutter-dot-invalid'));\n    } else if (st === 'Check') {\n      row.appendChild(el('span', 'gutter-dot gutter-dot-check'));\n    }\n    row.appendChild(el('span', 'gutter-num', String(i)));\n    editorGutter.appendChild(row);\n  }\n}\n\nfunction renderSummaryBar(): void {\n  statusTabs.textContent = '';\n  const defs: Array<{ key: FilterKind; label: string; count: number; cls: string }> = [\n    { key: 'All', label: 'All', count: currentBatch.counts.total, cls: '' },\n    { key: 'Valid', label: 'Valid', count: currentBatch.counts.valid, cls: 'status-tab-valid' },\n    { key: 'Check', label: 'Check', count: currentBatch.counts.check, cls: 'status-tab-check' },\n    { key: 'Invalid', label: 'Invalid', count: currentBatch.counts.invalid, cls: 'status-tab-invalid' },\n  ];\n\n  for (const def of defs) {\n    const btn = el('button', `status-tab ${def.cls}`);\n    btn.type = 'button';\n    btn.setAttribute('aria-pressed', String(currentStatusFilter === def.key));\n    btn.appendChild(el('span', undefined, def.label));\n    btn.appendChild(el('span', 'tab-count', String(def.count)));\n    btn.addEventListener('click', () => {\n      currentStatusFilter = def.key;\n      renderSummaryBar();\n      renderTableAndCards();\n    });\n    statusTabs.appendChild(btn);\n  }\n\n  const hasItems = currentBatch.items.length > 0;\n  exportCsvBtn.disabled = !hasItems;\n  printBtn.disabled = !hasItems;\n\n  const selectedCount = currentBatch.items.filter((i) => checkedLines.has(i.lineNumber)).length;\n  const labelNode = exportCsvBtn.lastChild;\n  if (labelNode) {\n    labelNode.textContent = selectedCount > 0 ? `Export CSV (${selectedCount})` : 'Export CSV';\n  }\n}\n\nfunction renderBreakdownStrip(): void {\n  breakdownStrip.textContent = '';\n  if (currentBatch.items.length === 0) {\n    breakdownStrip.hidden = true;\n    return;\n  }\n\n  const stateCounts = new Map<string, number>();\n  const typeCounts = new Map<string, number>();\n  const decadeCounts = new Map<string, number>();\n\n  for (const item of currentBatch.items) {\n    if (item.state !== '—' && item.state !== 'Not encoded in LLPIN') {\n      stateCounts.set(item.state, (stateCounts.get(item.state) ?? 0) + 1);\n    }\n    if (item.type !== '—') {\n      typeCounts.set(item.type, (typeCounts.get(item.type) ?? 0) + 1);\n    }\n    const dec = getDecade(item.year);\n    if (dec) {\n      decadeCounts.set(dec, (decadeCounts.get(dec) ?? 0) + 1);\n    }\n  }\n\n  const addGroup = (\n    title: string,\n    map: Map<string, number>,\n    activeVal: string,\n    onToggle: (val: string) => void,\n  ) => {\n    if (map.size === 0) return;\n    const group = el('div', 'breakdown-group');\n    group.appendChild(el('span', 'breakdown-label', `${title}:`));\n    const entries = Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);\n    for (const [val, cnt] of entries) {\n      const chip = el('button', 'breakdown-chip', `${val} (${cnt})`);\n      chip.type = 'button';\n      chip.setAttribute('aria-pressed', String(activeVal === val));\n      chip.addEventListener('click', () => {\n        onToggle(activeVal === val ? 'All' : val);\n        renderFilterOptions();\n        renderBreakdownStrip();\n        renderTableAndCards();\n      });\n      group.appendChild(chip);\n    }\n    breakdownStrip.appendChild(group);\n  };\n\n  addGroup('State', stateCounts, stateFilter, (v) => (stateFilter = v));\n  addGroup('Type', typeCounts, typeFilter, (v) => (typeFilter = v));\n  addGroup('Decade', decadeCounts, decadeFilter, (v) => (decadeFilter = v));\n\n  breakdownStrip.hidden = breakdownStrip.childElementCount === 0;\n}\n\nfunction renderDetailDrawer(): void {\n  const item =\n    selectedLineNumber !== null\n      ? currentBatch.items.find((i) => i.lineNumber === selectedLineNumber) ?? null\n      : null;\n\n  if (!item) {\n    detailDrawer.hidden = true;\n    detailBackdrop.hidden = true;\n    detailDrawer.textContent = '';\n    return;\n  }\n\n  detailDrawer.hidden = false;\n  detailBackdrop.hidden = false;\n  detailDrawer.textContent = '';\n\n  const header = el('div', 'drawer-header');\n  header.appendChild(el('span', 'drawer-title', formatId(item.normalized)));\n  const closeBtn = el('button', 'btn btn-icon');\n  closeBtn.type = 'button';\n  closeBtn.setAttribute('aria-label', 'Close detail drawer');\n  closeBtn.appendChild(svgIcon('M4 4l8 8M12 4l-8 8'));\n  closeBtn.addEventListener('click', () => {\n    selectedLineNumber = null;\n    renderDetailDrawer();\n    renderTableAndCards();\n  });\n  header.appendChild(closeBtn);\n  detailDrawer.appendChild(header);\n\n  const body = el('div', 'drawer-body');\n\n  // Status + Line\n  const statusRow = el('div');\n  statusRow.style.display = 'flex';\n  statusRow.style.alignItems = 'center';\n  statusRow.style.justifyContent = 'space-between';\n  statusRow.appendChild(createStatusPill(item.status));\n  statusRow.appendChild(el('span', 'line-count', `Line ${item.lineNumber}`));\n  body.appendChild(statusRow);\n\n  // Segments\n  if (item.segments.length > 0) {\n    const segSec = el('div');\n    segSec.appendChild(el('h3', 'drawer-section-title', 'Segments'));\n    const segGrid = el('div', 'segments-grid');\n    for (const seg of item.segments) {\n      const box = el('div', `segment-box seg-${seg.status}`);\n      box.appendChild(el('span', 'segment-label', seg.label));\n      box.appendChild(el('span', 'segment-value', seg.value));\n      segGrid.appendChild(box);\n    }\n    segSec.appendChild(segGrid);\n    body.appendChild(segSec);\n  }\n\n  // Fields with plain-English meanings\n  const fieldsSec = el('div');\n  fieldsSec.appendChild(el('h3', 'drawer-section-title', 'Decoded fields'));\n  const fTable = el('table', 'fields-table');\n  const fBody = el('tbody');\n  const fieldRows: Array<[string, string, string]> = [\n    ['Kind', item.kind, getKindMeaning(item.kind)],\n    ['Listing', item.listing, getListingMeaning(item.listing)],\n    ['State', item.state, item.kind === 'Company' ? 'MCA Registrar of Companies jurisdiction' : ''],\n    ['Year', item.year, item.kind === 'Company' ? 'Year of incorporation' : ''],\n    ['Type', item.type, item.kind === 'Company' ? 'Entity classification under Companies Act' : ''],\n  ];\n  for (const [k, v, meaning] of fieldRows) {\n    const tr = el('tr');\n    tr.appendChild(el('th', undefined, k));\n    const td = el('td');\n    td.appendChild(el('span', undefined, v));\n    if (meaning) td.appendChild(el('span', 'field-meaning', meaning));\n    tr.appendChild(td);\n    fBody.appendChild(tr);\n  }\n  fTable.appendChild(fBody);\n  fieldsSec.appendChild(fTable);\n  body.appendChild(fieldsSec);\n\n  // Errors & Exact Positions\n  if (item.errors.length > 0) {\n    const errSec = el('div');\n    errSec.appendChild(el('h3', 'drawer-section-title', 'Issues & character positions'));\n\n    if (item.normalized.length > 0) {\n      const charPrev = el('div', 'char-preview');\n      const badIndices = new Set<number>();\n      for (const err of item.errors) {\n        for (let i = err.start; i < err.end; i++) badIndices.add(i);\n      }\n      for (let i = 0; i < item.normalized.length; i++) {\n        charPrev.appendChild(\n          el('span', badIndices.has(i) ? 'char-bad' : undefined, item.normalized[i]),\n        );\n      }\n      errSec.appendChild(charPrev);\n    }\n\n    const list = el('ul', 'error-list');\n    for (const err of item.errors) {\n      const li = el('li');\n      const posLabel =\n        err.start === err.end ? `Pos ${err.start + 1}` : `Pos ${err.start + 1}–${err.end}`;\n      li.appendChild(el('span', 'error-pos', posLabel));\n      li.appendChild(el('span', undefined, err.message));\n      if (err.suggestion) {\n        li.appendChild(el('span', 'suggestion-line', `Suggestion: ${err.suggestion}`));\n      }\n      list.appendChild(li);\n    }\n    errSec.appendChild(list);\n    body.appendChild(errSec);\n  }\n\n  // Notes / Original raw\n  if (item.notes.length > 0 || item.raw !== item.normalized) {\n    const rawSec = el('div');\n    rawSec.appendChild(el('h3', 'drawer-section-title', 'Input normalization'));\n    if (item.notes.length > 0) {\n      rawSec.appendChild(el('div', 'field-meaning', `Cleaned: ${item.notes.join(' · ')}`));\n    }\n    if (item.raw !== item.normalized) {\n      rawSec.appendChild(el('div', 'field-meaning mono', `Original: ${item.raw}`));\n    }\n    body.appendChild(rawSec);\n  }\n\n  // Actions: Apply suggestion, Copy summary, MCA link\n  const actions = el('div', 'drawer-actions');\n  const fix = getSuggestedFix(item);\n  if (fix) {\n    const applyBtn = el('button', 'btn btn-primary', fix.label);\n    applyBtn.type = 'button';\n    applyBtn.addEventListener('click', () => {\n      pushUndoState(textarea.value);\n      const lines = textarea.value.split(/\\r?\\n/);\n      if (item.lineNumber - 1 >= 0 && item.lineNumber - 1 < lines.length) {\n        lines[item.lineNumber - 1] = fix.fixed;\n        textarea.value = lines.join('\\n');\n        runCheck();\n      }\n    });\n    actions.appendChild(applyBtn);\n  }\n\n  const copySummaryBtn = el('button', 'btn', 'Copy summary');\n  copySummaryBtn.type = 'button';\n  copySummaryBtn.addEventListener('click', async () => {\n    try {\n      await navigator.clipboard.writeText(buildItemSummaryText(item));\n      copySummaryBtn.textContent = 'Copied';\n      window.setTimeout(() => {\n        copySummaryBtn.textContent = 'Copy summary';\n      }, 1500);\n    } catch {\n      // Clipboard unavailable\n    }\n  });\n  actions.appendChild(copySummaryBtn);\n\n  const mcaLink = el('a', 'btn', 'Verify on MCA');\n  mcaLink.href = 'https://www.mca.gov.in';\n  mcaLink.target = '_blank';\n  mcaLink.rel = 'noopener noreferrer';\n  mcaLink.appendChild(svgIcon('M9 3h4v4M13 3l-6 6M11 9v4H3V5h4'));\n  actions.appendChild(mcaLink);\n\n  body.appendChild(actions);\n  detailDrawer.appendChild(body);\n}\n\nfunction createEmptyState(): HTMLElement {\n  const wrap = el('div', 'empty-state');\n  wrap.appendChild(el('h2', undefined, 'No identifiers loaded'));\n  wrap.appendChild(\n    el(\n      'p',\n      undefined,\n      'Paste a client list on the left, upload a .txt or .csv file, or load a sample batch.',\n    ),\n  );\n\n  const actions = el('div', 'empty-actions');\n  const pBtn = el('button', 'btn btn-primary', 'Paste list');\n  pBtn.type = 'button';\n  pBtn.addEventListener('click', () => pasteBtn.click());\n\n  const uBtn = el('button', 'btn', 'Upload .txt / .csv');\n  uBtn.type = 'button';\n  uBtn.addEventListener('click', () => fileInput.click());\n\n  const sBtn = el('button', 'btn', 'Try sample');\n  sBtn.type = 'button';\n  sBtn.addEventListener('click', () => sampleBtn.click());\n\n  actions.appendChild(pBtn);\n  actions.appendChild(uBtn);\n  actions.appendChild(sBtn);\n  wrap.appendChild(actions);\n\n  const ex = el('div', 'annotated-example');\n  const code = el('div', 'annotated-code');\n  for (const part of ['L', '17110', 'MH', '1973', 'PLC', '019786']) {\n    code.appendChild(el('span', 'annotated-part', part));\n  }\n  ex.appendChild(code);\n\n  const legend = el('div', 'annotated-legend');\n  const parts: Array<[string, string]> = [\n    ['1', 'Listing (L/U)'],\n    ['2–6', 'NIC code'],\n    ['7–8', 'State / UT'],\n    ['9–12', 'Year'],\n    ['13–15', 'Company type'],\n    ['16–21', 'Serial number'],\n  ];\n  for (const [pos, desc] of parts) {\n    const item = el('div');\n    item.appendChild(el('strong', undefined, `${pos} `));\n    item.appendChild(el('span', undefined, desc));\n    legend.appendChild(item);\n  }\n  ex.appendChild(legend);\n  wrap.appendChild(ex);\n  return wrap;\n}\n\nfunction renderTableAndCards(): void {\n  tableScroll.textContent = '';\n\n  if (currentBatch.items.length === 0) {\n    tableScroll.appendChild(createEmptyState());\n    return;\n  }\n\n  const items = getFilteredAndSortedItems();\n  if (items.length === 0) {\n    const empty = el('div', 'empty-state');\n    empty.appendChild(el('p', undefined, 'No identifiers match the current filters.'));\n    tableScroll.appendChild(empty);\n    return;\n  }\n\n  // Desktop Table\n  const tableWrap = el('div', 'desktop-table-wrap');\n  const table = el('table', 'results-table');\n  const thead = el('thead');\n  const headRow = el('tr');\n\n  const checkTh = el('th', 'col-checkbox');\n  const allCb = el('input');\n  allCb.type = 'checkbox';\n  allCb.setAttribute('aria-label', 'Select all visible rows');\n  allCb.checked = items.length > 0 && items.every((i) => checkedLines.has(i.lineNumber));\n  allCb.addEventListener('change', () => {\n    for (const item of items) {\n      if (allCb.checked) checkedLines.add(item.lineNumber);\n      else checkedLines.delete(item.lineNumber);\n    }\n    renderSummaryBar();\n    renderTableAndCards();\n  });\n  checkTh.appendChild(allCb);\n  headRow.appendChild(checkTh);\n\n  const cols: Array<{ key: SortKey; label: string }> = [\n    { key: 'lineNumber', label: 'Line' },\n    { key: 'normalized', label: 'Identifier' },\n    { key: 'status', label: 'Status' },\n    { key: 'kind', label: 'Kind' },\n    { key: 'listing', label: 'Listing' },\n    { key: 'state', label: 'State' },\n    { key: 'year', label: 'Year' },\n    { key: 'type', label: 'Type' },\n  ];\n\n  for (const col of cols) {\n    const th = el('th');\n    const btn = el('button', 'sort-btn', col.label);\n    btn.type = 'button';\n    if (sortKey === col.key) {\n      btn.appendChild(svgIcon(sortAsc ? 'M4 10l4-4 4 4' : 'M4 6l4 4 4-4'));\n    }\n    btn.addEventListener('click', () => {\n      if (sortKey === col.key) sortAsc = !sortAsc;\n      else {\n        sortKey = col.key;\n        sortAsc = true;\n      }\n      renderTableAndCards();\n    });\n    th.appendChild(btn);\n    headRow.appendChild(th);\n  }\n  thead.appendChild(headRow);\n  table.appendChild(thead);\n\n  const tbody = el('tbody');\n  for (const item of items) {\n    const tr = el('tr', `result-row${selectedLineNumber === item.lineNumber ? ' active-row' : ''}`);\n    tr.tabIndex = 0;\n    tr.dataset.line = String(item.lineNumber);\n\n    const cbTd = el('td', 'col-checkbox');\n    const cb = el('input');\n    cb.type = 'checkbox';\n    cb.setAttribute('aria-label', `Select line ${item.lineNumber}`);\n    cb.checked = checkedLines.has(item.lineNumber);\n    cb.addEventListener('click', (e) => e.stopPropagation());\n    cb.addEventListener('change', () => {\n      if (cb.checked) checkedLines.add(item.lineNumber);\n      else checkedLines.delete(item.lineNumber);\n      renderSummaryBar();\n    });\n    cbTd.appendChild(cb);\n    tr.appendChild(cbTd);\n\n    tr.appendChild(el('td', 'mono', String(item.lineNumber)));\n\n    const idTd = el('td');\n    const idCell = el('div', 'id-cell');\n    idCell.appendChild(el('span', 'id-text', formatId(item.normalized)));\n    const copyBtn = el('button', 'btn btn-icon col-copy');\n    copyBtn.type = 'button';\n    copyBtn.setAttribute('aria-label', `Copy ${item.normalized}`);\n    copyBtn.appendChild(svgIcon('M5 5h7v8H5V5ZM3 3h7v2H3V3Z'));\n    copyBtn.addEventListener('click', async (e) => {\n      e.stopPropagation();\n      try {\n        await navigator.clipboard.writeText(item.normalized);\n        copyBtn.textContent = '';\n        copyBtn.appendChild(svgIcon('M3.5 8.5L6.5 11.5L12.5 4.5'));\n        window.setTimeout(() => {\n          copyBtn.textContent = '';\n          copyBtn.appendChild(svgIcon('M5 5h7v8H5V5ZM3 3h7v2H3V3Z'));\n        }, 1200);\n      } catch {\n        // Clipboard unavailable\n      }\n    });\n    idCell.appendChild(copyBtn);\n    idTd.appendChild(idCell);\n    tr.appendChild(idTd);\n\n    const statusTd = el('td');\n    statusTd.appendChild(createStatusPill(item.status));\n    tr.appendChild(statusTd);\n\n    tr.appendChild(el('td', undefined, item.kind));\n    tr.appendChild(el('td', undefined, item.listing));\n    tr.appendChild(el('td', undefined, item.state));\n    tr.appendChild(el('td', 'mono', item.year));\n    tr.appendChild(el('td', undefined, item.type));\n\n    tr.addEventListener('click', () => {\n      selectedLineNumber = item.lineNumber;\n      renderDetailDrawer();\n      renderTableAndCards();\n    });\n    tr.addEventListener('keydown', (e) => {\n      if (e.key === 'Enter' || e.key === ' ') {\n        e.preventDefault();\n        selectedLineNumber = item.lineNumber;\n        renderDetailDrawer();\n        renderTableAndCards();\n      }\n    });\n\n    tbody.appendChild(tr);\n  }\n  table.appendChild(tbody);\n  tableWrap.appendChild(table);\n  tableScroll.appendChild(tableWrap);\n\n  // Mobile Cards\n  const cardsWrap = el('div', 'mobile-cards');\n  for (const item of items) {\n    const card = el(\n      'article',\n      `mobile-card${selectedLineNumber === item.lineNumber ? ' active-row' : ''}`,\n    );\n    const top = el('div', 'mobile-card-top');\n    const left = el('div');\n    left.appendChild(el('span', 'meta-label', `Line ${item.lineNumber}`));\n    left.appendChild(el('span', 'id-text', formatId(item.normalized)));\n    top.appendChild(left);\n    top.appendChild(createStatusPill(item.status));\n    card.appendChild(top);\n\n    const meta = el('div', 'mobile-card-meta');\n    for (const [label, val] of [\n      ['Kind', item.kind],\n      ['State', item.state],\n      ['Year', item.year],\n      ['Type', item.type],\n    ]) {\n      const cell = el('div');\n      cell.appendChild(el('span', 'meta-label', label));\n      cell.appendChild(el('span', undefined, val));\n      meta.appendChild(cell);\n    }\n    card.appendChild(meta);\n\n    const actions = el('div', 'mobile-card-actions');\n    const inspectBtn = el('button', 'btn', 'Details');\n    inspectBtn.type = 'button';\n    inspectBtn.addEventListener('click', () => {\n      selectedLineNumber = item.lineNumber;\n      renderDetailDrawer();\n      renderTableAndCards();\n    });\n    const mCopyBtn = el('button', 'btn', 'Copy');\n    mCopyBtn.type = 'button';\n    mCopyBtn.addEventListener('click', async () => {\n      try {\n        await navigator.clipboard.writeText(item.normalized);\n        mCopyBtn.textContent = 'Copied';\n        window.setTimeout(() => (mCopyBtn.textContent = 'Copy'), 1200);\n      } catch {\n        // Clipboard unavailable\n      }\n    });\n    actions.appendChild(inspectBtn);\n    actions.appendChild(mCopyBtn);\n    card.appendChild(actions);\n    cardsWrap.appendChild(card);\n  }\n  tableScroll.appendChild(cardsWrap);\n}\n\nfunction updateMobileView(view: MobileView): void {\n  activeMobileView = view;\n  mobileInputTab.setAttribute('aria-selected', String(view === 'input'));\n  mobileResultsTab.setAttribute('aria-selected', String(view === 'results'));\n  inputPanel.classList.toggle('panel-hidden-mobile', view !== 'input');\n  resultsPanel.classList.toggle('panel-hidden-mobile', view !== 'results');\n}\n\nfunction switchMainTab(tab: MainTab): void {\n  activeMainTab = tab;\n  checkTabBtn.setAttribute('aria-selected', String(tab === 'check'));\n  refTabBtn.setAttribute('aria-selected', String(tab === 'reference'));\n  workspace.hidden = tab !== 'check';\n  mobileViewTabs.hidden = tab !== 'check';\n  refView.hidden = tab !== 'reference';\n  if (tab === 'reference' && refView.childElementCount === 0) {\n    renderCodeReference();\n  }\n}\n\nfunction runCheck(): void {\n  currentBatch = parseInput(textarea.value);\n  if (currentBatch.capped) {\n    capBanner.hidden = false;\n    capBanner.textContent = `Capped at 2,000 non-blank lines (${currentBatch.omittedCount} omitted).`;\n  } else {\n    capBanner.hidden = true;\n  }\n\n  const validLines = new Set(currentBatch.items.map((i) => i.lineNumber));\n  for (const ln of Array.from(checkedLines)) {\n    if (!validLines.has(ln)) checkedLines.delete(ln);\n  }\n  if (selectedLineNumber !== null && !validLines.has(selectedLineNumber)) {\n    selectedLineNumber = null;\n  }\n\n  renderGutter();\n  renderFilterOptions();\n  renderSummaryBar();\n  renderBreakdownStrip();\n  renderTableAndCards();\n  renderDetailDrawer();\n}\n\n// Event Listeners\nlet debounceTimer: number | undefined;\ntextarea.addEventListener('input', () => {\n  renderGutter();\n  window.clearTimeout(debounceTimer);\n  debounceTimer = window.setTimeout(runCheck, 180);\n});\n\ntextarea.addEventListener('scroll', () => {\n  editorGutter.scrollTop = textarea.scrollTop;\n});\n\npasteBtn.addEventListener('click', async () => {\n  try {\n    const text = await navigator.clipboard.readText();\n    if (text) {\n      pushUndoState(textarea.value);\n      textarea.value = text;\n      runCheck();\n      if (window.innerWidth < 768) updateMobileView('results');\n    }\n  } catch {\n    textarea.focus();\n  }\n});\n\nuploadBtn.addEventListener('click', () => fileInput.click());\n\nasync function handleFile(file: File): Promise<void> {\n  const raw = await file.text();\n  const content = extractIdentifiersFromFile(raw, file.name);\n  pushUndoState(textarea.value);\n  textarea.value = content;\n  runCheck();\n  if (window.innerWidth < 768) updateMobileView('results');\n}\n\nfileInput.addEventListener('change', () => {\n  const file = fileInput.files?.[0];\n  if (file) void handleFile(file);\n  fileInput.value = '';\n});\n\ninputPanel.addEventListener('dragover', (e) => {\n  e.preventDefault();\n  inputPanel.classList.add('drag-over');\n});\n\ninputPanel.addEventListener('dragleave', () => {\n  inputPanel.classList.remove('drag-over');\n});\n\ninputPanel.addEventListener('drop', (e) => {\n  e.preventDefault();\n  inputPanel.classList.remove('drag-over');\n  const file = e.dataTransfer?.files?.[0];\n  if (file) void handleFile(file);\n});\n\nsampleBtn.addEventListener('click', () => {\n  pushUndoState(textarea.value);\n  textarea.value = EXAMPLE_INPUT;\n  runCheck();\n  if (window.innerWidth < 768) updateMobileView('results');\n});\n\nclearBtn.addEventListener('click', () => {\n  if (textarea.value === '') return;\n  pushUndoState(textarea.value);\n  textarea.value = '';\n  currentStatusFilter = 'All';\n  searchQuery = '';\n  searchInput.value = '';\n  kindFilter = 'All';\n  listingFilter = 'All';\n  stateFilter = 'All';\n  typeFilter = 'All';\n  decadeFilter = 'All';\n  checkedLines.clear();\n  selectedLineNumber = null;\n  runCheck();\n  textarea.focus();\n});\n\nundoBtn.addEventListener('click', () => {\n  const prev = undoStack.pop();\n  undoBtn.disabled = undoStack.length === 0;\n  if (prev !== undefined) {\n    textarea.value = prev;\n    runCheck();\n  }\n});\n\nsearchInput.addEventListener('input', () => {\n  searchQuery = searchInput.value;\n  renderFilterOptions();\n  renderTableAndCards();\n});\n\nkindSelect.addEventListener('change', () => {\n  kindFilter = kindSelect.value;\n  renderFilterOptions();\n  renderTableAndCards();\n});\n\nlistingSelect.addEventListener('change', () => {\n  listingFilter = listingSelect.value;\n  renderFilterOptions();\n  renderTableAndCards();\n});\n\nstateSelect.addEventListener('change', () => {\n  stateFilter = stateSelect.value;\n  renderFilterOptions();\n  renderTableAndCards();\n});\n\ntypeSelect.addEventListener('change', () => {\n  typeFilter = typeSelect.value;\n  renderFilterOptions();\n  renderTableAndCards();\n});\n\nresetFiltersBtn.addEventListener('click', () => {\n  searchQuery = '';\n  searchInput.value = '';\n  kindFilter = 'All';\n  listingFilter = 'All';\n  stateFilter = 'All';\n  typeFilter = 'All';\n  decadeFilter = 'All';\n  renderFilterOptions();\n  renderBreakdownStrip();\n  renderTableAndCards();\n});\n\nmobileFilterToggle.addEventListener('click', () => {\n  const open = filterControls.classList.toggle('open');\n  mobileFilterToggle.setAttribute('aria-expanded', String(open));\n});\n\nexportCsvBtn.addEventListener('click', () => {\n  const selected = currentBatch.items.filter((i) => checkedLines.has(i.lineNumber));\n  const toExport = selected.length > 0 ? selected : getFilteredAndSortedItems();\n  if (toExport.length === 0) return;\n  const csv = buildCsv(toExport);\n  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });\n  const url = URL.createObjectURL(blob);\n  const a = document.createElement('a');\n  a.href = url;\n  a.download = 'siglum-report.csv';\n  document.body.appendChild(a);\n  a.click();\n  a.remove();\n  URL.revokeObjectURL(url);\n});\n\nprintBtn.addEventListener('click', () => {\n  const now = new Date().toLocaleString();\n  const c = currentBatch.counts;\n  printMeta.textContent = `Generated ${now} · Total: ${c.total} · Valid: ${c.valid} · Check: ${c.check} · Invalid: ${c.invalid}`;\n  window.print();\n});\n\ndetailBackdrop.addEventListener('click', () => {\n  selectedLineNumber = null;\n  renderDetailDrawer();\n  renderTableAndCards();\n});\n\ncheckTabBtn.addEventListener('click', () => switchMainTab('check'));\nrefTabBtn.addEventListener('click', () => switchMainTab('reference'));\nmobileInputTab.addEventListener('click', () => updateMobileView('input'));\nmobileResultsTab.addEventListener('click', () => updateMobileView('results'));\n\n// Keyboard shortcuts: / search, up/down move rows, Enter opens, Esc closes\ndocument.addEventListener('keydown', (e) => {\n  if (activeMainTab !== 'check') return;\n  const activeTag = document.activeElement?.tagName;\n  const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';\n\n  if (e.key === '/' && !isTyping) {\n    e.preventDefault();\n    searchInput.focus();\n    return;\n  }\n\n  if (e.key === 'Escape') {\n    if (selectedLineNumber !== null) {\n      selectedLineNumber = null;\n      renderDetailDrawer();\n      renderTableAndCards();\n    } else if (document.activeElement === searchInput) {\n      searchInput.blur();\n    }\n    return;\n  }\n\n  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !isTyping) {\n    const items = getFilteredAndSortedItems();\n    if (items.length === 0) return;\n    e.preventDefault();\n    const idx = items.findIndex((i) => i.lineNumber === selectedLineNumber);\n    const nextIdx =\n      e.key === 'ArrowDown'\n        ? idx < 0\n          ? 0\n          : Math.min(items.length - 1, idx + 1)\n        : idx < 0\n          ? 0\n          : Math.max(0, idx - 1);\n    selectedLineNumber = items[nextIdx].lineNumber;\n    renderTableAndCards();\n    const row = tableScroll.querySelector<HTMLElement>(`tr[data-line=\"${selectedLineNumber}\"]`);\n    row?.focus();\n    row?.scrollIntoView({ block: 'nearest' });\n  }\n});\n\nupdateMobileView(activeMobileView);\nrunCheck();\n",
      "Overwrite": true,
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\src\\ui.ts"
    }
  }
]
~~~~

## MODEL GENERIC

Created At: 2026-12-27T10:02:18+05:30
Completed At: 2026-12-27T10:03:35+05:30
Made 1 replacement in c:\Users\Parthivi Jain\Desktop\Projects\Siglum\index.html starting at line 5 (+2/-2 lines).

## MODEL GENERIC

Created At: 2026-12-27T10:02:45+05:30
Completed At: 2026-12-27T10:03:36+05:30
Created file.

## MODEL GENERIC

Created At: 2026-12-27T10:03:35+05:30
Completed At: 2026-12-27T10:03:36+05:30
Created file.

## MODEL PLANNER_RESPONSE

Done

## USER_EXPLICIT USER_INPUT

<USER_REQUEST>
Visual polish pass on Siglum. Keep layout, features and logic. Edit src/style.css; touch index.html
and src/ui.ts only to add classes, icons or wrappers. No libraries or images, run nothing, no browser,
no explanation. Reply "Done".

PALETTE: top bar deep ink-green #0B2B26 with white text; app background #F3F1EC; panels #FFFFFF;
text #16181D; accent #0F766E; warm highlight #C8912E used sparingly (active tab, logo).
Segment colours, identical everywhere: listing indigo #4F46E5, industry teal #0F766E, state amber
#B45309, year violet #7C3AED, type rose #BE123C, number slate #475569, each with an 8% tint.

DEPTH: 3 levels: background, panels (1px border + soft shadow), drawer/menus (stronger shadow).
10px radius on panels, 6px on controls.

TYPE: Manrope for headings, Inter for UI, JetBrains Mono for identifiers. Scale 12/13/14/18/24.
Small uppercase letter-spaced panel and column labels.

COMPONENTS:
- Top bar: designed SVG logo mark + "Siglum", pill-style tabs, lock icon on the privacy note.
- Panels: header strip with icon, title and actions.
- Editor: tinted line-number gutter, current-line highlight, footer with line and error counts.
- Buttons: one solid primary, the rest outlined or ghost, with hover, pressed and disabled states.
- Filter tabs: segmented control with coloured count badges, plus a thin proportion bar showing
  valid/check/invalid.
- Table: tinted header, 48px rows, 3px status stripe on the left, identifier shown with the segment
  colours, soft badges for type and listing, row actions appear on hover or focus.
- Drawer: coloured status header, large segmented identifier with a legend, fields in a two-column
  grid with icons, errors as callout cards.
- Breakdown strip: small horizontal CSS bar charts.
- Empty state: larger inline SVG illustration of a document and a magnifier, three action cards,
  colour-coded example CIN.

MOTION: 150ms hover, drawer slide, row fade-in; off for reduced motion.
MOBILE: same styling, no horizontal scroll at 360px, 44px targets.
Keep text contrast at least 4.5:1 and status never by colour alone.
</USER_REQUEST>
<ADDITIONAL_METADATA>
The current local time is: 2026-12-27T10:11:27+05:30.
</ADDITIONAL_METADATA>

## MODEL PLANNER_RESPONSE

**Thinking**

~~~~
Initial assumption requires extensive DOM refactoring across multiple source files. Realizing constraints strictly limit layout modifications to `src/style.css` alongside minimal class insertions in markup and logic files. Shifting strategy to achieve the deep ink-green palette and high-contrast typography entirely through targeted style rules without altering core architecture.

Palette specifications require distinct segment colors paired with uniform 8% background tints for identifiers across tables, drawers, and legends. Establishing a three-tier depth hierarchy via subtle borders and shadows enforces visual separation on the warm background. Integrating specific typography imports and geometric radius rules aligns component styling with the high-contrast aesthetic.

Panel layouts demand structured header strips alongside editors featuring tracked line-number gutters and distinct error counts. Filter tabs require proportional summary bars while table designs incorporate left status stripes and hover-reveal actions. Drawer components necessitate tinted status headers paired with two-column field grids.


~~~~

**Tool calls**

~~~~
[
  {
    "name": "edit_file",
    "args": {
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\index.html",
      "Replacement": "    <link\n      href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@600;700&display=swap\"\n      rel=\"stylesheet\"\n    />",
      "Target": "    <link\n      href=\"https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap\"\n      rel=\"stylesheet\"\n    />"
    }
  },
  {
    "name": "write_file",
    "args": {
      "Content": ":root {\n  --bg: #f3f1ec;\n  --surface: #ffffff;\n  --surface-alt: #f8f7f3;\n  --surface-hover: #f1efe8;\n  --ink: #16181d;\n  --muted: #525866;\n  --border: #dfdcd3;\n  --border-strong: #c8c3b8;\n  --topbar-bg: #0b2b26;\n  --topbar-ink: #ffffff;\n  --accent: #0f766e;\n  --accent-hover: #0d625b;\n  --accent-soft: rgba(15, 118, 110, 0.1);\n  --warm: #c8912e;\n  --warm-soft: rgba(200, 145, 46, 0.16);\n\n  /* Status */\n  --valid: #146c43;\n  --valid-soft: #eaf5ef;\n  --check: #8a5a00;\n  --check-soft: #fcf4e3;\n  --invalid: #b42318;\n  --invalid-soft: #fdebeb;\n\n  /* Segment colours (identical everywhere) */\n  --seg-listing: #4f46e5;\n  --seg-listing-bg: rgba(79, 70, 229, 0.08);\n  --seg-nic: #0f766e;\n  --seg-nic-bg: rgba(15, 118, 110, 0.08);\n  --seg-state: #b45309;\n  --seg-state-bg: rgba(180, 83, 9, 0.08);\n  --seg-year: #7c3aed;\n  --seg-year-bg: rgba(124, 58, 237, 0.08);\n  --seg-type: #be123c;\n  --seg-type-bg: rgba(190, 18, 60, 0.08);\n  --seg-serial: #475569;\n  --seg-serial-bg: rgba(71, 85, 105, 0.08);\n\n  /* Depth */\n  --shadow-panel: 0 1px 2px rgba(22, 24, 29, 0.04), 0 4px 12px rgba(22, 24, 29, 0.03);\n  --shadow-elevated: 0 8px 28px rgba(22, 24, 29, 0.12), 0 2px 8px rgba(22, 24, 29, 0.06);\n\n  --radius-panel: 10px;\n  --radius-control: 6px;\n  --font-heading: 'Manrope', 'Inter', system-ui, sans-serif;\n  --font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n}\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\nhtml,\nbody {\n  margin: 0;\n  padding: 0;\n  height: 100%;\n  background-color: var(--bg);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 14px;\n  line-height: 1.45;\n  -webkit-font-smoothing: antialiased;\n  overflow-x: hidden;\n}\n\n:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n\n[hidden] {\n  display: none !important;\n}\n\n.app-shell {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n}\n\n@media (min-width: 768px) {\n  .app-shell {\n    height: 100vh;\n    overflow: hidden;\n  }\n}\n\n/* Top Bar (56px, #0B2B26) */\n.topbar {\n  height: 56px;\n  flex-shrink: 0;\n  background-color: var(--topbar-bg);\n  color: var(--topbar-ink);\n  padding: 0 12px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n@media (min-width: 768px) {\n  .topbar {\n    padding: 0 20px;\n  }\n}\n\n.topbar-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  min-width: 0;\n}\n\n.brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  font-family: var(--font-heading);\n  font-weight: 700;\n  font-size: 18px;\n  color: var(--topbar-ink);\n  letter-spacing: -0.02em;\n  flex-shrink: 0;\n}\n\n.brand-logo {\n  width: 28px;\n  height: 28px;\n  flex-shrink: 0;\n}\n\n.nav-tabs {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.nav-tab {\n  min-height: 44px;\n  padding: 0 14px;\n  border: 1px solid transparent;\n  border-radius: 999px;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.8);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;\n}\n\n@media (min-width: 768px) {\n  .nav-tab {\n    min-height: 32px;\n  }\n}\n\n.nav-tab:hover {\n  color: #ffffff;\n  background-color: rgba(255, 255, 255, 0.1);\n}\n\n.nav-tab[aria-selected='true'] {\n  color: #ffffff;\n  background-color: rgba(200, 145, 46, 0.24);\n  border-color: var(--warm);\n  font-weight: 600;\n}\n\n.topbar :focus-visible {\n  outline-color: var(--warm);\n}\n\n.privacy-note {\n  display: none;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.86);\n  white-space: nowrap;\n}\n\n@media (min-width: 900px) {\n  .privacy-note {\n    display: inline-flex;\n  }\n}\n\n.privacy-note svg {\n  width: 14px;\n  height: 14px;\n  color: var(--warm);\n}\n\n/* Mobile Workspace Switcher (<768px) */\n.mobile-view-tabs {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  background-color: var(--surface);\n  border-bottom: 1px solid var(--border);\n}\n\n@media (min-width: 768px) {\n  .mobile-view-tabs {\n    display: none;\n  }\n}\n\n.mobile-view-tab {\n  min-height: 44px;\n  border: none;\n  border-bottom: 2px solid transparent;\n  background: transparent;\n  color: var(--muted);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.mobile-view-tab[aria-selected='true'] {\n  color: var(--accent);\n  border-bottom-color: var(--accent);\n  background-color: var(--surface-alt);\n}\n\n/* Workspace Split */\n.workspace {\n  flex: 1;\n  min-height: 0;\n  padding: 10px;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 12px;\n}\n\n@media (min-width: 768px) {\n  .workspace {\n    padding: 12px;\n    grid-template-columns: 340px minmax(0, 1fr);\n  }\n}\n\n.panel-hidden-mobile {\n  display: none;\n}\n\n@media (min-width: 768px) {\n  .panel-hidden-mobile {\n    display: flex;\n  }\n}\n\n/* Shared Buttons & Inputs */\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 44px;\n  padding: 0 12px;\n  border-radius: var(--radius-control);\n  border: 1px solid var(--border);\n  background-color: var(--surface);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 150ms ease, border-color 150ms ease, transform 150ms ease, opacity 150ms ease;\n}\n\n@media (min-width: 768px) {\n  .btn {\n    min-height: 32px;\n    padding: 0 10px;\n  }\n}\n\n.btn:hover:not(:disabled) {\n  background-color: var(--surface-hover);\n  border-color: var(--border-strong);\n}\n\n.btn:active:not(:disabled) {\n  transform: translateY(1px);\n}\n\n.btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n.btn-primary {\n  background-color: var(--accent);\n  border-color: var(--accent);\n  color: #ffffff;\n}\n\n.btn-primary:hover:not(:disabled) {\n  background-color: var(--accent-hover);\n  border-color: var(--accent-hover);\n}\n\n.btn-ghost {\n  background-color: transparent;\n  border-color: transparent;\n  color: var(--muted);\n}\n\n.btn-ghost:hover:not(:disabled) {\n  background-color: var(--surface-hover);\n  border-color: transparent;\n  color: var(--ink);\n}\n\n.btn-icon {\n  min-width: 44px;\n  min-height: 44px;\n  padding: 0 8px;\n}\n\n@media (min-width: 768px) {\n  .btn-icon {\n    min-width: 28px;\n    min-height: 28px;\n    padding: 0 6px;\n  }\n}\n\n.btn svg,\n.btn-icon svg {\n  width: 14px;\n  height: 14px;\n  flex-shrink: 0;\n}\n\n.input-control,\n.select-control {\n  min-height: 44px;\n  padding: 0 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-control);\n  background-color: var(--surface);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 13px;\n}\n\n@media (min-width: 768px) {\n  .input-control,\n  .select-control {\n    min-height: 32px;\n  }\n}\n\n/* Panels (Level 1) */\n.input-panel,\n.results-panel {\n  background-color: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius-panel);\n  box-shadow: var(--shadow-panel);\n  overflow: hidden;\n}\n\n/* Input Panel (Left 340px) */\n.input-panel {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n}\n\n.input-panel.drag-over {\n  outline: 2px dashed var(--accent);\n  outline-offset: -4px;\n  background-color: var(--accent-soft);\n}\n\n.panel-header {\n  padding: 10px 12px;\n  border-bottom: 1px solid var(--border);\n  background-color: var(--surface-alt);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.panel-title-group {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.panel-title-group svg {\n  width: 15px;\n  height: 15px;\n  color: var(--accent);\n}\n\n.panel-title {\n  font-family: var(--font-heading);\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--muted);\n}\n\n.line-count {\n  font-family: var(--font-mono);\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.input-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding: 8px 12px;\n  border-bottom: 1px solid var(--border);\n  background-color: var(--surface);\n}\n\n.editor-wrap {\n  flex: 1;\n  min-height: 300px;\n  display: flex;\n  position: relative;\n  overflow: hidden;\n  background-color: var(--surface);\n}\n\n.editor-gutter {\n  width: 48px;\n  flex-shrink: 0;\n  overflow: hidden;\n  padding: 10px 0;\n  background-color: var(--surface-alt);\n  border-right: 1px solid var(--border);\n  user-select: none;\n  font-family: var(--font-mono);\n  font-size: 12px;\n  line-height: 22px;\n  color: var(--muted);\n}\n\n.gutter-line {\n  height: 22px;\n  padding: 0 7px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 4px;\n  border-left: 2px solid transparent;\n}\n\n.gutter-line.current-line {\n  background-color: var(--accent-soft);\n  border-left-color: var(--accent);\n  color: var(--ink);\n  font-weight: 600;\n}\n\n.gutter-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n\n.gutter-dot-invalid {\n  background-color: var(--invalid);\n}\n\n.gutter-dot-check {\n  background-color: var(--check);\n}\n\n.gutter-num {\n  margin-left: auto;\n}\n\n.editor-textarea {\n  flex: 1;\n  min-width: 0;\n  width: 100%;\n  border: none;\n  padding: 10px 12px;\n  margin: 0;\n  resize: none;\n  background-color: transparent;\n  color: var(--ink);\n  font-family: var(--font-mono);\n  font-size: 13px;\n  line-height: 22px;\n  white-space: pre;\n  overflow: auto;\n}\n\n.editor-textarea:focus {\n  outline: none;\n}\n\n.editor-textarea::placeholder {\n  color: var(--muted);\n}\n\n.input-footer {\n  padding: 8px 12px;\n  border-top: 1px solid var(--border);\n  background-color: var(--surface-alt);\n  font-size: 12px;\n  color: var(--muted);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.input-footer-stats {\n  font-family: var(--font-mono);\n  font-size: 12px;\n  color: var(--ink);\n}\n\n.cap-banner {\n  padding: 8px 12px;\n  border-top: 1px solid var(--border);\n  background-color: var(--check-soft);\n  color: var(--check);\n  font-size: 12px;\n  font-weight: 500;\n}\n\n/* Results Panel */\n.results-panel {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  position: relative;\n}\n\n.results-main-area {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  overflow: hidden;\n  position: relative;\n}\n\n.results-content {\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n\n/* Summary Strip + Proportion Bar */\n.summary-bar {\n  padding: 8px 12px;\n  background-color: var(--surface);\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px 12px;\n}\n\n@media (min-width: 768px) {\n  .summary-bar {\n    padding: 8px 16px;\n  }\n}\n\n.status-tabs {\n  display: inline-flex;\n  flex-wrap: wrap;\n  gap: 2px;\n  padding: 3px;\n  background-color: var(--surface-alt);\n  border: 1px solid var(--border);\n  border-radius: var(--radius-control);\n}\n\n.status-tab {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 44px;\n  padding: 0 10px;\n  border: 1px solid transparent;\n  border-radius: 4px;\n  background-color: transparent;\n  color: var(--muted);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 150ms ease, color 150ms ease;\n}\n\n@media (min-width: 768px) {\n  .status-tab {\n    min-height: 28px;\n  }\n}\n\n.status-tab:hover {\n  color: var(--ink);\n  background-color: var(--surface-hover);\n}\n\n.status-tab[aria-pressed='true'] {\n  background-color: var(--surface);\n  border-color: var(--border);\n  color: var(--ink);\n  font-weight: 600;\n  box-shadow: 0 1px 2px rgba(22, 24, 29, 0.06);\n}\n\n.tab-count {\n  font-family: var(--font-mono);\n  font-size: 12px;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background-color: var(--surface-hover);\n  color: var(--ink);\n}\n\n.status-tab-valid .tab-count {\n  background-color: var(--valid-soft);\n  color: var(--valid);\n}\n\n.status-tab-check .tab-count {\n  background-color: var(--check-soft);\n  color: var(--check);\n}\n\n.status-tab-invalid .tab-count {\n  background-color: var(--invalid-soft);\n  color: var(--invalid);\n}\n\n.export-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.proportion-bar {\n  height: 3px;\n  width: 100%;\n  display: flex;\n  background-color: var(--surface-alt);\n  overflow: hidden;\n}\n\n.prop-seg-valid {\n  background-color: var(--valid);\n  transition: width 150ms ease;\n}\n\n.prop-seg-check {\n  background-color: var(--check);\n  transition: width 150ms ease;\n}\n\n.prop-seg-invalid {\n  background-color: var(--invalid);\n  transition: width 150ms ease;\n}\n\n/* Filter Bar */\n.filter-bar {\n  padding: 8px 12px;\n  background-color: var(--surface-alt);\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n@media (min-width: 768px) {\n  .filter-bar {\n    padding: 8px 16px;\n    flex-direction: row;\n    flex-wrap: wrap;\n    align-items: center;\n  }\n}\n\n.search-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n}\n\n.search-wrap {\n  position: relative;\n  flex: 1;\n  min-width: 180px;\n}\n\n.search-wrap svg {\n  position: absolute;\n  left: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 14px;\n  height: 14px;\n  color: var(--muted);\n  pointer-events: none;\n}\n\n.search-input {\n  width: 100%;\n  padding-left: 30px;\n  padding-right: 28px;\n}\n\n.search-shortcut {\n  display: none;\n  position: absolute;\n  right: 8px;\n  top: 50%;\n  transform: translateY(-50%);\n  font-family: var(--font-mono);\n  font-size: 11px;\n  color: var(--muted);\n  border: 1px solid var(--border);\n  border-radius: 4px;\n  padding: 0 5px;\n  pointer-events: none;\n}\n\n@media (min-width: 768px) {\n  .search-shortcut {\n    display: inline-block;\n  }\n}\n\n.mobile-filter-toggle {\n  display: inline-flex;\n}\n\n@media (min-width: 768px) {\n  .mobile-filter-toggle {\n    display: none;\n  }\n}\n\n.filter-controls {\n  display: none;\n  flex-wrap: wrap;\n  gap: 6px;\n  align-items: center;\n}\n\n.filter-controls.open {\n  display: flex;\n}\n\n@media (min-width: 768px) {\n  .filter-controls {\n    display: flex;\n  }\n}\n\n/* Breakdown Strip with Horizontal CSS Bars */\n.breakdown-strip {\n  padding: 8px 12px;\n  background-color: var(--surface);\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px 16px;\n  font-size: 12px;\n}\n\n@media (min-width: 768px) {\n  .breakdown-strip {\n    padding: 8px 16px;\n  }\n}\n\n.breakdown-group {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n\n.breakdown-label {\n  color: var(--muted);\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n\n.breakdown-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 26px;\n  padding: 2px 8px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-control);\n  background-color: var(--surface-alt);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 12px;\n  cursor: pointer;\n  transition: background-color 150ms ease, border-color 150ms ease;\n}\n\n.breakdown-chip:hover {\n  background-color: var(--surface-hover);\n}\n\n.breakdown-chip[aria-pressed='true'] {\n  border-color: var(--accent);\n  background-color: var(--accent-soft);\n  color: var(--accent);\n  font-weight: 600;\n}\n\n.mini-bar-track {\n  width: 28px;\n  height: 4px;\n  border-radius: 999px;\n  background-color: var(--border);\n  overflow: hidden;\n}\n\n.mini-bar-fill {\n  height: 100%;\n  background-color: var(--accent);\n  border-radius: 999px;\n}\n\n/* Segment Colours (Identical Everywhere) */\n.seg-c-listing {\n  color: var(--seg-listing);\n  background-color: var(--seg-listing-bg);\n}\n\n.seg-c-nic {\n  color: var(--seg-nic);\n  background-color: var(--seg-nic-bg);\n}\n\n.seg-c-state {\n  color: var(--seg-state);\n  background-color: var(--seg-state-bg);\n}\n\n.seg-c-year {\n  color: var(--seg-year);\n  background-color: var(--seg-year-bg);\n}\n\n.seg-c-type {\n  color: var(--seg-type);\n  background-color: var(--seg-type-bg);\n}\n\n.seg-c-serial {\n  color: var(--seg-serial);\n  background-color: var(--seg-serial-bg);\n}\n\n.id-seg {\n  font-family: var(--font-mono);\n  font-weight: 500;\n  padding: 1px 2px;\n  border-radius: 3px;\n}\n\n/* Table & Cards */\n.table-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow: auto;\n  background-color: var(--surface);\n}\n\n.desktop-table-wrap {\n  display: none;\n}\n\n@media (min-width: 768px) {\n  .desktop-table-wrap {\n    display: block;\n  }\n}\n\n.results-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 13px;\n}\n\n.results-table thead th {\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  background-color: var(--surface-alt);\n  border-bottom: 1px solid var(--border);\n  padding: 9px 10px;\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: var(--muted);\n  white-space: nowrap;\n}\n\n.sort-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 0;\n  border: none;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-transform: inherit;\n  letter-spacing: inherit;\n  cursor: pointer;\n}\n\n.sort-btn:hover {\n  color: var(--ink);\n}\n\n.results-table tbody td {\n  height: 48px;\n  padding: 6px 10px;\n  border-bottom: 1px solid var(--border);\n  vertical-align: middle;\n}\n\n.result-row {\n  cursor: pointer;\n  animation: rowFade 150ms ease-out;\n  transition: background-color 150ms ease;\n}\n\n@keyframes rowFade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n\n.result-row:hover {\n  background-color: var(--surface-hover);\n}\n\n.result-row.active-row {\n  background-color: var(--accent-soft);\n}\n\n.result-row td:first-child {\n  border-left: 3px solid transparent;\n}\n\n.result-row.stripe-valid td:first-child {\n  border-left-color: var(--valid);\n}\n\n.result-row.stripe-check td:first-child {\n  border-left-color: var(--check);\n}\n\n.result-row.stripe-invalid td:first-child {\n  border-left-color: var(--invalid);\n}\n\n.mono {\n  font-family: var(--font-mono);\n}\n\n.id-cell {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  min-width: 0;\n}\n\n.id-text {\n  font-family: var(--font-mono);\n  font-weight: 500;\n  word-break: break-all;\n}\n\n.row-copy-btn {\n  opacity: 0;\n  transition: opacity 150ms ease;\n}\n\n.result-row:hover .row-copy-btn,\n.result-row:focus-within .row-copy-btn {\n  opacity: 1;\n}\n\n.soft-badge {\n  display: inline-block;\n  padding: 2px 7px;\n  border-radius: 4px;\n  font-size: 12px;\n  font-weight: 500;\n  background-color: var(--surface-alt);\n  border: 1px solid var(--border);\n  color: var(--ink);\n  white-space: nowrap;\n}\n\n.status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 8px;\n  border-radius: 4px;\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.status-pill svg {\n  width: 13px;\n  height: 13px;\n}\n\n.status-valid {\n  background-color: var(--valid-soft);\n  color: var(--valid);\n}\n\n.status-check {\n  background-color: var(--check-soft);\n  color: var(--check);\n}\n\n.status-invalid {\n  background-color: var(--invalid-soft);\n  color: var(--invalid);\n}\n\n/* Mobile Cards (<768px) */\n.mobile-cards {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 10px 12px 24px;\n}\n\n@media (min-width: 768px) {\n  .mobile-cards {\n    display: none;\n  }\n}\n\n.mobile-card {\n  background-color: var(--surface);\n  border: 1px solid var(--border);\n  border-left-width: 3px;\n  border-radius: var(--radius-panel);\n  padding: 10px 12px;\n}\n\n.mobile-card.stripe-valid {\n  border-left-color: var(--valid);\n}\n\n.mobile-card.stripe-check {\n  border-left-color: var(--check);\n}\n\n.mobile-card.stripe-invalid {\n  border-left-color: var(--invalid);\n}\n\n.mobile-card.active-row {\n  border-color: var(--accent);\n}\n\n.mobile-card-top {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.mobile-card-meta {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px 10px;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px solid var(--border);\n  font-size: 12px;\n}\n\n.meta-label {\n  display: block;\n  font-size: 11px;\n  color: var(--muted);\n}\n\n.mobile-card-actions {\n  display: flex;\n  gap: 6px;\n  margin-top: 8px;\n}\n\n.mobile-card-actions .btn {\n  flex: 1;\n}\n\n/* Detail Drawer (Level 2) */\n.detail-backdrop {\n  position: fixed;\n  inset: 0;\n  background-color: rgba(22, 24, 29, 0.32);\n  z-index: 30;\n}\n\n@media (min-width: 768px) {\n  .detail-backdrop {\n    display: none;\n  }\n}\n\n.detail-drawer {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  max-height: 84vh;\n  z-index: 40;\n  background-color: var(--surface);\n  border-top: 1px solid var(--border);\n  border-radius: 12px 12px 0 0;\n  box-shadow: var(--shadow-elevated);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  animation: slideUp 150ms ease-out;\n}\n\n@media (min-width: 768px) {\n  .detail-drawer {\n    position: static;\n    width: 390px;\n    max-height: none;\n    flex-shrink: 0;\n    border-top: none;\n    border-left: 1px solid var(--border);\n    border-radius: 0;\n    z-index: 5;\n    animation: slideLeft 150ms ease-out;\n  }\n}\n\n@keyframes slideUp {\n  from {\n    transform: translateY(16px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n\n@keyframes slideLeft {\n  from {\n    transform: translateX(16px);\n    opacity: 0;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n\n.drawer-header {\n  padding: 12px 14px;\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.drawer-header-valid {\n  background-color: var(--valid-soft);\n}\n\n.drawer-header-check {\n  background-color: var(--check-soft);\n}\n\n.drawer-header-invalid {\n  background-color: var(--invalid-soft);\n}\n\n.drawer-header-left {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n\n.drawer-title {\n  font-family: var(--font-mono);\n  font-size: 13px;\n  font-weight: 600;\n  word-break: break-all;\n}\n\n.drawer-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.drawer-section-title {\n  margin: 0 0 8px;\n  font-family: var(--font-heading);\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--muted);\n}\n\n.segments-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.segment-box {\n  display: flex;\n  flex-direction: column;\n  padding: 6px 9px;\n  border-radius: var(--radius-control);\n  border: 1px solid var(--border);\n}\n\n.segment-label {\n  font-size: 10px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n\n.segment-value {\n  font-family: var(--font-mono);\n  font-size: 14px;\n  font-weight: 600;\n}\n\n.segment-legend {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 12px;\n  margin-top: 8px;\n  font-size: 11px;\n  color: var(--muted);\n}\n\n.legend-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n\n.legend-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 2px;\n}\n\n.fields-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n\n.field-card {\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-control);\n  background-color: var(--surface-alt);\n}\n\n.field-card-head {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--muted);\n  margin-bottom: 3px;\n}\n\n.field-card-head svg {\n  width: 12px;\n  height: 12px;\n}\n\n.field-card-val {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--ink);\n}\n\n.field-meaning {\n  display: block;\n  font-size: 12px;\n  color: var(--muted);\n  margin-top: 2px;\n}\n\n.char-preview {\n  font-family: var(--font-mono);\n  font-size: 14px;\n  letter-spacing: 0.04em;\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-control);\n  background-color: var(--surface-alt);\n  word-break: break-all;\n  margin-bottom: 8px;\n}\n\n.char-bad {\n  color: var(--invalid);\n  background-color: var(--invalid-soft);\n  font-weight: 600;\n  text-decoration: underline;\n}\n\n.error-callouts {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.error-callout {\n  padding: 10px 12px;\n  border-radius: var(--radius-control);\n  border: 1px solid var(--border);\n  border-left-width: 3px;\n  font-size: 13px;\n}\n\n.error-callout-error {\n  background-color: var(--invalid-soft);\n  border-color: rgba(180, 35, 24, 0.25);\n  border-left-color: var(--invalid);\n}\n\n.error-callout-check {\n  background-color: var(--check-soft);\n  border-color: rgba(138, 90, 0, 0.25);\n  border-left-color: var(--check);\n}\n\n.error-pos {\n  font-family: var(--font-mono);\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--muted);\n  margin-right: 6px;\n}\n\n.suggestion-line {\n  display: block;\n  margin-top: 4px;\n  color: var(--ink);\n  font-size: 12px;\n}\n\n.drawer-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.drawer-actions .btn,\n.drawer-actions a.btn {\n  text-decoration: none;\n}\n\n/* Empty State */\n.empty-state {\n  padding: 24px 16px;\n  max-width: 680px;\n}\n\n.empty-hero-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 18px;\n}\n\n.empty-illustration {\n  width: 56px;\n  height: 56px;\n  flex-shrink: 0;\n  color: var(--accent);\n}\n\n.empty-state h2 {\n  margin: 0 0 4px;\n  font-family: var(--font-heading);\n  font-size: 18px;\n  font-weight: 700;\n}\n\n.empty-state p {\n  margin: 0;\n  color: var(--muted);\n  font-size: 13px;\n}\n\n.empty-action-cards {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 8px;\n  margin-bottom: 18px;\n}\n\n@media (min-width: 600px) {\n  .empty-action-cards {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n\n.empty-action-card {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 4px;\n  min-height: 44px;\n  padding: 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-control);\n  background-color: var(--surface-alt);\n  color: var(--ink);\n  text-align: left;\n  cursor: pointer;\n  font-family: var(--font-sans);\n  transition: background-color 150ms ease, border-color 150ms ease;\n}\n\n.empty-action-card:hover {\n  background-color: var(--surface-hover);\n  border-color: var(--accent);\n}\n\n.empty-action-card svg {\n  width: 16px;\n  height: 16px;\n  color: var(--accent);\n}\n\n.empty-action-title {\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.empty-action-desc {\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.annotated-example {\n  border: 1px solid var(--border);\n  border-radius: var(--radius-control);\n  background-color: var(--surface-alt);\n  padding: 12px;\n}\n\n.annotated-code {\n  font-family: var(--font-mono);\n  font-size: 14px;\n  font-weight: 600;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 10px;\n}\n\n.annotated-part {\n  padding: 3px 8px;\n  border-radius: 4px;\n}\n\n.annotated-legend {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px 12px;\n  font-size: 12px;\n  color: var(--muted);\n}\n\n@media (min-width: 768px) {\n  .annotated-legend {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n\n.annotated-legend strong {\n  color: var(--ink);\n  font-family: var(--font-mono);\n}\n\n/* Code Reference Tab */\n.ref-view {\n  flex: 1;\n  overflow-y: auto;\n  padding: 16px;\n}\n\n@media (min-width: 768px) {\n  .ref-view {\n    padding: 20px 24px;\n  }\n}\n\n.ref-container {\n  max-width: 980px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.ref-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.ref-note {\n  margin: 0;\n  font-size: 12px;\n  color: var(--muted);\n}\n\n.ref-card {\n  background-color: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius-panel);\n  box-shadow: var(--shadow-panel);\n  overflow: hidden;\n}\n\n.ref-card h2 {\n  margin: 0;\n  padding: 10px 14px;\n  font-family: var(--font-heading);\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: var(--muted);\n  background-color: var(--surface-alt);\n  border-bottom: 1px solid var(--border);\n}\n\n.ref-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n\n.ref-table th,\n.ref-table td {\n  padding: 8px 14px;\n  border-bottom: 1px solid var(--border);\n  text-align: left;\n}\n\n.ref-table th {\n  font-size: 11px;\n  text-transform: uppercase;\n  color: var(--muted);\n  font-weight: 600;\n}\n\n/* Print Stylesheet */\n.print-header {\n  display: none;\n}\n\n@media print {\n  body,\n  .app-shell,\n  .results-panel,\n  .results-main-area,\n  .results-content,\n  .table-scroll {\n    height: auto !important;\n    overflow: visible !important;\n    background: #ffffff !important;\n    box-shadow: none !important;\n    border: none !important;\n  }\n\n  .topbar,\n  .mobile-view-tabs,\n  .input-panel,\n  .filter-bar,\n  .breakdown-strip,\n  .proportion-bar,\n  .export-actions,\n  .detail-drawer,\n  .detail-backdrop,\n  .mobile-cards,\n  .col-checkbox,\n  .col-copy,\n  .row-copy-btn {\n    display: none !important;\n  }\n\n  .workspace {\n    display: block !important;\n    padding: 0 !important;\n  }\n\n  .desktop-table-wrap {\n    display: block !important;\n  }\n\n  .print-header {\n    display: block;\n    margin-bottom: 14px;\n    padding-bottom: 10px;\n    border-bottom: 1px solid #000000;\n  }\n\n  .print-header h1 {\n    margin: 0 0 4px;\n    font-size: 18px;\n  }\n\n  .print-meta {\n    font-size: 12px;\n    color: #333333;\n  }\n\n  .summary-bar {\n    border: 1px solid #cccccc;\n    margin-bottom: 12px;\n  }\n\n  .results-table thead th {\n    position: static;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    transition-duration: 0.001ms !important;\n    animation-duration: 0.001ms !important;\n  }\n}\n",
      "Overwrite": true,
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\src\\style.css"
    }
  },
  {
    "name": "write_file",
    "args": {
      "Content": "import './style.css';\nimport { parseInput, type BatchResult, type Kind, type ParsedItem, type Status } from './parse';\nimport { COMPANY_TYPES, STATE_CODES, STATE_SUGGESTIONS } from './rules';\n\ntype FilterKind = 'All' | Status;\ntype MainTab = 'check' | 'reference';\ntype MobileView = 'input' | 'results';\ntype SortKey = 'lineNumber' | 'normalized' | 'status' | 'kind' | 'listing' | 'state' | 'year' | 'type';\n\nconst EXAMPLE_INPUT = [\n  'L17110MH1973PLC019786',\n  '  1. \"u72900 ka 2019 ptc 123456\",  ',\n  'Reliance Retail: U01100MH1999PLC120563 (active)',\n  'AAA-1234',\n  'L17110MH1973PTC019786',\n  'L17110MH197OPLC019786',\n  'L17110CG1973PLC019786',\n  'AAA1234',\n  'F12345',\n  'L17110MH1973PLC01978',\n  'L17110MH1973PLC019786',\n].join('\\n');\n\nconst TRUNCATE_LIMIT = 64;\n\nlet activeMainTab: MainTab = 'check';\nlet activeMobileView: MobileView = 'input';\nlet currentStatusFilter: FilterKind = 'All';\nlet searchQuery = '';\nlet kindFilter = 'All';\nlet listingFilter = 'All';\nlet stateFilter = 'All';\nlet typeFilter = 'All';\nlet decadeFilter = 'All';\nlet sortKey: SortKey = 'lineNumber';\nlet sortAsc = true;\nlet currentCursorLine = 1;\n\nlet currentBatch: BatchResult = parseInput('');\nlet selectedLineNumber: number | null = null;\nconst checkedLines = new Set<number>();\nconst undoStack: string[] = [];\n\nfunction el<K extends keyof HTMLElementTagNameMap>(\n  tag: K,\n  className?: string,\n  text?: string,\n): HTMLElementTagNameMap[K] {\n  const node = document.createElement(tag);\n  if (className) node.className = className;\n  if (text !== undefined) node.textContent = text;\n  return node;\n}\n\nfunction svgIcon(pathD: string, extraCircle?: boolean): SVGSVGElement {\n  const ns = 'http://www.w3.org/2000/svg';\n  const svg = document.createElementNS(ns, 'svg');\n  svg.setAttribute('viewBox', '0 0 16 16');\n  svg.setAttribute('fill', 'none');\n  svg.setAttribute('aria-hidden', 'true');\n\n  if (extraCircle) {\n    const circle = document.createElementNS(ns, 'circle');\n    circle.setAttribute('cx', '8');\n    circle.setAttribute('cy', '8');\n    circle.setAttribute('r', '6');\n    circle.setAttribute('stroke', 'currentColor');\n    circle.setAttribute('stroke-width', '1.5');\n    svg.appendChild(circle);\n  }\n\n  const path = document.createElementNS(ns, 'path');\n  path.setAttribute('d', pathD);\n  path.setAttribute('stroke', 'currentColor');\n  path.setAttribute('stroke-width', '1.5');\n  path.setAttribute('stroke-linecap', 'round');\n  path.setAttribute('stroke-linejoin', 'round');\n  svg.appendChild(path);\n  return svg;\n}\n\nfunction createBrandLogo(): SVGSVGElement {\n  const ns = 'http://www.w3.org/2000/svg';\n  const svg = document.createElementNS(ns, 'svg');\n  svg.setAttribute('viewBox', '0 0 28 28');\n  svg.setAttribute('fill', 'none');\n  svg.setAttribute('class', 'brand-logo');\n  svg.setAttribute('aria-hidden', 'true');\n\n  const rect = document.createElementNS(ns, 'rect');\n  rect.setAttribute('x', '1');\n  rect.setAttribute('y', '1');\n  rect.setAttribute('width', '26');\n  rect.setAttribute('height', '26');\n  rect.setAttribute('rx', '6');\n  rect.setAttribute('fill', '#0F766E');\n  rect.setAttribute('stroke', '#C8912E');\n  rect.setAttribute('stroke-width', '1.5');\n\n  const path = document.createElementNS(ns, 'path');\n  path.setAttribute('d', 'M17.5 9.5C17.5 8.1 16 7 14 7C12 7 10.5 8.1 10.5 9.5C10.5 11.2 12.2 12 14 12.8C15.8 13.6 17.5 14.4 17.5 16.5C17.5 17.9 16 19 14 19C12 19 10.5 17.9 10.5 16.5');\n  path.setAttribute('stroke', '#FFFFFF');\n  path.setAttribute('stroke-width', '2.1');\n  path.setAttribute('stroke-linecap', 'round');\n\n  const dot = document.createElementNS(ns, 'circle');\n  dot.setAttribute('cx', '20.5');\n  dot.setAttribute('cy', '7.5');\n  dot.setAttribute('r', '2');\n  dot.setAttribute('fill', '#C8912E');\n\n  svg.appendChild(rect);\n  svg.appendChild(path);\n  svg.appendChild(dot);\n  return svg;\n}\n\nfunction createEmptyIllustration(): SVGSVGElement {\n  const ns = 'http://www.w3.org/2000/svg';\n  const svg = document.createElementNS(ns, 'svg');\n  svg.setAttribute('viewBox', '0 0 64 64');\n  svg.setAttribute('fill', 'none');\n  svg.setAttribute('class', 'empty-illustration');\n  svg.setAttribute('aria-hidden', 'true');\n\n  const doc = document.createElementNS(ns, 'rect');\n  doc.setAttribute('x', '10');\n  doc.setAttribute('y', '8');\n  doc.setAttribute('width', '34');\n  doc.setAttribute('height', '44');\n  doc.setAttribute('rx', '4');\n  doc.setAttribute('fill', '#FFFFFF');\n  doc.setAttribute('stroke', 'currentColor');\n  doc.setAttribute('stroke-width', '2');\n\n  const l1 = document.createElementNS(ns, 'path');\n  l1.setAttribute('d', 'M18 20h18M18 28h14M18 36h10');\n  l1.setAttribute('stroke', '#C8C3B8');\n  l1.setAttribute('stroke-width', '2');\n  l1.setAttribute('stroke-linecap', 'round');\n\n  const glass = document.createElementNS(ns, 'circle');\n  glass.setAttribute('cx', '42');\n  glass.setAttribute('cy', '42');\n  glass.setAttribute('r', '10');\n  glass.setAttribute('fill', '#F3F1EC');\n  glass.setAttribute('stroke', '#C8912E');\n  glass.setAttribute('stroke-width', '2.5');\n\n  const handle = document.createElementNS(ns, 'path');\n  handle.setAttribute('d', 'M49.5 49.5L56 56');\n  handle.setAttribute('stroke', '#C8912E');\n  handle.setAttribute('stroke-width', '3');\n  handle.setAttribute('stroke-linecap', 'round');\n\n  svg.appendChild(doc);\n  svg.appendChild(l1);\n  svg.appendChild(glass);\n  svg.appendChild(handle);\n  return svg;\n}\n\nfunction getSegmentColorClass(label: string): string {\n  const key = label.toLowerCase();\n  if (key === 'listing' || key === 'prefix') return 'seg-c-listing';\n  if (key === 'nic') return 'seg-c-nic';\n  if (key === 'state') return 'seg-c-state';\n  if (key === 'year') return 'seg-c-year';\n  if (key === 'type') return 'seg-c-type';\n  return 'seg-c-serial';\n}\n\nfunction createStatusIcon(status: Status): SVGSVGElement {\n  if (status === 'Valid') return svgIcon('M3.5 8.5L6.5 11.5L12.5 4.5');\n  if (status === 'Check') return svgIcon('M8 4.8V8.4M8 11.2H8.01', true);\n  return svgIcon('M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5');\n}\n\nfunction createStatusPill(status: Status): HTMLElement {\n  const cls =\n    status === 'Valid' ? 'status-valid' : status === 'Check' ? 'status-check' : 'status-invalid';\n  const pill = el('span', `status-pill ${cls}`);\n  pill.appendChild(createStatusIcon(status));\n  pill.appendChild(el('span', undefined, status));\n  return pill;\n}\n\nfunction renderSegmentedIdentifier(item: ParsedItem): HTMLElement {\n  const wrap = el('span', 'id-text');\n  if (item.segments.length <= 1 || item.normalized.length > TRUNCATE_LIMIT) {\n    wrap.textContent =\n      item.normalized.length > TRUNCATE_LIMIT\n        ? `${item.normalized.slice(0, TRUNCATE_LIMIT)}…`\n        : item.normalized;\n    return wrap;\n  }\n  for (const seg of item.segments) {\n    wrap.appendChild(el('span', `id-seg ${getSegmentColorClass(seg.label)}`, seg.value));\n  }\n  return wrap;\n}\n\nfunction formatId(value: string): string {\n  return value.length > TRUNCATE_LIMIT ? `${value.slice(0, TRUNCATE_LIMIT)}…` : value;\n}\n\nfunction getDecade(year: string): string {\n  if (!/^\\d{4}$/.test(year)) return '';\n  return `${year.slice(0, 3)}0s`;\n}\n\nfunction csvCell(value: string): string {\n  const safe = /^[=+\\-@]/.test(value) ? `'${value}` : value;\n  const escaped = safe.replace(/\"/g, '\"\"');\n  return `\"${escaped}\"`;\n}\n\nfunction buildCsv(items: ParsedItem[]): string {\n  const headers = [\n    'Line',\n    'Identifier',\n    'Status',\n    'Kind',\n    'Listing',\n    'State',\n    'Year',\n    'Type',\n    'Messages',\n  ];\n  const rows = [headers.map(csvCell).join(',')];\n  for (const item of items) {\n    const msgs = item.errors.map((e) => e.message).join('; ');\n    rows.push(\n      [\n        String(item.lineNumber),\n        item.normalized,\n        item.status,\n        item.kind,\n        item.listing,\n        item.state,\n        item.year,\n        item.type,\n        msgs,\n      ]\n        .map(csvCell)\n        .join(','),\n    );\n  }\n  return rows.join('\\r\\n');\n}\n\nfunction parseCsvRows(text: string): string[][] {\n  const rows: string[][] = [];\n  let row: string[] = [];\n  let cell = '';\n  let inQuotes = false;\n\n  for (let i = 0; i < text.length; i++) {\n    const ch = text[i];\n    if (inQuotes) {\n      if (ch === '\"' && text[i + 1] === '\"') {\n        cell += '\"';\n        i++;\n      } else if (ch === '\"') {\n        inQuotes = false;\n      } else {\n        cell += ch;\n      }\n    } else if (ch === '\"') {\n      inQuotes = true;\n    } else if (ch === ',') {\n      row.push(cell.trim());\n      cell = '';\n    } else if (ch === '\\n' || ch === '\\r') {\n      if (ch === '\\r' && text[i + 1] === '\\n') i++;\n      row.push(cell.trim());\n      rows.push(row);\n      row = [];\n      cell = '';\n    } else {\n      cell += ch;\n    }\n  }\n  if (cell.length > 0 || row.length > 0) {\n    row.push(cell.trim());\n    rows.push(row);\n  }\n  return rows;\n}\n\nfunction extractIdentifiersFromFile(text: string, fileName: string): string {\n  const isCsv = fileName.toLowerCase().endsWith('.csv');\n  if (!isCsv) return text;\n\n  const rows = parseCsvRows(text);\n  const extracted: string[] = [];\n  const idLike = (v: string): boolean => {\n    const u = v.toUpperCase().replace(/\\s+/g, '');\n    return /^[LU][A-Z0-9]{14,24}$/.test(u) || /^[A-Z]{3}-?\\d{4}$/.test(u) || /^F\\d{5}$/.test(u);\n  };\n\n  for (let idx = 0; idx < rows.length; idx++) {\n    const cells = rows[idx].filter(Boolean);\n    if (cells.length === 0) continue;\n    const matches = cells.filter(idLike);\n    if (matches.length > 0) {\n      extracted.push(...matches);\n    } else if (idx === 0 && cells.some((c) => /^(cin|llpin|identifier|line|status)$/i.test(c))) {\n      continue;\n    } else if (cells.length === 1) {\n      extracted.push(cells[0]);\n    } else {\n      extracted.push(cells.join(' '));\n    }\n  }\n  return extracted.join('\\n');\n}\n\nfunction getSuggestedFix(item: ParsedItem): { fixed: string; label: string } | null {\n  const norm = item.normalized;\n  if (/^[A-Z]{3}\\d{4}$/.test(norm)) {\n    const fixed = `${norm.slice(0, 3)}-${norm.slice(3)}`;\n    return { fixed, label: `Apply ${fixed}` };\n  }\n  if (norm.length === 21) {\n    const chars = norm.split('');\n    let changed = false;\n    const fixDigits = (start: number, end: number) => {\n      for (let i = start; i < end; i++) {\n        if (chars[i] === 'O') {\n          chars[i] = '0';\n          changed = true;\n        } else if (chars[i] === 'I') {\n          chars[i] = '1';\n          changed = true;\n        }\n      }\n    };\n    fixDigits(1, 6);\n    fixDigits(8, 12);\n    fixDigits(15, 21);\n\n    const stateCode = norm.slice(6, 8);\n    if (STATE_SUGGESTIONS[stateCode]) {\n      const rep = STATE_SUGGESTIONS[stateCode].code;\n      chars[6] = rep[0];\n      chars[7] = rep[1];\n      changed = true;\n    }\n\n    if (changed) {\n      const fixed = chars.join('');\n      return { fixed, label: `Apply ${fixed}` };\n    }\n  }\n  return null;\n}\n\nfunction pushUndoState(value: string): void {\n  undoStack.push(value);\n  if (undoStack.length > 25) undoStack.shift();\n  undoBtn.disabled = undoStack.length === 0;\n}\n\nfunction getKindMeaning(kind: Kind): string {\n  if (kind === 'Company') return 'Company registered under the Companies Act';\n  if (kind === 'LLP') return 'Limited Liability Partnership';\n  return 'Unrecognised entity format';\n}\n\nfunction getListingMeaning(listing: string): string {\n  if (listing === 'Listed') return 'Shares listed on a recognised stock exchange';\n  if (listing === 'Unlisted') return 'Not listed on a stock exchange';\n  return 'Not applicable';\n}\n\nfunction buildItemSummaryText(item: ParsedItem): string {\n  const lines = [\n    `Identifier: ${item.normalized}`,\n    `Status: ${item.status}`,\n    `Kind: ${item.kind} (${getKindMeaning(item.kind)})`,\n    `Listing: ${item.listing}`,\n    `State: ${item.state}`,\n    `Year: ${item.year}`,\n    `Type: ${item.type}`,\n  ];\n  if (item.errors.length > 0) {\n    lines.push('Issues:');\n    for (const err of item.errors) {\n      lines.push(`- [${err.start + 1}..${err.end}] ${err.message}`);\n    }\n  }\n  return lines.join('\\n');\n}\n\n// Build Shell DOM\nconst app = document.getElementById('app')!;\nconst shell = el('div', 'app-shell');\n\n// Top bar\nconst topbar = el('header', 'topbar');\nconst topbarLeft = el('div', 'topbar-left');\nconst brand = el('div', 'brand');\nbrand.appendChild(createBrandLogo());\nbrand.appendChild(el('span', undefined, 'Siglum'));\ntopbarLeft.appendChild(brand);\n\nconst navTabs = el('nav', 'nav-tabs');\nnavTabs.setAttribute('aria-label', 'Primary');\nconst checkTabBtn = el('button', 'nav-tab', 'Check');\ncheckTabBtn.type = 'button';\ncheckTabBtn.setAttribute('aria-selected', 'true');\nconst refTabBtn = el('button', 'nav-tab', 'Code reference');\nrefTabBtn.type = 'button';\nrefTabBtn.setAttribute('aria-selected', 'false');\nnavTabs.appendChild(checkTabBtn);\nnavTabs.appendChild(refTabBtn);\ntopbarLeft.appendChild(navTabs);\n\nconst privacyNote = el('div', 'privacy-note');\nprivacyNote.appendChild(svgIcon('M4 7V5a4 4 0 0 1 8 0v2M3 7h10v6H3V7Z'));\nprivacyNote.appendChild(el('span', undefined, 'Private · runs locally in your browser'));\n\ntopbar.appendChild(topbarLeft);\ntopbar.appendChild(privacyNote);\nshell.appendChild(topbar);\n\n// Mobile view switcher\nconst mobileViewTabs = el('div', 'mobile-view-tabs');\nconst mobileInputTab = el('button', 'mobile-view-tab', 'Input');\nmobileInputTab.type = 'button';\nmobileInputTab.setAttribute('aria-selected', 'true');\nconst mobileResultsTab = el('button', 'mobile-view-tab', 'Results');\nmobileResultsTab.type = 'button';\nmobileResultsTab.setAttribute('aria-selected', 'false');\nmobileViewTabs.appendChild(mobileInputTab);\nmobileViewTabs.appendChild(mobileResultsTab);\nshell.appendChild(mobileViewTabs);\n\n// Workspace (Check Tab)\nconst workspace = el('div', 'workspace');\n\n// Left Input Panel (340px)\nconst inputPanel = el('section', 'input-panel');\nconst inputHeader = el('div', 'panel-header');\nconst inputTitleGroup = el('div', 'panel-title-group');\ninputTitleGroup.appendChild(svgIcon('M3 3h10v10H3V3ZM5 6h6M5 9h4'));\ninputTitleGroup.appendChild(el('span', 'panel-title', 'Identifiers'));\nconst lineCountEl = el('span', 'line-count', '0 lines');\ninputTitleGroup.appendChild(lineCountEl);\ninputHeader.appendChild(inputTitleGroup);\ninputPanel.appendChild(inputHeader);\n\nconst inputActions = el('div', 'input-actions');\nconst pasteBtn = el('button', 'btn btn-primary', 'Paste');\npasteBtn.type = 'button';\npasteBtn.prepend(svgIcon('M6 3h4v2H6V3ZM4 4H3v10h10V4h-1'));\n\nconst uploadBtn = el('button', 'btn', 'Upload');\nuploadBtn.type = 'button';\nuploadBtn.prepend(svgIcon('M8 10V3M5 6l3-3 3 3M3 12h10'));\n\nconst fileInput = el('input');\nfileInput.type = 'file';\nfileInput.accept = '.txt,.csv,text/plain,text/csv';\nfileInput.hidden = true;\n\nconst sampleBtn = el('button', 'btn', 'Sample');\nsampleBtn.type = 'button';\n\nconst clearBtn = el('button', 'btn btn-ghost', 'Clear');\nclearBtn.type = 'button';\n\nconst undoBtn = el('button', 'btn btn-ghost', 'Undo');\nundoBtn.type = 'button';\nundoBtn.disabled = true;\n\ninputActions.appendChild(pasteBtn);\ninputActions.appendChild(uploadBtn);\ninputActions.appendChild(sampleBtn);\ninputActions.appendChild(clearBtn);\ninputActions.appendChild(undoBtn);\ninputActions.appendChild(fileInput);\ninputPanel.appendChild(inputActions);\n\nconst editorWrap = el('div', 'editor-wrap');\nconst editorGutter = el('div', 'editor-gutter');\neditorGutter.setAttribute('aria-hidden', 'true');\nconst textarea = el('textarea', 'editor-textarea');\ntextarea.id = 'identifier-input';\ntextarea.setAttribute('aria-label', 'CIN or LLPIN list');\ntextarea.placeholder = 'Paste CINs or LLPINs (one per line)\\nor drop a .txt / .csv file here';\ntextarea.spellcheck = false;\neditorWrap.appendChild(editorGutter);\neditorWrap.appendChild(textarea);\ninputPanel.appendChild(editorWrap);\n\nconst capBanner = el('div', 'cap-banner');\ncapBanner.hidden = true;\ninputPanel.appendChild(capBanner);\n\nconst inputFooter = el('div', 'input-footer');\nconst footerHint = el('span', undefined, 'Drop .txt / .csv · max 2,000');\nconst footerStats = el('span', 'input-footer-stats', '0 lines · 0 issues');\ninputFooter.appendChild(footerHint);\ninputFooter.appendChild(footerStats);\ninputPanel.appendChild(inputFooter);\n\nworkspace.appendChild(inputPanel);\n\n// Right Results Panel\nconst resultsPanel = el('section', 'results-panel');\n\n// Print Header\nconst printHeader = el('div', 'print-header');\nprintHeader.appendChild(el('h1', undefined, 'Siglum — Identifier Check Report'));\nconst printMeta = el('div', 'print-meta');\nprintHeader.appendChild(printMeta);\nresultsPanel.appendChild(printHeader);\n\n// Summary Bar + Proportion Bar\nconst summaryBar = el('div', 'summary-bar');\nconst statusTabs = el('div', 'status-tabs');\nstatusTabs.setAttribute('aria-live', 'polite');\n\nconst exportActions = el('div', 'export-actions');\nconst exportCsvBtn = el('button', 'btn', 'Export CSV');\nexportCsvBtn.type = 'button';\nexportCsvBtn.prepend(svgIcon('M8 3v7M5 7l3 3 3-3M3 12h10'));\n\nconst printBtn = el('button', 'btn btn-ghost', 'Print report');\nprintBtn.type = 'button';\nprintBtn.prepend(svgIcon('M4 6V3h8v3M4 11H3V7h10v4h-1M5 10h6v3H5v-3Z'));\n\nexportActions.appendChild(exportCsvBtn);\nexportActions.appendChild(printBtn);\nsummaryBar.appendChild(statusTabs);\nsummaryBar.appendChild(exportActions);\nresultsPanel.appendChild(summaryBar);\n\nconst proportionBar = el('div', 'proportion-bar');\nconst propValid = el('div', 'prop-seg-valid');\nconst propCheck = el('div', 'prop-seg-check');\nconst propInvalid = el('div', 'prop-seg-invalid');\nproportionBar.appendChild(propValid);\nproportionBar.appendChild(propCheck);\nproportionBar.appendChild(propInvalid);\nresultsPanel.appendChild(proportionBar);\n\n// Filter Bar\nconst filterBar = el('div', 'filter-bar');\nconst searchRow = el('div', 'search-row');\nconst searchWrap = el('div', 'search-wrap');\nsearchWrap.appendChild(svgIcon('M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10ZM14 14l-3.2-3.2'));\nconst searchInput = el('input', 'input-control search-input');\nsearchInput.type = 'search';\nsearchInput.placeholder = 'Search identifier, state, type, message…';\nsearchInput.setAttribute('aria-label', 'Search results');\nsearchWrap.appendChild(searchInput);\nsearchWrap.appendChild(el('span', 'search-shortcut', '/'));\nsearchRow.appendChild(searchWrap);\n\nconst mobileFilterToggle = el('button', 'btn mobile-filter-toggle', 'Filters');\nmobileFilterToggle.type = 'button';\nmobileFilterToggle.setAttribute('aria-expanded', 'false');\nsearchRow.appendChild(mobileFilterToggle);\nfilterBar.appendChild(searchRow);\n\nconst filterControls = el('div', 'filter-controls');\nconst kindSelect = el('select', 'select-control');\nkindSelect.setAttribute('aria-label', 'Filter by kind');\nconst listingSelect = el('select', 'select-control');\nlistingSelect.setAttribute('aria-label', 'Filter by listing');\nconst stateSelect = el('select', 'select-control');\nstateSelect.setAttribute('aria-label', 'Filter by state');\nconst typeSelect = el('select', 'select-control');\ntypeSelect.setAttribute('aria-label', 'Filter by type');\nconst resetFiltersBtn = el('button', 'btn btn-ghost', 'Reset');\nresetFiltersBtn.type = 'button';\nresetFiltersBtn.hidden = true;\n\nfilterControls.appendChild(kindSelect);\nfilterControls.appendChild(listingSelect);\nfilterControls.appendChild(stateSelect);\nfilterControls.appendChild(typeSelect);\nfilterControls.appendChild(resetFiltersBtn);\nfilterBar.appendChild(filterControls);\nresultsPanel.appendChild(filterBar);\n\n// Breakdown Strip\nconst breakdownStrip = el('div', 'breakdown-strip');\nbreakdownStrip.hidden = true;\nresultsPanel.appendChild(breakdownStrip);\n\n// Main area: Table/Empty + Drawer\nconst resultsMainArea = el('div', 'results-main-area');\nconst resultsContent = el('div', 'results-content');\nconst tableScroll = el('div', 'table-scroll');\nresultsContent.appendChild(tableScroll);\nresultsMainArea.appendChild(resultsContent);\n\nconst detailBackdrop = el('div', 'detail-backdrop');\ndetailBackdrop.hidden = true;\nconst detailDrawer = el('aside', 'detail-drawer');\ndetailDrawer.hidden = true;\ndetailDrawer.setAttribute('aria-label', 'Identifier details');\n\nresultsMainArea.appendChild(detailBackdrop);\nresultsMainArea.appendChild(detailDrawer);\nresultsPanel.appendChild(resultsMainArea);\nworkspace.appendChild(resultsPanel);\nshell.appendChild(workspace);\n\n// Code Reference View\nconst refView = el('section', 'ref-view');\nrefView.hidden = true;\nshell.appendChild(refView);\n\napp.appendChild(shell);\n\n// Reference Tab Builder\nfunction renderCodeReference(query = ''): void {\n  refView.textContent = '';\n  const container = el('div', 'ref-container');\n\n  const toolbar = el('div', 'ref-toolbar');\n  const refSearch = el('input', 'input-control');\n  refSearch.type = 'search';\n  refSearch.placeholder = 'Filter code reference (e.g. MH, Chhattisgarh, PLC)…';\n  refSearch.value = query;\n  refSearch.style.minWidth = '260px';\n  refSearch.addEventListener('input', () => renderCodeReference(refSearch.value));\n\n  const note = el(\n    'p',\n    'ref-note',\n    'Reference codes are compiled from third-party / public MCA documentation and are not live-verified against MCA records.',\n  );\n  toolbar.appendChild(refSearch);\n  toolbar.appendChild(note);\n  container.appendChild(toolbar);\n\n  const q = query.trim().toLowerCase();\n\n  // 1. CIN Positions\n  const posCard = el('div', 'ref-card');\n  posCard.appendChild(el('h2', undefined, 'CIN & LLPIN Structure'));\n  const posTable = el('table', 'ref-table');\n  const posRows = [\n    ['1', 'Listing', 'L (Listed) or U (Unlisted)'],\n    ['2–6', 'NIC Code', '5-digit National Industrial Classification activity code'],\n    ['7–8', 'State / UT', '2-letter MCA RoC jurisdiction code'],\n    ['9–12', 'Year', '4-digit year of incorporation (1850–current year)'],\n    ['13–15', 'Company Type', '3-letter entity classification (PLC, PTC, OPC, etc.)'],\n    ['16–21', 'Serial Number', '6-digit RoC registration serial number'],\n    ['LLPIN', 'LLP Identifier', '3 letters + hyphen + 4 digits (e.g. AAA-1234)'],\n  ].filter((r) => !q || r.some((c) => c.toLowerCase().includes(q)));\n\n  const posThead = el('thead');\n  const posHr = el('tr');\n  for (const h of ['Positions', 'Segment', 'Meaning']) posHr.appendChild(el('th', undefined, h));\n  posThead.appendChild(posHr);\n  posTable.appendChild(posThead);\n  const posTbody = el('tbody');\n  for (const r of posRows) {\n    const tr = el('tr');\n    tr.appendChild(el('td', 'mono', r[0]));\n    tr.appendChild(el('td', undefined, r[1]));\n    tr.appendChild(el('td', undefined, r[2]));\n    posTbody.appendChild(tr);\n  }\n  posTable.appendChild(posTbody);\n  posCard.appendChild(posTable);\n  container.appendChild(posCard);\n\n  // 2. State Codes\n  const stateCard = el('div', 'ref-card');\n  stateCard.appendChild(el('h2', undefined, 'State & UT Codes'));\n  const stateTable = el('table', 'ref-table');\n  const stateThead = el('thead');\n  const stateHr = el('tr');\n  for (const h of ['Code', 'Jurisdiction', 'Notes']) stateHr.appendChild(el('th', undefined, h));\n  stateThead.appendChild(stateHr);\n  stateTable.appendChild(stateThead);\n\n  const stateTbody = el('tbody');\n  for (const [code, name] of Object.entries(STATE_CODES)) {\n    if (q && !code.toLowerCase().includes(q) && !name.toLowerCase().includes(q)) continue;\n    const tr = el('tr');\n    tr.appendChild(el('td', 'mono', code));\n    tr.appendChild(el('td', undefined, name));\n    tr.appendChild(el('td', undefined, 'Valid MCA code'));\n    stateTbody.appendChild(tr);\n  }\n  for (const [bad, sug] of Object.entries(STATE_SUGGESTIONS)) {\n    if (\n      q &&\n      !bad.toLowerCase().includes(q) &&\n      !sug.code.toLowerCase().includes(q) &&\n      !sug.name.toLowerCase().includes(q)\n    ) {\n      continue;\n    }\n    const tr = el('tr');\n    tr.appendChild(el('td', 'mono', bad));\n    tr.appendChild(el('td', undefined, sug.name));\n    tr.appendChild(el('td', undefined, `Common typo; use ${sug.code}`));\n    stateTbody.appendChild(tr);\n  }\n  stateTable.appendChild(stateTbody);\n  stateCard.appendChild(stateTable);\n  container.appendChild(stateCard);\n\n  // 3. Company Types\n  const typeCard = el('div', 'ref-card');\n  typeCard.appendChild(el('h2', undefined, 'Company Type Codes'));\n  const typeTable = el('table', 'ref-table');\n  const typeThead = el('thead');\n  const typeHr = el('tr');\n  for (const h of ['Code', 'Description']) typeHr.appendChild(el('th', undefined, h));\n  typeThead.appendChild(typeHr);\n  typeTable.appendChild(typeThead);\n  const typeTbody = el('tbody');\n  for (const [code, desc] of Object.entries(COMPANY_TYPES)) {\n    if (q && !code.toLowerCase().includes(q) && !desc.toLowerCase().includes(q)) continue;\n    const tr = el('tr');\n    tr.appendChild(el('td', 'mono', code));\n    tr.appendChild(el('td', undefined, desc));\n    typeTbody.appendChild(tr);\n  }\n  typeTable.appendChild(typeTbody);\n  typeCard.appendChild(typeTable);\n  container.appendChild(typeCard);\n\n  refView.appendChild(container);\n  if (document.activeElement !== refSearch && query !== '') {\n    refSearch.focus();\n    refSearch.setSelectionRange(query.length, query.length);\n  }\n}\n\n// Filtering & Sorting\nfunction getFilteredAndSortedItems(): ParsedItem[] {\n  const q = searchQuery.trim().toLowerCase();\n  const filtered = currentBatch.items.filter((item) => {\n    if (currentStatusFilter !== 'All' && item.status !== currentStatusFilter) return false;\n    if (kindFilter !== 'All' && item.kind !== kindFilter) return false;\n    if (listingFilter !== 'All' && item.listing !== listingFilter) return false;\n    if (stateFilter !== 'All' && item.state !== stateFilter) return false;\n    if (typeFilter !== 'All' && item.type !== typeFilter) return false;\n    if (decadeFilter !== 'All' && getDecade(item.year) !== decadeFilter) return false;\n    if (q) {\n      const haystack = [\n        item.normalized,\n        item.raw,\n        item.status,\n        item.kind,\n        item.listing,\n        item.state,\n        item.year,\n        item.type,\n        ...item.errors.map((e) => e.message),\n      ]\n        .join(' ')\n        .toLowerCase();\n      if (!haystack.includes(q)) return false;\n    }\n    return true;\n  });\n\n  const dir = sortAsc ? 1 : -1;\n  return [...filtered].sort((a, b) => {\n    if (sortKey === 'lineNumber') return (a.lineNumber - b.lineNumber) * dir;\n    const av = String(a[sortKey]);\n    const bv = String(b[sortKey]);\n    return av.localeCompare(bv) * dir;\n  });\n}\n\nfunction populateSelect(select: HTMLSelectElement, label: string, values: string[], current: string): void {\n  select.textContent = '';\n  const allOpt = el('option', undefined, `${label}: All`);\n  allOpt.value = 'All';\n  select.appendChild(allOpt);\n  for (const val of values) {\n    const opt = el('option', undefined, val);\n    opt.value = val;\n    select.appendChild(opt);\n  }\n  select.value = values.includes(current) ? current : 'All';\n}\n\nfunction renderFilterOptions(): void {\n  const kinds = Array.from(new Set(currentBatch.items.map((i) => i.kind))).sort();\n  const listings = Array.from(new Set(currentBatch.items.map((i) => i.listing))).sort();\n  const states = Array.from(new Set(currentBatch.items.map((i) => i.state))).sort();\n  const types = Array.from(new Set(currentBatch.items.map((i) => i.type))).sort();\n\n  populateSelect(kindSelect, 'Kind', kinds, kindFilter);\n  populateSelect(listingSelect, 'Listing', listings, listingFilter);\n  populateSelect(stateSelect, 'State', states, stateFilter);\n  populateSelect(typeSelect, 'Type', types, typeFilter);\n\n  const hasFilters =\n    searchQuery.trim() !== '' ||\n    kindFilter !== 'All' ||\n    listingFilter !== 'All' ||\n    stateFilter !== 'All' ||\n    typeFilter !== 'All' ||\n    decadeFilter !== 'All';\n  resetFiltersBtn.hidden = !hasFilters;\n}\n\nfunction updateCursorLine(): void {\n  const pos = textarea.selectionStart ?? 0;\n  currentCursorLine = textarea.value.slice(0, pos).split(/\\r?\\n/).length;\n  renderGutter();\n}\n\nfunction renderGutter(): void {\n  const lines = textarea.value.split(/\\r?\\n/);\n  const count = Math.max(1, lines.length);\n  const displayLines = textarea.value.length === 0 ? 0 : lines.length;\n  lineCountEl.textContent = `${displayLines} ${displayLines === 1 ? 'line' : 'lines'}`;\n\n  const issueCount = currentBatch.counts.invalid + currentBatch.counts.check;\n  footerStats.textContent = `${displayLines} lines · ${issueCount} ${issueCount === 1 ? 'issue' : 'issues'}`;\n\n  const statusByLine = new Map<number, Status>();\n  for (const item of currentBatch.items) {\n    statusByLine.set(item.lineNumber, item.status);\n  }\n\n  editorGutter.textContent = '';\n  for (let i = 1; i <= count; i++) {\n    const isCurrent = i === currentCursorLine;\n    const row = el('div', `gutter-line${isCurrent ? ' current-line' : ''}`);\n    const st = statusByLine.get(i);\n    if (st === 'Invalid') {\n      row.appendChild(el('span', 'gutter-dot gutter-dot-invalid'));\n    } else if (st === 'Check') {\n      row.appendChild(el('span', 'gutter-dot gutter-dot-check'));\n    }\n    row.appendChild(el('span', 'gutter-num', String(i)));\n    editorGutter.appendChild(row);\n  }\n}\n\nfunction renderSummaryBar(): void {\n  statusTabs.textContent = '';\n  const defs: Array<{ key: FilterKind; label: string; count: number; cls: string }> = [\n    { key: 'All', label: 'All', count: currentBatch.counts.total, cls: '' },\n    { key: 'Valid', label: 'Valid', count: currentBatch.counts.valid, cls: 'status-tab-valid' },\n    { key: 'Check', label: 'Check', count: currentBatch.counts.check, cls: 'status-tab-check' },\n    { key: 'Invalid', label: 'Invalid', count: currentBatch.counts.invalid, cls: 'status-tab-invalid' },\n  ];\n\n  for (const def of defs) {\n    const btn = el('button', `status-tab ${def.cls}`);\n    btn.type = 'button';\n    btn.setAttribute('aria-pressed', String(currentStatusFilter === def.key));\n    btn.appendChild(el('span', undefined, def.label));\n    btn.appendChild(el('span', 'tab-count', String(def.count)));\n    btn.addEventListener('click', () => {\n      currentStatusFilter = def.key;\n      renderSummaryBar();\n      renderTableAndCards();\n    });\n    statusTabs.appendChild(btn);\n  }\n\n  const total = currentBatch.counts.total;\n  if (total > 0) {\n    propValid.style.width = `${(currentBatch.counts.valid / total) * 100}%`;\n    propCheck.style.width = `${(currentBatch.counts.check / total) * 100}%`;\n    propInvalid.style.width = `${(currentBatch.counts.invalid / total) * 100}%`;\n  } else {\n    propValid.style.width = '0%';\n    propCheck.style.width = '0%';\n    propInvalid.style.width = '0%';\n  }\n\n  const hasItems = total > 0;\n  exportCsvBtn.disabled = !hasItems;\n  printBtn.disabled = !hasItems;\n\n  const selectedCount = currentBatch.items.filter((i) => checkedLines.has(i.lineNumber)).length;\n  const labelNode = exportCsvBtn.lastChild;\n  if (labelNode) {\n    labelNode.textContent = selectedCount > 0 ? `Export CSV (${selectedCount})` : 'Export CSV';\n  }\n}\n\nfunction renderBreakdownStrip(): void {\n  breakdownStrip.textContent = '';\n  if (currentBatch.items.length === 0) {\n    breakdownStrip.hidden = true;\n    return;\n  }\n\n  const stateCounts = new Map<string, number>();\n  const typeCounts = new Map<string, number>();\n  const decadeCounts = new Map<string, number>();\n\n  for (const item of currentBatch.items) {\n    if (item.state !== '—' && item.state !== 'Not encoded in LLPIN') {\n      stateCounts.set(item.state, (stateCounts.get(item.state) ?? 0) + 1);\n    }\n    if (item.type !== '—') {\n      typeCounts.set(item.type, (typeCounts.get(item.type) ?? 0) + 1);\n    }\n    const dec = getDecade(item.year);\n    if (dec) {\n      decadeCounts.set(dec, (decadeCounts.get(dec) ?? 0) + 1);\n    }\n  }\n\n  const addGroup = (\n    title: string,\n    map: Map<string, number>,\n    activeVal: string,\n    onToggle: (val: string) => void,\n  ) => {\n    if (map.size === 0) return;\n    const group = el('div', 'breakdown-group');\n    group.appendChild(el('span', 'breakdown-label', `${title}`));\n    const entries = Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5);\n    const maxVal = Math.max(...entries.map((e) => e[1]), 1);\n\n    for (const [val, cnt] of entries) {\n      const chip = el('button', 'breakdown-chip');\n      chip.type = 'button';\n      chip.setAttribute('aria-pressed', String(activeVal === val));\n      chip.appendChild(el('span', undefined, `${val} (${cnt})`));\n\n      const track = el('span', 'mini-bar-track');\n      const fill = el('span', 'mini-bar-fill');\n      fill.style.width = `${Math.round((cnt / maxVal) * 100)}%`;\n      track.appendChild(fill);\n      chip.appendChild(track);\n\n      chip.addEventListener('click', () => {\n        onToggle(activeVal === val ? 'All' : val);\n        renderFilterOptions();\n        renderBreakdownStrip();\n        renderTableAndCards();\n      });\n      group.appendChild(chip);\n    }\n    breakdownStrip.appendChild(group);\n  };\n\n  addGroup('State', stateCounts, stateFilter, (v) => (stateFilter = v));\n  addGroup('Type', typeCounts, typeFilter, (v) => (typeFilter = v));\n  addGroup('Decade', decadeCounts, decadeFilter, (v) => (decadeFilter = v));\n\n  breakdownStrip.hidden = breakdownStrip.childElementCount === 0;\n}\n\nfunction renderDetailDrawer(): void {\n  const item =\n    selectedLineNumber !== null\n      ? currentBatch.items.find((i) => i.lineNumber === selectedLineNumber) ?? null\n      : null;\n\n  if (!item) {\n    detailDrawer.hidden = true;\n    detailBackdrop.hidden = true;\n    detailDrawer.textContent = '';\n    return;\n  }\n\n  detailDrawer.hidden = false;\n  detailBackdrop.hidden = false;\n  detailDrawer.textContent = '';\n\n  const headerCls =\n    item.status === 'Valid'\n      ? 'drawer-header-valid'\n      : item.status === 'Check'\n        ? 'drawer-header-check'\n        : 'drawer-header-invalid';\n\n  const header = el('div', `drawer-header ${headerCls}`);\n  const headerLeft = el('div', 'drawer-header-left');\n  headerLeft.appendChild(createStatusPill(item.status));\n  headerLeft.appendChild(el('span', 'drawer-title', formatId(item.normalized)));\n  header.appendChild(headerLeft);\n\n  const closeBtn = el('button', 'btn btn-icon');\n  closeBtn.type = 'button';\n  closeBtn.setAttribute('aria-label', 'Close detail drawer');\n  closeBtn.appendChild(svgIcon('M4 4l8 8M12 4l-8 8'));\n  closeBtn.addEventListener('click', () => {\n    selectedLineNumber = null;\n    renderDetailDrawer();\n    renderTableAndCards();\n  });\n  header.appendChild(closeBtn);\n  detailDrawer.appendChild(header);\n\n  const body = el('div', 'drawer-body');\n\n  // Segments + Legend\n  if (item.segments.length > 0) {\n    const segSec = el('div');\n    segSec.appendChild(el('h3', 'drawer-section-title', `Segments · Line ${item.lineNumber}`));\n    const segGrid = el('div', 'segments-grid');\n    for (const seg of item.segments) {\n      const box = el('div', `segment-box ${getSegmentColorClass(seg.label)}`);\n      box.appendChild(el('span', 'segment-label', seg.label));\n      box.appendChild(el('span', 'segment-value', seg.value));\n      segGrid.appendChild(box);\n    }\n    segSec.appendChild(segGrid);\n\n    const legend = el('div', 'segment-legend');\n    const legendDefs: Array<[string, string]> = [\n      ['Listing', 'var(--seg-listing)'],\n      ['NIC', 'var(--seg-nic)'],\n      ['State', 'var(--seg-state)'],\n      ['Year', 'var(--seg-year)'],\n      ['Type', 'var(--seg-type)'],\n      ['Serial', 'var(--seg-serial)'],\n    ];\n    for (const [name, color] of legendDefs) {\n      const li = el('span', 'legend-item');\n      const dot = el('span', 'legend-dot');\n      dot.style.backgroundColor = color;\n      li.appendChild(dot);\n      li.appendChild(el('span', undefined, name));\n      legend.appendChild(li);\n    }\n    segSec.appendChild(legend);\n    body.appendChild(segSec);\n  }\n\n  // Fields in a two-column grid with icons\n  const fieldsSec = el('div');\n  fieldsSec.appendChild(el('h3', 'drawer-section-title', 'Decoded fields'));\n  const fGrid = el('div', 'fields-grid');\n  const fieldRows: Array<[string, string, string, string]> = [\n    ['Kind', item.kind, getKindMeaning(item.kind), 'M3 3h10v10H3V3Z'],\n    ['Listing', item.listing, getListingMeaning(item.listing), 'M3 11l3-4 3 2 4-5'],\n    ['State', item.state, item.kind === 'Company' ? 'MCA RoC jurisdiction' : '', 'M8 14s5-4.5 5-8A5 5 0 0 0 3 6c0 3.5 5 8 5 8Z'],\n    ['Year', item.year, item.kind === 'Company' ? 'Incorporation year' : '', 'M3 5h10v8H3V5ZM5 2v3M11 2v3'],\n    ['Type', item.type, item.kind === 'Company' ? 'Companies Act class' : '', 'M3 4h10M3 8h10M3 12h6'],\n  ];\n  for (const [k, v, meaning, iconPath] of fieldRows) {\n    const card = el('div', 'field-card');\n    const head = el('div', 'field-card-head');\n    head.appendChild(svgIcon(iconPath));\n    head.appendChild(el('span', undefined, k));\n    card.appendChild(head);\n    card.appendChild(el('div', 'field-card-val', v));\n    if (meaning) card.appendChild(el('span', 'field-meaning', meaning));\n    fGrid.appendChild(card);\n  }\n  fieldsSec.appendChild(fGrid);\n  body.appendChild(fieldsSec);\n\n  // Errors as callout cards\n  if (item.errors.length > 0) {\n    const errSec = el('div');\n    errSec.appendChild(el('h3', 'drawer-section-title', 'Issues & character positions'));\n\n    if (item.normalized.length > 0) {\n      const charPrev = el('div', 'char-preview');\n      const badIndices = new Set<number>();\n      for (const err of item.errors) {\n        for (let i = err.start; i < err.end; i++) badIndices.add(i);\n      }\n      for (let i = 0; i < item.normalized.length; i++) {\n        charPrev.appendChild(\n          el('span', badIndices.has(i) ? 'char-bad' : undefined, item.normalized[i]),\n        );\n      }\n      errSec.appendChild(charPrev);\n    }\n\n    const callouts = el('div', 'error-callouts');\n    for (const err of item.errors) {\n      const callout = el(\n        'div',\n        `error-callout ${err.severity === 'check' ? 'error-callout-check' : 'error-callout-error'}`,\n      );\n      const posLabel =\n        err.start === err.end ? `Pos ${err.start + 1}` : `Pos ${err.start + 1}–${err.end}`;\n      callout.appendChild(el('span', 'error-pos', posLabel));\n      callout.appendChild(el('span', undefined, err.message));\n      if (err.suggestion) {\n        callout.appendChild(el('span', 'suggestion-line', `Suggestion: ${err.suggestion}`));\n      }\n      callouts.appendChild(callout);\n    }\n    errSec.appendChild(callouts);\n    body.appendChild(errSec);\n  }\n\n  // Notes / Original raw\n  if (item.notes.length > 0 || item.raw !== item.normalized) {\n    const rawSec = el('div');\n    rawSec.appendChild(el('h3', 'drawer-section-title', 'Input normalization'));\n    if (item.notes.length > 0) {\n      rawSec.appendChild(el('div', 'field-meaning', `Cleaned: ${item.notes.join(' · ')}`));\n    }\n    if (item.raw !== item.normalized) {\n      rawSec.appendChild(el('div', 'field-meaning mono', `Original: ${item.raw}`));\n    }\n    body.appendChild(rawSec);\n  }\n\n  // Actions\n  const actions = el('div', 'drawer-actions');\n  const fix = getSuggestedFix(item);\n  if (fix) {\n    const applyBtn = el('button', 'btn btn-primary', fix.label);\n    applyBtn.type = 'button';\n    applyBtn.addEventListener('click', () => {\n      pushUndoState(textarea.value);\n      const lines = textarea.value.split(/\\r?\\n/);\n      if (item.lineNumber - 1 >= 0 && item.lineNumber - 1 < lines.length) {\n        lines[item.lineNumber - 1] = fix.fixed;\n        textarea.value = lines.join('\\n');\n        runCheck();\n      }\n    });\n    actions.appendChild(applyBtn);\n  }\n\n  const copySummaryBtn = el('button', 'btn', 'Copy summary');\n  copySummaryBtn.type = 'button';\n  copySummaryBtn.addEventListener('click', async () => {\n    try {\n      await navigator.clipboard.writeText(buildItemSummaryText(item));\n      copySummaryBtn.textContent = 'Copied';\n      window.setTimeout(() => {\n        copySummaryBtn.textContent = 'Copy summary';\n      }, 1500);\n    } catch {\n      // Clipboard unavailable\n    }\n  });\n  actions.appendChild(copySummaryBtn);\n\n  const mcaLink = el('a', 'btn', 'Verify on MCA');\n  mcaLink.href = 'https://www.mca.gov.in';\n  mcaLink.target = '_blank';\n  mcaLink.rel = 'noopener noreferrer';\n  mcaLink.appendChild(svgIcon('M9 3h4v4M13 3l-6 6M11 9v4H3V5h4'));\n  actions.appendChild(mcaLink);\n\n  body.appendChild(actions);\n  detailDrawer.appendChild(body);\n}\n\nfunction createEmptyState(): HTMLElement {\n  const wrap = el('div', 'empty-state');\n\n  const heroRow = el('div', 'empty-hero-row');\n  heroRow.appendChild(createEmptyIllustration());\n  const heroText = el('div');\n  heroText.appendChild(el('h2', undefined, 'No identifiers loaded'));\n  heroText.appendChild(\n    el('p', undefined, 'Paste a client list on the left, upload a file, or try a sample batch.'),\n  );\n  heroRow.appendChild(heroText);\n  wrap.appendChild(heroRow);\n\n  const cards = el('div', 'empty-action-cards');\n  const cardDefs: Array<[string, string, string, () => void]> = [\n    ['Paste list', 'From clipboard', 'M6 3h4v2H6V3ZM4 4H3v10h10V4h-1', () => pasteBtn.click()],\n    ['Upload file', '.txt or .csv', 'M8 10V3M5 6l3-3 3 3M3 12h10', () => fileInput.click()],\n    ['Try sample', '11 mixed lines', 'M3 4h10M3 8h10M3 12h6', () => sampleBtn.click()],\n  ];\n  for (const [title, desc, iconPath, handler] of cardDefs) {\n    const c = el('button', 'empty-action-card');\n    c.type = 'button';\n    c.appendChild(svgIcon(iconPath));\n    c.appendChild(el('span', 'empty-action-title', title));\n    c.appendChild(el('span', 'empty-action-desc', desc));\n    c.addEventListener('click', handler);\n    cards.appendChild(c);\n  }\n  wrap.appendChild(cards);\n\n  const ex = el('div', 'annotated-example');\n  const code = el('div', 'annotated-code');\n  const exParts: Array<[string, string]> = [\n    ['L', 'seg-c-listing'],\n    ['17110', 'seg-c-nic'],\n    ['MH', 'seg-c-state'],\n    ['1973', 'seg-c-year'],\n    ['PLC', 'seg-c-type'],\n    ['019786', 'seg-c-serial'],\n  ];\n  for (const [val, cls] of exParts) {\n    code.appendChild(el('span', `annotated-part ${cls}`, val));\n  }\n  ex.appendChild(code);\n\n  const legend = el('div', 'annotated-legend');\n  const parts: Array<[string, string]> = [\n    ['1', 'Listing (L/U)'],\n    ['2–6', 'NIC code'],\n    ['7–8', 'State / UT'],\n    ['9–12', 'Year'],\n    ['13–15', 'Company type'],\n    ['16–21', 'Serial number'],\n  ];\n  for (const [pos, desc] of parts) {\n    const item = el('div');\n    item.appendChild(el('strong', undefined, `${pos} `));\n    item.appendChild(el('span', undefined, desc));\n    legend.appendChild(item);\n  }\n  ex.appendChild(legend);\n  wrap.appendChild(ex);\n  return wrap;\n}\n\nfunction renderTableAndCards(): void {\n  tableScroll.textContent = '';\n\n  if (currentBatch.items.length === 0) {\n    tableScroll.appendChild(createEmptyState());\n    return;\n  }\n\n  const items = getFilteredAndSortedItems();\n  if (items.length === 0) {\n    const empty = el('div', 'empty-state');\n    empty.appendChild(el('p', undefined, 'No identifiers match the current filters.'));\n    tableScroll.appendChild(empty);\n    return;\n  }\n\n  // Desktop Table\n  const tableWrap = el('div', 'desktop-table-wrap');\n  const table = el('table', 'results-table');\n  const thead = el('thead');\n  const headRow = el('tr');\n\n  const checkTh = el('th', 'col-checkbox');\n  const allCb = el('input');\n  allCb.type = 'checkbox';\n  allCb.setAttribute('aria-label', 'Select all visible rows');\n  allCb.checked = items.length > 0 && items.every((i) => checkedLines.has(i.lineNumber));\n  allCb.addEventListener('change', () => {\n    for (const item of items) {\n      if (allCb.checked) checkedLines.add(item.lineNumber);\n      else checkedLines.delete(item.lineNumber);\n    }\n    renderSummaryBar();\n    renderTableAndCards();\n  });\n  checkTh.appendChild(allCb);\n  headRow.appendChild(checkTh);\n\n  const cols: Array<{ key: SortKey; label: string }> = [\n    { key: 'lineNumber', label: 'Line' },\n    { key: 'normalized', label: 'Identifier' },\n    { key: 'status', label: 'Status' },\n    { key: 'kind', label: 'Kind' },\n    { key: 'listing', label: 'Listing' },\n    { key: 'state', label: 'State' },\n    { key: 'year', label: 'Year' },\n    { key: 'type', label: 'Type' },\n  ];\n\n  for (const col of cols) {\n    const th = el('th');\n    const btn = el('button', 'sort-btn', col.label);\n    btn.type = 'button';\n    if (sortKey === col.key) {\n      btn.appendChild(svgIcon(sortAsc ? 'M4 10l4-4 4 4' : 'M4 6l4 4 4-4'));\n    }\n    btn.addEventListener('click', () => {\n      if (sortKey === col.key) sortAsc = !sortAsc;\n      else {\n        sortKey = col.key;\n        sortAsc = true;\n      }\n      renderTableAndCards();\n    });\n    th.appendChild(btn);\n    headRow.appendChild(th);\n  }\n  thead.appendChild(headRow);\n  table.appendChild(thead);\n\n  const tbody = el('tbody');\n  for (const item of items) {\n    const stripeCls =\n      item.status === 'Valid'\n        ? 'stripe-valid'\n        : item.status === 'Check'\n          ? 'stripe-check'\n          : 'stripe-invalid';\n    const tr = el(\n      'tr',\n      `result-row ${stripeCls}${selectedLineNumber === item.lineNumber ? ' active-row' : ''}`,\n    );\n    tr.tabIndex = 0;\n    tr.dataset.line = String(item.lineNumber);\n\n    const cbTd = el('td', 'col-checkbox');\n    const cb = el('input');\n    cb.type = 'checkbox';\n    cb.setAttribute('aria-label', `Select line ${item.lineNumber}`);\n    cb.checked = checkedLines.has(item.lineNumber);\n    cb.addEventListener('click', (e) => e.stopPropagation());\n    cb.addEventListener('change', () => {\n      if (cb.checked) checkedLines.add(item.lineNumber);\n      else checkedLines.delete(item.lineNumber);\n      renderSummaryBar();\n    });\n    cbTd.appendChild(cb);\n    tr.appendChild(cbTd);\n\n    tr.appendChild(el('td', 'mono', String(item.lineNumber)));\n\n    const idTd = el('td');\n    const idCell = el('div', 'id-cell');\n    idCell.appendChild(renderSegmentedIdentifier(item));\n    const copyBtn = el('button', 'btn btn-icon row-copy-btn col-copy');\n    copyBtn.type = 'button';\n    copyBtn.setAttribute('aria-label', `Copy ${item.normalized}`);\n    copyBtn.appendChild(svgIcon('M5 5h7v8H5V5ZM3 3h7v2H3V3Z'));\n    copyBtn.addEventListener('click', async (e) => {\n      e.stopPropagation();\n      try {\n        await navigator.clipboard.writeText(item.normalized);\n        copyBtn.textContent = '';\n        copyBtn.appendChild(svgIcon('M3.5 8.5L6.5 11.5L12.5 4.5'));\n        window.setTimeout(() => {\n          copyBtn.textContent = '';\n          copyBtn.appendChild(svgIcon('M5 5h7v8H5V5ZM3 3h7v2H3V3Z'));\n        }, 1200);\n      } catch {\n        // Clipboard unavailable\n      }\n    });\n    idCell.appendChild(copyBtn);\n    idTd.appendChild(idCell);\n    tr.appendChild(idTd);\n\n    const statusTd = el('td');\n    statusTd.appendChild(createStatusPill(item.status));\n    tr.appendChild(statusTd);\n\n    tr.appendChild(el('td', undefined, item.kind));\n\n    const listTd = el('td');\n    listTd.appendChild(\n      item.listing !== '—' ? el('span', 'soft-badge', item.listing) : el('span', undefined, '—'),\n    );\n    tr.appendChild(listTd);\n\n    tr.appendChild(el('td', undefined, item.state));\n    tr.appendChild(el('td', 'mono', item.year));\n\n    const typeTd = el('td');\n    typeTd.appendChild(\n      item.type !== '—' ? el('span', 'soft-badge', item.type) : el('span', undefined, '—'),\n    );\n    tr.appendChild(typeTd);\n\n    tr.addEventListener('click', () => {\n      selectedLineNumber = item.lineNumber;\n      renderDetailDrawer();\n      renderTableAndCards();\n    });\n    tr.addEventListener('keydown', (e) => {\n      if (e.key === 'Enter' || e.key === ' ') {\n        e.preventDefault();\n        selectedLineNumber = item.lineNumber;\n        renderDetailDrawer();\n        renderTableAndCards();\n      }\n    });\n\n    tbody.appendChild(tr);\n  }\n  table.appendChild(tbody);\n  tableWrap.appendChild(table);\n  tableScroll.appendChild(tableWrap);\n\n  // Mobile Cards\n  const cardsWrap = el('div', 'mobile-cards');\n  for (const item of items) {\n    const stripeCls =\n      item.status === 'Valid'\n        ? 'stripe-valid'\n        : item.status === 'Check'\n          ? 'stripe-check'\n          : 'stripe-invalid';\n    const card = el(\n      'article',\n      `mobile-card ${stripeCls}${selectedLineNumber === item.lineNumber ? ' active-row' : ''}`,\n    );\n    const top = el('div', 'mobile-card-top');\n    const left = el('div');\n    left.appendChild(el('span', 'meta-label', `Line ${item.lineNumber}`));\n    left.appendChild(renderSegmentedIdentifier(item));\n    top.appendChild(left);\n    top.appendChild(createStatusPill(item.status));\n    card.appendChild(top);\n\n    const meta = el('div', 'mobile-card-meta');\n    for (const [label, val] of [\n      ['Kind', item.kind],\n      ['State', item.state],\n      ['Year', item.year],\n      ['Type', item.type],\n    ]) {\n      const cell = el('div');\n      cell.appendChild(el('span', 'meta-label', label));\n      cell.appendChild(el('span', undefined, val));\n      meta.appendChild(cell);\n    }\n    card.appendChild(meta);\n\n    const actions = el('div', 'mobile-card-actions');\n    const inspectBtn = el('button', 'btn', 'Details');\n    inspectBtn.type = 'button';\n    inspectBtn.addEventListener('click', () => {\n      selectedLineNumber = item.lineNumber;\n      renderDetailDrawer();\n      renderTableAndCards();\n    });\n    const mCopyBtn = el('button', 'btn', 'Copy');\n    mCopyBtn.type = 'button';\n    mCopyBtn.addEventListener('click', async () => {\n      try {\n        await navigator.clipboard.writeText(item.normalized);\n        mCopyBtn.textContent = 'Copied';\n        window.setTimeout(() => (mCopyBtn.textContent = 'Copy'), 1200);\n      } catch {\n        // Clipboard unavailable\n      }\n    });\n    actions.appendChild(inspectBtn);\n    actions.appendChild(mCopyBtn);\n    card.appendChild(actions);\n    cardsWrap.appendChild(card);\n  }\n  tableScroll.appendChild(cardsWrap);\n}\n\nfunction updateMobileView(view: MobileView): void {\n  activeMobileView = view;\n  mobileInputTab.setAttribute('aria-selected', String(view === 'input'));\n  mobileResultsTab.setAttribute('aria-selected', String(view === 'results'));\n  inputPanel.classList.toggle('panel-hidden-mobile', view !== 'input');\n  resultsPanel.classList.toggle('panel-hidden-mobile', view !== 'results');\n}\n\nfunction switchMainTab(tab: MainTab): void {\n  activeMainTab = tab;\n  checkTabBtn.setAttribute('aria-selected', String(tab === 'check'));\n  refTabBtn.setAttribute('aria-selected', String(tab === 'reference'));\n  workspace.hidden = tab !== 'check';\n  mobileViewTabs.hidden = tab !== 'check';\n  refView.hidden = tab !== 'reference';\n  if (tab === 'reference' && refView.childElementCount === 0) {\n    renderCodeReference();\n  }\n}\n\nfunction runCheck(): void {\n  currentBatch = parseInput(textarea.value);\n  if (currentBatch.capped) {\n    capBanner.hidden = false;\n    capBanner.textContent = `Capped at 2,000 non-blank lines (${currentBatch.omittedCount} omitted).`;\n  } else {\n    capBanner.hidden = true;\n  }\n\n  const validLines = new Set(currentBatch.items.map((i) => i.lineNumber));\n  for (const ln of Array.from(checkedLines)) {\n    if (!validLines.has(ln)) checkedLines.delete(ln);\n  }\n  if (selectedLineNumber !== null && !validLines.has(selectedLineNumber)) {\n    selectedLineNumber = null;\n  }\n\n  renderGutter();\n  renderFilterOptions();\n  renderSummaryBar();\n  renderBreakdownStrip();\n  renderTableAndCards();\n  renderDetailDrawer();\n}\n\n// Event Listeners\nlet debounceTimer: number | undefined;\ntextarea.addEventListener('input', () => {\n  updateCursorLine();\n  window.clearTimeout(debounceTimer);\n  debounceTimer = window.setTimeout(runCheck, 180);\n});\n\ntextarea.addEventListener('click', updateCursorLine);\ntextarea.addEventListener('keyup', updateCursorLine);\n\ntextarea.addEventListener('scroll', () => {\n  editorGutter.scrollTop = textarea.scrollTop;\n});\n\npasteBtn.addEventListener('click', async () => {\n  try {\n    const text = await navigator.clipboard.readText();\n    if (text) {\n      pushUndoState(textarea.value);\n      textarea.value = text;\n      runCheck();\n      if (window.innerWidth < 768) updateMobileView('results');\n    }\n  } catch {\n    textarea.focus();\n  }\n});\n\nuploadBtn.addEventListener('click', () => fileInput.click());\n\nasync function handleFile(file: File): Promise<void> {\n  const raw = await file.text();\n  const content = extractIdentifiersFromFile(raw, file.name);\n  pushUndoState(textarea.value);\n  textarea.value = content;\n  runCheck();\n  if (window.innerWidth < 768) updateMobileView('results');\n}\n\nfileInput.addEventListener('change', () => {\n  const file = fileInput.files?.[0];\n  if (file) void handleFile(file);\n  fileInput.value = '';\n});\n\ninputPanel.addEventListener('dragover', (e) => {\n  e.preventDefault();\n  inputPanel.classList.add('drag-over');\n});\n\ninputPanel.addEventListener('dragleave', () => {\n  inputPanel.classList.remove('drag-over');\n});\n\ninputPanel.addEventListener('drop', (e) => {\n  e.preventDefault();\n  inputPanel.classList.remove('drag-over');\n  const file = e.dataTransfer?.files?.[0];\n  if (file) void handleFile(file);\n});\n\nsampleBtn.addEventListener('click', () => {\n  pushUndoState(textarea.value);\n  textarea.value = EXAMPLE_INPUT;\n  runCheck();\n  if (window.innerWidth < 768) updateMobileView('results');\n});\n\nclearBtn.addEventListener('click', () => {\n  if (textarea.value === '') return;\n  pushUndoState(textarea.value);\n  textarea.value = '';\n  currentStatusFilter = 'All';\n  searchQuery = '';\n  searchInput.value = '';\n  kindFilter = 'All';\n  listingFilter = 'All';\n  stateFilter = 'All';\n  typeFilter = 'All';\n  decadeFilter = 'All';\n  checkedLines.clear();\n  selectedLineNumber = null;\n  runCheck();\n  textarea.focus();\n});\n\nundoBtn.addEventListener('click', () => {\n  const prev = undoStack.pop();\n  undoBtn.disabled = undoStack.length === 0;\n  if (prev !== undefined) {\n    textarea.value = prev;\n    runCheck();\n  }\n});\n\nsearchInput.addEventListener('input', () => {\n  searchQuery = searchInput.value;\n  renderFilterOptions();\n  renderTableAndCards();\n});\n\nkindSelect.addEventListener('change', () => {\n  kindFilter = kindSelect.value;\n  renderFilterOptions();\n  renderTableAndCards();\n});\n\nlistingSelect.addEventListener('change', () => {\n  listingFilter = listingSelect.value;\n  renderFilterOptions();\n  renderTableAndCards();\n});\n\nstateSelect.addEventListener('change', () => {\n  stateFilter = stateSelect.value;\n  renderFilterOptions();\n  renderTableAndCards();\n});\n\ntypeSelect.addEventListener('change', () => {\n  typeFilter = typeSelect.value;\n  renderFilterOptions();\n  renderTableAndCards();\n});\n\nresetFiltersBtn.addEventListener('click', () => {\n  searchQuery = '';\n  searchInput.value = '';\n  kindFilter = 'All';\n  listingFilter = 'All';\n  stateFilter = 'All';\n  typeFilter = 'All';\n  decadeFilter = 'All';\n  renderFilterOptions();\n  renderBreakdownStrip();\n  renderTableAndCards();\n});\n\nmobileFilterToggle.addEventListener('click', () => {\n  const open = filterControls.classList.toggle('open');\n  mobileFilterToggle.setAttribute('aria-expanded', String(open));\n});\n\nexportCsvBtn.addEventListener('click', () => {\n  const selected = currentBatch.items.filter((i) => checkedLines.has(i.lineNumber));\n  const toExport = selected.length > 0 ? selected : getFilteredAndSortedItems();\n  if (toExport.length === 0) return;\n  const csv = buildCsv(toExport);\n  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });\n  const url = URL.createObjectURL(blob);\n  const a = document.createElement('a');\n  a.href = url;\n  a.download = 'siglum-report.csv';\n  document.body.appendChild(a);\n  a.click();\n  a.remove();\n  URL.revokeObjectURL(url);\n});\n\nprintBtn.addEventListener('click', () => {\n  const now = new Date().toLocaleString();\n  const c = currentBatch.counts;\n  printMeta.textContent = `Generated ${now} · Total: ${c.total} · Valid: ${c.valid} · Check: ${c.check} · Invalid: ${c.invalid}`;\n  window.print();\n});\n\ndetailBackdrop.addEventListener('click', () => {\n  selectedLineNumber = null;\n  renderDetailDrawer();\n  renderTableAndCards();\n});\n\ncheckTabBtn.addEventListener('click', () => switchMainTab('check'));\nrefTabBtn.addEventListener('click', () => switchMainTab('reference'));\nmobileInputTab.addEventListener('click', () => updateMobileView('input'));\nmobileResultsTab.addEventListener('click', () => updateMobileView('results'));\n\n// Keyboard shortcuts: / search, up/down move rows, Enter opens, Esc closes\ndocument.addEventListener('keydown', (e) => {\n  if (activeMainTab !== 'check') return;\n  const activeTag = document.activeElement?.tagName;\n  const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';\n\n  if (e.key === '/' && !isTyping) {\n    e.preventDefault();\n    searchInput.focus();\n    return;\n  }\n\n  if (e.key === 'Escape') {\n    if (selectedLineNumber !== null) {\n      selectedLineNumber = null;\n      renderDetailDrawer();\n      renderTableAndCards();\n    } else if (document.activeElement === searchInput) {\n      searchInput.blur();\n    }\n    return;\n  }\n\n  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !isTyping) {\n    const items = getFilteredAndSortedItems();\n    if (items.length === 0) return;\n    e.preventDefault();\n    const idx = items.findIndex((i) => i.lineNumber === selectedLineNumber);\n    const nextIdx =\n      e.key === 'ArrowDown'\n        ? idx < 0\n          ? 0\n          : Math.min(items.length - 1, idx + 1)\n        : idx < 0\n          ? 0\n          : Math.max(0, idx - 1);\n    selectedLineNumber = items[nextIdx].lineNumber;\n    renderTableAndCards();\n    const row = tableScroll.querySelector<HTMLElement>(`tr[data-line=\"${selectedLineNumber}\"]`);\n    row?.focus();\n    row?.scrollIntoView({ block: 'nearest' });\n  }\n});\n\nupdateMobileView(activeMobileView);\nrunCheck();\n",
      "Overwrite": true,
      "Path": "c:\\Users\\Parthivi Jain\\Desktop\\Projects\\Siglum\\src\\ui.ts"
    }
  }
]
~~~~

## MODEL GENERIC

Created At: 2026-12-27T10:11:36+05:30
Completed At: 2026-12-27T10:13:11+05:30
Made 1 replacement in c:\Users\Parthivi Jain\Desktop\Projects\Siglum\index.html starting at line 9 (+1/-1 lines).

## MODEL GENERIC

Created At: 2026-12-27T10:12:13+05:30
Completed At: 2026-12-27T10:13:11+05:30
Created file.

## MODEL GENERIC

Created At: 2026-12-27T10:13:09+05:30
Completed At: 2026-12-27T10:13:11+05:30
Created file.

## MODEL PLANNER_RESPONSE

Done
