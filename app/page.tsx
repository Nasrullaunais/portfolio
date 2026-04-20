import { Nav } from '@/components/Nav'
import Hero from '@/components/Hero'
import FeaturedProjects from '@/components/FeaturedProjects'
import { ProjectGrid } from '@/components/ProjectGrid'
import { Skills } from '@/components/Skills'
import OpenSource from '@/components/OpenSource'

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        <Hero />

        <section id="projects" style={{ padding: '80px 24px' }}>
          <div className="container">
            <FeaturedProjects />
            <ProjectGrid />
          </div>
        </section>

        <Skills />

        <OpenSource />

        <footer id="contact" style={{ padding: '80px 24px', borderTop: '1px solid var(--border)' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <p style={{ marginBottom: '24px', fontSize: '1.125rem' }}>
              Looking for an internship where I can contribute to serious products. Let&apos;s chat.
            </p>
            <a href="mailto:nasrullaunais@gmail.com" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
              nasrullaunais@gmail.com
            </a>
          </div>
        </footer>
      </main>
    </>
  )
}
