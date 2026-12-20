'use client'

import Button from '@/components/Button'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <p className="text-gray-600 dark:text-gray-400">404, page not found</p>
        <h1 className="font-display text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-6xl">
          This page got lost in the network.
        </h1>
        <p className="mx-auto max-w-md text-lg text-gray-600 dark:text-gray-400">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back
          on track.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button href="/">Go home</Button>
          <Button href="/projects" variant="secondary">
            View projects
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
