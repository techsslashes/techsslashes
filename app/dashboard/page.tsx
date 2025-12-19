"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Activity, AlertTriangle, CheckCircle, TrendingUp, Zap, Server, Shield } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts"

export default function DashboardPage() {
  const kpis = [
    { label: "Total Assets", value: "1,248", change: "+12%", icon: Activity, color: "text-white bg-white/10" },
    { label: "Active Alerts", value: "23", change: "-8%", icon: AlertTriangle, color: "text-muted bg-muted/10" },
    { label: "AI Insights", value: "156", change: "+24%", icon: TrendingUp, color: "text-foreground bg-foreground/10" },
    { label: "Online Devices", value: "1,184", change: "+5%", icon: CheckCircle, color: "text-muted-foreground bg-muted-foreground/10" },
  ]

  const networkData = [
    { time: "00:00", traffic: 2400 },
    { time: "04:00", traffic: 1398 },
    { time: "08:00", traffic: 9800 },
    { time: "12:00", traffic: 3908 },
    { time: "16:00", traffic: 4800 },
    { time: "20:00", traffic: 3800 },
    { time: "23:59", traffic: 4300 },
  ]

  const alertData = [
    { name: "Mon", alerts: 4 },
    { name: "Tue", alerts: 7 },
    { name: "Wed", alerts: 3 },
    { name: "Thu", alerts: 12 },
    { name: "Fri", alerts: 9 },
    { name: "Sat", alerts: 5 },
    { name: "Sun", alerts: 6 },
  ]

  const [typingText, setTypingText] = useState("")
  const [showInsights, setShowInsights] = useState(false)
  const fullText = "Analyzing system data... Based on current trends, your asset utilization is 23% higher than last month. Optimization protocols are running efficiently."

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [{ role: "user", content: "Generate a brief, professional dashboard summary for an IoT system. Mention asset utilization (around 23% up) and a predictive maintenance warning. Keep it under 2 sentences." }],
            systemPrompt: "You are a dashboard analytics engine."
          })
        });
        const data = await response.json();
        const text = data.content || "System analysis initialized. Waiting for data stream...";

        // Start typing effect with the fetched text
        let i = 0
        const interval = setInterval(() => {
          if (i < text.length) {
            setTypingText((prev) => prev + text.charAt(i))
            i++
          } else {
            clearInterval(interval)
            setShowInsights(true)
          }
        }, 20) // faster typing for longer text

        return () => clearInterval(interval)
      } catch (e) {
        console.error(e)
        // Fallback
        setTypingText("System Connection Limited. Showing cached insights...")
        setShowInsights(true)
      }
    }

    fetchInsights()
  }, [])

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Dashboard Overview</h2>
            <p className="text-muted-foreground">Real-time system insights and high-level analytics</p>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi, i) => (
            <Card key={i} className="glass-card border-muted/20">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
                  <p className="text-3xl font-bold text-foreground">{kpi.value}</p>
                  <p className={cn("text-xs font-medium", kpi.change.startsWith("+") ? "text-white" : "text-muted")}>
                    {kpi.change} <span className="text-muted-foreground">from last month</span>
                  </p>
                </div>
                <div className={cn("p-4 rounded-full", kpi.color)}>
                  <kpi.icon className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Charts */}
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-7">
          {/* Network Traffic */}
          <Card className="glass-card border-muted/20 lg:col-span-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-white" /> Network Traffic
              </CardTitle>
              <CardDescription>24-hour data bandwidth usage</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={networkData}>
                  <defs>
                    <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#888888" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#888888" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="traffic" stroke="#888888" fillOpacity={1} fill="url(#colorTraffic)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Weekly Alerts */}
          <Card className="glass-card border-muted/20 lg:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-muted" /> Weekly Alerts
              </CardTitle>
              <CardDescription>Security and Maintenance events</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={alertData}>
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                  />
                  <Bar dataKey="alerts" fill="#888888" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Widgets */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="glass-card border-muted/20 lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent System Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { event: "Asset AX-1024 location updated", time: "2 min ago", type: "info", icon: Zap },
                { event: "Security alert in Zone B", time: "15 min ago", type: "warning", icon: Shield },
                { event: "Device DV-5512 maintenance required", time: "1 hour ago", type: "alert", icon: AlertTriangle },
                { event: "System backup completed", time: "3 hours ago", type: "success", icon: Server },
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-all">
                  <div className={cn("p-2 rounded-full",
                    activity.type === "info" ? "bg-white/20 text-white" :
                      activity.type === "warning" ? "bg-muted/20 text-muted" :
                        activity.type === "alert" ? "bg-muted/20 text-muted" : "bg-muted-foreground/20 text-muted-foreground"
                  )}>
                    <activity.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.event}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Insights Panel */}
          <Card className="glass-card border-muted/20 neon-glow relative overflow-hidden">
            <div className="absolute inset-0 bg-white/5 z-0" />
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-white" /> AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10 space-y-4 h-[250px] overflow-hidden">
              <div className="space-y-4 animate-in fade-in duration-500">
                <p className="text-sm text-foreground/80 leading-relaxed font-mono">
                  <span className="text-white mr-2">●</span>
                  {typingText}
                  <span className="animate-pulse">_</span>
                </p>

                {showInsights && (
                  <>
                    <div className="p-3 bg-secondary/40 rounded-lg border border-white/10 animate-in slide-in-from-bottom-2 fade-in duration-700 delay-300">
                      <p className="text-xs font-bold mb-1 text-white flex items-center gap-2">
                        <Zap className="h-3 w-3" /> Recommendation:
                      </p>
                      <p className="text-xs text-muted-foreground">Consider expanding capacity in Zone A where demand has increased by 45%.</p>
                    </div>
                    <div className="p-3 bg-secondary/40 rounded-lg border border-white/10 animate-in slide-in-from-bottom-2 fade-in duration-700 delay-500">
                      <p className="text-xs font-bold mb-1 text-muted-foreground flex items-center gap-2">
                        <AlertTriangle className="h-3 w-3" /> Prediction:
                      </p>
                      <p className="text-xs text-muted-foreground">Potential equipment failure detected for 3 devices within next 72 hours.</p>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
