#!/usr/bin/env node
/**
 * Create the Stripe gift link for Vicebook.
 *
 * The donor picks the amount on a Stripe-hosted page. The site needs no
 * backend and no publishable key. The key is read from STRIPE_API_KEY and is
 * never written to the repo or printed.
 *
 * Use a restricted key with write access to Products, Prices and Payment Links.
 * Run once:
 *   STRIPE_API_KEY=... npm run stripe:link
 * Add --dry-run to print the requests without calling Stripe.
 * Add --live only with a live key, when you are ready to accept real gifts.
 */

import { createHash } from 'node:crypto'

const API_BASE = 'https://api.stripe.com/v1'
const KEY = process.env.STRIPE_API_KEY?.trim() ?? ''

function hasFlag(name) {
  return process.argv.includes(name)
}

function readFlag(name, fallback) {
  const index = process.argv.indexOf(name)
  if (index === -1) return fallback
  const value = process.argv[index + 1]
  if (!value || value.startsWith('--')) {
    throw new Error(`${name} needs a value`)
  }
  return value
}

function idempotencyKey(prefix, payload) {
  const digest = createHash('sha256').update(JSON.stringify(payload)).digest('hex').slice(0, 16)
  return `${prefix}-${digest}`
}

function encode(value, prefix, params) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => encode(item, `${prefix}[${index}]`, params))
    return
  }
  if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      encode(item, prefix ? `${prefix}[${key}]` : key, params)
    }
    return
  }
  if (value !== undefined && value !== null) {
    params.append(prefix, String(value))
  }
}

async function post(path, payload, idempotencyPrefix) {
  const params = new URLSearchParams()
  encode(payload, '', params)

  if (hasFlag('--dry-run')) {
    console.log(`POST ${API_BASE}${path}`)
    console.log(params.toString())
    console.log('')
    return { id: `dry_run${path.replace(/\W+/g, '_')}` }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'Idempotency-Key': idempotencyKey(idempotencyPrefix, payload),
    },
    body: params,
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(data?.error?.message ?? `Stripe returned HTTP ${response.status}`)
  }

  return data
}

async function main() {
  const dryRun = hasFlag('--dry-run')
  const key = KEY

  if (!dryRun && !key) {
    throw new Error('Set STRIPE_API_KEY in the environment first. Do not put the key in a file.')
  }
  if (key.startsWith('pk_')) {
    throw new Error('That is a publishable key. Use a secret or restricted key for this setup.')
  }
  if (key && !dryRun && !/^(sk|rk)/.test(key)) {
    throw new Error('The key does not look like a Stripe secret or restricted key.')
  }

  const isLive = key.startsWith('sk_live_') || key.startsWith('rk_live_')
  if (isLive && !hasFlag('--live')) {
    throw new Error('This is a live key. Add --live when you are ready to create a live link.')
  }

  const siteUrl = readFlag('--site-url', 'https://vicebook-dhcy.onrender.com').replace(/\/+$/, '')
  const currency = readFlag('--currency', 'usd').toLowerCase()
  const minimum = Number(readFlag('--min', '300'))
  const preset = Number(readFlag('--preset', '500'))

  if (!Number.isInteger(minimum) || minimum < 100) {
    throw new Error('--min must be a whole number of cents, at least 100.')
  }
  if (!Number.isInteger(preset) || preset < minimum) {
    throw new Error('--preset must be a whole number of cents, at least --min.')
  }

  const product = await post(
    '/products',
    {
      name: 'Vicebook gift',
      description: 'A voluntary gift to keep Vicebook free. No content is unlocked.',
      metadata: { vicebook: 'donation', source: 'website' },
    },
    'vicebook-donation-product',
  )

  const price = await post(
    '/prices',
    {
      currency,
      product: product.id,
      nickname: 'Vicebook gift',
      custom_unit_amount: { enabled: true, minimum, preset },
      metadata: { vicebook: 'donation' },
    },
    'vicebook-donation-price',
  )

  const link = await post(
    '/payment_links',
    {
      line_items: [{ price: price.id, quantity: 1 }],
      submit_type: 'donate',
      after_completion: {
        type: 'redirect',
        redirect: { url: `${siteUrl}/support?gift=thanks` },
      },
      custom_text: {
        submit: {
          message: 'Vicebook is a free fan guide. Your gift is voluntary and unlocks nothing.',
        },
      },
      metadata: { vicebook: 'donation' },
    },
    'vicebook-donation-link',
  )

  if (dryRun) {
    console.log('Dry run only. No Stripe objects were created.')
    return
  }

  console.log(`${isLive ? 'Live' : 'Test'} payment link created.`)
  console.log('')
  console.log(link.url)
  console.log('')
  console.log(`Product: ${product.id}`)
  console.log(`Price:   ${price.id}`)
  console.log(`Link:    ${link.id}`)
  console.log('')
  console.log('Put this line in src/data/support.ts:')
  console.log(`export const cardDonationUrl = '${link.url}'`)
}

main().catch((error) => {
  console.error(`Error: ${error.message}`)
  process.exit(1)
})
