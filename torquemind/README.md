
# TorqueMind (MVP)

Web-only MVP for uploading automotive logs or tune files and getting instant analysis and charts.

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

## What works in this MVP

- Upload **CSV/JSON** logs (e.g., from Torque, OBD Fusion, scanners). We auto-detect common columns and produce:
  - Summary: duration, max RPM/Speed/Temps
  - Findings: knock spikes, fuel trim anomalies, overheat, naive shift detection
  - Charts: RPM/Speed, Temps, Knock/Trims (Plotly)
- **Demo** route runs a bundled sample log.
- Upload **.hpt / .bin / .xml** returns placeholder decode. In production plug real parsers:
  - XDF/definition-driven table mapping for `.bin/.hpt`
  - DBC/UDS decoding for CAN logs

## Roadmap

- Gear inference & shift timing
- Virtual dyno (HP/TQ from accel)
- PDF report export
- Auth + Stripe paywall
- VIN-based profiles and limits
- XDF-driven tune parsing

## Notes

- Local dev only; no external services required.
- Keep uploads modest in dev (<10 MB) unless you increase body size limits.
