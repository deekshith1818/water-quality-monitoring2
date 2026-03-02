import { motion } from "framer-motion";
import { AlertTriangle, Info, XCircle, CheckCircle } from "lucide-react";
import type { AlertItem } from "@/lib/mockData";

interface AlertsPanelProps {
  alerts: AlertItem[];
}

const severityConfig = {
  low: {
    icon: Info,
    bg: "bg-primary/10",
    text: "text-primary",
    badge: "bg-primary/15 text-primary",
  },
  medium: {
    icon: AlertTriangle,
    bg: "bg-warning/10",
    text: "text-warning",
    badge: "bg-warning/15 text-warning",
  },
  high: {
    icon: AlertTriangle,
    bg: "bg-destructive/10",
    text: "text-destructive",
    badge: "bg-destructive/15 text-destructive",
  },
  critical: {
    icon: XCircle,
    bg: "bg-destructive/15",
    text: "text-destructive",
    badge: "bg-destructive/20 text-destructive",
  },
};

const AlertsPanel = ({ alerts }: AlertsPanelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4 }}
      className="glass-panel rounded-2xl p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Alerts</h3>
        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-destructive/15 text-destructive">
          {alerts.length} alerts
        </span>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
        {alerts.map((alert, idx) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`flex items-start gap-3 p-3 rounded-xl ${config.bg} transition-colors hover:brightness-110 ${
                alert.severity === "critical" ? "animate-alert-flash" : ""
              }`}
            >
              <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${config.text}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-medium text-foreground">{alert.parameter}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${config.badge}`}>
                    {alert.severity}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground truncate">{alert.message}</p>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-muted-foreground">
                  <span className="font-mono">
                    {alert.value} {alert.unit}
                  </span>
                  <span>•</span>
                  <span>{alert.timestamp}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AlertsPanel;
