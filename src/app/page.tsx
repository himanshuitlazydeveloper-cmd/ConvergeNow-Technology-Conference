import { Layout } from '@/components/layout/Layout'
import { Hero } from '@/components/sections/Hero'
import { DrillsSection } from '@/components/sections/DrillsSection'

export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <DrillsSection />
    </Layout>
  )
}