import { useState } from "react";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, User, Bell, Wifi, Shield, Palette } from "lucide-react";

const SettingsPage = () => {
  const [notifications, setNotifications] = useState(true);
  const [criticalAlerts, setCriticalAlerts] = useState(true);
  const [emailReports, setEmailReports] = useState(false);
  const [autoSync, setAutoSync] = useState(true);

  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <button
      onClick={() => onChange(!value)}
      className={`relative w-11 h-6 rounded-full transition-colors ${
        value ? "bg-primary" : "bg-muted"
      }`}
    >
      <motion.div
        animate={{ x: value ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-card shadow-sm"
      />
    </button>
  );

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-primary" />
          Settings
        </h1>
        <p className="text-sm text-muted-foreground">Manage your system preferences</p>
      </div>

      {/* Profile */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <User className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Profile</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground">Name</label>
            <input defaultValue="Admin User" className="w-full mt-1 px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Email</label>
            <input defaultValue="admin@aquamonitor.io" className="w-full mt-1 px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Role</label>
            <input defaultValue="Administrator" disabled className="w-full mt-1 px-4 py-2.5 rounded-xl bg-muted border border-border/50 text-muted-foreground text-sm" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Station</label>
            <input defaultValue="Station Alpha" className="w-full mt-1 px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Notifications</h3>
        </div>
        <div className="space-y-4">
          {[
            { label: "Push Notifications", desc: "Receive alerts in browser", value: notifications, onChange: setNotifications },
            { label: "Critical Alerts", desc: "Immediate alerts for critical values", value: criticalAlerts, onChange: setCriticalAlerts },
            { label: "Weekly Email Reports", desc: "Get weekly summary via email", value: emailReports, onChange: setEmailReports },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Toggle value={item.value} onChange={item.onChange} />
            </div>
          ))}
        </div>
      </motion.div>

      {/* System */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Wifi className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">System</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-foreground">Auto Sync</p>
              <p className="text-xs text-muted-foreground">Sync sensor data automatically</p>
            </div>
            <Toggle value={autoSync} onChange={setAutoSync} />
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-foreground">Sampling Interval</p>
              <p className="text-xs text-muted-foreground">How often to read sensor data</p>
            </div>
            <select className="px-3 py-1.5 rounded-xl bg-secondary/50 border border-border/50 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40">
              <option>5 seconds</option>
              <option>10 seconds</option>
              <option>30 seconds</option>
              <option>1 minute</option>
            </select>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-foreground">Firmware Version</p>
              <p className="text-xs text-muted-foreground">Current IoT firmware</p>
            </div>
            <span className="text-sm font-mono text-muted-foreground">v2.4.1</span>
          </div>
        </div>
      </motion.div>

      {/* Save */}
      <div className="flex justify-end">
        <button className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:brightness-110 transition-all shadow-md">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
