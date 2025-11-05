'use client'

import React from 'react'
import { useSession } from 'next-auth/react'
import { Bell, Search } from 'lucide-react'
import { getInitials } from '@/lib/utils'

export function AdminHeader() {
  const { data: session } = useSession()

  return (
    <header className="bg-white border-b border-steel-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-steel-400" />
            <input
              type="search"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 border border-steel-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-steel-600 hover:text-steel-900 hover:bg-steel-100 rounded-md transition-colors">
            <Bell className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="flex items-center space-x-3 pl-4 border-l border-steel-200">
            <div className="text-right">
              <p className="text-sm font-medium text-steel-900">
                {session?.user?.name || 'Admin User'}
              </p>
              <p className="text-xs text-steel-500 capitalize">
                {session?.user?.role?.toLowerCase() || 'Admin'}
              </p>
            </div>
            <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
              {getInitials(session?.user?.name || 'Admin User')}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
