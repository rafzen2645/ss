'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  FileText,
  Image as ImageIcon,
  Settings,
  Users,
  Briefcase,
  Building2,
  Album,
  MessageSquare,
  FileCheck,
  Languages,
  LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { signOut } from 'next-auth/react'

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Pages', href: '/admin/pages', icon: FileText },
  { name: 'Services', href: '/admin/services', icon: Briefcase },
  { name: 'Sister Concerns', href: '/admin/sister-concerns', icon: Building2 },
  { name: 'Media Library', href: '/admin/media', icon: ImageIcon },
  { name: 'Galleries', href: '/admin/galleries', icon: Album },
  { name: 'Contact Forms', href: '/admin/contacts', icon: MessageSquare },
  { name: 'Quote Requests', href: '/admin/quotes', icon: FileCheck },
  { name: 'Translations', href: '/admin/translations', icon: Languages },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="admin-sidebar">
      <div className="p-6">
        <Link href="/admin/dashboard" className="flex items-center space-x-2">
          <div className="text-2xl font-bold text-white">
            Siraj Iron
          </div>
        </Link>
        <p className="text-steel-400 text-sm mt-1">Admin Dashboard</p>
      </div>

      <nav className="px-3 py-4">
        <ul className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-steel-300 hover:bg-steel-800 hover:text-white'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-steel-800">
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-steel-300 hover:bg-steel-800 hover:text-white transition-colors w-full"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
