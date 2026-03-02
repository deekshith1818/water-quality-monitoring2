import { motion } from "framer-motion";
import { BarChart3, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { statsData, historyData } from "@/lib/mockData";
import {
  BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const Analytics = () => {
  const data30d = historyData["30d"];

  const statCards = [
    { label: "Avg Temperature", daily: statsData.dailyAvg.temperature, weekly: statsData.weeklyAvg.temperature, unit: "°C", min: statsData.minMax.temperature.min, max: statsData.minMax.temperature.max },
    { label: "Avg pH Level", daily: statsData.dailyAvg.ph, weekly: statsData.weeklyAvg.ph, unit: "pH", min: statsData.minMax.ph.min, max: statsData.minMax.ph.max },
    { label: "Avg Turbidity", daily: statsData.dailyAvg.turbidity, weekly: statsData.weeklyAvg.turbidity, unit: "NTU", min: statsData.minMax.turbidity.min, max: statsData.minMax.turbidity.max },
    { label: "Avg Water Level", daily: statsData.dailyAvg.waterLevel, weekly: statsData.weeklyAvg.waterLevel, unit: "%", min: statsData.minMax.waterLevel.min, max: statsData.minMax.waterLevel.max },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-primary" />
          Analytics
        </h1>
        <p className="text-sm text-muted-foreground">Statistical analysis and trends</p>
      </div>

      {/* Stat summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((stat, idx) => {
          const diff = ((stat.daily - stat.weekly) / stat.weekly * 100).toFixed(1);
          const isUp = Number(diff) > 0;
          const TrendIcon = isUp ? TrendingUp : Number(diff) < 0 ? TrendingDown : Minus;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel rounded-2xl p-5"
            >
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-2xl font-bold font-mono text-foreground">{stat.daily}</span>
                  <span className="text-sm text-muted-foreground ml-1">{stat.unit}</span>
                </div>
                <div className={`flex items-center gap-1 text-xs ${isUp ? "text-warning" : "text-success"}`}>
                  <TrendIcon className="w-3.5 h-3.5" />
                  <span>{diff}%</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 text-[10px] text-muted-foreground">
                <span>Min: {stat.min} {stat.unit}</span>
                <span>Max: {stat.max} {stat.unit}</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-primary/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((stat.daily - stat.min) / (stat.max - stat.min)) * 100}%` }}
                  transition={{ delay: idx * 0.1 + 0.3, duration: 0.8 }}
                  className="h-full rounded-full bg-primary"
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Monthly trend - Area chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-panel rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Monthly Temperature Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data30d}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(205 85% 45%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(205 85% 45%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 30% 86%)" />
              <XAxis dataKey="time" stroke="hsl(210 15% 46%)" tick={{ fontSize: 11 }} />
              <YAxis stroke="hsl(210 15% 46%)" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(210 60% 98%)", border: "1px solid hsl(210 30% 86%)", borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="temperature" stroke="hsl(205, 85%, 45%)" fill="url(#areaGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Bar chart comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-panel rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">pH Level Distribution (30 days)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data30d.filter((_, i) => i % 3 === 0)}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 30% 86%)" />
              <XAxis dataKey="time" stroke="hsl(210 15% 46%)" tick={{ fontSize: 11 }} />
              <YAxis stroke="hsl(210 15% 46%)" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(210 60% 98%)", border: "1px solid hsl(210 30% 86%)", borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="ph" fill="hsl(195, 80%, 42%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;
