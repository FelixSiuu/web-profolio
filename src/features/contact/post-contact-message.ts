import { unstable_rethrow } from 'next/navigation'
import { publicUsername } from '@/services/myInfo.service'
import type { ValidContactMessage } from '@/features/contact/contact-message'

const REQUEST_TIMEOUT_MS = 30_000

export type ContactMessagePostResult = { kind: 'success' } | { kind: 'rate-limited'; cooldownSeconds: number | null } | { kind: 'invalid' } | { kind: 'unavailable' }

type MessageResponseBody = {
  isSuccess?: boolean
  code?: string
  data?: { cd?: unknown } | null
}

const resolveApiOrigin = (): string | null => {
  const configured = process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL
  if (!configured) return null
  return configured.replace(/\/+$/, '')
}

const readCooldownSeconds = (data: MessageResponseBody['data']): number | null => {
  if (!data || typeof data !== 'object') return null
  return typeof data.cd === 'number' && Number.isFinite(data.cd) && data.cd >= 0 ? Math.ceil(data.cd) : null
}

const readBody = async (response: Response): Promise<MessageResponseBody | null> => {
  try {
    return (await response.json()) as MessageResponseBody
  } catch (error) {
    unstable_rethrow(error)
    return null
  }
}

export async function postContactMessage(message: ValidContactMessage, userAgent: string): Promise<ContactMessagePostResult> {
  const origin = resolveApiOrigin()
  if (!origin) return { kind: 'unavailable' }

  const url = `${origin}/api/v1/public/${encodeURIComponent(publicUsername)}/messages`

  let response: Response
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': userAgent
      },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: 'no-store'
    })
  } catch (error) {
    unstable_rethrow(error)
    return { kind: 'unavailable' }
  }

  if (response.status === 500) {
    console.error(`Public message POST returned HTTP 500 for ${url}`)
  }

  const body = await readBody(response)
  const cooldownSeconds = readCooldownSeconds(body?.data)

  if (response.status === 429 || body?.code === 'RATE_LIMITED') {
    return { kind: 'rate-limited', cooldownSeconds }
  }

  if (response.ok && body?.isSuccess === true) return { kind: 'success' }

  if (response.status === 400 || body?.code === 'VALIDATION_FAILED') return { kind: 'invalid' }

  return { kind: 'unavailable' }
}
