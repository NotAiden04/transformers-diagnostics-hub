
import './globals.css';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TorqueMind',
  description: 'AI-powered automotive diagnostics and tune analysis',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16}}>
            <Link href="/" style={{textDecoration:'none'}}>
              <div style={{display:'flex', gap:8, alignItems:'center'}}>
                <span className="badge">BETA</span>
                <h1 className="h1">TorqueMind</h1>
              </div>
            </Link>
            <nav style={{display:'flex', gap:12}}>
              <Link href="/upload" className="btn">Upload</Link>
              <Link href="/demo" className="btn">Demo</Link>
              <a href="https://example.com/docs" className="btn">Docs</a>
            </nav>
          </header>
          {children}
          <footer className="small" style={{marginTop:32}}>
            © {new Date().getFullYear()} TorqueMind · All makes, all models · Web only
          </footer>
        </div>
      </body>
    </html>
  );
}
