import { motion } from "framer-motion";
import WaterTank from "@/components/dashboard/WaterTank";
import { Cylinder, Gauge, Clock, Droplets } from "lucide-react";

const tanks = [
  { id: 1, name: "Main Reservoir", level: 78, capacity: 5000, flowRate: 12.3, lastChecked: "2 min ago" },
  { id: 2, name: "Treatment Tank A", level: 45, capacity: 3000, flowRate: 8.1, lastChecked: "1 min ago" },
  { id: 3, name: "Treatment Tank B", level: 92, capacity: 3000, flowRate: 5.7, lastChecked: "30s ago" },
  { id: 4, name: "Distribution Tank", level: 15, capacity: 4000, flowRate: 14.2, lastChecked: "5 min ago" },
];

const TankStatus = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Cylinder className="w-6 h-6 text-primary" />
          Tank Status
        </h1>
        <p className="text-sm text-muted-foreground">Visual monitoring of all water storage tanks</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tanks.map((tank, idx) => {
          const isLow = tank.level < 20;
          const isOverflow = tank.level > 90;

          return (
            <motion.div
              key={tank.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">{tank.name}</h3>
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                  isLow ? "bg-destructive/10 text-destructive" : isOverflow ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
                }`}>
                  {isLow ? "Critical" : isOverflow ? "Near Full" : "Normal"}
                </span>
              </div>

              {/* Tank visual */}
              <div className="flex items-end justify-center gap-6 mb-4">
                <div className="relative w-28 h-40 rounded-xl border-2 border-primary/20 overflow-hidden bg-primary/5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${tank.level}%` }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: idx * 0.15 }}
                    className={`absolute bottom-0 left-0 right-0 rounded-b-lg ${
                      isLow ? "bg-destructive/30" : isOverflow ? "bg-warning/30" : "bg-primary/25"
                    }`}
                  >
                    <div className="absolute top-0 left-0 right-0 h-3 overflow-hidden">
                      <svg viewBox="0 0 200 10" className={`w-[200%] h-3 animate-water ${
                        isLow ? "text-destructive/50" : isOverflow ? "text-warning/50" : "text-primary/40"
                      }`}>
                        <path d="M0 5 Q25 0 50 5 T100 5 T150 5 T200 5 V10 H0Z" fill="currentColor" />
                      </svg>
                    </div>
                  </motion.div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold font-mono text-foreground">{tank.level}%</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-2 rounded-lg bg-primary/5">
                  <Gauge className="w-4 h-4 text-primary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Capacity</p>
                  <p className="text-sm font-semibold text-foreground">{tank.capacity}L</p>
                </div>
                <div className="p-2 rounded-lg bg-primary/5">
                  <Droplets className="w-4 h-4 text-primary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Flow</p>
                  <p className="text-sm font-semibold text-foreground">{tank.flowRate} L/m</p>
                </div>
                <div className="p-2 rounded-lg bg-primary/5">
                  <Clock className="w-4 h-4 text-primary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Checked</p>
                  <p className="text-sm font-semibold text-foreground">{tank.lastChecked}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default TankStatus;
