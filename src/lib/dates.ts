// "Jan 2025" / "January 2025" / "2021" / "Present" → months since year 0, and
// the span between two of them as "1 yr 9 mos". Both end months count, like a
// CV. Two bare years have no months to count: 2019 – 2022 is 3 yrs.
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const BARE_YEAR = /^\s*\d{4}\s*$/;

function monthIndex(s: string, now: Date): number | null {
  const t = s.trim().toLowerCase();
  if (/^(present|now|current|today)$/.test(t)) return now.getFullYear() * 12 + now.getMonth();
  const m = t.match(/^([a-z]{3})[a-z]*\.?\s+(\d{4})$/);
  if (m) {
    const i = MONTHS.indexOf(m[1]);
    return i > -1 ? Number(m[2]) * 12 + i : null;
  }
  const y = t.match(/^(\d{4})$/);
  return y ? Number(y[1]) * 12 : null;
}

export function spanLabel(start: string, end: string, now: Date): string {
  const a = monthIndex(start, now);
  const b = monthIndex(end, now);
  if (a === null || b === null || b < a) return '';
  const n = BARE_YEAR.test(start) && BARE_YEAR.test(end) ? b - a : b - a + 1;
  const yrs = Math.floor(n / 12);
  const mos = n % 12;
  const parts: string[] = [];
  if (yrs) parts.push(yrs + (yrs === 1 ? ' yr' : ' yrs'));
  if (mos) parts.push(mos + (mos === 1 ? ' mo' : ' mos'));
  return parts.join(' ');
}

/** The time of day in an IANA zone, such as "3:34 PM", or "" when the zone is not valid. */
export function localTime(now: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', timeZone }).format(now);
  } catch {
    return '';
  }
}
