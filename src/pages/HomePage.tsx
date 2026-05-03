import { Hero } from '~/components/Hero'
import { HomeDecorLayer } from '~/components/layout/HomeDecorLayer'
import { PageLayout } from '~/components/layout/PageLayout'
import { Navigation } from '~/components/Navigation'

export function HomePage() {
  return (
    <div className="relative min-h-svh min-w-0 bg-brand-white">
      <HomeDecorLayer />
      <div className="relative z-[2] flex min-h-svh flex-col">
        <PageLayout>
          <Navigation />
        </PageLayout>
        <Hero />
      </div>
    </div>
  )
}
