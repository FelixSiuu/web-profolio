import { ProjectDetailFallback } from '@/components/api-fallbacks'
import Breadcrumb from '@/components/breadcrumb'
import SectionUnavailable from '@/components/section-unavailable'
import { getProjectPath, projectsContent, type ProjectDetailResult } from '@/features/projects/content/projects.content'
import ProjectCover from '@/features/projects/ui/project-cover'
import { en } from '@/i18n/en'
import type { Metadata } from 'next'
import { cache } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>
}

const getProjectBySlug = cache(async (slug: string): Promise<ProjectDetailResult> => {
  return projectsContent.getDetailBySlug(slug)
})

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const result = await getProjectBySlug(slug)

  if (result.status === 'ok') {
    return {
      title: en.metadata.projectTitle(result.project.name),
      description: result.project.summary
    }
  }

  if (result.status === 'unavailable') {
    return {
      title: en.metadata.projectUnavailableTitle
    }
  }

  return {
    title: en.metadata.projectNotFoundTitle
  }
}

async function ProjectDetailContent({ params }: ProjectDetailPageProps) {
  const { slug } = await params
  const [result, related] = await Promise.all([getProjectBySlug(slug), projectsContent.getFeaturedList()])

  if (result.status === 'missing') notFound()

  if (result.status === 'unavailable') {
    return (
      <article className="mx-auto w-full max-w-5xl space-y-8">
        <Breadcrumb items={[{ label: en.breadcrumbs.home, href: '/' }, { label: en.breadcrumbs.projects, href: '/projects' }, { label: en.breadcrumbs.projectUnavailable }]} />
        <section className="portfolio-surface p-7 md:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-ink-soft)]">{en.projects.caseStudy}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--portfolio-ink-strong)]">{en.projects.unavailableTitle}</h1>
          <SectionUnavailable className="mt-4">{en.unavailable.project}</SectionUnavailable>
          <Link href="/projects" className="mt-6 inline-block rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
            {en.projects.backToProjects}
          </Link>
        </section>
      </article>
    )
  }

  const project = result.project
  const challenge = project.challenge ?? en.projects.challengeEmpty
  const solution = project.solution ?? en.projects.solutionEmpty
  const impact = project.impact ?? project.value
  const relatedItems = related.unavailable ? [] : related.items.filter((item) => item.slug !== project.slug).slice(0, 2)

  return (
    <article className="mx-auto w-full max-w-5xl space-y-8">
      <Breadcrumb items={[{ label: en.breadcrumbs.home, href: '/' }, { label: en.breadcrumbs.projects, href: '/projects' }, { label: project.name }]} />
      <section className="portfolio-surface p-7 md:p-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-ink-soft)]">{en.projects.caseStudy}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--portfolio-ink-strong)] md:text-5xl">{project.name}</h1>
        <p className="mt-4 text-base leading-7 text-[var(--portfolio-ink)]">{project.summary}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-700">
              {item}
            </span>
          ))}
        </div>

        <ProjectCover className="mt-6" heroImage={project.heroImage} title={project.name} fit="contain" showCaption />

        <dl className="mt-6 grid gap-4 text-sm md:grid-cols-2">
          <div className="portfolio-card bg-white p-4">
            <dt className="text-xs uppercase tracking-[0.16em] text-zinc-500">{en.projects.role}</dt>
            <dd className="mt-1 text-zinc-900">{project.role ?? en.projects.roleEmpty}</dd>
          </div>
          <div className="portfolio-card bg-white p-4">
            <dt className="text-xs uppercase tracking-[0.16em] text-zinc-500">{en.projects.duration}</dt>
            <dd className="mt-1 text-zinc-900">{project.duration ?? en.projects.durationEmpty}</dd>
          </div>
        </dl>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="portfolio-card bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">{en.projects.challenge}</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-700">{challenge}</p>
        </div>
        <div className="portfolio-card bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">{en.projects.solution}</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-700">{solution}</p>
        </div>
        <div className="portfolio-card bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">{en.projects.impact}</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-700">{impact}</p>
        </div>
      </section>

      <section className="portfolio-card bg-white p-6">
        <h2 className="text-lg font-semibold text-zinc-900">{en.projects.projectLinks}</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700">
              {en.projects.liveDemo}
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
              {en.projects.sourceCode}
            </a>
          )}
          <Link href="/projects" className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
            {en.projects.backToProjects}
          </Link>
        </div>
      </section>

      <section className="pb-4">
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">{en.projects.relatedCases}</h2>
        {related.unavailable ? (
          <SectionUnavailable className="mt-3">{en.unavailable.relatedProjects}</SectionUnavailable>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {relatedItems.map((item) => (
              <Link key={item.slug} href={getProjectPath(item.slug)} className="rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-700 hover:bg-zinc-100">
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </section>
    </article>
  )
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return (
    <main className="flex-1 px-4 py-12 md:py-16">
      <Suspense fallback={<ProjectDetailFallback />}>
        <ProjectDetailContent params={params} />
      </Suspense>
    </main>
  )
}
