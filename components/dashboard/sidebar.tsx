"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { LayoutDashboard, FileSearch, BarChart3, Settings, LogOut, Shield, Database, FolderOpen } from "lucide-react"

interface SidebarProps {
  className?: string
  onLogout: () => void
  activeSection: string
  onSectionChange: (section: string) => void
  isMobileMenuOpen: boolean
  onMobileMenuClose: () => void
}

const navigation = [
  { name: "Dashboard", href: "#", icon: LayoutDashboard },
  { name: "File Analysis", href: "#", icon: FileSearch },
  { name: "Archivo", href: "#", icon: FolderOpen },
  { name: "Reports", href: "#", icon: BarChart3 },
  { name: "Database", href: "#", icon: Database },
  { name: "Settings", href: "#", icon: Settings },
]

export function Sidebar({
  className,
  onLogout,
  activeSection,
  onSectionChange,
  isMobileMenuOpen,
  onMobileMenuClose,
}: SidebarProps) {
  return (
    <div
      className={cn(
        "flex h-full w-64 flex-col glass-strong transition-transform duration-300 ease-in-out",
        "fixed inset-y-0 left-0 z-50 lg:relative lg:translate-x-0",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        className,
      )}
    >
      <div className="flex h-14 md:h-16 items-center justify-between px-4 md:px-6 border-b border-border">
        <Logo size="md" />
        <button className="lg:hidden p-2 rounded-md hover:bg-muted/50" onClick={onMobileMenuClose}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {navigation.map((item) => (
          <Button
            key={item.name}
            variant={activeSection === item.name ? "secondary" : "ghost"}
            className={cn(
              "w-full justify-start gap-3 h-10 text-sm",
              activeSection === item.name
                ? "bg-primary/10 text-primary hover:bg-primary/20 golden-text-glow"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
            )}
            onClick={() => onSectionChange(item.name)}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{item.name}</span>
          </Button>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
            <Shield className="h-4 w-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">Agent Smith</p>
            <p className="text-xs text-muted-foreground truncate">Security Analyst</p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 h-10 text-sm text-muted-foreground hover:text-foreground"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          <span className="truncate">Sign Out</span>
        </Button>
      </div>
    </div>
  )
}
