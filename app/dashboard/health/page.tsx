"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useToast } from "@/components/ui/use-toast"
import {
  Activity,
  AlertCircle,
  Calendar,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  Wrench,
  Battery,
  Zap,
  MoreVertical,
  ArrowRight,
  Loader2
} from "lucide-react"
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from "recharts"
import { cn } from "@/lib/utils"

export default function HealthPage() {
  const { toast } = useToast()
  const [isRunningDiagnostics, setIsRunningDiagnostics] = useState(false)
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const [isDiagnosticResultOpen, setIsDiagnosticResultOpen] = useState(false)
  const [repairAsset, setRepairAsset] = useState<{ id: string, name: string } | null>(null)

  // New State for Interactivity
  const [repairDate, setRepairDate] = useState("")
  const [repairNote, setRepairNote] = useState("")
  const [viewLogsAsset, setViewLogsAsset] = useState<{ id: string, name: string } | null>(null)

  // Reschedule State
  const [rescheduleItem, setRescheduleItem] = useState<{ id: number, task: string } | null>(null)
  const [newDate, setNewDate] = useState("")

  // Move static data outside or use initial state
  const initialMaintenance = [
    { id: 1, task: "Replace Valve Seals", asset: "VALVE-999", date: "Tomorrow", priority: "High" },
    { id: 2, task: "Lubricate Bearings", asset: "MOTOR-999", date: "Oct 24", priority: "Medium" },
    { id: 3, task: "Firmware Update", asset: "All Sensors", date: "Oct 28", priority: "Low" },
    { id: 4, task: "Calibration Check", asset: "PUMP-001", date: "Nov 02", priority: "Low" },
    { id: 5, task: "Safety Inspection", asset: "CONVEYOR-01", date: "Nov 05", priority: "Medium" },
    { id: 6, task: "Battery Replacement", asset: "SENSOR-GROUP-A", date: "Nov 12", priority: "Low" },
  ]

  const [maintenanceList, setMaintenanceList] = useState(initialMaintenance)

  // Independent Mock Log Data
  const assetLogs = [
    { id: 101, event: "Temperature Warning > 85°C", time: "10 mins ago", type: "warning" },
    { id: 102, event: "Vibration Anomalies Detected", time: "2 hours ago", type: "critical" },
    { id: 103, event: "Routine Diagnostics ran", time: "5 hours ago", type: "info" },
    { id: 104, event: "Firmware updated to v2.4.1", time: "Yesterday", type: "success" },
    { id: 105, event: "Power Cycle Initiated", time: "2 days ago", type: "info" },
  ]

  // Enhanced Mock Data
  const assets = [
    { id: "PUMP-001", name: "Hydraulic Pump", condition: 87, trend: "up", maintenance: "45 days", wear: "Low", type: "Pump", lastCheck: "2h ago" },
    { id: "MOTOR-234", name: "Drive Motor A", condition: 62, trend: "down", maintenance: "12 days", wear: "Medium", type: "Motor", lastCheck: "14m ago" },
    { id: "VALVE-445", name: "Pressure Valve", condition: 45, trend: "down", maintenance: "3 days", wear: "High", type: "Valve", lastCheck: "1h ago" },
    { id: "SENSOR-789", name: "Thermal Array", condition: 91, trend: "up", maintenance: "60 days", wear: "Low", type: "Sensor", lastCheck: "5m ago" },
    { id: "CONVEYOR-01", name: "Belt System", condition: 78, trend: "stable", maintenance: "30 days", wear: "Low", type: "Conveyor", lastCheck: "30m ago" },
  ]

  // Monochrome Palette Mapping
  const healthData = [
    { name: "Healthy", value: 65, color: "#FFFFFF" },     // White
    { name: "Warning", value: 25, color: "#F2F2F2" },     // Light Gray
    { name: "Critical", value: 10, color: "#888888" },    // Medium Gray
  ]

  const batteryData = [
    { range: "90-100%", count: 45 },
    { range: "70-90%", count: 30 },
    { range: "50-70%", count: 15 },
    { range: "< 50%", count: 8 },
  ]

  const handleRunDiagnostics = () => {
    setIsRunningDiagnostics(true)
    toast({
      title: "Diagnostics Initiated",
      description: "Running system-wide health check protocol...",
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })

    setTimeout(() => {
      setIsRunningDiagnostics(false)
      setIsDiagnosticResultOpen(true)
      toast({
        title: "Diagnostics Complete",
        description: "All systems verified. Report generated.",
        className: "bg-[#1C1C1C] border-[#888888] text-white"
      })
    }, 3000)
  }

  const handleScheduleRepair = () => {
    if (!repairAsset) return

    // Create new task
    const newTask = {
      id: Date.now(),
      task: repairNote || "Emergency Repair",
      asset: repairAsset.id,
      date: repairDate ? new Date(repairDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : "Pending",
      priority: "High"
    }

    setMaintenanceList([newTask, ...maintenanceList])

    toast({
      title: "Repair Scheduled",
      description: `Technician dispatch requested for ${repairAsset.name}.`,
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })

    // Reset and close
    setRepairAsset(null)
    setRepairDate("")
    setRepairNote("")
  }

  const handleReschedule = () => {
    if (!rescheduleItem || !newDate) return

    setMaintenanceList(maintenanceList.map(item =>
      item.id === rescheduleItem.id
        ? { ...item, date: new Date(newDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }
        : item
    ))

    toast({
      title: "Task Rescheduled",
      description: `${rescheduleItem.task} moved to ${new Date(newDate).toLocaleDateString()}.`,
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })

    setRescheduleItem(null)
    setNewDate("")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              Asset Health
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
            </h2>
            <p className="text-[#888888]">Predictive analytics and real-time diagnostic monitoring</p>
          </div>
          <div className="flex gap-2">
            <Button
              className={cn("bg-white text-black hover:bg-[#F2F2F2] transition-all", isRunningDiagnostics ? "opacity-80 cursor-wait" : "")}
              size="sm"
              onClick={handleRunDiagnostics}
              disabled={isRunningDiagnostics}
            >
              {isRunningDiagnostics ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Running...
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4 mr-2" /> Run Diagnostics
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Top Metrics Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-[#1C1C1C] border-[#888888]/20 hover:border-[#888888]/50 transition-all">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#888888] flex justify-between">
                System Health
                <Activity className="h-4 w-4 text-white" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white flex items-end gap-2">
                94% <span className="text-xs font-medium text-[#F2F2F2] mb-1 flex items-center">+2.5% <TrendingUp className="h-3 w-3 ml-0.5" /></span>
              </div>
              <Progress value={94} className="h-1 mt-3 bg-[#333333]" indicatorClassName="bg-white" />
              <p className="text-xs text-[#888888] mt-2">Optimal performance</p>
            </CardContent>
          </Card>

          <Card className="bg-[#1C1C1C] border-[#888888]/20 hover:border-[#888888]/50 transition-all">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#888888] flex justify-between">
                Critical Alerts
                <AlertCircle className="h-4 w-4 text-white animate-pulse" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white flex items-end gap-2">
                3 <span className="text-xs font-medium text-[#F2F2F2] mb-1">Attention Needed</span>
              </div>
              <p className="text-xs text-[#888888] mt-2">2 Warnings, 1 Critical Failure</p>
            </CardContent>
          </Card>

          <Card className="bg-[#1C1C1C] border-[#888888]/20 hover:border-[#888888]/50 transition-all">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#888888] flex justify-between">
                Maintenance
                <Wrench className="h-4 w-4 text-white" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white flex items-end gap-2">
                5 <span className="text-xs font-medium text-[#F2F2F2] mb-1">Scheduled</span>
              </div>
              <p className="text-xs text-[#888888] mt-2">Next: Valve Seals (Tomorrow)</p>
            </CardContent>
          </Card>

          <Card className="bg-[#1C1C1C] border-[#888888]/20 hover:border-[#888888]/50 transition-all">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#888888] flex justify-between">
                Online Sensors
                <Zap className="h-4 w-4 text-white" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white flex items-end gap-2">
                1,240 <span className="text-xs font-medium text-white mb-1">99.8% Uptime</span>
              </div>
              <p className="text-xs text-[#888888] mt-2">All systems operational</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          {/* Asset Condition Distribution Chart */}
          <Card className="bg-black/50 border-[#888888]/20 lg:col-span-3 hover:border-white/20 transition-colors">
            <CardHeader>
              <CardTitle className="text-lg text-white">Health Distribution</CardTitle>
              <CardDescription className="text-[#888888]">Real-time condition monitoring</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={healthData}
                    innerRadius={80}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {healthData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1C1C1C', border: '1px solid #888888', borderRadius: '8px', color: '#FFFFFF' }}
                    itemStyle={{ color: '#FFFFFF' }}
                  />
                  <Legend verticalAlign="bottom" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold text-white">94%</span>
                <span className="text-xs text-[#888888] uppercase tracking-wide">Overall</span>
              </div>
            </CardContent>
          </Card>

          {/* Battery Health Chart */}
          <Card className="bg-black/50 border-[#888888]/20 lg:col-span-4 hover:border-white/20 transition-colors">
            <CardHeader>
              <CardTitle className="text-lg text-white flex items-center gap-2">
                <Battery className="h-5 w-5 text-white" /> Power Efficiency
              </CardTitle>
              <CardDescription className="text-[#888888]">IoT device battery distribution</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={batteryData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="listGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="#888888" stopOpacity={0.3} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="range" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#1C1C1C', border: '1px solid #888888', borderRadius: '8px', color: '#FFFFFF' }}
                  />
                  <Bar dataKey="count" fill="url(#listGradient)" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Maintenace Schedule */}
          <Card className="bg-[#1C1C1C] border-[#888888]/20 hover:border-white/30 transition-all">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="space-y-1">
                <CardTitle className="text-lg text-white flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-white" /> Upcoming Maintenance
                </CardTitle>
                <CardDescription className="text-[#888888]">Scheduled tasks for the next 14 days</CardDescription>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10">
                <MoreVertical className="h-4 w-4 text-[#888888]" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {maintenanceList.slice(0, 4).map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-black/20 hover:bg-black/40 border border-[#888888]/20 transition-all cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full flex items-center justify-center border border-[#888888] bg-[#1C1C1C] text-white">
                        <Wrench className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-[#F2F2F2] group-hover:text-white transition-colors">{item.task}</p>
                        <p className="text-xs text-[#888888] flex items-center gap-1">
                          {item.asset} <span className="text-[#888888]/50">•</span> {item.date}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className={cn(
                        "ml-auto border-opacity-30",
                        item.priority === "High" ? "text-white border-white bg-white/10" :
                          "text-[#888888] border-[#888888] bg-[#888888]/10"
                      )}>
                        {item.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>

              <Dialog open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full mt-6 bg-transparent hover:bg-white/5 text-[#888888] hover:text-white border-dashed border border-[#888888]/30">
                    View Maintenance Calendar
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#1C1C1C] border-[#888888]/20 text-[#F2F2F2] max-w-3xl">
                  <DialogHeader>
                    <DialogTitle className="text-white">Maintenance Calendar</DialogTitle>
                    <DialogDescription className="text-[#888888]">Full schedule of upcoming maintenance tasks</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
                    {maintenanceList.map((item) => (
                      <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-black/20 border border-[#888888]/20">
                        <div className="flex items-start gap-4">
                          <div className="mt-1">
                            <Calendar className="h-5 w-5 text-[#888888]" />
                          </div>
                          <div>
                            <p className="font-bold text-white">{item.task}</p>
                            <p className="text-sm text-[#888888]">Asset: {item.asset}</p>
                            <p className="text-sm text-white mt-1">Scheduled: {item.date}</p>
                          </div>
                        </div>
                        <div className="mt-2 sm:mt-0 flex gap-2">
                          <Badge variant="outline" className="border-[#888888] text-[#888888]">{item.priority} Priority</Badge>
                          <Button size="sm" variant="ghost" className="hover:bg-white/10 hover:text-white" onClick={() => setRescheduleItem(item)}>Reschedule</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsCalendarOpen(false)} className="border-[#888888] text-[#888888] hover:bg-white/10 hover:text-white">Close</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* At Risk Assets */}
          <Card className="bg-[#1C1C1C] border-[#888888]/20 hover:border-white/30 transition-all">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="space-y-1">
                <CardTitle className="text-lg text-white flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-white/80" /> At Risk Assets
                </CardTitle>
                <CardDescription className="text-[#888888]">Critical attention required immediately</CardDescription>
              </div>
              <Badge variant="secondary" className="bg-white text-black font-bold">3 Critical</Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assets.filter(a => a.condition < 70).map((asset) => (
                  <div key={asset.id} className="p-4 rounded-xl bg-black/40 border border-[#888888]/30 hover:bg-black/60 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-base text-white flex items-center gap-2">
                          {asset.name}
                          <span className="text-xs font-mono text-[#888888] p-1 bg-white/5 rounded border border-white/5">{asset.id}</span>
                        </span>
                        <span className="text-xs text-[#888888] mt-1">Diagnosis: Excessive Wear detected</span>
                      </div>
                      <Badge variant="outline" className="text-white border-white">Critical</Badge>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-[#888888]">Condition Level</span>
                          <span className="text-white font-bold">{asset.condition}%</span>
                        </div>
                        <div className="h-2 w-full bg-[#333333] rounded-full overflow-hidden border border-white/5">
                          {/* Monochrome Gradient for Progress */}
                          <div className="h-full bg-gradient-to-r from-[#888888] to-white" style={{ width: `${asset.condition}%` }} />
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="flex-1 text-xs bg-white text-black hover:bg-[#F2F2F2] disabled:opacity-50 disabled:bg-white/50"
                          onClick={() => setRepairAsset(asset)}
                          disabled={maintenanceList.some(item => item.asset === asset.id)}
                        >
                          {maintenanceList.some(item => item.asset === asset.id) ? "Repair Scheduled" : "Schedule Repair"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 text-xs border-[#888888] text-[#888888] hover:bg-white/10 hover:text-white"
                          onClick={() => setViewLogsAsset(asset)}
                        >
                          View Logs
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Repair Dialog */}
        <Dialog open={!!repairAsset} onOpenChange={(open) => !open && setRepairAsset(null)}>
          <DialogContent className="bg-[#1C1C1C] border-[#888888]/20 text-[#F2F2F2]">
            <DialogHeader>
              <DialogTitle className="text-white">Schedule Repair</DialogTitle>
              <DialogDescription className="text-[#888888]">
                Create a maintenance ticket for <span className="text-white font-bold">{repairAsset?.name}</span>
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right text-[#888888]">Priority</Label>
                <div className="col-span-3">
                  <Badge variant="outline" className="bg-white text-black border-none">Critical</Badge>
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="date" className="text-right text-[#888888]">
                  Date
                </Label>
                <div className="col-span-3">
                  <Input
                    id="date"
                    type="date"
                    className="bg-[#333333] border-[#888888] text-white"
                    value={repairDate}
                    onChange={(e) => setRepairDate(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="notes" className="text-right text-[#888888]">
                  Notes
                </Label>
                <div className="col-span-3">
                  <Input
                    id="notes"
                    placeholder="Describe issue (e.g. 'Urgent motor check')..."
                    className="bg-[#333333] border-[#888888] text-white placeholder:text-[#888888]"
                    value={repairNote}
                    onChange={(e) => setRepairNote(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setRepairAsset(null)} className="text-[#888888] hover:text-white">Cancel</Button>
              <Button onClick={handleScheduleRepair} className="bg-white text-black hover:bg-[#F2F2F2]">Confirm Schedule</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Diagnostics Results Dialog */}
        <Dialog open={isDiagnosticResultOpen} onOpenChange={setIsDiagnosticResultOpen}>
          <DialogContent className="bg-[#1C1C1C] border-[#888888]/20 text-[#F2F2F2] max-w-md">
            <DialogHeader>
              <DialogTitle className="text-white flex items-center gap-2">
                <Activity className="h-5 w-5 text-white" /> System Diagnostics Report
              </DialogTitle>
              <DialogDescription className="text-[#888888]">
                Generated at {new Date().toLocaleTimeString()}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="flex items-center justify-between p-3 rounded-md bg-black/20 border border-[#888888]/20">
                <span className="text-sm">Controller Units</span>
                <Badge variant="outline" className="border-white text-white flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> Passed
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-md bg-black/20 border border-[#888888]/20">
                <span className="text-sm">Sensor Array Response</span>
                <Badge variant="outline" className="border-white text-white flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> 98ms (Good)
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-md bg-black/20 border border-[#888888]/20">
                <span className="text-sm">Network Latency</span>
                <Badge variant="outline" className="border-[#888888] text-[#888888] flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> 24ms
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-md bg-black/20 border border-white/20">
                <span className="text-sm">Power Fluctuations</span>
                <Badge variant="outline" className="border-white text-white bg-white/10 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> Detected (Zone 4)
                </Badge>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => setIsDiagnosticResultOpen(false)} className="bg-white text-black hover:bg-[#F2F2F2] w-full">Acknowledge Report</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Log Viewer Dialog */}
        <Dialog open={!!viewLogsAsset} onOpenChange={(open) => !open && setViewLogsAsset(null)}>
          <DialogContent className="bg-[#1C1C1C] border-[#888888]/20 text-[#F2F2F2] max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-white flex items-center gap-2">
                <MoreVertical className="h-5 w-5" /> Device Activity Log
              </DialogTitle>
              <DialogDescription className="text-[#888888]">
                Recent telemetry events for <span className="text-white font-mono">{viewLogsAsset?.name} ({viewLogsAsset?.id})</span>
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2 max-h-[50vh] overflow-y-auto pr-2">
              {assetLogs.map((log) => (
                <div key={log.id} className="flex gap-4 items-start p-3 rounded-lg bg-black/20 border border-[#888888]/10">
                  <div className={cn("mt-1 min-w-[2rem] h-8 w-8 rounded-full flex items-center justify-center border",
                    log.type === "warning" ? "border-white bg-white/10 text-white" :
                      log.type === "critical" ? "border-white bg-white text-black" :
                        "border-[#888888] text-[#888888] bg-transparent"
                  )}>
                    {log.type === "warning" ? <AlertTriangle className="h-4 w-4" /> :
                      log.type === "critical" ? <AlertCircle className="h-4 w-4" /> :
                        <Activity className="h-4 w-4" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white">{log.event}</p>
                    <p className="text-xs text-[#888888]">{log.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button onClick={() => setViewLogsAsset(null)} variant="outline" className="border-[#888888] text-white hover:bg-white/10 w-full">Close Log Viewer</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Reschedule Dialog */}
        <Dialog open={!!rescheduleItem} onOpenChange={(open) => !open && setRescheduleItem(null)}>
          <DialogContent className="bg-[#1C1C1C] border-[#888888]/20 text-[#F2F2F2] mb-[20vh] z-[100]">
            <DialogHeader>
              <DialogTitle className="text-white">Reschedule Task</DialogTitle>
              <DialogDescription className="text-[#888888]">
                Select a new date for <span className="text-white font-bold">{rescheduleItem?.task}</span>
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="new-date" className="text-right text-[#888888]">
                  New Date
                </Label>
                <div className="col-span-3">
                  <Input
                    id="new-date"
                    type="date"
                    className="bg-[#333333] border-[#888888] text-white"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setRescheduleItem(null)} className="text-[#888888] hover:text-white">Cancel</Button>
              <Button onClick={handleReschedule} className="bg-white text-black hover:bg-[#F2F2F2]">Update Schedule</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

      </div>
    </DashboardLayout>
  )
}
