'use client'

import { Layout } from '@/components/layout/Layout'
import { Hero } from '@/components/sections/Hero'
import { DrillsSection } from '@/components/sections/DrillsSection'

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <DrillsSection />
    </Layout>
  )
}