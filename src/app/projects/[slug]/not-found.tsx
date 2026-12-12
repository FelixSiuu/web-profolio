import Breadcrumb from '@/components/breadcrumb'
import { en } from '@/i18n/en'
import Link from 'next/link'

export default function ProjectNotFound() {
  return (
    <main className="flex-1 px-4 py-12 md:py-16">
      <div className="mx-auto w-full max-w-5xl space-y-8">
        <Breadcrumb items={[{ label: en.breadcrumbs.home, href: '/' }, { label: en.breadcrumbs.projects, href: '/projects' }, { label: en.breadcrumbs.notFound }]} />
        <section className="portfolio-surface p-7 md:p-10">
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--portfolio-ink-strong)]">{en.projects.notFoundTitle}</h1>
          <Link href="/projects" className="mt-6 inline-block rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
            {en.projects.backToProjects}
          </Link>
        </section>
      </div>
    </main>
  )
}
