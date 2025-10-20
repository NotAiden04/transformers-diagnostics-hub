
import Papa from 'papaparse';
import { TimeSeries } from '@/lib/types';

export async function parseCsvBuffer(buf: Buffer, name: string): Promise<TimeSeries> {
  const text = buf.toString('utf-8');
  const parsed = Papa.parse(text, { header: true, skipEmptyLines: true });
  if (parsed.errors && parsed.errors.length) {
    throw new Error('CSV parse error: ' + parsed.errors[0].message);
  }
  const rows = parsed.data as any[];
  const timeKey = guessTimeKey(rows[0] || {});
  const mapped: TimeSeries = rows.map((r, idx) => {
    const val = r[timeKey];
    const t = typeof val === 'string' ? parseFloat(val) : (typeof val === 'number' ? val : (idx * 0.1));
    const point: any = { t };
    for (const [k, v] of Object.entries(r)) {
      if (k === timeKey) continue;
      const num = typeof v === 'string' ? parseFloat(v) : (v as number);
      if (!Number.isNaN(num)) point[sanitizeKey(k)] = num;
    }
    return point;
  });
  return mapped.filter(p => Number.isFinite(p.t));
}

function guessTimeKey(row: any): string {
  const keys = Object.keys(row || {}).map(s => s.toLowerCase());
  const candidates = ['time', 'timestamp', 'sec', 't', 'seconds', 'elapsed', 'ms'];
  for (const c of candidates) {
    const i = keys.findIndex(k => k.includes(c));
    if (i >= 0) return Object.keys(row)[i];
  }
  return Object.keys(row || {})[0] || 't';
}

function sanitizeKey(k: string) {
  return k.trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_');
}
