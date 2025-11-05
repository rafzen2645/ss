import React from 'react'
import { LucideIcon } from 'lucide-react'
import { Card, CardBody } from '@/components/ui/Card'

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
}

export function StatsCard({ title, value, icon: Icon, change, changeType = 'neutral' }: StatsCardProps) {
  const changeColors = {
    positive: 'text-green-600',
    negative: 'text-red-600',
    neutral: 'text-steel-600',
  }

  return (
    <Card hover>
      <CardBody>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-steel-600">{title}</p>
            <p className="text-3xl font-bold text-steel-900 mt-2">{value}</p>
          </div>
          <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6" />
          </div>
        </div>
        {change && (
          <div className="mt-4">
            <span className={`text-sm ${changeColors[changeType]}`}>
              {change}
            </span>
          </div>
        )}
      </CardBody>
    </Card>
  )
}
