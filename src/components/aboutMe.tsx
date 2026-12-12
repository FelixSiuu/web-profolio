import SectionUnavailable from '@/components/section-unavailable'
import { en } from '@/i18n/en'

type AboutMeProps = {
  response: BaseVo<About[]>
}

export default function AboutMe({ response }: AboutMeProps) {
  if (!response.isSuccess) return <SectionUnavailable>{en.unavailable.about}</SectionUnavailable>

  return (
    <>
      {response.data.map((item) => {
        return (
          <p key={item.id} className="leading-relaxed mb-2">
            {item.paragraph}
          </p>
        )
      })}
    </>
  )
}
