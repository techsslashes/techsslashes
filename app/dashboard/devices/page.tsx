"use client"

import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Cpu, Bluetooth, Radio, Wifi, Plus, CheckCircle, XCircle,
  Search, SlidersHorizontal, Battery, Signal, MoreVertical
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function DevicesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [deviceFilter, setDeviceFilter] = useState("All")
  const [isAddDeviceOpen, setIsAddDeviceOpen] = useState(false)
  const [selectedDevice, setSelectedDevice] = useState<any>(null)

  // Registration State
  const [newDeviceName, setNewDeviceName] = useState("")
  const [newDeviceId, setNewDeviceId] = useState("")
  const [newDeviceType, setNewDeviceType] = useState("")

  const { toast } = useToast()

  const [devices, setDevices] = useState([
    { id: "BLE-001", name: "Temperature Sensor", type: "BLE", status: "Online", battery: 87, signal: "Strong" },
    { id: "RFID-234", name: "Access Card Reader", type: "RFID", status: "Online", battery: 100, signal: "Strong" },
    { id: "GPS-445", name: "Fleet Tracker", type: "GPS", status: "Offline", battery: 23, signal: "Weak" },
    { id: "IND-789", name: "Pressure Monitor", type: "Industrial", status: "Online", battery: 64, signal: "Medium" },
    { id: "BLE-102", name: "Motion Detector", type: "BLE", status: "Online", battery: 91, signal: "Strong" },
    { id: "GPS-556", name: "Asset Tracker", type: "GPS", status: "Online", battery: 76, signal: "Strong" },
    { id: "WIFI-888", name: "Smart Camera A1", type: "WiFi", status: "Online", battery: 100, signal: "Strong" },
    { id: "LORA-999", name: "Long Range Gateway", type: "LoRa", status: "Maintenance", battery: 45, signal: "Medium" },
  ])

  const categories = [
    { name: "Bluetooth (BLE)", count: 245, icon: Bluetooth, color: "text-white" },
    { name: "RFID", count: 128, icon: Radio, color: "text-muted-foreground" },
    { name: "GPS", count: 89, icon: Wifi, color: "text-white" },
    { name: "Industrial Sensors", count: 342, icon: Cpu, color: "text-muted" },
  ]

  const filteredDevices = devices.filter(device => {
    const matchesSearch = device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = deviceFilter === "All" || device.type === deviceFilter
    return matchesSearch && matchesFilter
  })

  const handleRegisterDevice = () => {
    if (!newDeviceName || !newDeviceId || !newDeviceType) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to register a device.",
        variant: "destructive"
      })
      return
    }

    const newDevice = {
      id: newDeviceId,
      name: newDeviceName,
      type: newDeviceType,
      status: "Online",
      battery: 100,
      signal: "Strong"
    }

    setDevices([newDevice, ...devices])
    setIsAddDeviceOpen(false)
    setNewDeviceName("")
    setNewDeviceId("")
    setNewDeviceType("")

    toast({
      title: "Device Registered",
      description: `${newDeviceName} has been added to the fleet.`,
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })
  }

  const handlePing = () => {
    if (!selectedDevice) return
    toast({
      title: "Pinging Device...",
      description: `Sending packet request to ${selectedDevice.id}`,
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })
    setTimeout(() => {
      toast({
        title: "Ping Successful",
        description: `Device ${selectedDevice.name} responded in 24ms.`,
        className: "bg-[#1C1C1C] border-[#888888] text-white"
      })
    }, 1500)
  }

  const handleReboot = () => {
    if (!selectedDevice) return
    toast({
      title: "Reboot Initiated",
      description: `Sending restart command to ${selectedDevice.id}...`,
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })
    setSelectedDevice(null)
  }

  const handleRemove = () => {
    if (!selectedDevice) return
    setDevices(devices.filter(d => d.id !== selectedDevice.id))
    toast({
      title: "Device Removed",
      description: `${selectedDevice.name} has been disconnected.`,
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })
    setSelectedDevice(null)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 w-full max-w-full overflow-x-hidden">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="w-full sm:w-auto">
            <h2 className="text-3xl font-bold text-foreground">Device Management</h2>
            <p className="text-muted-foreground">Monitor and configure your IoT infrastructure</p>
          </div>
          <Dialog open={isAddDeviceOpen} onOpenChange={setIsAddDeviceOpen}>
            <DialogTrigger asChild>
              <Button className="neon-glow w-full sm:w-auto bg-white text-black hover:bg-white/90">
                <Plus className="h-4 w-4 mr-2" />
                Register Device
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#1C1C1C] border-[#888888]/20 text-[#F2F2F2]">
              <DialogHeader>
                <DialogTitle className="text-white">Register New Device</DialogTitle>
                <DialogDescription className="text-[#888888]">Add a new IoT device to your network.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label className="text-[#888888]">Device Name</Label>
                  <Input
                    placeholder="e.g. Warehouse Motion Sensor"
                    className="bg-[#333333] border-[#888888] text-white placeholder:text-[#888888]"
                    value={newDeviceName}
                    onChange={(e) => setNewDeviceName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#888888]">Device ID (MAC/UUID)</Label>
                  <Input
                    placeholder="e.g. 00:1A:2B:3C:4D:5E"
                    className="bg-[#333333] border-[#888888] text-white font-mono placeholder:text-[#888888]"
                    value={newDeviceId}
                    onChange={(e) => setNewDeviceId(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#888888]">Type</Label>
                  <Select onValueChange={setNewDeviceType} value={newDeviceType}>
                    <SelectTrigger className="bg-[#333333] border-[#888888] text-white">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1C1C1C] border-[#888888] text-white">
                      <SelectItem value="ble">Bluetooth LE</SelectItem>
                      <SelectItem value="wifi">WiFi</SelectItem>
                      <SelectItem value="lora">LoRaWAN</SelectItem>
                      <SelectItem value="gps">GPS Tracker</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setIsAddDeviceOpen(false)} className="text-[#888888] hover:text-white">Cancel</Button>
                <Button className="bg-white text-black hover:bg-[#F2F2F2]" onClick={handleRegisterDevice}>Register</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Device Details & Management Dialog */}
          <Dialog open={!!selectedDevice} onOpenChange={(open) => !open && setSelectedDevice(null)}>
            <DialogContent className="bg-[#1C1C1C] border-[#888888]/20 text-[#F2F2F2]">
              <DialogHeader>
                <DialogTitle className="text-white flex items-center gap-2">
                  <Cpu className="h-5 w-5" />
                  {selectedDevice?.name}
                </DialogTitle>
                <DialogDescription className="text-[#888888] font-mono">
                  ID: {selectedDevice?.id}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="p-3 bg-[#333333] rounded-lg border border-[#888888]/30">
                  <span className="text-xs text-[#888888] block mb-1">Status</span>
                  <span className="text-white font-medium flex items-center gap-2">
                    {selectedDevice?.status === 'Online' && <CheckCircle className="h-3 w-3 text-white" />}
                    {selectedDevice?.status}
                  </span>
                </div>
                <div className="p-3 bg-[#333333] rounded-lg border border-[#888888]/30">
                  <span className="text-xs text-[#888888] block mb-1">Signal Strength</span>
                  <span className="text-white font-medium">{selectedDevice?.signal}</span>
                </div>
                <div className="p-3 bg-[#333333] rounded-lg border border-[#888888]/30">
                  <span className="text-xs text-[#888888] block mb-1">Battery Level</span>
                  <span className="text-white font-medium">{selectedDevice?.battery}%</span>
                </div>
                <div className="p-3 bg-[#333333] rounded-lg border border-[#888888]/30">
                  <span className="text-xs text-[#888888] block mb-1">Network Type</span>
                  <span className="text-white font-medium">{selectedDevice?.type}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 mt-4">
                <Button variant="outline" className="flex-1 border-[#888888] text-[#888888] hover:text-white hover:bg-white/10" onClick={handlePing}>
                  Ping Device
                </Button>
                <Button variant="outline" className="flex-1 border-[#888888] text-[#888888] hover:text-white hover:bg-white/10" onClick={handleReboot}>
                  Reboot System
                </Button>
                <Button className="flex-1 bg-white text-black hover:bg-[#F2F2F2] hover:text-red-600" onClick={handleRemove}>
                  Remove Device
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Card key={i} className="bg-[#1C1C1C] border-[#888888]/20 hover:bg-[#333333]/50 transition-all cursor-pointer group">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#888888] mb-1">{cat.name}</p>
                  <p className="text-3xl font-bold text-white group-hover:scale-110 transition-transform origin-left">{cat.count}</p>
                </div>
                <div className={cn("p-3 rounded-full bg-[#333333] group-hover:bg-white/10 transition-colors", cat.color)}>
                  <cat.icon className="h-6 w-6 text-white" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Device List & Controls */}
        <Card className="bg-[#1C1C1C] border-[#888888]/20">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle className="text-white">Connected Devices</CardTitle>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[#888888]" />
                  <Input
                    placeholder="Search devices..."
                    className="pl-9 w-full sm:w-[250px] bg-[#333333] border-[#888888]/40 text-white placeholder:text-[#888888]"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={deviceFilter} onValueChange={setDeviceFilter}>
                  <SelectTrigger className="w-full sm:w-[150px] bg-[#333333] border-[#888888]/40 text-white">
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1C1C1C] border-[#888888] text-white">
                    <SelectItem value="All">All Types</SelectItem>
                    <SelectItem value="BLE">BLE</SelectItem>
                    <SelectItem value="GPS">GPS</SelectItem>
                    <SelectItem value="RFID">RFID</SelectItem>
                    <SelectItem value="WiFi">WiFi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-[#888888]/20 overflow-x-auto">
              <Table>
                <TableHeader className="bg-black/40">
                  <TableRow className="border-[#888888]/20 hover:bg-transparent">
                    <TableHead className="text-[#888888]">Device Info</TableHead>
                    <TableHead className="hidden sm:table-cell text-[#888888]">Type</TableHead>
                    <TableHead className="text-[#888888]">Status</TableHead>
                    <TableHead className="hidden md:table-cell text-[#888888]">Health</TableHead>
                    <TableHead className="text-right text-[#888888]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDevices.map((device) => (
                    <TableRow key={device.id} className="border-[#888888]/10 hover:bg-white/5 cursor-pointer" onClick={() => setSelectedDevice(device)}>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium text-white">{device.name}</span>
                          <span className="text-xs text-[#888888] font-mono">{device.id}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge variant="outline" className="border-[#888888]/50 text-[#888888]">{device.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {device.status === "Online" ? (
                            <CheckCircle className="h-4 w-4 text-white" />
                          ) : device.status === "Offline" ? (
                            <XCircle className="h-4 w-4 text-[#888888]" />
                          ) : (
                            <div className="h-4 w-4 rounded-full border-2 border-[#888888] flex items-center justify-center">
                              <div className="h-2 w-2 rounded-full bg-[#888888] animate-pulse" />
                            </div>
                          )}
                          <span className={cn(
                            "text-sm font-medium",
                            device.status === "Online" ? "text-white" :
                              device.status === "Offline" ? "text-[#888888]" : "text-[#888888]"
                          )}>{device.status}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1.5" title="Battery">
                            <Battery className={cn("h-4 w-4",
                              device.battery > 50 ? "text-white" :
                                device.battery > 20 ? "text-[#888888]" : "text-[#888888]/50"
                            )} />
                            <span className="text-xs text-[#888888]">{device.battery}%</span>
                          </div>
                          <div className="flex items-center gap-1.5" title="Signal">
                            <Signal className={cn("h-4 w-4",
                              device.signal === "Strong" ? "text-white" :
                                device.signal === "Medium" ? "text-[#888888]" : "text-[#888888]/50"
                            )} />
                            <span className="text-xs text-[#888888]">{device.signal}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10" onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDevice(device);
                        }}>
                          <MoreVertical className="h-4 w-4 text-[#888888]" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
