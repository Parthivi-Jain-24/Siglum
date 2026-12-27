# Siglum

**Read any CIN or LLPIN.** A fast, static, client-side validator and decoder for Indian Corporate Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN).

All checks run locally in your browser. Your list never leaves your device.

## Run commands

Install Vite, TypeScript, and Vitest, then run:

```sh
npm run dev      # Start local Vite dev server
npm run build    # Type-check with tsc --noEmit and build static bundle
npm run test     # Run Vitest unit tests
```

## Identifier formats

### CIN (21 characters)

| Positions | Segment | Rule |
| --- | --- | --- |
| 1 | Listing | `L` (Listed) or `U` (Unlisted) |
| 2–6 | NIC code | 5 numeric digits (`00000`–`99999`) |
| 7–8 | State / UT | 2-letter MCA jurisdiction code (e.g. `MH`, `KA`, `DL`, `PN`, `TZ`) |
| 9–12 | Year | 4-digit incorporation year (`1850` to current year) |
| 13–15 | Company type | 3-letter code (`PLC`, `PTC`, `OPC`, `NPL`, `GOI`, `SGC`, `FTC`, `GAP`, `GAT`, `ULL`, `ULT`, `FLC`) |
| 16–21 | Serial | 6 numeric digits |

### LLPIN (8 characters)

- Format: `AAA-1234` (3 uppercase letters, hyphen, 4 digits).
- Decodes as `LLP`, `Unlisted`, with state and year marked `Not encoded in LLPIN`.
- `AAA1234` (missing hyphen) is flagged `Invalid` with a suggestion to insert the hyphen.
- `F` + 5 digits is flagged `Invalid` as looking like a Foreign Company Registration Number (FCRN).

## Architecture

- `src/rules.ts` — Static lookup tables for listing codes, MCA state/UT codes (including `OD`/`OR`, `UT`/`UR`, `TS`/`TG`, `CT`, `PN`, `TZ`), and company types.
- `src/parse.ts` — Pure, DOM-free normalization, extraction, validation, duplicate detection, and 2,000-line batch capping.
- `src/ui.ts` — Vanilla TypeScript UI with 250ms debounced checking, filter chips, responsive table/cards, segment breakdown, clipboard copy, and formula-safe CSV export.
- `src/style.css` — Mobile-first styles with IBM Plex Sans/Mono, light/dark `prefers-color-scheme`, and `prefers-reduced-motion` support.
- `src/parse.test.ts` — Vitest unit tests covering valid, invalid, check, duplicate, and messy inputs.

## Design decisions

- **Never mutate silently:** Messy inputs (quotes, list numbers, inner spaces, surrounding text) are normalized for checking and every transformation is recorded in the row notes. Suggested fixes (`O`↔`0`, `I`↔`1`, `CG`→`CT`, `UK`→`UT`, missing LLPIN hyphen) are shown to the user rather than silently applied.
- **Safe rendering & CSV export:** User-provided text is rendered exclusively via `textContent`. CSV cells starting with `=`, `+`, `-`, or `@` are prefixed with `'` to prevent spreadsheet formula injection.
- **Status triage:** `Valid`, `Check` (e.g. `L` with `PTC`/`OPC`, serial `000000`, `FLC`, or duplicate), and `Invalid` are paired with distinct icons as well as colour.

## Limitations

- **No MCA lookup:** Siglum validates structure, character classes, and code tables only; it does not verify whether a company or LLP is active or registered with the Ministry of Corporate Affairs (MCA).
- **Code tables:** State/UT and company-type codes are compiled from third-party/public MCA references and may not reflect future administrative additions or legacy edge cases.

## Note

- **Antigravity has no direct share link that I could find, so its full chats are in the ai-chats folder.**
