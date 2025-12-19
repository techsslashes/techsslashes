"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, MapPin, Shield, Activity, Bell, Cpu, Menu, X, LogOut, User } from "lucide-react"
import { cn } from "@/lib/utils"


const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Asset Tracking", href: "/dashboard/tracking", icon: MapPin },
  { name: "AI Security", href: "/dashboard/security", icon: Shield },
  { name: "Asset Health", href: "/dashboard/health", icon: Activity },
  { name: "Automation", href: "/dashboard/automation", icon: Bell },
  { name: "IoT Devices", href: "/dashboard/devices", icon: Cpu },
  { name: "Profile", href: "/dashboard/profile", icon: User },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 glass-card border-b border-muted/20">
        <div className="flex h-14 sm:h-16 items-center justify-between px-3 sm:px-4 lg:px-6">
          <div className="flex items-center gap-2 sm:gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-foreground h-9 w-9 sm:h-10 sm:w-10"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
            </Button>
            <img src="/logo.svg" alt="TechsSlashes Logo" className="h-12 w-auto" />
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2 glass-card px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg">
              <div className="h-2 w-2 rounded-full bg-chart-2 animate-pulse"></div>
              <span className="text-xs sm:text-sm text-foreground">{"System Online"}</span>
            </div>
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-muted-foreground text-xs sm:text-sm h-8 sm:h-9">
                <LogOut className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-2" />
                <span className="hidden sm:inline">{"Logout"}</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 w-56 sm:w-64 glass-card border-r border-muted/20 transform transition-transform duration-200 ease-in-out lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
            "top-14 sm:top-16",
          )}
        >
          <nav className="flex flex-col gap-1.5 sm:gap-2 p-3 sm:p-4 overflow-y-auto h-full">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg transition-all text-sm sm:text-base",
                    isActive
                      ? "bg-primary text-primary-foreground neon-glow"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  <item.icon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-3 sm:p-4 lg:p-6 lg:ml-64 relative min-h-[calc(100vh-64px)] overflow-x-hidden">
          {children}

        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden transition-opacity duration-200"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
