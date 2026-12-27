import { describe, expect, it } from 'vitest';
import { parseInput, parseLine } from './parse';
import { MAX_LINES } from './rules';

const TEST_YEAR = 2026;

describe('parseLine', () => {
  it('validates a standard listed CIN (L17110MH1973PLC019786)', () => {
    const res = parseLine('L17110MH1973PLC019786', 1, TEST_YEAR);
    expect(res.status).toBe('Valid');
    expect(res.kind).toBe('Company');
    expect(res.listing).toBe('Listed');
    expect(res.state).toBe('Maharashtra');
    expect(res.year).toBe('1973');
    expect(res.type).toBe('Public limited');
    expect(res.errors).toHaveLength(0);
    expect(res.segments).toHaveLength(6);
  });

  it('flags wrong-length CIN with actual vs 21 and skips segment checks', () => {
    const res = parseLine('L17110MH1973PLC01978', 1, TEST_YEAR);
    expect(res.status).toBe('Invalid');
    expect(res.kind).toBe('Company');
    expect(res.errors).toHaveLength(1);
    expect(res.errors[0].message).toContain('21');
    expect(res.errors[0].message).toContain('20');
  });

  it('flags bad listing letter at position 1', () => {
    const res = parseLine('X17110MH1973PLC019786', 1, TEST_YEAR);
    expect(res.status).toBe('Invalid');
    expect(res.errors[0]).toMatchObject({ start: 0, end: 1 });
    expect(res.errors[0].message).toContain('Position 1');
  });

  it('flags O in year and suggests replacing with 0', () => {
    const res = parseLine('L17110MH197OPLC019786', 1, TEST_YEAR);
    expect(res.status).toBe('Invalid');
    expect(res.errors[0]).toMatchObject({ start: 8, end: 12 });
    expect(res.errors[0].suggestion).toContain('1970');
  });

  it('flags future year as invalid', () => {
    const res = parseLine('L17110MH2099PLC019786', 1, TEST_YEAR);
    expect(res.status).toBe('Invalid');
    expect(res.errors[0]).toMatchObject({ start: 8, end: 12 });
    expect(res.errors[0].message).toContain('out of range');
  });

  it('flags unknown state code', () => {
    const res = parseLine('L17110XX1973PLC019786', 1, TEST_YEAR);
    expect(res.status).toBe('Invalid');
    expect(res.errors[0]).toMatchObject({ start: 6, end: 8 });
  });

  it('flags CG state code and suggests CT', () => {
    const res = parseLine('L17110CG1973PLC019786', 1, TEST_YEAR);
    expect(res.status).toBe('Invalid');
    expect(res.errors[0]).toMatchObject({ start: 6, end: 8 });
    expect(res.errors[0].suggestion).toContain('CT');
  });

  it('flags UK state code and suggests UT', () => {
    const res = parseLine('L17110UK1973PLC019786', 1, TEST_YEAR);
    expect(res.status).toBe('Invalid');
    expect(res.errors[0]).toMatchObject({ start: 6, end: 8 });
    expect(res.errors[0].suggestion).toContain('UT');
  });

  it('flags unknown company type', () => {
    const res = parseLine('L17110MH1973XYZ019786', 1, TEST_YEAR);
    expect(res.status).toBe('Invalid');
    expect(res.errors[0]).toMatchObject({ start: 12, end: 15 });
  });

  it('marks L with PTC as Check', () => {
    const res = parseLine('L17110MH1973PTC019786', 1, TEST_YEAR);
    expect(res.status).toBe('Check');
    expect(res.kind).toBe('Company');
    expect(res.errors[0].severity).toBe('check');
  });

  it('validates LLPIN with hyphen and rejects LLPIN without hyphen with suggestion', () => {
    const validLlp = parseLine('AAA-1234', 1, TEST_YEAR);
    expect(validLlp.status).toBe('Valid');
    expect(validLlp.kind).toBe('LLP');
    expect(validLlp.listing).toBe('Unlisted');
    expect(validLlp.state).toBe('Not encoded in LLPIN');
    expect(validLlp.year).toBe('Not encoded in LLPIN');
    expect(validLlp.type).toBe('LLP');

    const noHyphen = parseLine('AAA1234', 1, TEST_YEAR);
    expect(noHyphen.status).toBe('Invalid');
    expect(noHyphen.kind).toBe('LLP');
    expect(noHyphen.errors[0].suggestion).toContain('AAA-1234');
  });

  it('flags FCRN and unrecognised strings', () => {
    const fcrn = parseLine('F12345', 1, TEST_YEAR);
    expect(fcrn.status).toBe('Invalid');
    expect(fcrn.errors[0].message).toContain('foreign company number (FCRN)');

    const unknown = parseLine('NOT-AN-ID', 1, TEST_YEAR);
    expect(unknown.status).toBe('Invalid');
    expect(unknown.errors[0].message).toContain('Unrecognised');
  });

  it('normalizes messy lines and extracts identifier from surrounding text', () => {
    const messy = parseLine('  1. "l17110 mh 1973 plc 019786",  ', 1, TEST_YEAR);
    expect(messy.normalized).toBe('L17110MH1973PLC019786');
    expect(messy.status).toBe('Valid');
    expect(messy.notes.length).toBeGreaterThan(0);

    const withText = parseLine('Reliance Industries: L17110MH1973PLC019786 (listed)', 2, TEST_YEAR);
    expect(withText.normalized).toBe('L17110MH1973PLC019786');
    expect(withText.status).toBe('Valid');
    expect(withText.notes).toContain('Extracted identifier from surrounding text');
  });
});

describe('parseInput', () => {
  it('skips blank lines and flags duplicates as Check', () => {
    const res = parseInput('L17110MH1973PLC019786\n\nL17110MH1973PLC019786\n', TEST_YEAR);
    expect(res.counts.total).toBe(2);
    expect(res.counts.valid).toBe(1);
    expect(res.counts.check).toBe(1);
    expect(res.items[0].isDuplicate).toBe(false);
    expect(res.items[1].isDuplicate).toBe(true);
    expect(res.items[1].duplicateOfLine).toBe(1);
    expect(res.items[1].status).toBe('Check');
  });

  it('caps input at 2000 non-blank lines', () => {
    const lines = Array.from({ length: MAX_LINES + 5 }, () => 'AAA-1234').join('\n');
    const res = parseInput(lines, TEST_YEAR);
    expect(res.capped).toBe(true);
    expect(res.omittedCount).toBe(5);
    expect(res.items).toHaveLength(MAX_LINES);
  });
});
