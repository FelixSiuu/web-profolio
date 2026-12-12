import type { Metadata } from 'next'
import { Geist, Geist_Mono, Noto_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'
import ContactMessageForm from '@/components/contactMessageForm'
import SiteFooter from '@/components/siteFooter'
import { getDictionary } from '@/i18n/dictionary'
import { resolveLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

const playfairDisplayHeading = Playfair_Display({ subsets: ['latin'], variable: '--font-heading' })

const notoSans = Noto_Sans({ subsets: ['latin'], variable: '--font-sans' })

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

const locale = resolveLocale()
const dictionary = getDictionary(locale)

export const metadata: Metadata = {
  title: dictionary.metadata.siteTitle,
  description: dictionary.metadata.siteDescription
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={locale} className={cn('h-full', 'antialiased', geistSans.variable, geistMono.variable, 'font-sans', notoSans.variable, playfairDisplayHeading.variable)}>
      <body className="flex min-h-full flex-col">
        <div className="portfolio-page-bg flex min-h-full flex-1 flex-col">
          {children}
          <SiteFooter messageForm={<ContactMessageForm />} />
        </div>
      </body>
    </html>
  )
}
