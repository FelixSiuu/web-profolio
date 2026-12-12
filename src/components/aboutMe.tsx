import SectionUnavailable from '@/components/section-unavailable'
import { getDictionary } from '@/i18n/dictionary'
import { resolveLocale } from '@/i18n/locale'

const dictionary = getDictionary(resolveLocale())

type AboutMeProps = {
  response: BaseVo<About[]>
}

export default function AboutMe({ response }: AboutMeProps) {
  if (!response.isSuccess) return <SectionUnavailable>{dictionary.unavailable.about}</SectionUnavailable>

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
