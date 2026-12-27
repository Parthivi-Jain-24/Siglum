import './style.css';
import { parseInput, type BatchResult, type Kind, type ParsedItem, type Status } from './parse';
import { COMPANY_TYPES, STATE_CODES, STATE_SUGGESTIONS } from './rules';

type FilterKind = 'All' | Status;
type MainTab = 'check' | 'reference';
type MobileView = 'input' | 'results';
type SortKey = 'lineNumber' | 'normalized' | 'status' | 'kind' | 'listing' | 'state' | 'year' | 'type';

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

const TRUNCATE_LIMIT = 64;

let activeMainTab: MainTab = 'check';
let activeMobileView: MobileView = 'input';
let currentStatusFilter: FilterKind = 'All';
let searchQuery = '';
let kindFilter = 'All';
let listingFilter = 'All';
let stateFilter = 'All';
let typeFilter = 'All';
let decadeFilter = 'All';
let sortKey: SortKey = 'lineNumber';
let sortAsc = true;
let currentCursorLine = 1;

let currentBatch: BatchResult = parseInput('');
let selectedLineNumber: number | null = null;
const checkedLines = new Set<number>();
const undoStack: string[] = [];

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

function svgIcon(pathD: string, extraCircle?: boolean): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');

  if (extraCircle) {
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', '8');
    circle.setAttribute('cy', '8');
    circle.setAttribute('r', '6');
    circle.setAttribute('stroke', 'currentColor');
    circle.setAttribute('stroke-width', '1.5');
    svg.appendChild(circle);
  }

  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', pathD);
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.5');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path);
  return svg;
}

function createBrandLogo(): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 28 28');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', 'brand-logo');
  svg.setAttribute('aria-hidden', 'true');

  const rect = document.createElementNS(ns, 'rect');
  rect.setAttribute('x', '1');
  rect.setAttribute('y', '1');
  rect.setAttribute('width', '26');
  rect.setAttribute('height', '26');
  rect.setAttribute('rx', '6');
  rect.setAttribute('fill', '#0F766E');
  rect.setAttribute('stroke', '#C8912E');
  rect.setAttribute('stroke-width', '1.5');

  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M17.5 9.5C17.5 8.1 16 7 14 7C12 7 10.5 8.1 10.5 9.5C10.5 11.2 12.2 12 14 12.8C15.8 13.6 17.5 14.4 17.5 16.5C17.5 17.9 16 19 14 19C12 19 10.5 17.9 10.5 16.5');
  path.setAttribute('stroke', '#FFFFFF');
  path.setAttribute('stroke-width', '2.1');
  path.setAttribute('stroke-linecap', 'round');

  const dot = document.createElementNS(ns, 'circle');
  dot.setAttribute('cx', '20.5');
  dot.setAttribute('cy', '7.5');
  dot.setAttribute('r', '2');
  dot.setAttribute('fill', '#C8912E');

  svg.appendChild(rect);
  svg.appendChild(path);
  svg.appendChild(dot);
  return svg;
}

function createEmptyIllustration(): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 64 64');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', 'empty-illustration');
  svg.setAttribute('aria-hidden', 'true');

  const doc = document.createElementNS(ns, 'rect');
  doc.setAttribute('x', '10');
  doc.setAttribute('y', '8');
  doc.setAttribute('width', '34');
  doc.setAttribute('height', '44');
  doc.setAttribute('rx', '4');
  doc.setAttribute('fill', '#FFFFFF');
  doc.setAttribute('stroke', 'currentColor');
  doc.setAttribute('stroke-width', '2');

  const l1 = document.createElementNS(ns, 'path');
  l1.setAttribute('d', 'M18 20h18M18 28h14M18 36h10');
  l1.setAttribute('stroke', '#C8C3B8');
  l1.setAttribute('stroke-width', '2');
  l1.setAttribute('stroke-linecap', 'round');

  const glass = document.createElementNS(ns, 'circle');
  glass.setAttribute('cx', '42');
  glass.setAttribute('cy', '42');
  glass.setAttribute('r', '10');
  glass.setAttribute('fill', '#F3F1EC');
  glass.setAttribute('stroke', '#C8912E');
  glass.setAttribute('stroke-width', '2.5');

  const handle = document.createElementNS(ns, 'path');
  handle.setAttribute('d', 'M49.5 49.5L56 56');
  handle.setAttribute('stroke', '#C8912E');
  handle.setAttribute('stroke-width', '3');
  handle.setAttribute('stroke-linecap', 'round');

  svg.appendChild(doc);
  svg.appendChild(l1);
  svg.appendChild(glass);
  svg.appendChild(handle);
  return svg;
}

function getSegmentColorClass(label: string): string {
  const key = label.toLowerCase();
  if (key === 'listing' || key === 'prefix') return 'seg-c-listing';
  if (key === 'nic') return 'seg-c-nic';
  if (key === 'state') return 'seg-c-state';
  if (key === 'year') return 'seg-c-year';
  if (key === 'type') return 'seg-c-type';
  return 'seg-c-serial';
}

function createStatusIcon(status: Status): SVGSVGElement {
  if (status === 'Valid') return svgIcon('M3.5 8.5L6.5 11.5L12.5 4.5');
  if (status === 'Check') return svgIcon('M8 4.8V8.4M8 11.2H8.01', true);
  return svgIcon('M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5');
}

function createStatusPill(status: Status): HTMLElement {
  const cls =
    status === 'Valid' ? 'status-valid' : status === 'Check' ? 'status-check' : 'status-invalid';
  const pill = el('span', `status-pill ${cls}`);
  pill.appendChild(createStatusIcon(status));
  pill.appendChild(el('span', undefined, status));
  return pill;
}

function renderSegmentedIdentifier(item: ParsedItem): HTMLElement {
  const wrap = el('span', 'id-text');
  if (item.segments.length <= 1 || item.normalized.length > TRUNCATE_LIMIT) {
    wrap.textContent =
      item.normalized.length > TRUNCATE_LIMIT
        ? `${item.normalized.slice(0, TRUNCATE_LIMIT)}…`
        : item.normalized;
    return wrap;
  }
  for (const seg of item.segments) {
    wrap.appendChild(el('span', `id-seg ${getSegmentColorClass(seg.label)}`, seg.value));
  }
  return wrap;
}

function formatId(value: string): string {
  return value.length > TRUNCATE_LIMIT ? `${value.slice(0, TRUNCATE_LIMIT)}…` : value;
}

function getDecade(year: string): string {
  if (!/^\d{4}$/.test(year)) return '';
  return `${year.slice(0, 3)}0s`;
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

function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    rows.push(row);
  }
  return rows;
}

function extractIdentifiersFromFile(text: string, fileName: string): string {
  const isCsv = fileName.toLowerCase().endsWith('.csv');
  if (!isCsv) return text;

  const rows = parseCsvRows(text);
  const extracted: string[] = [];
  const idLike = (v: string): boolean => {
    const u = v.toUpperCase().replace(/\s+/g, '');
    return /^[LU][A-Z0-9]{14,24}$/.test(u) || /^[A-Z]{3}-?\d{4}$/.test(u) || /^F\d{5}$/.test(u);
  };

  for (let idx = 0; idx < rows.length; idx++) {
    const cells = rows[idx].filter(Boolean);
    if (cells.length === 0) continue;
    const matches = cells.filter(idLike);
    if (matches.length > 0) {
      extracted.push(...matches);
    } else if (idx === 0 && cells.some((c) => /^(cin|llpin|identifier|line|status)$/i.test(c))) {
      continue;
    } else if (cells.length === 1) {
      extracted.push(cells[0]);
    } else {
      extracted.push(cells.join(' '));
    }
  }
  return extracted.join('\n');
}

