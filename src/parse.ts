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
