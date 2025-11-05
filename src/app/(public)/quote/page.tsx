'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { quoteSchema, type QuoteFormData } from '@/lib/validations'
import { FileText, CheckCircle } from 'lucide-react'

export default function QuotePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
  })

  const onSubmit = async (data: QuoteFormData) => {
    setIsSubmitting(true)
    setSubmitMessage(null)

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitMessage({
          type: 'success',
          text: 'Your quote request has been submitted successfully. We\'ll contact you soon!',
        })
        reset()
      } else {
        setSubmitMessage({
          type: 'error',
          text: result.message || 'Sorry, there was an error submitting your request.',
        })
      }
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: 'Sorry, there was an error submitting your request. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-steel-50 py-12">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
            <FileText className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-steel-900 mb-4">Request a Quote</h1>
          <p className="text-lg text-steel-600">
            Fill out the form below and we'll get back to you with a detailed quote
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-lg p-8"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name *"
                placeholder="John Doe"
                error={errors.name?.message}
                {...register('name')}
              />

              <Input
                label="Email Address *"
                type="email"
                placeholder="john@example.com"
                error={errors.email?.message}
                {...register('email')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Phone Number *"
                type="tel"
                placeholder="+880 1234567890"
                error={errors.phone?.message}
                {...register('phone')}
              />

              <Input
                label="Company Name (Optional)"
                placeholder="Your Company Ltd."
                error={errors.company?.message}
                {...register('company')}
              />
            </div>

            <Textarea
              label="Product Specifications *"
              placeholder="Describe the products/services you need in detail..."
              rows={4}
              error={errors.productSpecs?.message}
              {...register('productSpecs')}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Quantity (Optional)"
                placeholder="e.g., 1000 units, 500 kg"
                error={errors.quantity?.message}
                {...register('quantity')}
              />

              <Input
                label="Preferred Delivery Date (Optional)"
                type="date"
                error={errors.deliveryDate?.message}
                {...register('deliveryDate')}
              />
            </div>

            <Textarea
              label="Additional Requirements (Optional)"
              placeholder="Any other specific requirements or notes..."
              rows={4}
              error={errors.additionalReqs?.message}
              {...register('additionalReqs')}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isSubmitting}
            >
              Submit Quote Request
            </Button>

            {submitMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-md flex items-start space-x-3 ${
                  submitMessage.type === 'success'
                    ? 'bg-green-50 text-green-800'
                    : 'bg-red-50 text-red-800'
                }`}
                role="alert"
              >
                {submitMessage.type === 'success' && (
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                )}
                <p>{submitMessage.text}</p>
              </motion.div>
            )}
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center text-steel-600"
        >
          <p>
            Need immediate assistance?{' '}
            <a href="tel:+8801724696951" className="text-primary-600 hover:underline">
              Call us at +8801724696951
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