function getSuggestedFix(item: ParsedItem): { fixed: string; label: string } | null {
  const norm = item.normalized;
  if (/^[A-Z]{3}\d{4}$/.test(norm)) {
    const fixed = `${norm.slice(0, 3)}-${norm.slice(3)}`;
    return { fixed, label: `Apply ${fixed}` };
  }
  if (norm.length === 21) {
    const chars = norm.split('');
    let changed = false;
    const fixDigits = (start: number, end: number) => {
      for (let i = start; i < end; i++) {
        if (chars[i] === 'O') {
          chars[i] = '0';
          changed = true;
        } else if (chars[i] === 'I') {
          chars[i] = '1';
          changed = true;
        }
      }
    };
    fixDigits(1, 6);
    fixDigits(8, 12);
    fixDigits(15, 21);

    const stateCode = norm.slice(6, 8);
    if (STATE_SUGGESTIONS[stateCode]) {
      const rep = STATE_SUGGESTIONS[stateCode].code;
      chars[6] = rep[0];
      chars[7] = rep[1];
      changed = true;
    }

    if (changed) {
      const fixed = chars.join('');
      return { fixed, label: `Apply ${fixed}` };
    }
  }
  return null;
}

function pushUndoState(value: string): void {
  undoStack.push(value);
  if (undoStack.length > 25) undoStack.shift();
  undoBtn.disabled = undoStack.length === 0;
}

function getKindMeaning(kind: Kind): string {
  if (kind === 'Company') return 'Company registered under the Companies Act';
  if (kind === 'LLP') return 'Limited Liability Partnership';
  return 'Unrecognised entity format';
}

function getListingMeaning(listing: string): string {
  if (listing === 'Listed') return 'Shares listed on a recognised stock exchange';
  if (listing === 'Unlisted') return 'Not listed on a stock exchange';
  return 'Not applicable';
}

function buildItemSummaryText(item: ParsedItem): string {
  const lines = [
    `Identifier: ${item.normalized}`,
    `Status: ${item.status}`,
    `Kind: ${item.kind} (${getKindMeaning(item.kind)})`,
    `Listing: ${item.listing}`,
    `State: ${item.state}`,
    `Year: ${item.year}`,
    `Type: ${item.type}`,
  ];
  if (item.errors.length > 0) {
    lines.push('Issues:');
    for (const err of item.errors) {
      lines.push(`- [${err.start + 1}..${err.end}] ${err.message}`);
    }
  }
  return lines.join('\n');
}

// Build Shell DOM
const app = document.getElementById('app')!;
const shell = el('div', 'app-shell');

// Top bar
const topbar = el('header', 'topbar');
const topbarLeft = el('div', 'topbar-left');
const brand = el('div', 'brand');
brand.appendChild(createBrandLogo());
brand.appendChild(el('span', undefined, 'Siglum'));
topbarLeft.appendChild(brand);

const navTabs = el('nav', 'nav-tabs');
navTabs.setAttribute('aria-label', 'Primary');
const checkTabBtn = el('button', 'nav-tab', 'Check');
checkTabBtn.type = 'button';
checkTabBtn.setAttribute('aria-selected', 'true');
const refTabBtn = el('button', 'nav-tab', 'Code reference');
refTabBtn.type = 'button';
refTabBtn.setAttribute('aria-selected', 'false');
navTabs.appendChild(checkTabBtn);
navTabs.appendChild(refTabBtn);
topbarLeft.appendChild(navTabs);

const privacyNote = el('div', 'privacy-note');
privacyNote.appendChild(svgIcon('M4 7V5a4 4 0 0 1 8 0v2M3 7h10v6H3V7Z'));
privacyNote.appendChild(el('span', undefined, 'Private · runs locally in your browser'));

topbar.appendChild(topbarLeft);
topbar.appendChild(privacyNote);
shell.appendChild(topbar);

// Mobile view switcher
const mobileViewTabs = el('div', 'mobile-view-tabs');
const mobileInputTab = el('button', 'mobile-view-tab', 'Input');
mobileInputTab.type = 'button';
mobileInputTab.setAttribute('aria-selected', 'true');
const mobileResultsTab = el('button', 'mobile-view-tab', 'Results');
mobileResultsTab.type = 'button';
mobileResultsTab.setAttribute('aria-selected', 'false');
mobileViewTabs.appendChild(mobileInputTab);
mobileViewTabs.appendChild(mobileResultsTab);
shell.appendChild(mobileViewTabs);

// Workspace (Check Tab)
const workspace = el('div', 'workspace');

// Left Input Panel (340px)
const inputPanel = el('section', 'input-panel');
const inputHeader = el('div', 'panel-header');
const inputTitleGroup = el('div', 'panel-title-group');
inputTitleGroup.appendChild(svgIcon('M3 3h10v10H3V3ZM5 6h6M5 9h4'));
inputTitleGroup.appendChild(el('span', 'panel-title', 'Identifiers'));
const lineCountEl = el('span', 'line-count', '0 lines');
inputTitleGroup.appendChild(lineCountEl);
inputHeader.appendChild(inputTitleGroup);
inputPanel.appendChild(inputHeader);

const inputActions = el('div', 'input-actions');
const pasteBtn = el('button', 'btn btn-primary', 'Paste');
pasteBtn.type = 'button';
pasteBtn.prepend(svgIcon('M6 3h4v2H6V3ZM4 4H3v10h10V4h-1'));

const uploadBtn = el('button', 'btn', 'Upload');
uploadBtn.type = 'button';
uploadBtn.prepend(svgIcon('M8 10V3M5 6l3-3 3 3M3 12h10'));

const fileInput = el('input');
fileInput.type = 'file';
fileInput.accept = '.txt,.csv,text/plain,text/csv';
fileInput.hidden = true;

const sampleBtn = el('button', 'btn', 'Sample');
sampleBtn.type = 'button';

const clearBtn = el('button', 'btn btn-ghost', 'Clear');
clearBtn.type = 'button';

const undoBtn = el('button', 'btn btn-ghost', 'Undo');
undoBtn.type = 'button';
undoBtn.disabled = true;

inputActions.appendChild(pasteBtn);
inputActions.appendChild(uploadBtn);
inputActions.appendChild(sampleBtn);
inputActions.appendChild(clearBtn);
inputActions.appendChild(undoBtn);
inputActions.appendChild(fileInput);
inputPanel.appendChild(inputActions);

const editorWrap = el('div', 'editor-wrap');
const editorGutter = el('div', 'editor-gutter');
editorGutter.setAttribute('aria-hidden', 'true');
const textarea = el('textarea', 'editor-textarea');
textarea.id = 'identifier-input';
textarea.setAttribute('aria-label', 'CIN or LLPIN list');
textarea.placeholder = 'Paste CINs or LLPINs (one per line)\nor drop a .txt / .csv file here';
textarea.spellcheck = false;
editorWrap.appendChild(editorGutter);
editorWrap.appendChild(textarea);
inputPanel.appendChild(editorWrap);

const capBanner = el('div', 'cap-banner');
capBanner.hidden = true;
inputPanel.appendChild(capBanner);

