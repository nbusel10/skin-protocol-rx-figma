export interface SpaPartnershipPayload {
  name: string
  business: string
  email: string
  city: string
  website?: string
  practice: string
  services: string | string[]
  license: string
  retail: string
  rooms: string
  years: string
  treatmentUse: string
  retailDisplay: string
  volume: string
  agreed: boolean
}

const ENDPOINT = import.meta.env.VITE_SPA_PARTNERSHIP_ENDPOINT as string | undefined

function stubSubmit(payload: SpaPartnershipPayload): Promise<void> {
  return new Promise(resolve => {
    setTimeout(() => {
      console.info(
        "[Spa Partnership] Stub submit — set VITE_SPA_PARTNERSHIP_ENDPOINT to send for real",
        { to: "skinprotocolrx@gmail.com", subject: `Attn: Christina — Spa partnership: ${payload.business}`, payload },
      )
      resolve()
    }, 800)
  })
}

async function readApiError(res: Response): Promise<string> {
  const text = await res.text().catch(() => "")
  try {
    const json = JSON.parse(text) as { error?: string }
    if (json?.error) return json.error
  } catch {
    /* not JSON */
  }
  return text || "Could not send your application. Please try again."
}

export async function submitSpaPartnership(payload: SpaPartnershipPayload): Promise<void> {
  if (!ENDPOINT) {
    return stubSubmit(payload)
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error(await readApiError(res))
  }
}
