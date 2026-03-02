import { motion } from "framer-motion";
import { currentReadings, recentAlerts } from "@/lib/mockData";
import SensorCard from "@/components/dashboard/SensorCard";
import ChartSection from "@/components/dashboard/ChartSection";
import WaterTank from "@/components/dashboard/WaterTank";
import AlertsPanel from "@/components/dashboard/AlertsPanel";
import PredictionCard from "@/components/dashboard/PredictionCard";
import { Download } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Real-time water quality monitoring</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:brightness-110 transition-all text-sm font-medium shadow-md">
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Export</span>
        </button>
      </div>

      {/* Sensor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {currentReadings.map((reading, idx) => (
          <SensorCard key={reading.parameter} reading={reading} index={idx} />
        ))}
      </div>

      {/* Charts + Tank */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ChartSection />
        </div>
        <WaterTank level={78} />
      </div>

      {/* Alerts + Prediction */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <AlertsPanel alerts={recentAlerts} />
        </div>
        <PredictionCard />
      </div>
    </div>
  );
};

export default Dashboard;
