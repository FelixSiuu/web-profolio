import { Suspense, type ReactNode } from 'react'
import { ContactLinksFallback } from '@/components/api-fallbacks'
import SectionUnavailable from '@/components/section-unavailable'
import { contactService } from '@/services/myInfo.service'

type SiteFooterProps = {
  messageForm?: ReactNode
}

async function ContactLinks() {
  const response = await contactService.getContact()

  if (!response.isSuccess) {
    return <SectionUnavailable className="mt-5 text-zinc-100/90">Contact details are temporarily unavailable.</SectionUnavailable>
  }

  const contact = response.data
  const showEmail = Boolean(contact.email)
  const showLinkedin = Boolean(contact.socialLinks?.linkedin)
  const showGithub = Boolean(contact.socialLinks?.github)

  if (!showEmail && !showLinkedin && !showGithub) return null

  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {showEmail && (
        <a href={`mailto:${contact.email}`} className="rounded-full border border-white/60 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10">
          {contact.email}
        </a>
      )}
      {showLinkedin && (
        <a href={contact.socialLinks?.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/60 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10">
          LinkedIn
        </a>
      )}
      {showGithub && (
        <a href={contact.socialLinks?.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/60 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10">
          GitHub
        </a>
      )}
    </div>
  )
}

export default function SiteFooter({ messageForm }: SiteFooterProps) {
  return (
    <footer id="contact" className="px-4 pb-12 md:pb-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="rounded-3xl border border-zinc-900/10 bg-linear-to-r from-zinc-900 to-zinc-700 px-6 py-8 text-white sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-300">Let&apos;s Build</p>
          <h3 className="mt-2 text-2xl font-semibold">Open to Frontend and Product-Focused Collaboration</h3>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-100/90">If you are building user-facing products and need a frontend engineer who cares about both code quality and experience details, feel free to reach out.</p>

          <div data-slot="contact-message">{messageForm}</div>

          <Suspense fallback={<ContactLinksFallback />}>
            <ContactLinks />
          </Suspense>
        </div>
      </div>
    </footer>
  )
}
