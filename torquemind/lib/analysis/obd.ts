
import { TimeSeries, AnalysisReport, AnalysisFinding } from '@/lib/types';

type KeyMap = {
  rpm?: string;
  speed?: string;
  ect?: string;
  iat?: string;
  knock?: string;
  ltft?: string;
  stft?: string;
  gear?: string;
  throttle?: string;
};

function guessKeys(series: TimeSeries): KeyMap {
  const keys = Object.keys(series[0] || {});
  const find = (cands: string[]) => keys.find(k => cands.some(c => k.includes(c)));
  return {
    rpm: find(['rpm', 'engine_rpm']),
    speed: find(['speed', 'veh', 'vss']),
    ect: find(['ect', 'coolant']),
    iat: find(['iat', 'intake_air']),
    knock: find(['knock', 'kr']),
    ltft: find(['ltft']),
    stft: find(['stft']),
    gear: find(['gear']),
    throttle: find(['throttle', 'tps'])
  };
}

export function analyzeObdTimeSeries(series: TimeSeries): AnalysisReport {
  if (!series.length) {
    return { summary: { duration_s: 0, events: 0 }, findings: [] };
  }
  const km = guessKeys(series);
  let max_rpm = 0, max_speed = 0, max_ect = -1e9, max_iat = -1e9;
  const findings: AnalysisFinding[] = [];
  const start = series[0].t, end = series[series.length-1].t;
  const duration = end - start;

  for (const p of series) {
    if (km.rpm && p[km.rpm] && p[km.rpm] > max_rpm) max_rpm = p[km.rpm];
    if (km.speed && p[km.speed] && p[km.speed] > max_speed) max_speed = p[km.speed];
    if (km.ect && p[km.ect] && p[km.ect] > max_ect) max_ect = p[km.ect];
    if (km.iat && p[km.iat] && p[km.iat] > max_iat) max_iat = p[km.iat];
  }

  if (km.ect && max_ect > 110) {
    findings.push({ type: 'crit', message: `High coolant temp detected (peak ${max_ect.toFixed(1)}°C)`, meta: { max_ect } });
  }
  if (km.iat && max_iat > 60) {
    findings.push({ type: 'warn', message: `High intake temp observed (peak ${max_iat.toFixed(1)}°C)`, meta: { max_iat } });
  }
  if (km.knock) {
    const spikes = series.filter(p => (p[km.knock!] ?? 0) > 2);
    if (spikes.length) {
      const at = spikes[0].t;
      findings.push({ type: 'warn', at, message: `Knock retard spikes > 2° detected (${spikes.length} events)` });
    }
  }
  if (km.ltft) {
    const high = series.find(p => Math.abs(p[km.ltft!]) > 15);
    if (high) {
      findings.push({ type: 'warn', at: high.t, message: `Long-term fuel trim beyond ±15% (possible vacuum leak or fueling issue)` });
    }
  }
  if (km.rpm && km.throttle) {
    for (let i=1;i<series.length;i++) {
      const prev = series[i-1], cur = series[i];
      const rpmDrop = (prev[km.rpm] ?? 0) - (cur[km.rpm] ?? 0);
      const tps = cur[km.throttle] ?? 0;
      if (rpmDrop > 800 && tps > 30) {
        findings.push({ type:'info', at: cur.t, message: 'Shift event detected', meta: { rpm_drop: rpmDrop } });
      }
    }
  }

  return {
    summary: {
      duration_s: Number.isFinite(duration) ? duration : series.length * 0.1,
      events: findings.length,
      max_rpm, max_speed, max_ect: max_ect > -1e8 ? max_ect : undefined, max_iat: max_iat > -1e8 ? max_iat : undefined
    },
    findings
  };
}
