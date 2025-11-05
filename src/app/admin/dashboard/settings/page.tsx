'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { settingsSchema, type SettingsFormData } from '@/lib/validations'

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      siteName: 'Siraj Iron Pvt. Ltd.',
      contactEmail: 'sirajiron@gmail.com',
      contactPhone: '+8801724696951',
      address: '53/54, N.C.G Road, Postogola, Shosanghat, Dhaka-1204',
      siteUrl: 'http://localhost:3000',
    },
  })

  const onSubmit = async (data: SettingsFormData) => {
    setIsSaving(true)
    setMessage(null)

    try {
      // Save settings - implement API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setMessage({ type: 'success', text: 'Settings saved successfully' })
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save settings' })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-steel-900">Settings</h1>
        <p className="text-steel-600 mt-1">
          Configure your site settings and preferences
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">General Settings</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <Input
              label="Site Name"
              error={errors.siteName?.message}
              {...register('siteName')}
            />

            <Textarea
              label="Site Description"
              rows={3}
              error={errors.siteDescription?.message}
              {...register('siteDescription')}
            />

            <Input
              label="Site URL"
              type="url"
              error={errors.siteUrl?.message}
              {...register('siteUrl')}
            />
          </CardBody>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">Contact Information</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <Input
              label="Contact Email"
              type="email"
              error={errors.contactEmail?.message}
              {...register('contactEmail')}
            />

            <Input
              label="Contact Phone"
              type="tel"
              error={errors.contactPhone?.message}
              {...register('contactPhone')}
            />

            <Textarea
              label="Address"
              rows={3}
              error={errors.address?.message}
              {...register('address')}
            />

            <Textarea
              label="Working Hours"
              rows={2}
              placeholder="Saturday - Thursday: 9:00 AM - 6:00 PM"
              error={errors.workingHours?.message}
              {...register('workingHours')}
            />
          </CardBody>
        </Card>

        {/* Social Media */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">Social Media Links</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <Input
              label="Facebook"
              type="url"
              placeholder="https://facebook.com/sirajiron"
              error={errors.socialLinks?.facebook?.message}
              {...register('socialLinks.facebook')}
            />

            <Input
              label="Twitter"
              type="url"
              placeholder="https://twitter.com/sirajiron"
              error={errors.socialLinks?.twitter?.message}
              {...register('socialLinks.twitter')}
            />

            <Input
              label="LinkedIn"
              type="url"
              placeholder="https://linkedin.com/company/sirajiron"
              error={errors.socialLinks?.linkedin?.message}
              {...register('socialLinks.linkedin')}
            />

            <Input
              label="Instagram"
              type="url"
              placeholder="https://instagram.com/sirajiron"
              error={errors.socialLinks?.instagram?.message}
              {...register('socialLinks.instagram')}
            />

            <Input
              label="YouTube"
              type="url"
              placeholder="https://youtube.com/@sirajiron"
              error={errors.socialLinks?.youtube?.message}
              {...register('socialLinks.youtube')}
            />
          </CardBody>
        </Card>

        {/* Analytics */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">Analytics & Integrations</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <Input
              label="Google Analytics ID"
              placeholder="G-XXXXXXXXXX"
              error={errors.googleAnalyticsId?.message}
              {...register('googleAnalyticsId')}
            />

            <Input
              label="Google Maps Embed URL"
              type="url"
              placeholder="https://www.google.com/maps/embed?..."
              error={errors.mapEmbedUrl?.message}
              {...register('mapEmbedUrl')}
            />
          </CardBody>
        </Card>

        <div className="flex items-center justify-between">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSaving}
          >
            Save Settings
          </Button>

          {message && (
            <div
              className={`px-4 py-2 rounded-md ${
                message.type === 'success'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {message.text}
            </div>
          )}
        </div>
      </form>
    </div>
  )
}