const inputFooter = el('div', 'input-footer');
const footerHint = el('span', undefined, 'Drop .txt / .csv · max 2,000');
const footerStats = el('span', 'input-footer-stats', '0 lines · 0 issues');
inputFooter.appendChild(footerHint);
inputFooter.appendChild(footerStats);
inputPanel.appendChild(inputFooter);

workspace.appendChild(inputPanel);

// Right Results Panel
const resultsPanel = el('section', 'results-panel');

// Print Header
const printHeader = el('div', 'print-header');
printHeader.appendChild(el('h1', undefined, 'Siglum — Identifier Check Report'));
const printMeta = el('div', 'print-meta');
printHeader.appendChild(printMeta);
resultsPanel.appendChild(printHeader);

// Summary Bar + Proportion Bar
const summaryBar = el('div', 'summary-bar');
const statusTabs = el('div', 'status-tabs');
statusTabs.setAttribute('aria-live', 'polite');

const exportActions = el('div', 'export-actions');
const exportCsvBtn = el('button', 'btn', 'Export CSV');
exportCsvBtn.type = 'button';
exportCsvBtn.prepend(svgIcon('M8 3v7M5 7l3 3 3-3M3 12h10'));

const printBtn = el('button', 'btn btn-ghost', 'Print report');
printBtn.type = 'button';
printBtn.prepend(svgIcon('M4 6V3h8v3M4 11H3V7h10v4h-1M5 10h6v3H5v-3Z'));

exportActions.appendChild(exportCsvBtn);
exportActions.appendChild(printBtn);
summaryBar.appendChild(statusTabs);
summaryBar.appendChild(exportActions);
resultsPanel.appendChild(summaryBar);

const proportionBar = el('div', 'proportion-bar');
const propValid = el('div', 'prop-seg-valid');
const propCheck = el('div', 'prop-seg-check');
const propInvalid = el('div', 'prop-seg-invalid');
proportionBar.appendChild(propValid);
proportionBar.appendChild(propCheck);
proportionBar.appendChild(propInvalid);
resultsPanel.appendChild(proportionBar);

// Filter Bar
const filterBar = el('div', 'filter-bar');
const searchRow = el('div', 'search-row');
const searchWrap = el('div', 'search-wrap');
searchWrap.appendChild(svgIcon('M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10ZM14 14l-3.2-3.2'));
const searchInput = el('input', 'input-control search-input');
searchInput.type = 'search';
searchInput.placeholder = 'Search identifier, state, type, message…';
searchInput.setAttribute('aria-label', 'Search results');
searchWrap.appendChild(searchInput);
searchWrap.appendChild(el('span', 'search-shortcut', '/'));
searchRow.appendChild(searchWrap);

const mobileFilterToggle = el('button', 'btn mobile-filter-toggle', 'Filters');
mobileFilterToggle.type = 'button';
mobileFilterToggle.setAttribute('aria-expanded', 'false');
searchRow.appendChild(mobileFilterToggle);
filterBar.appendChild(searchRow);

const filterControls = el('div', 'filter-controls');
const kindSelect = el('select', 'select-control');
kindSelect.setAttribute('aria-label', 'Filter by kind');
const listingSelect = el('select', 'select-control');
listingSelect.setAttribute('aria-label', 'Filter by listing');
const stateSelect = el('select', 'select-control');
stateSelect.setAttribute('aria-label', 'Filter by state');
const typeSelect = el('select', 'select-control');
typeSelect.setAttribute('aria-label', 'Filter by type');
const resetFiltersBtn = el('button', 'btn btn-ghost', 'Reset');
resetFiltersBtn.type = 'button';
resetFiltersBtn.hidden = true;

filterControls.appendChild(kindSelect);
filterControls.appendChild(listingSelect);
filterControls.appendChild(stateSelect);
filterControls.appendChild(typeSelect);
filterControls.appendChild(resetFiltersBtn);
filterBar.appendChild(filterControls);
resultsPanel.appendChild(filterBar);

// Breakdown Strip
const breakdownStrip = el('div', 'breakdown-strip');
breakdownStrip.hidden = true;
resultsPanel.appendChild(breakdownStrip);

// Main area: Table/Empty + Drawer
const resultsMainArea = el('div', 'results-main-area');
const resultsContent = el('div', 'results-content');
const tableScroll = el('div', 'table-scroll');
resultsContent.appendChild(tableScroll);
resultsMainArea.appendChild(resultsContent);

const detailBackdrop = el('div', 'detail-backdrop');
detailBackdrop.hidden = true;
const detailDrawer = el('aside', 'detail-drawer');
detailDrawer.hidden = true;
detailDrawer.setAttribute('aria-label', 'Identifier details');

resultsMainArea.appendChild(detailBackdrop);
resultsMainArea.appendChild(detailDrawer);
resultsPanel.appendChild(resultsMainArea);
workspace.appendChild(resultsPanel);
shell.appendChild(workspace);

// Code Reference View
const refView = el('section', 'ref-view');
refView.hidden = true;
shell.appendChild(refView);

app.appendChild(shell);

