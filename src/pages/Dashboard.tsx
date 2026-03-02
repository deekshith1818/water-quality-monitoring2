import { useState } from "react";
import { motion } from "framer-motion";
import { currentReadings, recentAlerts } from "@/lib/mockData";
import AppSidebar from "@/components/dashboard/AppSidebar";
import Navbar from "@/components/dashboard/Navbar";
import SensorCard from "@/components/dashboard/SensorCard";
import ChartSection from "@/components/dashboard/ChartSection";
import WaterTank from "@/components/dashboard/WaterTank";
import AlertsPanel from "@/components/dashboard/AlertsPanel";
import PredictionCard from "@/components/dashboard/PredictionCard";
import { Download } from "lucide-react";

const Dashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar - desktop */}
      <div className="hidden lg:block">
        <AppSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <motion.div
            initial={{ x: -240 }}
            animate={{ x: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <AppSidebar collapsed={false} onToggle={() => setMobileMenuOpen(false)} />
          </motion.div>
        </motion.div>
      )}

      {/* Main content */}
      <style>{`
        @media (min-width: 1024px) {
          .dashboard-main { margin-left: ${sidebarCollapsed ? 72 : 240}px; }
        }
      `}</style>
      <div className="dashboard-main min-h-screen flex flex-col transition-[margin] duration-300 ease-in-out">
        <Navbar onMenuToggle={() => setMobileMenuOpen(true)} />

        <main className="flex-1 p-4 lg:p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
                <p className="text-sm text-muted-foreground">Real-time water quality monitoring</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors text-sm font-medium">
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
          </main>
        </div>
      </div>
  );
};

export default Dashboard;
