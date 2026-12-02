"use client"

/** Build and submit the signed PayFast form (a normal browser POST, as PayFast requires). */
export function submitPayment(payment: { action: string; fields: [string, string][] }) {
  const form = document.createElement("form")
  form.method = "POST"
  form.action = payment.action
  for (const [name, value] of payment.fields) {
    const input = document.createElement("input")
    input.type = "hidden"
    input.name = name
    input.value = value
    form.appendChild(input)
  }
  document.body.appendChild(form)
  form.submit()
}
