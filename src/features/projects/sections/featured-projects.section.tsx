import SectionUnavailable from '@/components/section-unavailable'
import { projectsContent } from '@/features/projects/content/projects.content'
import ProjectCard from '@/features/projects/ui/project-card'
import { en } from '@/i18n/en'

export default async function FeaturedProjectsSection() {
  const { items, unavailable } = await projectsContent.getFeaturedList()

  if (unavailable) return <SectionUnavailable>{en.unavailable.featuredProjects}</SectionUnavailable>

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {items.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}
