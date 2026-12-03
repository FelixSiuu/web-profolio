import SectionUnavailable from '@/components/section-unavailable'
import { projectsContent } from '@/features/projects/content/projects.content'
import ProjectCard from '@/features/projects/ui/project-card'

export default async function FeaturedProjectsSection() {
  const { items, unavailable } = await projectsContent.getFeaturedList()

  if (unavailable) return <SectionUnavailable>Featured projects are temporarily unavailable.</SectionUnavailable>

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {items.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}
