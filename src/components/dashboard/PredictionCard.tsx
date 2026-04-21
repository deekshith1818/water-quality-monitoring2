import { motion } from "framer-motion";
import { Brain, TrendingUp, Shield } from "lucide-react";

const PredictionCard = () => {
  const stabilityScore = 87;
  const riskLevel = "Low";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.4 }}
      className="glass-panel rounded-2xl p-5 gradient-border"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Brain className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">AI Prediction</h3>
          <p className="text-[10px] text-muted-foreground">Next 24h forecast</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Stability Score */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Water Quality Stability</span>
            <span className="text-lg font-bold font-mono text-success">{stabilityScore}%</span>
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${stabilityScore}%` }}
              transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-success"
            />
          </div>
        </div>

        {/* Risk */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-success" />
            <span className="text-xs text-muted-foreground">Risk Level</span>
          </div>
          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-success/10 text-success">
            {riskLevel}
          </span>
        </div>

        {/* Forecast items */}
        <div className="space-y-2 pt-2 border-t border-border/30">
          {[
            { label: "Temperature", prediction: "Stable", trend: "→" },
            { label: "pH Level", prediction: "Slight drop", trend: "↓" },
            { label: "Turbidity", prediction: "Improving", trend: "↓" },
            { label: "TDS", prediction: "Stable", trend: "→" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{item.label}</span>
              <span className="text-foreground font-medium">
                {item.trend} {item.prediction}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PredictionCard;
