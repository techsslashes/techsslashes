"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AlertTriangle, Camera, Eye, Shield, Lock, Unlock, Siren, Ban } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

export default function SecurityPage() {
  const [lockdownMode, setLockdownMode] = useState(false)
  const [selectedFeed, setSelectedFeed] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { toast } = useToast()

  const handleFeedClick = (feedId: string) => {
    setSelectedFeed(feedId)
    setIsDialogOpen(true)
  }

  const handleLockdownToggle = (enabled: boolean) => {
    setLockdownMode(enabled)
    if (enabled) {
      toast({
        title: "SYSTEM LOCKDOWN INITIATED",
        description: "All access points locked. Emergency protocols active.",
        variant: "destructive",
      })
    } else {
      toast({
        title: "System Normal",
        description: "Lockdown lifted. Standard security protocols resumed.",
      })
    }
  }

  const handleOverride = () => {
    setLockdownMode(false)
    toast({
      title: "Override Authorized",
      description: "Admin override executed. System returned to normal state.",
    })
  }

  const feeds = Array.from({ length: 6 }, (_, i) => ({
    id: `CAM-${1001 + i}`,
    location: ["Entrance", "Warehouse A", "Loading Dock", "Office Floor 2", "Parking Lot", "Server Room"][i],
    status: i === 2 || i === 4 ? "Alert" : "Normal",
    alertType: i === 2 ? "UNAUTHORIZED ACCESS DETECTED" : i === 4 ? "SUSPICIOUS VEHICLE ACTIVITY" : null,
    video: [
      "/Entrance.mp4",
      "/WarehouseA.mp4",
      "/LoadingDock.mp4",
      "/OfficeFloor2.mp4",
      "/ParkingLot.mp4",
      "/ServerRoom.mp4"
    ][i]
  }))

  const accessLogs = [
    { time: "14:32:05", user: "John Doe", location: "Server Room", status: "Denied", method: "Biometric" },
    { time: "14:30:12", user: "Jane Smith", location: "Main Entrance", status: "Granted", method: "NFC Card" },
    { time: "14:15:45", user: "Admin", location: "Control Center", status: "Granted", method: "Password" },
    { time: "13:55:22", user: "Unknown", location: "Loading Dock", status: "Flagged", method: "Motion" },
    { time: "13:40:10", user: "Guest", location: "Lobby", status: "Granted", method: "Guest Pass" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Security Operations</h2>
            <p className="text-muted-foreground">Surveillance, Access Control & Threat Detection</p>
          </div>

          <div className="flex items-center gap-4">
            <div className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all",
              lockdownMode ? "bg-muted/20 border-muted/50" : "bg-secondary/20 border-muted/50"
            )}>
              <Siren className={cn("h-5 w-5", lockdownMode ? "text-muted animate-pulse" : "text-muted-foreground")} />
              <span className={cn("font-bold text-sm", lockdownMode ? "text-muted" : "text-muted-foreground")}>
                {lockdownMode ? "LOCKDOWN ACTIVE" : "SYSTEM NORMAL"}
              </span>
              <Switch
                checked={lockdownMode}
                onCheckedChange={handleLockdownToggle}
                className="data-[state=checked]:bg-muted ml-2"
              />
            </div>
            <Button
              variant="destructive"
              className="hidden sm:flex"
              disabled={!lockdownMode}
              onClick={handleOverride}
            >
              <Lock className="h-4 w-4 mr-2" /> Override
            </Button>
          </div>
        </div>

        {/* Video Feeds */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {feeds.map((feed, i) => (
            <Card
              key={i}
              className={cn(
                "glass-card overflow-hidden hover:border-primary/50 transition-all cursor-pointer group",
                feed.status === "Alert" ? "border-muted/50 shadow-[0_0_15px_rgba(136,136,136,0.2)]" : "border-muted/20",
                selectedFeed === feed.id ? "ring-2 ring-primary" : ""
              )}
              onClick={() => handleFeedClick(feed.id)}
            >
              <div className="relative aspect-video bg-black/80 flex items-center justify-center overflow-hidden">
                <video
                  src={feed.video}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity"
                  loop
                  muted
                  playsInline
                  ref={(el) => {
                    if (el) {
                      if (selectedFeed === feed.id) {
                        el.play().catch(() => { })
                      } else {
                        el.pause()
                        el.currentTime = 0
                      }
                    }
                  }}
                />

                {/* Simulated Feed Content */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
                <div className="absolute top-2 left-2 z-20 flex items-center gap-2 bg-black/60 px-2 py-0.5 rounded text-[10px] text-white font-mono">
                  <span className={cn("h-2 w-2 rounded-full", selectedFeed === feed.id ? "bg-red-500 animate-pulse" : "bg-muted")}></span>
                  {selectedFeed === feed.id ? "LIVE" : "REC"}
                  <span className="opacity-75">{feed.id}</span>
                </div>
                {feed.status === "Alert" && (
                  <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
                    <div className="absolute inset-0 bg-red-500/10 animate-pulse"></div>
                  </div>
                )}
                <Camera className={cn("h-8 w-8 text-muted-foreground/50 z-0 transition-opacity", selectedFeed === feed.id ? "opacity-0" : "opacity-100")} />
              </div>

              <div className="p-3 bg-card flex justify-between items-center">
                <div className="text-sm font-medium">{feed.location}</div>
                <Badge variant={feed.status === "Alert" ? "destructive" : "secondary"} className="text-[10px]">
                  {feed.status === "Alert" ? <AlertTriangle className="h-3 w-3 mr-1" /> : <Eye className="h-3 w-3 mr-1" />}
                  {feed.status}
                </Badge>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Access Logs */}
          <Card className="glass-card border-muted/20 lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-white" /> Access Control Logs
              </CardTitle>
              <CardDescription>Recent entry attempts and system access</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-muted/20 overflow-x-auto">
                <Table>
                  <TableHeader className="bg-secondary/30">
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead className="hidden sm:table-cell">Location</TableHead>
                      <TableHead className="hidden md:table-cell">Method</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {accessLogs.map((log, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-mono text-xs text-muted-foreground">{log.time}</TableCell>
                        <TableCell className="font-medium">{log.user}</TableCell>
                        <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{log.location}</TableCell>
                        <TableCell className="hidden md:table-cell text-sm">{log.method}</TableCell>
                        <TableCell className="text-right">
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[10px]",
                              log.status === "Granted" ? "border-white text-white" :
                                log.status === "Denied" ? "border-muted text-muted" : "border-muted-foreground text-muted-foreground"
                            )}>
                            {log.status === "Granted" ? <Unlock className="h-3 w-3 mr-1" /> :
                              log.status === "Denied" ? <Lock className="h-3 w-3 mr-1" /> : <Ban className="h-3 w-3 mr-1" />}
                            {log.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Security Status Panel */}
          <Card className="glass-card border-muted/20">
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
                <span className="text-sm">Main Gate</span>
                <Badge className={cn("text-white", lockdownMode ? "bg-red-500 hover:bg-red-600" : "bg-white/20 hover:bg-white/30")}>
                  {lockdownMode ? "LOCKED" : "Secured"}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
                <span className="text-sm">Server Room</span>
                <Badge className={cn("text-white", lockdownMode ? "bg-red-500 hover:bg-red-600" : "bg-white/20 hover:bg-white/30")}>
                  {lockdownMode ? "LOCKED" : "Secured"}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
                <span className="text-sm">Loading Dock</span>
                <Badge className={cn(
                  lockdownMode ? "bg-red-500 text-white hover:bg-red-600" : "bg-muted-foreground/20 text-muted-foreground hover:bg-muted-foreground/30"
                )}>
                  {lockdownMode ? "LOCKED" : "Open"}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
                <span className="text-sm">Fire Alarm System</span>
                <Badge className="bg-white/20 text-white hover:bg-white/30">Active</Badge>
              </div>

              <div className="mt-4 pt-4 border-t border-muted/20">
                <p className="text-xs text-muted-foreground mb-2">Threat Level</p>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden flex">
                  <div className="h-full bg-white w-1/3" />
                  <div className="h-full bg-muted-foreground w-1/3 opacity-30" />
                  <div className="h-full bg-muted w-1/3 opacity-30" />
                </div>
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                  <span>Low</span>
                  <span>Medium</span>
                  <span>High</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className={cn(
          "max-w-4xl p-0 overflow-hidden bg-black border-muted/20",
          feeds.find(f => f.id === selectedFeed)?.status === "Alert" && "border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.4)]"
        )}>
          <DialogHeader className="sr-only">
            <DialogTitle>Security Feed View</DialogTitle>
          </DialogHeader>
          <div className="relative aspect-video w-full">
            {selectedFeed && (
              <>
                <video
                  src={feeds.find(f => f.id === selectedFeed)?.video}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  controls
                  playsInline
                />
                {feeds.find(f => f.id === selectedFeed)?.status === "Alert" && (
                  <div className="absolute inset-0 pointer-events-none z-0">
                    <div className="absolute inset-0 border-[4px] border-red-500/50 animate-pulse"></div>
                    <div className="absolute inset-0 bg-red-500/10 animate-pulse"></div>

                    {/* Alert Message */}
                    <div className="absolute bottom-10 left-0 right-0 flex justify-center z-50">
                      <div className="bg-red-600/90 text-white px-6 py-2 rounded-md font-bold tracking-widest animate-pulse border border-red-400 shadow-[0_0_20px_rgba(239,68,68,0.6)] backdrop-blur-sm">
                        WARNING: {feeds.find(f => f.id === selectedFeed)?.alertType}
                      </div>
                    </div>
                  </div>
                )}

                <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 px-3 py-1 rounded text-xs text-white font-mono z-10">
                  <span className={cn("h-2 w-2 rounded-full animate-pulse",
                    feeds.find(f => f.id === selectedFeed)?.status === "Alert" ? "bg-red-500" : "bg-green-500"
                  )}></span>
                  {feeds.find(f => f.id === selectedFeed)?.status === "Alert" ? "SECURITY ALERT" : "LIVE FEED"}
                  <span className="opacity-75 ml-2">{selectedFeed}</span>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  )
}

