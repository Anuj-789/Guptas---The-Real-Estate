const URL = import.meta.env.VITE_MYMAIL_URL
const KEY = import.meta.env.VITE_MYMAIL_KEY
const TO = import.meta.env.VITE_MYMAIL_TO

export async function sendEnquiry({ name, phone, email, message, property }) {
  const res = await fetch(URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': KEY,
    },
    body: JSON.stringify({
      to: TO,
      data: {
        name,
        phone,
        email,
        message: property ? `[Property: ${property}]\n${message}` : message,
      },
    }),
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Request failed (${res.status}) ${text}`)
  }
  return res.json().catch(() => ({}))
}