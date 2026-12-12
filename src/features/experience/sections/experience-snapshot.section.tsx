import SectionUnavailable from '@/components/section-unavailable'
import { workingExpService } from '@/services/myInfo.service'
import { mapToExperienceSnapshot } from '@/features/experience/domain/experience-snapshot.model'
import ExperienceSnapshotCard from '@/features/experience/ui/experience-snapshot-card'
import { en } from '@/i18n/en'

export default async function ExperienceSnapshotSection() {
  const response = await workingExpService.getWorkingExp()

  if (!response.isSuccess) return <SectionUnavailable>{en.unavailable.experience}</SectionUnavailable>

  const snapshots = mapToExperienceSnapshot(response.data, en.experience.now)

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {snapshots.map((item) => (
        <ExperienceSnapshotCard key={item.id} item={item} />
      ))}
    </div>
  )
}
