export const dashboardData = {
  // Main Dashboard
  systemStatus: "System Online",
  kpis: {
    totalAssets: "1,248",
    activeAlerts: "23",
    aiInsights: "156",
    onlineDevices: "1,184"
  },
  recentActivity: [
    { type: "Asset Update", message: "Asset AX-1024 location updated", time: "2 min ago" },
    { type: "Security Alert", message: "Security alert in Zone B", time: "15 min ago" },
    { type: "Maintenance", message: "Device DV-5512 maintenance required", time: "1 hour ago" },
    { type: "Backup", message: "System backup completed", time: "3 hours ago" }
  ],
  analytics: {
    dailyActivity: "Peak activity at 7500 units around 08:00",
    weeklyTrends: "Consistent performance Mon-Sun with Friday peak",
    alerts: "3 active alerts requiring attention"
  },
  
  // Device Management
  devices: {
    total: 804,
    online: 22,
    offline: 2,
    maintenance: 1,
    categories: {
      bluetooth: 245,
      rfid: 128,
      gps: 89,
      industrial: 342
    },
    connectedDevices: [
      { id: "BLE-001", name: "Temperature Sensor", type: "BLE", status: "Online", battery: 87, signal: "Strong" },
      { id: "RFID-234", name: "Access Card Reader", type: "RFID", status: "Online", battery: 100, signal: "Strong" },
      { id: "GPS-445", name: "Fleet Tracker", type: "GPS", status: "Offline", battery: 23, signal: "Weak" }
    ]
  },
  
  // Security
  security: {
    status: "Protected",
    lastScan: "2 hours ago",
    threats: 0,
    lockdownMode: false,
    videoFeeds: 6,
    accessLogs: [
      { time: "14:32:05", user: "John Doe", location: "Server Room", status: "Denied", method: "Biometric" },
      { time: "14:30:12", user: "Jane Smith", location: "Main Entrance", status: "Granted", method: "NFC Card" }
    ],
    systemStatus: {
      mainGate: "Secured",
      serverRoom: "Secured",
      loadingDock: "Open",
      fireAlarm: "Active"
    }
  },
  
  // Automation
  automation: {
    activeRules: 4,
    executedToday: 12,
    rules: [
      { name: "Temperature Alert", trigger: "Temp > 80°F", action: "Send Notification", status: true, risk: "Medium" },
      { name: "Low Battery Warning", trigger: "Battery < 20%", action: "Email Admin", status: true, risk: "Low" },
      { name: "Unauthorized Access", trigger: "Failed Auth × 3", action: "Lock System", status: true, risk: "High" }
    ]
  },
  
  // Health & Maintenance
  health: {
    overallHealth: "94%",
    activeAlerts: 3,
    maintenanceDue: 5,
    sensorStatus: 1240,
    assetCondition: {
      healthy: 65,
      warning: 25,
      critical: 10
    },
    atRiskAssets: [
      { id: "PUMP-001", condition: 87, maintenance: "45 days", wear: "Low" },
      { id: "MOTOR-234", condition: 62, maintenance: "12 days", wear: "Medium" },
      { id: "VALVE-445", condition: 45, maintenance: "3 days", wear: "High" }
    ]
  },
  
  // Asset Tracking
  tracking: {
    totalAssets: 5,
    movingAssets: 3,
    stationaryAssets: 2,
    assets: [
      { id: "AX-1024", name: "Delivery Truck 04", location: "New York, USA", status: "Moving", speed: "45 mph" },
      { id: "AX-2156", name: "Cargo Ship A7", location: "London, UK", status: "Stationary", speed: "0 mph" },
      { id: "AX-3891", name: "Air Freight F22", location: "Tokyo, Japan", status: "Moving", speed: "520 mph" }
    ]
  }
};