// Reference Tab Builder
function renderCodeReference(query = ''): void {
  refView.textContent = '';
  const container = el('div', 'ref-container');

  const toolbar = el('div', 'ref-toolbar');
  const refSearch = el('input', 'input-control');
  refSearch.type = 'search';
  refSearch.placeholder = 'Filter code reference (e.g. MH, Chhattisgarh, PLC)…';
  refSearch.value = query;
  refSearch.style.minWidth = '260px';
  refSearch.addEventListener('input', () => renderCodeReference(refSearch.value));

  const note = el(
    'p',
    'ref-note',
    'Reference codes are compiled from third-party / public MCA documentation and are not live-verified against MCA records.',
  );
  toolbar.appendChild(refSearch);
  toolbar.appendChild(note);
  container.appendChild(toolbar);

  const q = query.trim().toLowerCase();

  // 1. CIN Positions
  const posCard = el('div', 'ref-card');
  posCard.appendChild(el('h2', undefined, 'CIN & LLPIN Structure'));
  const posTable = el('table', 'ref-table');
  const posRows = [
    ['1', 'Listing', 'L (Listed) or U (Unlisted)'],
    ['2–6', 'NIC Code', '5-digit National Industrial Classification activity code'],
    ['7–8', 'State / UT', '2-letter MCA RoC jurisdiction code'],
    ['9–12', 'Year', '4-digit year of incorporation (1850–current year)'],
    ['13–15', 'Company Type', '3-letter entity classification (PLC, PTC, OPC, etc.)'],
    ['16–21', 'Serial Number', '6-digit RoC registration serial number'],
    ['LLPIN', 'LLP Identifier', '3 letters + hyphen + 4 digits (e.g. AAA-1234)'],
  ].filter((r) => !q || r.some((c) => c.toLowerCase().includes(q)));

  const posThead = el('thead');
  const posHr = el('tr');
  for (const h of ['Positions', 'Segment', 'Meaning']) posHr.appendChild(el('th', undefined, h));
  posThead.appendChild(posHr);
  posTable.appendChild(posThead);
  const posTbody = el('tbody');
  for (const r of posRows) {
    const tr = el('tr');
    tr.appendChild(el('td', 'mono', r[0]));
    tr.appendChild(el('td', undefined, r[1]));
    tr.appendChild(el('td', undefined, r[2]));
    posTbody.appendChild(tr);
  }
  posTable.appendChild(posTbody);
  posCard.appendChild(posTable);
  container.appendChild(posCard);

  // 2. State Codes
  const stateCard = el('div', 'ref-card');
  stateCard.appendChild(el('h2', undefined, 'State & UT Codes'));
  const stateTable = el('table', 'ref-table');
  const stateThead = el('thead');
  const stateHr = el('tr');
  for (const h of ['Code', 'Jurisdiction', 'Notes']) stateHr.appendChild(el('th', undefined, h));
  stateThead.appendChild(stateHr);
  stateTable.appendChild(stateThead);

  const stateTbody = el('tbody');
  for (const [code, name] of Object.entries(STATE_CODES)) {
    if (q && !code.toLowerCase().includes(q) && !name.toLowerCase().includes(q)) continue;
    const tr = el('tr');
    tr.appendChild(el('td', 'mono', code));
    tr.appendChild(el('td', undefined, name));
    tr.appendChild(el('td', undefined, 'Valid MCA code'));
    stateTbody.appendChild(tr);
  }
  for (const [bad, sug] of Object.entries(STATE_SUGGESTIONS)) {
    if (
      q &&
      !bad.toLowerCase().includes(q) &&
      !sug.code.toLowerCase().includes(q) &&
      !sug.name.toLowerCase().includes(q)
    ) {
      continue;
    }
    const tr = el('tr');
    tr.appendChild(el('td', 'mono', bad));
    tr.appendChild(el('td', undefined, sug.name));
    tr.appendChild(el('td', undefined, `Common typo; use ${sug.code}`));
    stateTbody.appendChild(tr);
  }
  stateTable.appendChild(stateTbody);
  stateCard.appendChild(stateTable);
  container.appendChild(stateCard);

  // 3. Company Types
  const typeCard = el('div', 'ref-card');
  typeCard.appendChild(el('h2', undefined, 'Company Type Codes'));
  const typeTable = el('table', 'ref-table');
  const typeThead = el('thead');
  const typeHr = el('tr');
  for (const h of ['Code', 'Description']) typeHr.appendChild(el('th', undefined, h));
  typeThead.appendChild(typeHr);
  typeTable.appendChild(typeThead);
  const typeTbody = el('tbody');
  for (const [code, desc] of Object.entries(COMPANY_TYPES)) {
    if (q && !code.toLowerCase().includes(q) && !desc.toLowerCase().includes(q)) continue;
    const tr = el('tr');
    tr.appendChild(el('td', 'mono', code));
    tr.appendChild(el('td', undefined, desc));
    typeTbody.appendChild(tr);
  }
  typeTable.appendChild(typeTbody);
  typeCard.appendChild(typeTable);
  container.appendChild(typeCard);

  refView.appendChild(container);
  if (document.activeElement !== refSearch && query !== '') {
    refSearch.focus();
    refSearch.setSelectionRange(query.length, query.length);
  }
}

