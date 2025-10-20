
import Link from 'next/link';

export default function Page() {
  return (
    <main className="card">
      <h2 className="h2">Upload logs or tune files, get instant AI analysis</h2>
      <p>CSV/JSON OBD logs, CAN dumps, .hpt/.bin/.xml tunes. Visualize shift points, pressures, temps and get plain-English recommendations.</p>
      <div style={{display:'flex', gap:12, marginTop:12}}>
        <Link className="btn btn-primary" href="/upload">Get Started</Link>
        <Link className="btn" href="/demo">Try the Demo</Link>
      </div>
      <hr />
      <div className="grid">
        <div className="card">
          <h3 className="h2">Diagnostics</h3>
          <p>Auto-detect misfire, knock, lean/rich, overheating, slipping shifts. Annotated timelines with events.</p>
        </div>
        <div className="card">
          <h3 className="h2">Tune Analysis</h3>
          <p>Read maps from supported tunes and highlight risky tables. Suggest optimizations for performance or economy.</p>
        </div>
      </div>
    </main>
  );
}
