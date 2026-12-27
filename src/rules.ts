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
