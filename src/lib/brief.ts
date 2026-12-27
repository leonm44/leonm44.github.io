// "Market brief" on the dashboard: a few sentences written by fixed rules from
// the day's data (market.json). Same spirit as the per-ETF summaries: no opinion,
// no forecast, rules documented on the Methodology page.
import { useTranslations, type Lang } from '../i18n';
import { formatters } from './format';

type Etf = { id: string; short: string };

export function marketBrief(etfs: Etf[], m: Record<string, any>, lang: Lang): string[] {
  const t = useTranslations(lang);
  const { pct } = formatters(lang);
  const rows = etfs.map((e) => ({ name: e.short, x: m[e.id] })).filter((r) => r.x);
  const out: string[] = [];

  const byDay = [...rows].filter((r) => r.x.perf.d1 !== null).sort((a, b) => b.x.perf.d1 - a.x.perf.d1);
  if (byDay.length) {
    const top = byDay[0];
    const bottom = byDay.at(-1)!;
    if (Math.max(Math.abs(top.x.perf.d1), Math.abs(bottom.x.perf.d1)) < 0.005) out.push(t('home.brief.flat'));
    else {
      if (top.x.perf.d1 > 0) out.push(t('home.brief.up')(top.name, pct(top.x.perf.d1)));
      if (bottom.x.perf.d1 < 0) out.push(t('home.brief.down')(bottom.name, pct(bottom.x.perf.d1)));
    }
  }

  const week = rows
    .map((r) => {
      const c = r.x.chart;
      return c && c.length > 5 ? { name: r.name, v: c.at(-1).c / c.at(-6).c - 1 } : null;
    })
    .filter(Boolean)
    .sort((a: any, b: any) => b.v - a.v) as { name: string; v: number }[];
  if (week.length > 1) out.push(t('home.brief.week')(week[0].name, pct(week[0].v), week.at(-1)!.name, pct(week.at(-1)!.v)));

  for (const r of rows) {
    if (r.x.last >= r.x.high52 * 0.99) out.push(t('home.brief.high')(r.name));
    else if (r.x.last <= r.x.low52 * 1.01) out.push(t('home.brief.low')(r.name));
    if (r.x.cross && r.x.cross.sessionsAgo <= 5)
      out.push(t(r.x.cross.type === 'golden' ? 'home.brief.golden' : 'home.brief.death')(r.name, r.x.cross.sessionsAgo));
    if (r.x.rsiZone === 'Overbought') out.push(t('home.brief.overbought')(r.name, r.x.rsi.toFixed(0)));
    if (r.x.rsiZone === 'Oversold') out.push(t('home.brief.oversold')(r.name, r.x.rsi.toFixed(0)));
  }
  return out;
}