// Filtering & Sorting
function getFilteredAndSortedItems(): ParsedItem[] {
  const q = searchQuery.trim().toLowerCase();
  const filtered = currentBatch.items.filter((item) => {
    if (currentStatusFilter !== 'All' && item.status !== currentStatusFilter) return false;
    if (kindFilter !== 'All' && item.kind !== kindFilter) return false;
    if (listingFilter !== 'All' && item.listing !== listingFilter) return false;
    if (stateFilter !== 'All' && item.state !== stateFilter) return false;
    if (typeFilter !== 'All' && item.type !== typeFilter) return false;
    if (decadeFilter !== 'All' && getDecade(item.year) !== decadeFilter) return false;
    if (q) {
      const haystack = [
        item.normalized,
        item.raw,
        item.status,
        item.kind,
        item.listing,
        item.state,
        item.year,
        item.type,
        ...item.errors.map((e) => e.message),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const dir = sortAsc ? 1 : -1;
  return [...filtered].sort((a, b) => {
    if (sortKey === 'lineNumber') return (a.lineNumber - b.lineNumber) * dir;
    const av = String(a[sortKey]);
    const bv = String(b[sortKey]);
    return av.localeCompare(bv) * dir;
  });
}

function populateSelect(select: HTMLSelectElement, label: string, values: string[], current: string): void {
  select.textContent = '';
  const allOpt = el('option', undefined, `${label}: All`);
  allOpt.value = 'All';
  select.appendChild(allOpt);
  for (const val of values) {
    const opt = el('option', undefined, val);
    opt.value = val;
    select.appendChild(opt);
  }
  select.value = values.includes(current) ? current : 'All';
}

function renderFilterOptions(): void {
  const kinds = Array.from(new Set(currentBatch.items.map((i) => i.kind))).sort();
  const listings = Array.from(new Set(currentBatch.items.map((i) => i.listing))).sort();
  const states = Array.from(new Set(currentBatch.items.map((i) => i.state))).sort();
  const types = Array.from(new Set(currentBatch.items.map((i) => i.type))).sort();

  populateSelect(kindSelect, 'Kind', kinds, kindFilter);
  populateSelect(listingSelect, 'Listing', listings, listingFilter);
  populateSelect(stateSelect, 'State', states, stateFilter);
  populateSelect(typeSelect, 'Type', types, typeFilter);

  const hasFilters =
    searchQuery.trim() !== '' ||
    kindFilter !== 'All' ||
    listingFilter !== 'All' ||
    stateFilter !== 'All' ||
    typeFilter !== 'All' ||
    decadeFilter !== 'All';
  resetFiltersBtn.hidden = !hasFilters;
}

function updateCursorLine(): void {
  const pos = textarea.selectionStart ?? 0;
  currentCursorLine = textarea.value.slice(0, pos).split(/\r?\n/).length;
  renderGutter();
}

function renderGutter(): void {
  const lines = textarea.value.split(/\r?\n/);
  const count = Math.max(1, lines.length);
  const displayLines = textarea.value.length === 0 ? 0 : lines.length;
  lineCountEl.textContent = `${displayLines} ${displayLines === 1 ? 'line' : 'lines'}`;

  const issueCount = currentBatch.counts.invalid + currentBatch.counts.check;
  footerStats.textContent = `${displayLines} lines · ${issueCount} ${issueCount === 1 ? 'issue' : 'issues'}`;

  const statusByLine = new Map<number, Status>();
  for (const item of currentBatch.items) {
    statusByLine.set(item.lineNumber, item.status);
  }

  editorGutter.textContent = '';
  for (let i = 1; i <= count; i++) {
    const isCurrent = i === currentCursorLine;
    const row = el('div', `gutter-line${isCurrent ? ' current-line' : ''}`);
    const st = statusByLine.get(i);
    if (st === 'Invalid') {
      row.appendChild(el('span', 'gutter-dot gutter-dot-invalid'));
    } else if (st === 'Check') {
      row.appendChild(el('span', 'gutter-dot gutter-dot-check'));
    }
    row.appendChild(el('span', 'gutter-num', String(i)));
    editorGutter.appendChild(row);
  }
}

function renderSummaryBar(): void {
  statusTabs.textContent = '';
  const defs: Array<{ key: FilterKind; label: string; count: number; cls: string }> = [
    { key: 'All', label: 'All', count: currentBatch.counts.total, cls: '' },
    { key: 'Valid', label: 'Valid', count: currentBatch.counts.valid, cls: 'status-tab-valid' },
    { key: 'Check', label: 'Check', count: currentBatch.counts.check, cls: 'status-tab-check' },
    { key: 'Invalid', label: 'Invalid', count: currentBatch.counts.invalid, cls: 'status-tab-invalid' },
  ];

  for (const def of defs) {
    const btn = el('button', `status-tab ${def.cls}`);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', String(currentStatusFilter === def.key));
    btn.appendChild(el('span', undefined, def.label));
    btn.appendChild(el('span', 'tab-count', String(def.count)));
    btn.addEventListener('click', () => {
      currentStatusFilter = def.key;
      renderSummaryBar();
      renderTableAndCards();
    });
    statusTabs.appendChild(btn);
  }

  const total = currentBatch.counts.total;
  if (total > 0) {
    propValid.style.width = `${(currentBatch.counts.valid / total) * 100}%`;
    propCheck.style.width = `${(currentBatch.counts.check / total) * 100}%`;
    propInvalid.style.width = `${(currentBatch.counts.invalid / total) * 100}%`;
  } else {
    propValid.style.width = '0%';
    propCheck.style.width = '0%';
    propInvalid.style.width = '0%';
  }

  const hasItems = total > 0;
  exportCsvBtn.disabled = !hasItems;
  printBtn.disabled = !hasItems;

  const selectedCount = currentBatch.items.filter((i) => checkedLines.has(i.lineNumber)).length;
  const labelNode = exportCsvBtn.lastChild;
  if (labelNode) {
    labelNode.textContent = selectedCount > 0 ? `Export CSV (${selectedCount})` : 'Export CSV';
  }
}

function renderBreakdownStrip(): void {
  breakdownStrip.textContent = '';
  if (currentBatch.items.length === 0) {
    breakdownStrip.hidden = true;
    return;
  }

  const stateCounts = new Map<string, number>();
  const typeCounts = new Map<string, number>();
  const decadeCounts = new Map<string, number>();

  for (const item of currentBatch.items) {
    if (item.state !== '—' && item.state !== 'Not encoded in LLPIN') {
      stateCounts.set(item.state, (stateCounts.get(item.state) ?? 0) + 1);
    }
    if (item.type !== '—') {
      typeCounts.set(item.type, (typeCounts.get(item.type) ?? 0) + 1);
    }
    const dec = getDecade(item.year);
    if (dec) {
      decadeCounts.set(dec, (decadeCounts.get(dec) ?? 0) + 1);
    }
  }

  const addGroup = (
    title: string,
    map: Map<string, number>,
    activeVal: string,
    onToggle: (val: string) => void,
  ) => {
    if (map.size === 0) return;
    const group = el('div', 'breakdown-group');
    group.appendChild(el('span', 'breakdown-label', `${title}`));
    const entries = Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const maxVal = Math.max(...entries.map((e) => e[1]), 1);

    for (const [val, cnt] of entries) {
      const chip = el('button', 'breakdown-chip');
      chip.type = 'button';
      chip.setAttribute('aria-pressed', String(activeVal === val));
      chip.appendChild(el('span', undefined, `${val} (${cnt})`));

      const track = el('span', 'mini-bar-track');
      const fill = el('span', 'mini-bar-fill');
      fill.style.width = `${Math.round((cnt / maxVal) * 100)}%`;
      track.appendChild(fill);
      chip.appendChild(track);

      chip.addEventListener('click', () => {
        onToggle(activeVal === val ? 'All' : val);
        renderFilterOptions();
        renderBreakdownStrip();
        renderTableAndCards();
      });
      group.appendChild(chip);
    }
    breakdownStrip.appendChild(group);
  };

  addGroup('State', stateCounts, stateFilter, (v) => (stateFilter = v));
  addGroup('Type', typeCounts, typeFilter, (v) => (typeFilter = v));
  addGroup('Decade', decadeCounts, decadeFilter, (v) => (decadeFilter = v));

  breakdownStrip.hidden = breakdownStrip.childElementCount === 0;
}

function renderDetailDrawer(): void {
  const item =
    selectedLineNumber !== null
      ? currentBatch.items.find((i) => i.lineNumber === selectedLineNumber) ?? null
      : null;

  if (!item) {
    detailDrawer.hidden = true;
    detailBackdrop.hidden = true;
    detailDrawer.textContent = '';
    return;
  }

  detailDrawer.hidden = false;
  detailBackdrop.hidden = false;
  detailDrawer.textContent = '';

  const headerCls =
    item.status === 'Valid'
      ? 'drawer-header-valid'
      : item.status === 'Check'
        ? 'drawer-header-check'
        : 'drawer-header-invalid';

  const header = el('div', `drawer-header ${headerCls}`);
  const headerLeft = el('div', 'drawer-header-left');
  headerLeft.appendChild(createStatusPill(item.status));
  headerLeft.appendChild(el('span', 'drawer-title', formatId(item.normalized)));
  header.appendChild(headerLeft);

  const closeBtn = el('button', 'btn btn-icon');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Close detail drawer');
  closeBtn.appendChild(svgIcon('M4 4l8 8M12 4l-8 8'));
  closeBtn.addEventListener('click', () => {
    selectedLineNumber = null;
    renderDetailDrawer();
    renderTableAndCards();
  });
  header.appendChild(closeBtn);
  detailDrawer.appendChild(header);

  const body = el('div', 'drawer-body');

  // Segments + Legend
  if (item.segments.length > 0) {
    const segSec = el('div');
    segSec.appendChild(el('h3', 'drawer-section-title', `Segments · Line ${item.lineNumber}`));
    const segGrid = el('div', 'segments-grid');
    for (const seg of item.segments) {
      const box = el('div', `segment-box ${getSegmentColorClass(seg.label)}`);
      box.appendChild(el('span', 'segment-label', seg.label));
      box.appendChild(el('span', 'segment-value', seg.value));
      segGrid.appendChild(box);
    }
    segSec.appendChild(segGrid);

    const legend = el('div', 'segment-legend');
    const legendDefs: Array<[string, string]> = [
      ['Listing', 'var(--seg-listing)'],
      ['NIC', 'var(--seg-nic)'],
      ['State', 'var(--seg-state)'],
      ['Year', 'var(--seg-year)'],
      ['Type', 'var(--seg-type)'],
      ['Serial', 'var(--seg-serial)'],
    ];
    for (const [name, color] of legendDefs) {
      const li = el('span', 'legend-item');
      const dot = el('span', 'legend-dot');
      dot.style.backgroundColor = color;
      li.appendChild(dot);
      li.appendChild(el('span', undefined, name));
      legend.appendChild(li);
    }
    segSec.appendChild(legend);
    body.appendChild(segSec);
  }

  // Fields in a two-column grid with icons
  const fieldsSec = el('div');
  fieldsSec.appendChild(el('h3', 'drawer-section-title', 'Decoded fields'));
  const fGrid = el('div', 'fields-grid');
  const fieldRows: Array<[string, string, string, string]> = [
    ['Kind', item.kind, getKindMeaning(item.kind), 'M3 3h10v10H3V3Z'],
    ['Listing', item.listing, getListingMeaning(item.listing), 'M3 11l3-4 3 2 4-5'],
    ['State', item.state, item.kind === 'Company' ? 'MCA RoC jurisdiction' : '', 'M8 14s5-4.5 5-8A5 5 0 0 0 3 6c0 3.5 5 8 5 8Z'],
    ['Year', item.year, item.kind === 'Company' ? 'Incorporation year' : '', 'M3 5h10v8H3V5ZM5 2v3M11 2v3'],
    ['Type', item.type, item.kind === 'Company' ? 'Companies Act class' : '', 'M3 4h10M3 8h10M3 12h6'],
  ];
  for (const [k, v, meaning, iconPath] of fieldRows) {
    const card = el('div', 'field-card');
    const head = el('div', 'field-card-head');
    head.appendChild(svgIcon(iconPath));
    head.appendChild(el('span', undefined, k));
    card.appendChild(head);
    card.appendChild(el('div', 'field-card-val', v));
    if (meaning) card.appendChild(el('span', 'field-meaning', meaning));
    fGrid.appendChild(card);
  }
  fieldsSec.appendChild(fGrid);
  body.appendChild(fieldsSec);

  // Errors as callout cards
  if (item.errors.length > 0) {
    const errSec = el('div');
    errSec.appendChild(el('h3', 'drawer-section-title', 'Issues & character positions'));

    if (item.normalized.length > 0) {
      const charPrev = el('div', 'char-preview');
      const badIndices = new Set<number>();
      for (const err of item.errors) {
        for (let i = err.start; i < err.end; i++) badIndices.add(i);
      }
      for (let i = 0; i < item.normalized.length; i++) {
        charPrev.appendChild(
          el('span', badIndices.has(i) ? 'char-bad' : undefined, item.normalized[i]),
        );
      }
      errSec.appendChild(charPrev);
    }

    const callouts = el('div', 'error-callouts');
    for (const err of item.errors) {
      const callout = el(
        'div',
        `error-callout ${err.severity === 'check' ? 'error-callout-check' : 'error-callout-error'}`,
      );
      const posLabel =
        err.start === err.end ? `Pos ${err.start + 1}` : `Pos ${err.start + 1}–${err.end}`;
      callout.appendChild(el('span', 'error-pos', posLabel));
      callout.appendChild(el('span', undefined, err.message));
      if (err.suggestion) {
        callout.appendChild(el('span', 'suggestion-line', `Suggestion: ${err.suggestion}`));
      }
      callouts.appendChild(callout);
    }
    errSec.appendChild(callouts);
    body.appendChild(errSec);
  }

  // Notes / Original raw
  if (item.notes.length > 0 || item.raw !== item.normalized) {
    const rawSec = el('div');
    rawSec.appendChild(el('h3', 'drawer-section-title', 'Input normalization'));
    if (item.notes.length > 0) {
      rawSec.appendChild(el('div', 'field-meaning', `Cleaned: ${item.notes.join(' · ')}`));
    }
    if (item.raw !== item.normalized) {
      rawSec.appendChild(el('div', 'field-meaning mono', `Original: ${item.raw}`));
    }
    body.appendChild(rawSec);
  }

  // Actions
  const actions = el('div', 'drawer-actions');
  const fix = getSuggestedFix(item);
  if (fix) {
    const applyBtn = el('button', 'btn btn-primary', fix.label);
    applyBtn.type = 'button';
    applyBtn.addEventListener('click', () => {
      pushUndoState(textarea.value);
      const lines = textarea.value.split(/\r?\n/);
      if (item.lineNumber - 1 >= 0 && item.lineNumber - 1 < lines.length) {
        lines[item.lineNumber - 1] = fix.fixed;
        textarea.value = lines.join('\n');
        runCheck();
      }
    });
    actions.appendChild(applyBtn);
  }

  const copySummaryBtn = el('button', 'btn', 'Copy summary');
  copySummaryBtn.type = 'button';
  copySummaryBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildItemSummaryText(item));
      copySummaryBtn.textContent = 'Copied';
      window.setTimeout(() => {
        copySummaryBtn.textContent = 'Copy summary';
      }, 1500);
    } catch {
      // Clipboard unavailable
    }
  });
  actions.appendChild(copySummaryBtn);

  const mcaLink = el('a', 'btn', 'Verify on MCA');
  mcaLink.href = 'https://www.mca.gov.in';
  mcaLink.target = '_blank';
  mcaLink.rel = 'noopener noreferrer';
  mcaLink.appendChild(svgIcon('M9 3h4v4M13 3l-6 6M11 9v4H3V5h4'));
  actions.appendChild(mcaLink);

  body.appendChild(actions);
  detailDrawer.appendChild(body);
}

