import { Suspense } from 'react'
import { ProjectIndexFallback } from '@/components/api-fallbacks'
import Breadcrumb from '@/components/breadcrumb'
import SectionTitle from '@/components/sectionTitle'
import SectionUnavailable from '@/components/section-unavailable'
import { projectsContent } from '@/features/projects/content/projects.content'
import ProjectCard from '@/features/projects/ui/project-card'

export const metadata = {
  title: 'Projects | Felix Siu',
  description: 'Selected frontend project case studies and implementation outcomes.'
}

async function ProjectIndex() {
  const { items, unavailable } = await projectsContent.getAllList()

  if (unavailable) return <SectionUnavailable>Projects are temporarily unavailable.</SectionUnavailable>

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}

export default function ProjectsPage() {
  return (
    <main className="flex-1 px-4 py-12 md:py-16">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />
        <section className="portfolio-surface p-7 md:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-ink-soft)]">Project Index</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--portfolio-ink-strong)] md:text-4xl">Case Studies and Product Work</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--portfolio-ink)]">A collection of frontend projects with context, implementation choices, and measurable outcomes.</p>
        </section>

        <section className="space-y-4">
          <SectionTitle>All Projects</SectionTitle>
          <Suspense fallback={<ProjectIndexFallback />}>
            <ProjectIndex />
          </Suspense>
        </section>
      </div>
    </main>
  )
}
