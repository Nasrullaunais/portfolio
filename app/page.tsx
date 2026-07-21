import { Nav } from '@/components/Nav'
import Hero from '@/components/Hero'
import ProofStrip from '@/components/ProofStrip'
import FeaturedProjects from '@/components/FeaturedProjects'
import { ProjectGrid } from '@/components/ProjectGrid'
import { Skills } from '@/components/Skills'
import OpenSource from '@/components/OpenSource'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        <Hero />
        <ProofStrip />

        <section id="projects" className="container" style={{ padding: '96px 24px 0' }}>
          <FeaturedProjects />
          <ProjectGrid />
        </section>

        <section id="skills" className="container" style={{ padding: '0 24px' }}>
          <Skills />
        </section>

        <section id="open-source" className="container" style={{ padding: '0 24px' }}>
          <OpenSource />
        </section>

        <Footer />
      </main>
    </>
  )
}