function createEmptyState(): HTMLElement {
  const wrap = el('div', 'empty-state');

  const heroRow = el('div', 'empty-hero-row');
  heroRow.appendChild(createEmptyIllustration());
  const heroText = el('div');
  heroText.appendChild(el('h2', undefined, 'No identifiers loaded'));
  heroText.appendChild(
    el('p', undefined, 'Paste a client list on the left, upload a file, or try a sample batch.'),
  );
  heroRow.appendChild(heroText);
  wrap.appendChild(heroRow);

  const cards = el('div', 'empty-action-cards');
  const cardDefs: Array<[string, string, string, () => void]> = [
    ['Paste list', 'From clipboard', 'M6 3h4v2H6V3ZM4 4H3v10h10V4h-1', () => pasteBtn.click()],
    ['Upload file', '.txt or .csv', 'M8 10V3M5 6l3-3 3 3M3 12h10', () => fileInput.click()],
    ['Try sample', '11 mixed lines', 'M3 4h10M3 8h10M3 12h6', () => sampleBtn.click()],
  ];
  for (const [title, desc, iconPath, handler] of cardDefs) {
    const c = el('button', 'empty-action-card');
    c.type = 'button';
    c.appendChild(svgIcon(iconPath));
    c.appendChild(el('span', 'empty-action-title', title));
    c.appendChild(el('span', 'empty-action-desc', desc));
    c.addEventListener('click', handler);
    cards.appendChild(c);
  }
  wrap.appendChild(cards);

  const ex = el('div', 'annotated-example');
  const code = el('div', 'annotated-code');
  const exParts: Array<[string, string]> = [
    ['L', 'seg-c-listing'],
    ['17110', 'seg-c-nic'],
    ['MH', 'seg-c-state'],
    ['1973', 'seg-c-year'],
    ['PLC', 'seg-c-type'],
    ['019786', 'seg-c-serial'],
  ];
  for (const [val, cls] of exParts) {
    code.appendChild(el('span', `annotated-part ${cls}`, val));
  }
  ex.appendChild(code);

  const legend = el('div', 'annotated-legend');
  const parts: Array<[string, string]> = [
    ['1', 'Listing (L/U)'],
    ['2–6', 'NIC code'],
    ['7–8', 'State / UT'],
    ['9–12', 'Year'],
    ['13–15', 'Company type'],
    ['16–21', 'Serial number'],
  ];
  for (const [pos, desc] of parts) {
    const item = el('div');
    item.appendChild(el('strong', undefined, `${pos} `));
    item.appendChild(el('span', undefined, desc));
    legend.appendChild(item);
  }
  ex.appendChild(legend);
  wrap.appendChild(ex);
  return wrap;
}

