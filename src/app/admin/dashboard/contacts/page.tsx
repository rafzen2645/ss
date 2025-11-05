'use client'

import React, { useState, useEffect } from 'react'
import { DataTable } from '@/components/admin/DataTable'
import { formatDateTime } from '@/lib/utils'
import { Mail, Phone } from 'lucide-react'

export default function ContactsPage() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch contacts from API
    // This is a placeholder - implement actual API call
    setLoading(false)
    setContacts([])
  }, [])

  const columns = [
    {
      key: 'name',
      title: 'Name',
      render: (value: string, row: any) => (
        <div>
          <p className="font-medium">{value}</p>
          <p className="text-xs text-steel-500">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'subject',
      title: 'Subject',
    },
    {
      key: 'status',
      title: 'Status',
      render: (value: string) => (
        <span
          className={`px-2 py-1 text-xs rounded-full ${
            value === 'NEW'
              ? 'bg-blue-100 text-blue-800'
              : value === 'IN_PROGRESS'
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-green-100 text-green-800'
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'createdAt',
      title: 'Date',
      render: (value: string) => formatDateTime(value),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-steel-900">Contact Submissions</h1>
          <p className="text-steel-600 mt-1">
            Manage contact form submissions from the website
          </p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={contacts}
        loading={loading}
        emptyMessage="No contact submissions yet"
      />
    </div>
  )
}
