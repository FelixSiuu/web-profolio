import { Skeleton } from '@/components/ui/skeleton'

function ProjectCardFallback() {
  return (
    <div className="portfolio-card bg-white p-5">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-3 h-5 w-3/4" />
      <Skeleton className="mt-3 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-5/6" />
      <Skeleton className="mt-4 aspect-video w-full rounded-lg" />
    </div>
  )
}

export function HeaderFallback() {
  return (
    <div className="portfolio-card bg-white p-4" aria-hidden="true">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <Skeleton className="size-20 shrink-0 rounded-full" />
      </div>
    </div>
  )
}

export function FeaturedProjectsFallback() {
  return (
    <div className="grid gap-5 md:grid-cols-3" aria-hidden="true">
      <ProjectCardFallback />
      <ProjectCardFallback />
      <ProjectCardFallback />
    </div>
  )
}

export function ExperienceFallback() {
  return (
    <div className="grid gap-4 md:grid-cols-3" aria-hidden="true">
      {['role-a', 'role-b', 'role-c'].map((key) => (
        <div key={key} className="portfolio-card bg-white p-5">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="mt-3 h-5 w-40" />
          <Skeleton className="mt-2 h-4 w-32" />
          <Skeleton className="mt-2 h-4 w-24" />
        </div>
      ))}
    </div>
  )
}

export function SkillMatrixFallback() {
  return (
    <div className="space-y-5" aria-hidden="true">
      {['group-a', 'group-b'].map((key) => (
        <div key={key} className="portfolio-card bg-white p-5">
          <Skeleton className="h-5 w-40" />
          <div className="mt-3 flex flex-wrap gap-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-14 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ContactLinksFallback() {
  return (
    <div className="mt-5 flex flex-wrap gap-3" aria-hidden="true">
      <Skeleton className="h-9 w-24 rounded-full bg-white/20" />
      <Skeleton className="h-9 w-28 rounded-full bg-white/20" />
    </div>
  )
}

export function ProjectIndexFallback() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
      {['card-a', 'card-b', 'card-c', 'card-d', 'card-e', 'card-f'].map((key) => (
        <ProjectCardFallback key={key} />
      ))}
    </div>
  )
}

export function ProjectDetailFallback() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-8" aria-hidden="true">
      <div className="portfolio-surface p-7 md:p-10">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="mt-4 h-10 w-2/3" />
        <Skeleton className="mt-4 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-4/5" />
        <Skeleton className="mt-6 aspect-video w-full rounded-lg" />
      </div>
    </div>
  )
}
