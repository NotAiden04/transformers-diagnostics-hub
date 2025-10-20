
'use client';
import { useState } from 'react';

export default function DemoPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function runDemo() {
    setLoading(true);
    try {
      const r = await fetch('/api/demo', { method: 'POST' });
      const data = await r.json();
      setResult(data);
    } catch (e:any) {
      setResult({ error: e?.message || 'Unknown error' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="card">
      <h2 className="h2">Demo: Sample OBD Log</h2>
      <p>Runs a sample CSV through the analyzer. Shows knock, trims, temps and marks gear shifts.</p>
      <button className="btn btn-primary" onClick={runDemo} disabled={loading}>{loading ? 'Running...' : 'Run Demo'}</button>
      {result && (
        <div style={{marginTop:16}}>
          <pre className="code">{JSON.stringify(result.summary, null, 2)}</pre>
          {result.plots?.map((plot:any, idx:number)=> (
            <div key={idx} className="card" style={{marginBottom:12}}>
              <Plot plot={plot} />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

function Plot({ plot }: { plot: any }) {
  const [Loaded, setLoaded] = useState<any>(null);
  useState(()=>{
    import('react-plotly.js').then((mod)=> setLoaded(()=>mod.default));
  });
  if (!Loaded) return <div className="small">Loading plot...</div>;
  return <Loaded data={plot.data} layout={plot.layout} style={{width:'100%', height: 360}} useResizeHandler />;
}
