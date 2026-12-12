import { getDictionary } from '@/i18n/dictionary'
import { resolveLocale } from '@/i18n/locale'

const dictionary = getDictionary(resolveLocale())

const workingStyleKeys = ['architectureFirst', 'performanceByDefault', 'productCollaboration'] as const

export default function WorkingStyle() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {workingStyleKeys.map((key) => {
        const item = dictionary.workingStyle[key]

        return (
          <article key={key} className="rounded-2xl border border-zinc-200/80 bg-white p-5">
            <h3 className="text-base font-semibold text-zinc-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">{item.description}</p>
          </article>
        )
      })}
    </div>
  )
}
