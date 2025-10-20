
export type TimeSeriesPoint = { t: number; [key: string]: number };
export type TimeSeries = TimeSeriesPoint[];

export type AnalysisFinding = {
  type: 'info' | 'warn' | 'crit';
  at?: number; // timestamp seconds
  message: string;
  meta?: Record<string, any>;
};

export type AnalysisReport = {
  summary: {
    duration_s: number;
    events: number;
    max_rpm?: number;
    max_speed?: number;
    max_ect?: number;
    max_iat?: number;
  };
  findings: AnalysisFinding[];
};
