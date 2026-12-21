export const CONTACT_EMAIL = 'hello@aurelia-estates.com'

export type ContactPayload = {
  name: string
  email: string
  interest: string
  message: string
}

export type ContactSendResult = 'sent' | 'mailto'

export function buildContactMailto(payload: ContactPayload): string {
  const subject = `Aurelia Estates — ${payload.interest} (${payload.name})`
  const body = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Interested in: ${payload.interest}`,
    '',
    payload.message,
  ].join('\n')

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function openMailClient(href: string): void {
  const link = document.createElement('a')
  link.href = href
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

/**
 * Sends through a configured endpoint when present. Without one, a static site
 * cannot deliver email directly, so we open the visitor's email client with
 * the message already written.
 */
export async function sendContact(payload: ContactPayload, mailto: string): Promise<ContactSendResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()

  if (!endpoint) {
    openMailClient(mailto)
    return 'mailto'
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      _replyto: payload.email,
    }),
  })

  if (!response.ok) {
    throw new Error(`Contact endpoint returned ${response.status}`)
  }

  return 'sent'
}
