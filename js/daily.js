const CHECKOUTS = [40,54,62,76,82,96,104,121,130,141,152,161,170];
const hongKong = new Intl.DateTimeFormat('en-CA',{
  timeZone:'Asia/Hong_Kong',year:'numeric',month:'2-digit',day:'2-digit'
});

export function dateKey(now = new Date()) {
  const parts = Object.fromEntries(hongKong.formatToParts(now).map(({type,value}) => [type,value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function dailyFor(date = dateKey()) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const day = Date.parse(date+'T00:00:00Z') / 86400000;
  if (!Number.isInteger(day) || day < 0 ||
      new Date(day*86400000).toISOString().slice(0,10) !== date) return null;
  if (day % 2) return {date,kind:'checkout',start:CHECKOUTS[((day-1)/2)%CHECKOUTS.length],limit:9};
  return {date,kind:'power',start:0,limit:24};
}

export function dailyConfig(daily) {
  return {mode:daily.kind === 'checkout' ? '501' : 'count',out:'double',daily};
}

export function dailyLabel(daily) {
  return daily.kind === 'checkout' ? `${daily.start} 分 · 9 鏢 Double Out` : '24 鏢 · 只計 Bull 同 Triple';
}

export function isDailyBetter(daily, entry, prior) {
  if (!prior) return true;
  if (daily.kind === 'power') return entry.score > prior.score;
  return entry.score < prior.score || (entry.score === prior.score && entry.darts < prior.darts);
}
