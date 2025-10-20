
import { NextRequest, NextResponse } from 'next/server';
import { parseCsvBuffer } from '@/lib/parsers/csv';
import { analyzeObdTimeSeries } from '@/lib/analysis/obd';
import { buildPlots } from '@/lib/visuals/plots';
import { parseBinPlaceholder, parseHptPlaceholder } from '@/lib/parsers/placeholders';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('file');
  if (!file || !(file as File).arrayBuffer) {
    return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }
  const f = file as File;
  const buf = Buffer.from(await f.arrayBuffer());
  const name = f.name.toLowerCase();

  try {
    if (name.endsWith('.csv') || name.endsWith('.json') || name.endsWith('.log') || name.endsWith('.txt')) {
      const series = await parseCsvBuffer(buf, name);
      const report = analyzeObdTimeSeries(series);
      const plots = buildPlots(series, report);
      return NextResponse.json({ kind:'obd-log', summary: report.summary, plots });
    } else if (name.endsWith('.hpt')) {
      const tune = parseHptPlaceholder(buf);
      return NextResponse.json({ kind:'tune-hpt', summary: tune.summary, tables: tune.tables });
    } else if (name.endsWith('.bin') || name.endsWith('.xml')) {
      const tune = parseBinPlaceholder(buf, name);
      return NextResponse.json({ kind:'tune-bin', summary: tune.summary, tables: tune.tables });
    } else {
      return NextResponse.json({ error: 'Unsupported file type' }, { status: 415 });
    }
  } catch (e:any) {
    return NextResponse.json({ error: e?.message || 'Failed to analyze file' }, { status: 500 });
  }
}
