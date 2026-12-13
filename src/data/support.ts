export type DonationCoin = {
  id: 'btc' | 'eth' | 'sol'
  name: string
  symbol: string
  glyph: string
  network: string
  address: string
  tip: string
}

/**
 * Crypto gift addresses.
 * Send only the coin shown on the card, on the network shown.
 */
export const cryptoDonations: DonationCoin[] = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    glyph: '₿',
    network: 'Bitcoin network',
    address: 'bc1qq82x4lz4rpf52hgkrfn47xh8jmempz3ssz26gd',
    tip: 'Native SegWit. Lowest fee.',
  },
  {
    id: 'eth',
    name: 'Ether',
    symbol: 'ETH',
    glyph: 'Ξ',
    network: 'Ethereum network',
    address: '0x5aFb89DB53012747cd75730df22b3a625B402745',
    tip: 'Ethereum mainnet only.',
  },
  {
    id: 'sol',
    name: 'Solana',
    symbol: 'SOL',
    glyph: '◎',
    network: 'Solana network',
    address: 'CBh5oQjzNZPR4e3F8UnfmFUCYhLy2qKMfWqwsnNzAsjh',
    tip: 'Low fee. Fast to send.',
  },
]

/**
 * Card gifts through Stripe.
 *
 * Fast path: run `npm run stripe:link` with STRIPE_API_KEY set.
 * Use a restricted key with write access to Products, Prices and Payment Links.
 * The script makes a link where the donor picks the amount. Keep the key out
 * of this file and out of the repo.
 *
 * Or do it by hand:
 * 1. Open https://dashboard.stripe.com/payment-links/create
 * 2. Pick "Customers choose what to pay" and set a minimum, for example 3 USD.
 * 3. Create the link and copy it. It looks like https://buy.stripe.com/xxxxxxxx
 *    or https://donate.stripe.com/xxxxxxxx
 * 4. Paste it between the quotes below, then build and push.
 *    Keep the https:// part. The button stays hidden without it.
 *    A test link (it contains /test_) also stays hidden.
 *
 * Leave it empty to keep the card button hidden.
 */
export const cardDonationUrl = ''

/**
 * True only for a live Stripe link. Test links contain /test_ and must never
 * reach donors.
 */
export function isCardGiftOpen(url = cardDonationUrl) {
  const value = url.trim()
  return value.startsWith('https://') && !value.includes('/test_')
}
