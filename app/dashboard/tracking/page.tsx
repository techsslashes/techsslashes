"use client"

import { useState, useEffect, useRef } from "react"
import dynamic from "next/dynamic"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MapPin, Navigation, Radio, Truck, Box, Locate, Info, History, Wifi } from "lucide-react"
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Tooltip
} from "recharts"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"

// Dynamically import the map component with no SSR
const TrackingMap = dynamic(() => import('@/components/tracking/TrackingMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-slate-950 animate-pulse flex items-center justify-center text-muted-foreground">
      <div className="flex flex-col items-center gap-2">
        <Locate className="h-8 w-8 animate-spin" />
        <span>Initializing Satellite Link...</span>
      </div>
    </div>
  )
})

export default function TrackingPage() {
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>("AX-1024")
  const [isSimulating, setIsSimulating] = useState(true)
  const [viewMode, setViewMode] = useState<"map" | "logistics">("map")

  // Refs for scrolling
  const mapSectionRef = useRef<HTMLDivElement>(null)
  const statsSectionRef = useRef<HTMLDivElement>(null)

  // Initial assets state
  const [assets, setAssets] = useState([
    { id: "AX-1024", name: "Delivery Truck 04", location: "New York, USA", status: "Moving", speed: "45 mph", signal: "Strong", lat: 40.7128, lon: -74.006, heading: 45 },
    { id: "AX-2156", name: "Cargo Ship A7", location: "London, UK", status: "Stationary", speed: "0 mph", signal: "Medium", lat: 51.5074, lon: -0.1278, heading: 0 },
    { id: "AX-3891", name: "Air Freight F22", location: "Tokyo, Japan", status: "Moving", speed: "520 mph", signal: "Strong", lat: 35.6762, lon: 139.6503, heading: 270 },
    { id: "AX-4523", name: "Warehouse Bot B2", location: "Sydney, Australia", status: "Stationary", speed: "0 mph", signal: "Weak", lat: -33.8688, lon: 151.2093, heading: 0 },
    { id: "AX-5555", name: "Rail Cargo R1", location: "Berlin, Germany", status: "Moving", speed: "60 mph", signal: "Strong", lat: 52.5200, lon: 13.4050, heading: 90 },
  ])

  // Mock movement history (would come from API in real app)
  const [historyData, setHistoryData] = useState([
    { time: "08:00", speed: 45 },
    { time: "08:30", speed: 42 },
    { time: "09:00", speed: 48 },
    { time: "09:30", speed: 40 },
    { time: "10:00", speed: 45 },
    { time: "10:30", speed: 38 },
    { time: "11:00", speed: 50 },
  ])

  const activeAsset = assets.find(a => a.id === selectedAssetId) || assets[0]

  // Simulate movement
  useEffect(() => {
    if (!isSimulating) return

    const interval = setInterval(() => {
      setAssets(currentAssets =>
        currentAssets.map(asset => {
          if (asset.status === "Moving") {
            // Simple random movement simulation
            // In a real app, this would be path interpolation or API updates
            const latChange = (Math.random() - 0.5) * 0.001
            const lonChange = (Math.random() - 0.5) * 0.001
            const speedVar = Math.floor(Math.random() * 5) - 2 // -2 to +2 variation

            // Extract current numeric speed
            const currentSpeed = parseInt(asset.speed)
            const newSpeed = Math.max(0, currentSpeed + speedVar)

            return {
              ...asset,
              lat: asset.lat + latChange,
              lon: asset.lon + lonChange,
              speed: `${newSpeed} mph`
            }
          }
          return asset
        })
      )

      // Update history for the active chart randomly only if it's moving
      if (activeAsset.status === "Moving") {
        setHistoryData(prev => {
          const newSpeed = parseInt(activeAsset.speed) + (Math.random() * 10 - 5)
          const newData = [...prev.slice(1), {
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            speed: Math.max(0, Math.round(newSpeed))
          }]
          return newData
        })
      }
    }, 2000) // Update every 2 seconds

    return () => clearInterval(interval)
  }, [isSimulating, activeAsset.id, activeAsset.status, activeAsset.speed])

  const handleScrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 lg:h-[calc(100vh-100px)] h-auto flex flex-col">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 flex-shrink-0">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Global Asset Tracking</h2>
            <p className="text-sm md:text-base text-muted-foreground">Real-time geolocation and logistics monitoring</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button
              variant={viewMode === "logistics" ? "default" : "outline"}
              className={cn("flex-1 md:flex-none", viewMode === "logistics" ? "neon-glow" : "")}
              size="sm"
              onClick={() => setViewMode("logistics")}
            >
              <Box className="h-4 w-4 mr-2" /> Logistics
            </Button>
            <Button
              variant={viewMode === "map" ? "default" : "outline"}
              className={cn("flex-1 md:flex-none", viewMode === "map" ? "neon-glow" : "")}
              size="sm"
              onClick={() => setViewMode("map")}
            >
              <Locate className="h-4 w-4 mr-2" /> Live Map
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
          {/* Asset List Sidebar */}
          <Card className="glass-card border-muted/20 flex flex-col lg:col-span-1 max-h-[350px] lg:max-h-full">
            <CardHeader className="pb-2 flex-shrink-0">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex justify-between items-center">
                Fleet Assets
                <Badge variant="outline" className="text-xs font-normal">
                  {assets.filter(a => a.status === "Moving").length} Moving
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 min-h-0 p-0">
              <ScrollArea className="h-full">
                <div className="space-y-1 p-2">
                  {assets.map((asset) => (
                    <div
                      key={asset.id}
                      onClick={() => setSelectedAssetId(asset.id)}
                      className={cn(
                        "p-3 rounded-lg cursor-pointer transition-all border border-transparent",
                        selectedAssetId === asset.id
                          ? "bg-primary/20 border-primary/50 shadow-[0_0_10px_rgba(59,130,246,0.2)]"
                          : "hover:bg-secondary/50"
                      )}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-sm tracking-tight">{asset.name}</span>
                        <Badge variant={asset.status === "Moving" ? "default" : "secondary"} className="text-[10px] uppercase">
                          {asset.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <MapPin className="h-3 w-3" /> {asset.location}
                      </div>
                      <div className="flex justify-between items-center text-xs pt-2 border-t border-muted/20">
                        <span className="font-mono text-muted-foreground">{asset.id}</span>
                        <span className="flex items-center gap-1.5">
                          <Radio className={cn("h-3 w-3",
                            asset.signal === "Strong" ? "text-green-500" :
                              asset.signal === "Medium" ? "text-yellow-500" : "text-red-500"
                          )} />
                          <span className={cn(
                            asset.signal === "Strong" ? "text-green-500" :
                              asset.signal === "Medium" ? "text-yellow-500" : "text-red-500"
                          )}>{asset.signal}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Main Detail View */}
          <div className="lg:col-span-2 flex flex-col gap-6 overflow-y-auto lg:overflow-visible">
            {viewMode === "map" ? (
              <>
                {/* Map Section */}
                <div ref={mapSectionRef} className="flex-1 min-h-[300px] h-[350px] lg:h-auto relative">
                  <Card className="glass-card border-muted/20 h-full overflow-hidden p-0 relative group shadow-lg">
                    <TrackingMap
                      assets={assets}
                      selectedAssetId={selectedAssetId}
                    />

                    {/* Map Overlays */}
                    <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
                      <div className="bg-black/80 backdrop-blur-md p-2 rounded border border-white/10 text-xs font-mono text-white shadow-xl">
                        <div className="flex items-center justify-between gap-4 mb-1">
                          <span className="text-muted-foreground">LAT</span>
                          <span className="text-emerald-400">{activeAsset.lat.toFixed(6)}</span>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-muted-foreground">LON</span>
                          <span className="text-emerald-400">{activeAsset.lon.toFixed(6)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="absolute bottom-4 left-4 z-[1000]">
                      <div className="bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2 text-xs font-medium text-white shadow-xl">
                        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                        Satellite Link Active
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Stats & History */}
                <div ref={statsSectionRef} id="stats-section" className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[250px]">
                  <Card className="glass-card border-muted/20">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Info className="h-4 w-4 text-blue-400" /> Live Telemetry
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center py-2 border-b border-muted/20">
                        <span className="text-sm text-muted-foreground">Current Speed</span>
                        <span className="text-2xl font-bold font-mono tracking-tight">{activeAsset.speed}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-muted/20">
                        <span className="text-sm text-muted-foreground">Heading</span>
                        <div className="flex items-center gap-2">
                          <Navigation
                            className="h-4 w-4 text-primary transition-transform duration-500"
                            style={{ transform: `rotate(${activeAsset.heading}deg)` }}
                          />
                          <span className="text-xl font-bold font-mono text-primary">
                            {activeAsset.heading}°
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-sm text-muted-foreground">Status</span>
                        <Badge
                          variant="outline"
                          className={cn(
                            "font-mono",
                            activeAsset.status === "Moving"
                              ? "border-green-500 text-green-500 bg-green-500/10"
                              : "border-yellow-500 text-yellow-500 bg-yellow-500/10"
                          )}
                        >
                          {activeAsset.status.toUpperCase()}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="glass-card border-muted/20">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <History className="h-4 w-4 text-purple-400" /> Speed Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[160px] w-full p-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={historyData}>
                          <defs>
                            <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <Tooltip
                            contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                            itemStyle={{ color: '#fff' }}
                          />
                          <Area
                            type="monotone"
                            dataKey="speed"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorSpeed)"
                            isAnimationActive={true}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>
              </>
            ) : (
              <Card className="glass-card border-muted/20 h-full">
                <CardHeader>
                  <CardTitle>Logistics Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border border-muted/20 overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent border-muted/20">
                          <TableHead>Asset ID</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Speed</TableHead>
                          <TableHead className="text-right">Signal</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {assets.map((asset) => (
                          <TableRow
                            key={asset.id}
                            className={cn(
                              "cursor-pointer border-muted/20 hover:bg-muted/10 transition-colors",
                              selectedAssetId === asset.id ? "bg-muted/10" : ""
                            )}
                            onClick={() => {
                              setSelectedAssetId(asset.id)
                              // Optional: switch back to map on selection?
                              // keeping it in logistics view seems better for browsing
                            }}
                          >
                            <TableCell className="font-mono text-muted-foreground">{asset.id}</TableCell>
                            <TableCell className="font-medium">{asset.name}</TableCell>
                            <TableCell className="flex items-center gap-2">
                              <MapPin className="h-3 w-3 text-muted-foreground" /> {asset.location}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "font-normal",
                                  asset.status === "Moving"
                                    ? "border-green-500/50 text-green-500 bg-green-500/10"
                                    : "border-yellow-500/50 text-yellow-500 bg-yellow-500/10"
                                )}
                              >
                                {asset.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right font-mono">{asset.speed}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-1">
                                <Radio className={cn("h-3 w-3",
                                  asset.signal === "Strong" ? "text-green-500" :
                                    asset.signal === "Medium" ? "text-yellow-500" : "text-red-500"
                                )} />
                                <span className="text-xs">{asset.signal}</span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
