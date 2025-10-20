
export function parseHptPlaceholder(buf: Buffer) {
  return {
    summary: {
      tool: 'HP Tuners (.hpt)',
      size_bytes: buf.length,
      notes: 'Placeholder decode. Provide XDF/definition to enable real parsing.'
    },
    tables: [
      { name: 'Spark Advance (High Octane)', rows: 12, cols: 16 },
      { name: 'Driver Demand', rows: 8, cols: 12 },
      { name: 'Shift Schedule (Upshift MPH)', rows: 6, cols: 12 }
    ]
  };
}

export function parseBinPlaceholder(buf: Buffer, name: string) {
  return {
    summary: {
      tool: name.endsWith('.xml') ? 'XML calibration' : 'Binary (.bin)',
      size_bytes: buf.length,
      notes: 'Placeholder decode. Upload an XDF/definition to map addresses.'
    },
    tables: [
      { name: 'Fuel (VE) Table', rows: 16, cols: 16 },
      { name: 'Torque Limit', rows: 4, cols: 8 },
      { name: 'Shift Pressure Offset', rows: 6, cols: 10 }
    ]
  };
}