function renderTableAndCards(): void {
  tableScroll.textContent = '';

  if (currentBatch.items.length === 0) {
    tableScroll.appendChild(createEmptyState());
    return;
  }

  const items = getFilteredAndSortedItems();
  if (items.length === 0) {
    const empty = el('div', 'empty-state');
    empty.appendChild(el('p', undefined, 'No identifiers match the current filters.'));
    tableScroll.appendChild(empty);
    return;
  }

  // Desktop Table
  const tableWrap = el('div', 'desktop-table-wrap');
  const table = el('table', 'results-table');
  const thead = el('thead');
  const headRow = el('tr');

  const checkTh = el('th', 'col-checkbox');
  const allCb = el('input');
  allCb.type = 'checkbox';
  allCb.setAttribute('aria-label', 'Select all visible rows');
  allCb.checked = items.length > 0 && items.every((i) => checkedLines.has(i.lineNumber));
  allCb.addEventListener('change', () => {
    for (const item of items) {
      if (allCb.checked) checkedLines.add(item.lineNumber);
      else checkedLines.delete(item.lineNumber);
    }
    renderSummaryBar();
    renderTableAndCards();
  });
  checkTh.appendChild(allCb);
  headRow.appendChild(checkTh);

  const cols: Array<{ key: SortKey; label: string }> = [
    { key: 'lineNumber', label: 'Line' },
    { key: 'normalized', label: 'Identifier' },
    { key: 'status', label: 'Status' },
    { key: 'kind', label: 'Kind' },
    { key: 'listing', label: 'Listing' },
    { key: 'state', label: 'State' },
    { key: 'year', label: 'Year' },
    { key: 'type', label: 'Type' },
  ];

  for (const col of cols) {
    const th = el('th');
    const btn = el('button', 'sort-btn', col.label);
    btn.type = 'button';
    if (sortKey === col.key) {
      btn.appendChild(svgIcon(sortAsc ? 'M4 10l4-4 4 4' : 'M4 6l4 4 4-4'));
    }
    btn.addEventListener('click', () => {
      if (sortKey === col.key) sortAsc = !sortAsc;
      else {
        sortKey = col.key;
        sortAsc = true;
      }
      renderTableAndCards();
    });
    th.appendChild(btn);
    headRow.appendChild(th);
  }
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = el('tbody');
  for (const item of items) {
    const stripeCls =
      item.status === 'Valid'
        ? 'stripe-valid'
        : item.status === 'Check'
          ? 'stripe-check'
          : 'stripe-invalid';
    const tr = el(
      'tr',
      `result-row ${stripeCls}${selectedLineNumber === item.lineNumber ? ' active-row' : ''}`,
    );
    tr.tabIndex = 0;
    tr.dataset.line = String(item.lineNumber);

    const cbTd = el('td', 'col-checkbox');
    const cb = el('input');
    cb.type = 'checkbox';
    cb.setAttribute('aria-label', `Select line ${item.lineNumber}`);
    cb.checked = checkedLines.has(item.lineNumber);
    cb.addEventListener('click', (e) => e.stopPropagation());
    cb.addEventListener('change', () => {
      if (cb.checked) checkedLines.add(item.lineNumber);
      else checkedLines.delete(item.lineNumber);
      renderSummaryBar();
    });
    cbTd.appendChild(cb);
    tr.appendChild(cbTd);

    tr.appendChild(el('td', 'mono', String(item.lineNumber)));

    const idTd = el('td');
    const idCell = el('div', 'id-cell');
    idCell.appendChild(renderSegmentedIdentifier(item));
    const copyBtn = el('button', 'btn btn-icon row-copy-btn col-copy');
    copyBtn.type = 'button';
    copyBtn.setAttribute('aria-label', `Copy ${item.normalized}`);
    copyBtn.appendChild(svgIcon('M5 5h7v8H5V5ZM3 3h7v2H3V3Z'));
    copyBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(item.normalized);
        copyBtn.textContent = '';
        copyBtn.appendChild(svgIcon('M3.5 8.5L6.5 11.5L12.5 4.5'));
        window.setTimeout(() => {
          copyBtn.textContent = '';
          copyBtn.appendChild(svgIcon('M5 5h7v8H5V5ZM3 3h7v2H3V3Z'));
        }, 1200);
      } catch {
        // Clipboard unavailable
      }
    });
    idCell.appendChild(copyBtn);
    idTd.appendChild(idCell);
    tr.appendChild(idTd);

    const statusTd = el('td');
    statusTd.appendChild(createStatusPill(item.status));
    tr.appendChild(statusTd);

    tr.appendChild(el('td', undefined, item.kind));

    const listTd = el('td');
    listTd.appendChild(
      item.listing !== '—' ? el('span', 'soft-badge', item.listing) : el('span', undefined, '—'),
    );
    tr.appendChild(listTd);

    tr.appendChild(el('td', undefined, item.state));
    tr.appendChild(el('td', 'mono', item.year));

    const typeTd = el('td');
    typeTd.appendChild(
      item.type !== '—' ? el('span', 'soft-badge', item.type) : el('span', undefined, '—'),
    );
    tr.appendChild(typeTd);

    tr.addEventListener('click', () => {
      selectedLineNumber = item.lineNumber;
      renderDetailDrawer();
      renderTableAndCards();
    });
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectedLineNumber = item.lineNumber;
        renderDetailDrawer();
        renderTableAndCards();
      }
    });

    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  tableWrap.appendChild(table);
  tableScroll.appendChild(tableWrap);

  // Mobile Cards
  const cardsWrap = el('div', 'mobile-cards');
  for (const item of items) {
    const stripeCls =
      item.status === 'Valid'
        ? 'stripe-valid'
        : item.status === 'Check'
          ? 'stripe-check'
          : 'stripe-invalid';
    const card = el(
      'article',
      `mobile-card ${stripeCls}${selectedLineNumber === item.lineNumber ? ' active-row' : ''}`,
    );
    const top = el('div', 'mobile-card-top');
    const left = el('div');
    left.appendChild(el('span', 'meta-label', `Line ${item.lineNumber}`));
    left.appendChild(renderSegmentedIdentifier(item));
    top.appendChild(left);
    top.appendChild(createStatusPill(item.status));
    card.appendChild(top);

    const meta = el('div', 'mobile-card-meta');
    for (const [label, val] of [
      ['Kind', item.kind],
      ['State', item.state],
      ['Year', item.year],
      ['Type', item.type],
    ]) {
      const cell = el('div');
      cell.appendChild(el('span', 'meta-label', label));
      cell.appendChild(el('span', undefined, val));
      meta.appendChild(cell);
    }
    card.appendChild(meta);

    const actions = el('div', 'mobile-card-actions');
    const inspectBtn = el('button', 'btn', 'Details');
    inspectBtn.type = 'button';
    inspectBtn.addEventListener('click', () => {
      selectedLineNumber = item.lineNumber;
      renderDetailDrawer();
      renderTableAndCards();
    });
    const mCopyBtn = el('button', 'btn', 'Copy');
    mCopyBtn.type = 'button';
    mCopyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(item.normalized);
        mCopyBtn.textContent = 'Copied';
        window.setTimeout(() => (mCopyBtn.textContent = 'Copy'), 1200);
      } catch {
        // Clipboard unavailable
      }
    });
    actions.appendChild(inspectBtn);
    actions.appendChild(mCopyBtn);
    card.appendChild(actions);
    cardsWrap.appendChild(card);
  }
  tableScroll.appendChild(cardsWrap);
}

function updateMobileView(view: MobileView): void {
  activeMobileView = view;
  mobileInputTab.setAttribute('aria-selected', String(view === 'input'));
  mobileResultsTab.setAttribute('aria-selected', String(view === 'results'));
  inputPanel.classList.toggle('panel-hidden-mobile', view !== 'input');
  resultsPanel.classList.toggle('panel-hidden-mobile', view !== 'results');
}

