import { useEffect, useRef, useState } from 'react'
import { cardDonationUrl, cryptoDonations, type DonationCoin } from '../data/support'
import { notify } from '../lib/toast'
import { copyText } from '../lib/clipboard'
import {
  AlertIcon,
  ArrowUpRightIcon,
  CheckIcon,
  HeartIcon,
  SparkIcon,
  UsersIcon,
} from '../components/Icons'

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const copy = async () => {
    const ok = await copyText(value)
    if (!ok) {
      notify('Copy failed. Select the address and copy it by hand.')
      return
    }
    setCopied(true)
    notify(`${label} copied`)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <button
      type="button"
      className={`copy-btn${copied ? ' is-copied' : ''}`}
      onClick={copy}
      aria-label={`Copy the ${label.toLowerCase()} address`}
    >
      {copied ? <CheckIcon /> : null}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function CoinCard({ coin }: { coin: DonationCoin }) {
  return (
    <li className={`coin-card coin-${coin.id}`}>
      <div className="coin-head">
        <span className="coin-glyph" aria-hidden="true">
          {coin.glyph}
        </span>
        <div>
          <strong className="coin-name">{coin.name}</strong>
          <span className="coin-net">{coin.network}</span>
        </div>
        <span className="chip">{coin.symbol}</span>
      </div>
      <code className="coin-addr">{coin.address}</code>
      <div className="coin-foot">
        <span className="coin-tip">{coin.tip}</span>
        <CopyButton value={coin.address} label={coin.name} />
      </div>
    </li>
  )
}

export function Support() {
  const cardReady = cardDonationUrl.trim().startsWith('https://')

  return (
    <main className="page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Support · no ads, no paywall</span>
          <h1 className="page-title">Keep Vicebook free</h1>
          <p className="page-sub">
            Every mission page, collectible and 100% line is free for everyone. A gift pays for the
            servers and the time it takes to keep the guide correct.
          </p>
        </div>
      </header>

      <section className="support-lead" aria-label="Ways to give">
        <div className="card pad support-card">
          <span className="eyebrow is-plain">Fastest with a card</span>
          <h2>Card, Apple Pay or Google Pay</h2>
          {cardReady ? (
            <>
              <p>
                Pick any amount. Stripe runs the payment and sends you a receipt. You do not need
                an account on this site.
              </p>
              <div className="support-card-cta">
                <a
                  className="btn btn-primary"
                  href={cardDonationUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Donate with a card <ArrowUpRightIcon />
                </a>
              </div>
            </>
          ) : (
            <p className="support-soon">
              Card gifts are not open yet. The crypto options below work now.
            </p>
          )}
        </div>

        <div className="card pad support-promise">
          <span className="eyebrow is-plain">What stays free</span>
          <h2>No gift changes your access</h2>
          <ul>
            <li>
              <CheckIcon /> All 91 mission guides, before and after a gift.
            </li>
            <li>
              <CheckIcon /> The collectible tracker and the 100% checklist.
            </li>
            <li>
              <CheckIcon /> No ads, no sponsor slots, no locked pages.
            </li>
            <li>
              <CheckIcon /> No account. Progress stays in your browser.
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="crypto-title">
        <div className="section-head">
          <h2 className="section-title" id="crypto-title">
            Crypto
          </h2>
          <span className="chip chip-teal">No account needed</span>
        </div>

        <ul className="coin-grid">
          {cryptoDonations.map((coin) => (
            <CoinCard key={coin.id} coin={coin} />
          ))}
        </ul>

        <div className="callout" style={{ marginTop: 12 }}>
          <AlertIcon />
          <div>
            <strong>Check the coin and the network before you send.</strong>
            Send BTC to the Bitcoin address, ETH to the Ethereum address and SOL to the Solana
            address. A gift to the wrong address cannot be returned. Crypto gifts cannot be
            refunded.
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="costs-title">
        <div className="section-head">
          <h2 className="section-title" id="costs-title">
            What a gift pays for
          </h2>
          <HeartIcon width={16} height={16} style={{ color: 'var(--pink)' }} />
        </div>
        <div className="support-costs">
          <div className="cost-row">
            <SparkIcon />
            <div>
              <strong>Servers and domain</strong>
              <span>
                The site runs on Render. The domain name renews each year. A gift pays for both.
              </span>
            </div>
          </div>
          <div className="cost-row">
            <HeartIcon />
            <div>
              <strong>Art and tools</strong>
              <span>
                The hero image, the icons and the fonts are original work. Paid tools make them
                faster to update.
              </span>
            </div>
          </div>
          <div className="cost-row">
            <UsersIcon />
            <div>
              <strong>Time for updates</strong>
              <span>
                Each patch moves missions, collectibles or 100% targets. Every change needs a check
                on all 91 mission pages.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="section-head">
          <h2 className="section-title" id="faq-title">
            Questions
          </h2>
        </div>
        <dl className="support-faq">
          <div>
            <dt>Does a gift unlock anything?</dt>
            <dd>No. The site is the same for everyone. A gift is a thank you, not a purchase.</dd>
          </div>
          <div>
            <dt>Do I need an account?</dt>
            <dd>
              No. A card gift needs a card and an email for the receipt. Crypto needs no account at
              all.
            </dd>
          </div>
          <div>
            <dt>Can I get the money back?</dt>
            <dd>
              Ask me and I can send a card gift back. A crypto gift cannot be reversed, so send
              only what you are happy to give.
            </dd>
          </div>
          <div>
            <dt>Is Vicebook a charity?</dt>
            <dd>
              No. It is a personal fan project. A gift is not tax deductible, and it does not buy
              any right to the guide.
            </dd>
          </div>
        </dl>
      </section>

      <footer className="foot-note">
        <p>
          Vicebook is an unofficial fan project. Not affiliated with Rockstar Games. Gifts are
          voluntary and buy no content.
        </p>
        <p>Card gifts are handled by Stripe. Crypto gifts go straight to the wallet shown.</p>
      </footer>
    </main>
  )
}
