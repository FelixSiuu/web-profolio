import SectionUnavailable from '@/components/section-unavailable'

type AboutMeProps = {
  response: BaseVo<About[]>
}

export default function AboutMe({ response }: AboutMeProps) {
  if (!response.isSuccess) return <SectionUnavailable>About text is temporarily unavailable.</SectionUnavailable>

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