function switchMainTab(tab: MainTab): void {
  activeMainTab = tab;
  checkTabBtn.setAttribute('aria-selected', String(tab === 'check'));
  refTabBtn.setAttribute('aria-selected', String(tab === 'reference'));
  workspace.hidden = tab !== 'check';
  mobileViewTabs.hidden = tab !== 'check';
  refView.hidden = tab !== 'reference';
  if (tab === 'reference' && refView.childElementCount === 0) {
    renderCodeReference();
  }
}

function runCheck(): void {
  currentBatch = parseInput(textarea.value);
  if (currentBatch.capped) {
    capBanner.hidden = false;
    capBanner.textContent = `Capped at 2,000 non-blank lines (${currentBatch.omittedCount} omitted).`;
  } else {
    capBanner.hidden = true;
  }

  const validLines = new Set(currentBatch.items.map((i) => i.lineNumber));
  for (const ln of Array.from(checkedLines)) {
    if (!validLines.has(ln)) checkedLines.delete(ln);
  }
  if (selectedLineNumber !== null && !validLines.has(selectedLineNumber)) {
    selectedLineNumber = null;
  }

  renderGutter();
  renderFilterOptions();
  renderSummaryBar();
  renderBreakdownStrip();
  renderTableAndCards();
  renderDetailDrawer();
}

// Event Listeners
let debounceTimer: number | undefined;
textarea.addEventListener('input', () => {
  updateCursorLine();
  window.clearTimeout(debounceTimer);
  debounceTimer = window.setTimeout(runCheck, 180);
});

textarea.addEventListener('click', updateCursorLine);
textarea.addEventListener('keyup', updateCursorLine);

textarea.addEventListener('scroll', () => {
  editorGutter.scrollTop = textarea.scrollTop;
});

pasteBtn.addEventListener('click', async () => {
  try {
    const text = await navigator.clipboard.readText();
    if (text) {
      pushUndoState(textarea.value);
      textarea.value = text;
      runCheck();
      if (window.innerWidth < 768) updateMobileView('results');
    }
  } catch {
    textarea.focus();
  }
});

uploadBtn.addEventListener('click', () => fileInput.click());

async function handleFile(file: File): Promise<void> {
  const raw = await file.text();
  const content = extractIdentifiersFromFile(raw, file.name);
  pushUndoState(textarea.value);
  textarea.value = content;
  runCheck();
  if (window.innerWidth < 768) updateMobileView('results');
}

fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (file) void handleFile(file);
  fileInput.value = '';
});

inputPanel.addEventListener('dragover', (e) => {
  e.preventDefault();
  inputPanel.classList.add('drag-over');
});

inputPanel.addEventListener('dragleave', () => {
  inputPanel.classList.remove('drag-over');
});

inputPanel.addEventListener('drop', (e) => {
  e.preventDefault();
  inputPanel.classList.remove('drag-over');
  const file = e.dataTransfer?.files?.[0];
  if (file) void handleFile(file);
});

sampleBtn.addEventListener('click', () => {
  pushUndoState(textarea.value);
  textarea.value = EXAMPLE_INPUT;
  runCheck();
  if (window.innerWidth < 768) updateMobileView('results');
});

clearBtn.addEventListener('click', () => {
  if (textarea.value === '') return;
  pushUndoState(textarea.value);
  textarea.value = '';
  currentStatusFilter = 'All';
  searchQuery = '';
  searchInput.value = '';
  kindFilter = 'All';
  listingFilter = 'All';
  stateFilter = 'All';
  typeFilter = 'All';
  decadeFilter = 'All';
  checkedLines.clear();
  selectedLineNumber = null;
  runCheck();
  textarea.focus();
});

undoBtn.addEventListener('click', () => {
  const prev = undoStack.pop();
  undoBtn.disabled = undoStack.length === 0;
  if (prev !== undefined) {
    textarea.value = prev;
    runCheck();
  }
});

searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value;
  renderFilterOptions();
  renderTableAndCards();
});

kindSelect.addEventListener('change', () => {
  kindFilter = kindSelect.value;
  renderFilterOptions();
  renderTableAndCards();
});

listingSelect.addEventListener('change', () => {
  listingFilter = listingSelect.value;
  renderFilterOptions();
  renderTableAndCards();
});

stateSelect.addEventListener('change', () => {
  stateFilter = stateSelect.value;
  renderFilterOptions();
  renderTableAndCards();
});

typeSelect.addEventListener('change', () => {
  typeFilter = typeSelect.value;
  renderFilterOptions();
  renderTableAndCards();
});

resetFiltersBtn.addEventListener('click', () => {
  searchQuery = '';
  searchInput.value = '';
  kindFilter = 'All';
  listingFilter = 'All';
  stateFilter = 'All';
  typeFilter = 'All';
  decadeFilter = 'All';
  renderFilterOptions();
  renderBreakdownStrip();
  renderTableAndCards();
});

mobileFilterToggle.addEventListener('click', () => {
  const open = filterControls.classList.toggle('open');
  mobileFilterToggle.setAttribute('aria-expanded', String(open));
});

exportCsvBtn.addEventListener('click', () => {
  const selected = currentBatch.items.filter((i) => checkedLines.has(i.lineNumber));
  const toExport = selected.length > 0 ? selected : getFilteredAndSortedItems();
  if (toExport.length === 0) return;
  const csv = buildCsv(toExport);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'siglum-report.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

printBtn.addEventListener('click', () => {
  const now = new Date().toLocaleString();
  const c = currentBatch.counts;
  printMeta.textContent = `Generated ${now} · Total: ${c.total} · Valid: ${c.valid} · Check: ${c.check} · Invalid: ${c.invalid}`;
  window.print();
});

detailBackdrop.addEventListener('click', () => {
  selectedLineNumber = null;
  renderDetailDrawer();
  renderTableAndCards();
});

checkTabBtn.addEventListener('click', () => switchMainTab('check'));
refTabBtn.addEventListener('click', () => switchMainTab('reference'));
mobileInputTab.addEventListener('click', () => updateMobileView('input'));
mobileResultsTab.addEventListener('click', () => updateMobileView('results'));

// Keyboard shortcuts: / search, up/down move rows, Enter opens, Esc closes
document.addEventListener('keydown', (e) => {
  if (activeMainTab !== 'check') return;
  const activeTag = document.activeElement?.tagName;
  const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';

  if (e.key === '/' && !isTyping) {
    e.preventDefault();
    searchInput.focus();
    return;
  }

  if (e.key === 'Escape') {
    if (selectedLineNumber !== null) {
      selectedLineNumber = null;
      renderDetailDrawer();
      renderTableAndCards();
    } else if (document.activeElement === searchInput) {
      searchInput.blur();
    }
    return;
  }

  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !isTyping) {
    const items = getFilteredAndSortedItems();
    if (items.length === 0) return;
    e.preventDefault();
    const idx = items.findIndex((i) => i.lineNumber === selectedLineNumber);
    const nextIdx =
      e.key === 'ArrowDown'
        ? idx < 0
          ? 0
          : Math.min(items.length - 1, idx + 1)
        : idx < 0
          ? 0
          : Math.max(0, idx - 1);
    selectedLineNumber = items[nextIdx].lineNumber;
    renderTableAndCards();
    const row = tableScroll.querySelector<HTMLElement>(`tr[data-line="${selectedLineNumber}"]`);
    row?.focus();
    row?.scrollIntoView({ block: 'nearest' });
  }
});

updateMobileView(activeMobileView);
runCheck();
