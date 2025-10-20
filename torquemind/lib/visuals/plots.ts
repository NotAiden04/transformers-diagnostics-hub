
import { TimeSeries } from '@/lib/types';

export function buildPlots(series: TimeSeries, report: any) {
  const keys = Object.keys(series[0] || {}).filter(k => k !== 't');
  const time = series.map(p => p.t - series[0].t);
  const pick = (name: string) => series.map(p => (p as any)[name]);

  const plotList: any[] = [];

  const rpmKey = keys.find(k => k.includes('rpm'));
  const vssKey = keys.find(k => k.includes('speed') || k.includes('vss'));
  if (rpmKey || vssKey) {
    const data:any[] = [];
    if (rpmKey) data.push({ x: time, y: pick(rpmKey), name: 'RPM', type: 'scatter', mode: 'lines' });
    if (vssKey) data.push({ x: time, y: pick(vssKey), name: 'Speed', yaxis: 'y2', type: 'scatter', mode: 'lines' });
    plotList.push({
      data,
      layout: {
        title: 'RPM / Speed',
        xaxis: { title: 'Time (s)' },
        yaxis: { title: rpmKey || 'RPM' },
        yaxis2: { title: vssKey || 'Speed', overlaying: 'y', side: 'right' },
        margin: { l: 50, r: 50, t: 40, b: 40 }
      }
    });
  }

  const ect = keys.find(k => k.includes('ect') || k.includes('coolant'));
  const iat = keys.find(k => k.includes('iat') || k.includes('intake_air'));
  if (ect || iat) {
    const data:any[] = [];
    if (ect) data.push({ x: time, y: pick(ect), name: 'Coolant', type: 'scatter', mode: 'lines' });
    if (iat) data.push({ x: time, y: pick(iat), name: 'IAT', type: 'scatter', mode: 'lines' });
    plotList.push({
      data,
      layout: {
        title: 'Temperatures',
        xaxis: { title: 'Time (s)' },
        yaxis: { title: 'C' },
        margin: { l: 50, r: 40, t: 40, b: 40 }
      }
    });
  }

  const knock = keys.find(k => k.includes('knock') || k === 'kr');
  const ltft = keys.find(k => k.includes('ltft'));
  const stft = keys.find(k => k.includes('stft'));
  if (knock || ltft || stft) {
    const data:any[] = [];
    if (knock) data.push({ x: time, y: pick(knock), name: 'Knock Retard', type: 'scatter', mode: 'lines' });
    if (ltft) data.push({ x: time, y: pick(ltft), name: 'LTFT %', type: 'scatter', mode: 'lines' });
    if (stft) data.push({ x: time, y: pick(stft), name: 'STFT %', type: 'scatter', mode: 'lines' });
    plotList.push({
      data,
      layout: {
        title: 'Knock / Fuel Trims',
        xaxis: { title: 'Time (s)' },
        yaxis: { title: 'Value' },
        margin: { l: 50, r: 40, t: 40, b: 40 }
      }
    });
  }

  return plotList;
}
