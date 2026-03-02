import { motion } from "framer-motion";
import { Activity, Zap, Waves, Thermometer, Droplet, FlaskConical } from "lucide-react";
import { currentReadings, historyData } from "@/lib/mockData";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

const paramColors: Record<string, string> = {
  temperature: "#0284c7",
  ph: "#0891b2",
  turbidity: "#7c3aed",
  waterLevel: "#059669",
};

const LiveMonitor = () => {
  const data = historyData["1h"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Activity className="w-6 h-6 text-primary" />
          Live Monitor
        </h1>
        <p className="text-sm text-muted-foreground">Real-time sensor readings updated every 5 seconds</p>
      </div>

      {/* Live readings grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentReadings.map((reading, idx) => (
          <motion.div
            key={reading.parameter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{reading.icon}</span>
                <div>
                  <h3 className="font-semibold text-foreground">{reading.parameter}</h3>
                  <p className="text-xs text-muted-foreground">Updated just now</p>
                </div>
              </div>
              <div className={`relative flex items-center justify-center w-10 h-10 rounded-full ${
                reading.status === "safe" ? "bg-success/10" : reading.status === "warning" ? "bg-warning/10" : "bg-destructive/10"
              }`}>
                <div className={`w-3 h-3 rounded-full ${
                  reading.status === "safe" ? "bg-success" : reading.status === "warning" ? "bg-warning" : "bg-destructive"
                }`} />
                <div className={`absolute inset-0 rounded-full animate-ripple ${
                  reading.status === "safe" ? "bg-success/20" : reading.status === "warning" ? "bg-warning/20" : "bg-destructive/20"
                }`} />
              </div>
            </div>

            <div className="flex items-end gap-2 mb-4">
              <span className="text-4xl font-bold font-mono text-foreground">{reading.value}</span>
              <span className="text-lg text-muted-foreground mb-1">{reading.unit}</span>
            </div>

            {/* Mini sparkline */}
            <div className="h-20">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.slice(-20)}>
                  <Line
                    type="monotone"
                    dataKey={reading.parameter.toLowerCase().replace(" ", "").replace("level", "Level")}
                    stroke="hsl(205 85% 45%)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        ))}
      </div>

      {/* System vitals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-panel rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">System Vitals</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Uptime", value: "99.7%", icon: Zap },
            { label: "Data Points", value: "12,847", icon: Waves },
            { label: "Sensors Active", value: "4/4", icon: Thermometer },
            { label: "Last Sync", value: "2s ago", icon: Droplet },
          ].map((item, idx) => (
            <div key={item.label} className="text-center p-3 rounded-xl bg-primary/5 border border-primary/10">
              <item.icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-lg font-bold font-mono text-foreground">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default LiveMonitor;
