'use server'

import { headers } from 'next/headers'
import { unstable_rethrow } from 'next/navigation'
import { initialContactMessageState, readContactMessageInput, validateContactMessage, type ContactMessageFormState } from '@/features/contact/contact-message'
import { postContactMessage } from '@/features/contact/post-contact-message'

const unavailableState = (): ContactMessageFormState => ({
  ...initialContactMessageState,
  status: 'error',
  formMessage: 'The message could not be sent. Please try again.'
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
        formMessage: 'Thanks, your message was sent.'
      }
    }

    if (result.kind === 'rate-limited') {
      const seconds = result.cooldownSeconds
      return {
        ...initialContactMessageState,
        status: 'rate-limited',
        cooldownSeconds: seconds,
        formMessage: seconds === null ? 'Please wait before sending another message.' : `Please wait ${seconds} seconds before sending another message.`
      }
    }

    if (result.kind === 'invalid') {
      return {
        ...initialContactMessageState,
        status: 'invalid',
        formMessage: 'Please check the form and try again.'
      }
    }

    return unavailableState()
  } catch (error) {
    unstable_rethrow(error)
    return unavailableState()
  }
}
