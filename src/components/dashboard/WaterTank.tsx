import { motion } from "framer-motion";

interface WaterTankProps {
  level: number; // 0-100
}

const WaterTank = ({ level }: WaterTankProps) => {
  const isLow = level < 20;
  const isOverflow = level > 90;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      className="glass-panel rounded-2xl p-5"
    >
      <h3 className="text-lg font-semibold text-foreground mb-4">Tank Status</h3>

      <div className="flex items-end justify-center gap-6">
        {/* Tank */}
        <div className="relative w-32 h-48 rounded-xl border-2 border-border/50 overflow-hidden bg-secondary/30">
          {/* Water fill */}
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${level}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={`absolute bottom-0 left-0 right-0 rounded-b-lg ${
              isLow
                ? "bg-destructive/40"
                : isOverflow
                ? "bg-warning/40"
                : "bg-primary/30"
            }`}
          >
            {/* Wave effect */}
            <div className="absolute top-0 left-0 right-0 h-3 overflow-hidden">
              <svg
                viewBox="0 0 200 10"
                className={`w-[200%] h-3 animate-water ${
                  isLow ? "text-destructive/60" : isOverflow ? "text-warning/60" : "text-primary/50"
                }`}
              >
                <path
                  d="M0 5 Q25 0 50 5 T100 5 T150 5 T200 5 V10 H0Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </motion.div>

          {/* Level markers */}
          {[25, 50, 75].map((mark) => (
            <div
              key={mark}
              className="absolute left-0 right-0 border-t border-dashed border-border/20"
              style={{ bottom: `${mark}%` }}
            >
              <span className="absolute -right-1 -top-2.5 text-[9px] text-muted-foreground translate-x-full px-1">
                {mark}%
              </span>
            </div>
          ))}

          {/* Level text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold font-mono text-foreground drop-shadow-lg">
              {level}%
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-3 pb-2">
          <div
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
              isLow
                ? "bg-destructive/10 text-destructive"
                : isOverflow
                ? "bg-warning/10 text-warning"
                : "bg-success/10 text-success"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isLow ? "bg-destructive animate-alert-flash" : isOverflow ? "bg-warning animate-pulse-glow" : "bg-success"
              }`}
            />
            {isLow ? "Low Level!" : isOverflow ? "Near Overflow" : "Normal"}
          </div>
          <div className="text-xs text-muted-foreground space-y-1">
            <p>Capacity: 5000L</p>
            <p>Current: {(level / 100 * 5000).toFixed(0)}L</p>
            <p>Flow rate: 12.3 L/min</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WaterTank;
