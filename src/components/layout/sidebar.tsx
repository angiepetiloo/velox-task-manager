'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Layout, CheckSquare, Settings, LogOut, Zap } from 'lucide-react'
import { clsx } from 'clsx'
import { logout } from '@/app/actions/auth.actions'
import { ThemeToggle } from '@/components/ui/theme-toggle'

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: Layout },
  { name: 'My Tasks', href: '/dashboard/tasks', icon: CheckSquare },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col h-full w-64 bg-card border-r border-border shrink-0">
      <div className="h-16 flex items-center justify-between px-6 border-b">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-primary fill-primary" />
          <span className="text-xl font-bold tracking-tighter">VELOX</span>
        </Link>
        <ThemeToggle />
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={clsx(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              pathname === item.href 
                ? "bg-primary text-primary-foreground shadow-sm" 
                : "text-gray-500 hover:bg-background hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t bg-background/50">
        <button 
          onClick={() => logout()}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Log Out
        </button>
      </div>
    </div>
  )
}
