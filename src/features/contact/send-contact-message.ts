'use server'

import { headers } from 'next/headers'
import { unstable_rethrow } from 'next/navigation'
import { initialContactMessageState, readContactMessageInput, validateContactMessage, type ContactMessageFormState } from '@/features/contact/contact-message'
import { postContactMessage } from '@/features/contact/post-contact-message'
import { en } from '@/i18n/en'

const unavailableState = (): ContactMessageFormState => ({
  ...initialContactMessageState,
  status: 'error',
  formMessage: en.contactForm.sendFailed
})

export async function sendContactMessage(_previous: ContactMessageFormState, formData: FormData): Promise<ContactMessageFormState> {
  const validation = validateContactMessage(readContactMessageInput(formData))
  if (!validation.ok) {
    return {
      ...initialContactMessageState,
      status: 'invalid',
      fieldErrors: validation.fieldErrors
    }
  }

  try {
    const headerList = await headers()
    const userAgent = headerList.get('user-agent') ?? 'web-profolio'
    const result = await postContactMessage(validation.value, userAgent)

    if (result.kind === 'success') {
      return {
        ...initialContactMessageState,
        status: 'success',
        formMessage: en.contactForm.sendSuccess
      }
    }

    if (result.kind === 'rate-limited') {
      const seconds = result.cooldownSeconds
      return {
        ...initialContactMessageState,
        status: 'rate-limited',
        cooldownSeconds: seconds,
        formMessage: seconds === null ? en.contactForm.rateLimited : en.contactForm.rateLimitedSeconds(seconds)
      }
    }

    if (result.kind === 'invalid') {
      return {
        ...initialContactMessageState,
        status: 'invalid',
        formMessage: en.contactForm.checkForm
      }
    }

    return unavailableState()
  } catch (error) {
    unstable_rethrow(error)
    return unavailableState()
  }
}
