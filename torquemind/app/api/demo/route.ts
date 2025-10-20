
import { NextResponse } from 'next/server';
import { parseCsvBuffer } from '@/lib/parsers/csv';
import { analyzeObdTimeSeries } from '@/lib/analysis/obd';
import { buildPlots } from '@/lib/visuals/plots';
import fs from 'node:fs';
import path from 'node:path';

export const runtime = 'nodejs';

export async function POST() {
  const p = path.join(process.cwd(), 'public', 'sample-data', 'sample_obd_log.csv');
  const buf = fs.readFileSync(p);
  const series = await parseCsvBuffer(buf, 'sample_obd_log.csv');
  const report = analyzeObdTimeSeries(series);
  const plots = buildPlots(series, report);
  return NextResponse.json({ kind:'obd-log', summary: report.summary, plots });
}
