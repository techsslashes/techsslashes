"use client"

import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Zap, GitBranch, Clock, Plus, Play, Pause, Trash2, MoreHorizontal, Sparkles } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

export default function AutomationPage() {
  const [isNewRuleOpen, setIsNewRuleOpen] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [newRuleName, setNewRuleName] = useState("")
  const [newRuleTrigger, setNewRuleTrigger] = useState("")
  const [newRuleAction, setNewRuleAction] = useState("")
  const { toast } = useToast()

  const [rules, setRules] = useState([
    {
      id: 1,
      name: "Temperature Alert",
      trigger: "Temp > 80°F",
      action: "Send Notification",
      status: true,
      risk: "Medium",
    },
    {
      id: 2,
      name: "Low Battery Warning",
      trigger: "Battery < 20%",
      action: "Email Admin",
      status: true,
      risk: "Low"
    },
    {
      id: 3,
      name: "Unauthorized Access",
      trigger: "Failed Auth × 3",
      action: "Lock System",
      status: true,
      risk: "High"
    },
    {
      id: 4,
      name: "Maintenance Schedule",
      trigger: "Every 30 days",
      action: "Create Ticket",
      status: false,
      risk: "Low"
    },
  ])

  const [history, setHistory] = useState([
    { id: 101, time: "10:23 AM", rule: "Temperature Alert", status: "Executed", result: "Notification sent to 3 users" },
    { id: 102, time: "09:15 AM", rule: "Low Battery Warning", status: "Executed", result: "Email sent to admin@company.com" },
    { id: 103, time: "Yesterday", rule: "Maintenance Schedule", status: "Executed", result: "Ticket #1234 created" },
    { id: 104, time: "Yesterday", rule: "System Backup", status: "Executed", result: "Backup completed successfully" },
    { id: 105, time: "2 days ago", rule: "Unauthorized Access", status: "Blocked", result: "IP 192.168.1.45 blocked" },
  ])

  const toggleRule = (id: number) => {
    setRules(rules.map(r => r.id === id ? { ...r, status: !r.status } : r))
    toast({
      title: "Rule Status Updated",
      description: "Automation rule active state has been changed.",
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })
  }

  const handleDeleteRule = (id: number) => {
    setRules(rules.filter(r => r.id !== id))
    toast({
      title: "Rule Deleted",
      description: "Automation rule has been removed from the system.",
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })
  }

  const handleGenerateRule = () => {
    setIsGenerating(true)
    toast({
      title: "AI Analysis in Progress",
      description: "Analyzing system patterns to suggest optimizations...",
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })

    setTimeout(() => {
      const newRule = {
        id: Date.now(),
        name: "Smart Optimization #" + Math.floor(Math.random() * 100),
        trigger: "Usage Pattern Detected",
        action: "Adjust Power Mode",
        status: true,
        risk: "Low"
      }
      setRules([newRule, ...rules])
      setIsGenerating(false)
      toast({
        title: "Rule Suggestion Generated",
        description: "New optimization rule has been added based on analysis.",
        className: "bg-[#1C1C1C] border-[#888888] text-white"
      })
    }, 2000)
  }

  const handleCreateRule = () => {
    if (!newRuleName || !newRuleTrigger || !newRuleAction) return

    const newRule = {
      id: Date.now(),
      name: newRuleName,
      trigger: newRuleTrigger,
      action: newRuleAction,
      status: true,
      risk: "Medium"
    }

    setRules([newRule, ...rules])
    setIsNewRuleOpen(false)
    setNewRuleName("")
    setNewRuleTrigger("")
    setNewRuleAction("")

    toast({
      title: "Rule Created",
      description: `New automation "${newRuleName}" is now active.`,
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })
  }

  const handleRunRule = (rule: typeof rules[0]) => {
    if (!rule.status) {
      toast({
        title: "Cannot Run Inactive Rule",
        description: "Please enable the rule before running it manually.",
        className: "bg-[#1C1C1C] border-[#888888] text-white"
      })
      return
    }

    const newLog = {
      id: Date.now(),
      time: "Just Now",
      rule: rule.name,
      status: "Manual Run",
      result: "Triggered by user"
    }
    setHistory([newLog, ...history])
    toast({
      title: "Rule Triggered",
      description: `${rule.name} was executed successfully.`,
      className: "bg-[#1C1C1C] border-[#888888] text-white"
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 w-full max-w-full overflow-x-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Smart Automation</h2>
            <p className="text-muted-foreground mt-1">Manage automated workflows and triggers</p>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              className="border-muted/50 text-muted hover:bg-muted/10 flex-1 sm:flex-none disabled:opacity-50"
              onClick={handleGenerateRule}
              disabled={isGenerating}
            >
              <Sparkles className={cn("h-4 w-4 mr-2", isGenerating ? "animate-spin" : "")} />
              {isGenerating ? "Analyzing..." : "Auto-Generate"}
            </Button>

            <Dialog open={isNewRuleOpen} onOpenChange={setIsNewRuleOpen}>
              <DialogTrigger asChild>
                <Button className="neon-glow flex-1 sm:flex-none bg-white text-black hover:bg-white/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Rule
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#1C1C1C] border-[#888888]/20 text-[#F2F2F2] sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="text-white">Create Automation Rule</DialogTitle>
                  <DialogDescription className="text-[#888888]">
                    Define a trigger and an action to automate your IoT workflow.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right text-[#888888]">Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g. High Temp Alert"
                      className="col-span-3 bg-[#333333] border-[#888888] text-white placeholder:text-[#888888]"
                      value={newRuleName}
                      onChange={(e) => setNewRuleName(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="trigger" className="text-right text-[#888888]">If This</Label>
                    <Select onValueChange={setNewRuleTrigger} value={newRuleTrigger}>
                      <SelectTrigger className="col-span-3 bg-[#333333] border-[#888888] text-white">
                        <SelectValue placeholder="Select Trigger" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1C1C1C] border-[#888888] text-white">
                        <SelectItem value="Temp > 80°F">Temperature &gt; 80°F</SelectItem>
                        <SelectItem value="Battery < 20%">Battery &lt; 20%</SelectItem>
                        <SelectItem value="Motion Detected">Motion Detected</SelectItem>
                        <SelectItem value="Scheduled Time">Time Schedule</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="action" className="text-right text-[#888888]">Then That</Label>
                    <Select onValueChange={setNewRuleAction} value={newRuleAction}>
                      <SelectTrigger className="col-span-3 bg-[#333333] border-[#888888] text-white">
                        <SelectValue placeholder="Select Action" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1C1C1C] border-[#888888] text-white">
                        <SelectItem value="Send Notification">Send Notification</SelectItem>
                        <SelectItem value="Email Admin">Send Email</SelectItem>
                        <SelectItem value="Lock Device">Lock Device</SelectItem>
                        <SelectItem value="Create Ticket">Create Support Ticket</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="ghost" onClick={() => setIsNewRuleOpen(false)} className="text-[#888888] hover:text-white">Cancel</Button>
                  <Button className="bg-white text-black hover:bg-[#F2F2F2]" onClick={handleCreateRule}>Save Rule</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Workflow Diagram */}
        <Card className="bg-[#1C1C1C] border-[#888888]/20 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-white">
              <GitBranch className="h-5 w-5 text-white" /> Active Workflow Concept
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardContent>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 p-4 text-center">
                <div className="p-4 rounded-xl bg-black/40 border border-[#888888]/30 w-full sm:w-32 relative group">
                  <div className="h-8 w-8 mx-auto mb-2 rounded-full bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                    <Zap className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-[#F2F2F2]">Trigger</span>
                </div>

                <div className="hidden sm:block w-12 h-0.5 bg-gradient-to-r from-[#888888]/50 to-[#888888]" />
                <div className="sm:hidden block h-4 w-0.5 bg-[#888888]" />

                <div className="p-4 rounded-xl bg-black/40 border border-[#888888]/30 w-full sm:w-32 group">
                  <div className="h-8 w-8 mx-auto mb-2 rounded-full bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                    <GitBranch className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-[#F2F2F2]">Condition</span>
                </div>

                <div className="hidden sm:block w-12 h-0.5 bg-gradient-to-r from-[#888888] to-[#888888]/50" />
                <div className="sm:hidden block h-4 w-0.5 bg-[#888888]" />

                <div className="p-4 rounded-xl bg-black/40 border border-[#888888]/30 w-full sm:w-32 group">
                  <div className="h-8 w-8 mx-auto mb-2 rounded-full bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                    <Play className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-[#F2F2F2]">Action</span>
                </div>
              </div>
            </CardContent>
          </CardContent>
        </Card>

        {/* Rules List */}
        <Card className="bg-[#1C1C1C] border-[#888888]/20">
          <CardHeader>
            <CardTitle className="text-white">Configured Rules</CardTitle>
            <CardDescription className="text-[#888888]">Manage your active automation rules</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {rules.map((rule) => (
                <div
                  key={rule.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg bg-black/20 hover:bg-black/40 transition-all border border-transparent hover:border-white/10 gap-4"
                >
                  <div className="flex items-start gap-4 w-full sm:w-auto min-w-0">
                    <div
                      className={cn(
                        "h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1 sm:mt-0",
                        rule.status ? "bg-white text-black" : "bg-[#333333] text-[#888888]"
                      )}
                    >
                      <Zap className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-white">{rule.name}</h4>
                        <Badge
                          variant="outline"
                          className={cn("text-[10px]",
                            rule.risk === "High" ? "border-white text-white" :
                              rule.risk === "Medium" ? "border-[#888888] text-[#888888]" :
                                "border-[#888888]/50 text-[#888888]/50"
                          )}
                        >
                          {rule.risk}
                        </Badge>
                      </div>
                      <div className="text-sm text-[#888888] flex flex-wrap gap-x-1">
                        <span>If <span className="text-white font-mono bg-white/10 px-1 rounded">{rule.trigger}</span></span>
                        <span>then <span className="text-white font-mono bg-white/10 px-1 rounded">{rule.action}</span></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 text-xs border-[#888888] text-[#888888] hover:text-white hover:bg-white/10"
                      onClick={() => handleRunRule(rule)}
                    >
                      <Play className="h-3 w-3 mr-1" /> Run Now
                    </Button>
                    <Switch
                      checked={rule.status}
                      onCheckedChange={() => toggleRule(rule.id)}
                      className="data-[state=checked]:bg-white data-[state=unchecked]:bg-[#333333]"
                    />
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-[#888888] hover:text-white hover:bg-white/10" onClick={() => handleDeleteRule(rule.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Execution History */}
        <Card className="bg-[#1C1C1C] border-[#888888]/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Clock className="h-5 w-5 text-[#888888]" /> Execution Logs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-[#888888]/20 overflow-x-auto">
              <Table>
                <TableHeader className="bg-black/40">
                  <TableRow className="border-[#888888]/20 hover:bg-transparent">
                    <TableHead className="text-[#888888]">Time</TableHead>
                    <TableHead className="text-[#888888]">Rule Name</TableHead>
                    <TableHead className="text-[#888888]">Status</TableHead>
                    <TableHead className="text-right text-[#888888]">Result</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.map((log) => (
                    <TableRow key={log.id} className="border-[#888888]/10 hover:bg-white/5">
                      <TableCell className="font-mono text-xs sm:text-sm text-[#888888]">{log.time}</TableCell>
                      <TableCell className="font-medium text-[#F2F2F2]">{log.rule}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={cn(
                          "text-[10px]",
                          log.status === "Executed" || log.status === "Manual Run" ? "bg-white text-black" : "bg-[#333333] text-[#888888]"
                        )}>
                          {log.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-sm text-[#888888]">{log.result}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div >
    </DashboardLayout >
  )
}
