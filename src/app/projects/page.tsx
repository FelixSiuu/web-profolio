import { Suspense } from 'react'
import { ProjectIndexFallback } from '@/components/api-fallbacks'
import Breadcrumb from '@/components/breadcrumb'
import SectionTitle from '@/components/sectionTitle'
import SectionUnavailable from '@/components/section-unavailable'
import { projectsContent } from '@/features/projects/content/projects.content'
import ProjectCard from '@/features/projects/ui/project-card'
import { en } from '@/i18n/en'

export const metadata = {
  title: en.metadata.projectsTitle,
  description: en.metadata.projectsDescription
}

async function ProjectIndex() {
  const { items, unavailable } = await projectsContent.getAllList()

  if (unavailable) return <SectionUnavailable>{en.unavailable.projects}</SectionUnavailable>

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
        <Breadcrumb items={[{ label: en.breadcrumbs.home, href: '/' }, { label: en.breadcrumbs.projects }]} />
        <section className="portfolio-surface p-7 md:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-ink-soft)]">{en.projects.indexEyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--portfolio-ink-strong)] md:text-4xl">{en.projects.indexTitle}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--portfolio-ink)]">{en.projects.indexDescription}</p>
        </section>

        <section className="space-y-4">
          <SectionTitle>{en.sections.allProjects}</SectionTitle>
          <Suspense fallback={<ProjectIndexFallback />}>
            <ProjectIndex />
          </Suspense>
        </section>
      </div>
    </main>
  )
}
