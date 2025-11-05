'use client'

import React from 'react'
import { useSession } from 'next-auth/react'
import { FileText, MessageSquare, FileCheck, Image as ImageIcon, TrendingUp, Users } from 'lucide-react'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'

const stats = [
  {
    name: 'Total Pages',
    value: '12',
    icon: FileText,
    change: '+2 this month',
    changeType: 'positive' as const,
  },
  {
    name: 'Contact Submissions',
    value: '34',
    icon: MessageSquare,
    change: '+8 this week',
    changeType: 'positive' as const,
  },
  {
    name: 'Quote Requests',
    value: '27',
    icon: FileCheck,
    change: '+5 pending',
    changeType: 'neutral' as const,
  },
  {
    name: 'Media Files',
    value: '156',
    icon: ImageIcon,
    change: '+12 this month',
    changeType: 'positive' as const,
  },
]

const recentActivities = [
  {
    id: 1,
    type: 'quote',
    message: 'New quote request from John Doe',
    time: '5 minutes ago',
  },
  {
    id: 2,
    type: 'contact',
    message: 'New contact form submission',
    time: '1 hour ago',
  },
  {
    id: 3,
    type: 'page',
    message: 'Homepage updated',
    time: '3 hours ago',
  },
  {
    id: 4,
    type: 'media',
    message: '5 new images uploaded',
    time: '5 hours ago',
  },
]

export default function AdminDashboardPage() {
  const { data: session } = useSession()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-steel-900">Dashboard</h1>
        <p className="text-steel-600 mt-1">
          Welcome back, {session?.user?.name || 'Admin'}!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.name} hover>
              <CardBody>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-steel-600">{stat.name}</p>
                    <p className="text-3xl font-bold text-steel-900 mt-2">{stat.value}</p>
                  </div>
                  <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="mt-4">
                  <span
                    className={`text-sm ${
                      stat.changeType === 'positive'
                        ? 'text-green-600'
                        : stat.changeType === 'negative'
                        ? 'text-red-600'
                        : 'text-steel-600'
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </CardBody>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-steel-900">Recent Activity</h2>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 pb-4 border-b border-steel-100 last:border-0 last:pb-0">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-steel-900">{activity.message}</p>
                    <p className="text-xs text-steel-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-steel-900">Quick Actions</h2>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="/admin/pages/new"
                className="p-4 border-2 border-dashed border-steel-300 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition-colors text-center"
              >
                <FileText className="w-8 h-8 mx-auto mb-2 text-steel-600" />
                <p className="text-sm font-medium text-steel-900">New Page</p>
              </a>
              <a
                href="/admin/services/new"
                className="p-4 border-2 border-dashed border-steel-300 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition-colors text-center"
              >
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-steel-600" />
                <p className="text-sm font-medium text-steel-900">New Service</p>
              </a>
              <a
                href="/admin/media"
                className="p-4 border-2 border-dashed border-steel-300 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition-colors text-center"
              >
                <ImageIcon className="w-8 h-8 mx-auto mb-2 text-steel-600" />
                <p className="text-sm font-medium text-steel-900">Upload Media</p>
              </a>
              <a
                href="/admin/users"
                className="p-4 border-2 border-dashed border-steel-300 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition-colors text-center"
              >
                <Users className="w-8 h-8 mx-auto mb-2 text-steel-600" />
                <p className="text-sm font-medium text-steel-900">Manage Users</p>
              </a>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
