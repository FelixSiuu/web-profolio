import { cn } from '@/lib/utils'

type SectionUnavailableProps = {
  className?: string
  children: React.ReactNode
}

export default function SectionUnavailable({ className, children }: SectionUnavailableProps) {
  return (
    <p role="status" className={cn('text-sm text-zinc-600', className)}>
      {children}
    </p>
  )
}
