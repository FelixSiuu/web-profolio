export const NAME_MAX_LENGTH = 80
export const SUBJECT_MAX_LENGTH = 120
export const MESSAGE_MIN_LENGTH = 10
export const MESSAGE_MAX_LENGTH = 2000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type ContactMessageField = 'name' | 'email' | 'subject' | 'message'

export type ContactMessageFieldErrors = Partial<Record<ContactMessageField, string>>

export type ContactMessageInput = {
  name: string
  email: string
  subject: string
  message: string
  website: string
}

export type ValidContactMessage = {
  name: string
  email: string
  message: string
  subject?: string
  website?: string
}

export type ContactMessageFormState = {
  status: 'idle' | 'success' | 'invalid' | 'rate-limited' | 'error'
  fieldErrors: ContactMessageFieldErrors
  formMessage: string
  cooldownSeconds: number | null
}

export const initialContactMessageState: ContactMessageFormState = {
  status: 'idle',
  fieldErrors: {},
  formMessage: '',
  cooldownSeconds: null
}

export const readContactMessageInput = (formData: FormData): ContactMessageInput => ({
  name: String(formData.get('name') ?? ''),
  email: String(formData.get('email') ?? ''),
  subject: String(formData.get('subject') ?? ''),
  message: String(formData.get('message') ?? ''),
  website: String(formData.get('website') ?? '')
})

export const validateContactMessage = (input: ContactMessageInput): { ok: true; value: ValidContactMessage } | { ok: false; fieldErrors: ContactMessageFieldErrors } => {
  const name = input.name.trim()
  const email = input.email.trim()
  const subject = input.subject.trim()
  const message = input.message.trim()
  const website = input.website
  const fieldErrors: ContactMessageFieldErrors = {}

  if (!name) fieldErrors.name = 'Name is required.'
  else if (name.length > NAME_MAX_LENGTH) fieldErrors.name = `Name must be ${NAME_MAX_LENGTH} characters or fewer.`

  if (!email) fieldErrors.email = 'Email is required.'
  else if (!EMAIL_PATTERN.test(email)) fieldErrors.email = 'Enter a valid email address.'

  if (subject.length > SUBJECT_MAX_LENGTH) fieldErrors.subject = `Subject must be ${SUBJECT_MAX_LENGTH} characters or fewer.`

  if (!message) fieldErrors.message = 'Message is required.'
  else if (message.length < MESSAGE_MIN_LENGTH) fieldErrors.message = `Message must be at least ${MESSAGE_MIN_LENGTH} characters.`
  else if (message.length > MESSAGE_MAX_LENGTH) fieldErrors.message = `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`

  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors }

  const value: ValidContactMessage = { name, email, message }
  if (subject) value.subject = subject
  if (website.trim()) value.website = website

  return { ok: true, value }
}
