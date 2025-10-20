
'use client';
import { useState } from 'react';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    const form = new FormData();
    form.set('file', file);
    setLoading(true);
    try {
      const r = await fetch('/api/analyze', { method: 'POST', body: form });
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
      <h2 className="h2">Upload file</h2>
      <form onSubmit={onSubmit} style={{display:'grid', gap:12}}>
        <input type="file" onChange={(e)=> setFile(e.target.files?.[0] || null)} accept=".csv,.json,.hpt,.bin,.xml,.log,.txt" />
        <button className="btn btn-primary" disabled={!file || loading}>{loading ? 'Analyzing...' : 'Analyze'}</button>
      </form>
      {result && (
        <div style={{marginTop:16}}>
          <pre className="code">{JSON.stringify(result.summary, null, 2)}</pre>
          {result.plots && result.plots.length > 0 && (
            <div>
              <h3 className="h2">Charts</h3>
              {result.plots.map((plot:any, idx:number)=> (
                <div key={idx} className="card" style={{marginBottom:12}}>
                  <Plot plot={plot} />
                </div>
              ))}
            </div>
          )}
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
