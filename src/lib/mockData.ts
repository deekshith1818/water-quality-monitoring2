// Mock data for the water quality monitoring system

export interface SensorReading {
  parameter: string;
  value: number;
  unit: string;
  icon: string;
  trend: "up" | "down" | "stable";
  trendValue: number;
  status: "safe" | "warning" | "critical";
  min: number;
  max: number;
}

export interface AlertItem {
  id: string;
  parameter: string;
  value: number;
  unit: string;
  timestamp: string;
  severity: "low" | "medium" | "high" | "critical";
  message: string;
}

export interface HistoryPoint {
  time: string;
  temperature: number;
  ph: number;
  turbidity: number;
  waterLevel: number;
}

export const currentReadings: SensorReading[] = [
  {
    parameter: "Temperature",
    value: 24.7,
    unit: "°C",
    icon: "🌡",
    trend: "up",
    trendValue: 0.3,
    status: "safe",
    min: 15,
    max: 35,
  },
  {
    parameter: "pH Level",
    value: 7.2,
    unit: "pH",
    icon: "⚗",
    trend: "stable",
    trendValue: 0.0,
    status: "safe",
    min: 0,
    max: 14,
  },
  {
    parameter: "Turbidity",
    value: 4.8,
    unit: "NTU",
    icon: "🌫",
    trend: "down",
    trendValue: -0.5,
    status: "warning",
    min: 0,
    max: 10,
  },
  {
    parameter: "Water Level",
    value: 78,
    unit: "%",
    icon: "📏",
    trend: "down",
    trendValue: -2,
    status: "safe",
    min: 0,
    max: 100,
  },
];

export const recentAlerts: AlertItem[] = [
  {
    id: "1",
    parameter: "Turbidity",
    value: 8.2,
    unit: "NTU",
    timestamp: "2026-03-02 14:32",
    severity: "high",
    message: "Turbidity exceeded safe threshold",
  },
  {
    id: "2",
    parameter: "pH Level",
    value: 5.1,
    unit: "pH",
    timestamp: "2026-03-02 13:15",
    severity: "critical",
    message: "pH level critically low - acidic water detected",
  },
  {
    id: "3",
    parameter: "Temperature",
    value: 32.5,
    unit: "°C",
    timestamp: "2026-03-02 11:45",
    severity: "medium",
    message: "Temperature approaching upper threshold",
  },
  {
    id: "4",
    parameter: "Water Level",
    value: 15,
    unit: "%",
    timestamp: "2026-03-02 10:20",
    severity: "high",
    message: "Water level critically low",
  },
  {
    id: "5",
    parameter: "Turbidity",
    value: 6.1,
    unit: "NTU",
    timestamp: "2026-03-01 22:10",
    severity: "low",
    message: "Slight turbidity increase detected",
  },
];

function generateHistory(hours: number): HistoryPoint[] {
  const points: HistoryPoint[] = [];
  const now = new Date();
  const interval = hours <= 1 ? 5 : hours <= 24 ? 30 : hours <= 168 ? 360 : 1440;
  const count = Math.floor((hours * 60) / interval);

  for (let i = count; i >= 0; i--) {
    const time = new Date(now.getTime() - i * interval * 60000);
    const timeStr =
      hours <= 24
        ? time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : time.toLocaleDateString([], { month: "short", day: "numeric" });

    points.push({
      time: timeStr,
      temperature: 22 + Math.sin(i * 0.3) * 3 + Math.random() * 1.5,
      ph: 7 + Math.sin(i * 0.2) * 0.8 + Math.random() * 0.3,
      turbidity: 3 + Math.sin(i * 0.4) * 2 + Math.random() * 1,
      waterLevel: 75 + Math.sin(i * 0.15) * 10 + Math.random() * 5,
    });
  }
  return points;
}

export const historyData: Record<string, HistoryPoint[]> = {
  "1h": generateHistory(1),
  "24h": generateHistory(24),
  "7d": generateHistory(168),
  "30d": generateHistory(720),
};

export const locations = [
  { id: "loc-a", name: "Station Alpha", status: "online" as const },
  { id: "loc-b", name: "Station Beta", status: "online" as const },
  { id: "loc-c", name: "Station Gamma", status: "offline" as const },
];

export const statsData = {
  dailyAvg: { temperature: 24.2, ph: 7.1, turbidity: 4.3, waterLevel: 76 },
  weeklyAvg: { temperature: 23.8, ph: 7.0, turbidity: 4.1, waterLevel: 74 },
  monthlyAvg: { temperature: 23.5, ph: 7.05, turbidity: 3.9, waterLevel: 72 },
  minMax: {
    temperature: { min: 18.2, max: 31.5 },
    ph: { min: 5.1, max: 8.9 },
    turbidity: { min: 1.2, max: 8.2 },
    waterLevel: { min: 15, max: 95 },
  },
};
