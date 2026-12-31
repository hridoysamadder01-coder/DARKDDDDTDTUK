import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Engine } from '../../types'
import { engines } from '../../data/engines'
import { config, zh } from '../../config'
import { pushFeed } from '../../lib/feed'
import { hex } from '../../lib/random'
import Hud from './Hud'
import LiveFeed from './LiveFeed'
import EngineCard from './EngineCard'
import DetailModal from './DetailModal'
import GlitchText from '../ui/GlitchText'

interface Props {
  onInitiate: (e: Engine) => void
}

const short = (e: Engine) => e.name.split('//')[0].trim()

// A fixed, illustrative demo deadline; never creates a real order or charge.
const DSE_DEADLINE = Date.parse('2026-12-23T23:59:00+06:00')
function dseTime(now: number) {
  const seconds = Math.max(0, Math.ceil((DSE_DEADLINE - now) / 1000))
  const format = (n: number) => String(n).padStart(2, '0')
  return seconds === 0 ? 'DEMO WINDOW CLOSED' : [
    Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60,
  ].map(format).join(':')
}

// Fixed offer-preview deadline; no order or payment is created.
const ULTRA_DEADLINE = Date.parse('2026-12-31T18:33:08.820Z')
function ultraTime(now: number) {
  const seconds = Math.max(0, Math.ceil((ULTRA_DEADLINE - now) / 1000))
  const format = (n: number) => String(n).padStart(2, '0')
  return seconds === 0 ? 'WINDOW CLOSED' : [
    Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60,
  ].map(format).join(':')
}

function DsePreview({ onClose, now }: { onClose: () => void; now: number }) {
  const [step, setStep] = useState<0 | 1 | 2>(0)
  useEffect(() => {
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [onClose])
  return (
    <motion.div className="modal-backdrop" onClick={onClose}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="modal framed" onClick={e => e.stopPropagation()}
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 14 }} role="dialog" aria-modal="true" aria-label="DSE tick data demo preview">
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <div className="m-sub">DSE // MARKET DATA PREVIEW · DEMO ONLY</div>
        <GlitchText as="h3" text={['DSE // 5 YEARS TICK DATA', 'ACCESS PREVIEW', 'DEMO COMPLETE'][step]} intensity={0.12} />
        <div className="meta mt8">
          <span className="chip amber">STEP {step + 1} OF 3</span>
          <span className="chip">DHAKA TIME · UTC+06</span>
        </div>
        <div className="spec-grid" style={{ marginTop: 16 }}>
          <div className="cell"><div className="k">MARKET</div><div className="v">DHAKA STOCK EXCHANGE</div></div>
          <div className="cell"><div className="k">COVERAGE REQUEST</div><div className="v">5 YEARS · TICK DATA</div></div>
          <div className="cell"><div className="k">DEMO LIST PRICE</div><div className="v"><del>$499 USD</del></div></div>
          <div className="cell"><div className="k">DEMO DISCOUNT PRICE</div><div className="v">$320 USD · SAVE $179</div></div>
          <div className="cell"><div className="k">DEMO WINDOW · DEC 23, 11:59 PM DHAKA</div><div className="v" aria-live="off">{dseTime(now)}</div></div>
          <div className="cell"><div className="k">TRANSACTION</div><div className="v">NO PAYMENT · NO ORDER</div></div>
        </div>
        <p className="m-desc">{[
          'Explore the intended quote for historical tick data, research and backtesting. Actual coverage, availability and data licensing must be confirmed.',
          'Preview the access workflow. This screen is illustrative: there is no reservation, payment, download or confirmed dataset.',
          'The walkthrough is complete. No order was created, no payment was taken, and no data was delivered.',
        ][step]}</p>
        <div className="m-actions">
          <button className="btn ghost" onClick={step === 0 || step === 2 ? onClose : () => setStep(0)}>
            {step === 1 ? '◂ BACK' : '◂ RETURN TO DIRECTORY'}
          </button>
          {step < 2 && <button className="btn primary" onClick={() => setStep(step === 0 ? 1 : 2)}>
            {step === 0 ? 'PREVIEW ACCESS ▸' : 'COMPLETE DEMO ▸'}
          </button>}
        </div>
      </motion.div>
    </motion.div>
  )
}


export default function Terminal({ onInitiate }: Props) {
  const [detail, setDetail] = useState<Engine | null>(null)
  const [dseOpen, setDseOpen] = useState(false)
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const target = engines.find((e) => e.isTarget)!
  const others = engines.filter((e) => !e.isTarget)

  // Every open prints intercept traffic — click → text.
  const openDetail = (e: Engine) => {
    pushFeed(`» query ${short(e)}`, 'in')
    pushFeed(`» pull manifest 0x${hex(6)}`, 'dim')
    pushFeed(`» decrypt package :: ok`, 'ok')
    setDetail(e)
  }

  return (
    <motion.div
      className="shell"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="section-label" style={{ marginTop: 0 }}>ULTRA SELL // DSE RESEARCH PACKAGE</div>
      <div className="grid">
        <div className="card" style={{ gridColumn: '1 / -1', borderColor: 'var(--amber)', cursor: 'default' }}>
          <div className="cname" style={{ color: 'var(--amber)', fontSize: 'clamp(18px, 4vw, 28px)' }}>ULTRA SELL // HS STOCK OS</div>
          <div className="meta">
            <span className="chip">DSE HISTORICAL DATA</span>
            <span className="chip">LIVE UPDATE PATCH</span>
            <span className="chip amber">50 STUDIES · TARGET SCOPE</span>
          </div>
          <div className="desc">Research software quote preview: historical daily archive (coverage varies), 36 available studies, proposed expansion to 50, and date-qualified market snapshot updates. Data access and licensing subject to confirmation.</div>
          <div className="foot" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
            <div>
              <span style={{ display: 'block', fontSize: 12, opacity: 0.8 }}>REFERENCE QUOTE</span>
              <span className="price-tag"><del style={{ fontSize: 18, opacity: 0.7, marginRight: 12 }}>$1,400</del><strong style={{ fontSize: 'clamp(32px, 5vw, 52px)', color: 'var(--amber)' }}>$930</strong><em>USD</em></span>
              <div className="meta"><span className="chip amber">PROPOSED DISCOUNT $470 · 33.6%</span></div>
            </div>
            <div style={{ textAlign: 'right', marginLeft: 'auto' }}>
              <div style={{ fontSize: 12, opacity: 0.8 }}>QUOTE WINDOW · DHAKA TIME</div>
              <div className="price-tag" style={{ fontSize: 'clamp(20px, 4vw, 30px)', color: 'var(--amber)' }} aria-live="off">{ultraTime(now)}</div>
            </div>
          </div>
          <div className="desc" style={{ marginTop: 10, marginBottom: 0, fontSize: 12 }}>Illustrative quote only · no payment or order. Third-party data rights not included.</div>
        </div>
      </div>

      <Hud />

      <div className="masthead">
        <GlitchText as="h1" text="CORE ENGINE ACCESS TERMINAL" intensity={0.08} />
        <div className="sub">PRIVATE SOFTWARE DISTRIBUTION NODE</div>
        <div className="ticker">
          <span>CH <b>7X-PROTOCOL</b></span>
          <span>LNK <b>OMEGA-4</b></span>
          <span>GATE <b>EU-GATE-9</b></span>
          <span>VLT <b>VAULT-11</b></span>
          {config.bilingualLabels && <span className="zh" style={{ color: 'var(--amber)' }}>{zh.connected}</span>}
        </div>
      </div>

      <LiveFeed />

      <div className="section-label">FEATURED // PRIMARY TARGET BUILD</div>
      <div className="grid">
        <EngineCard key={target.id} engine={target} onOpen={openDetail} />
      </div>

      <div className="section-label">MARKET DATA // HISTORICAL TICK DATA</div>
      <div className="grid">
        <div className="card" role="button" tabIndex={0} onClick={() => setDseOpen(true)}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setDseOpen(true) } }}
          aria-label="DSE 5 Years Tick Data — open demo preview">
          <span className="idx">#16</span>
          <div className="cname">DSE // 5 YEARS TICK DATA</div>
          <div className="meta">
            <span className="chip">DHAKA STOCK EXCHANGE</span>
            <span className="chip">5 YEARS</span>
            <span className="chip amber">DEMO OFFER · COVERAGE PENDING</span>
          </div>
          <div className="desc">Historical tick data for quantitative research and backtesting. Exact coverage and availability must be confirmed.</div>
          <div className="foot">
            <span className="price-tag"><del style={{ fontSize: 13, opacity: 0.65, marginRight: 8 }}>$499</del>$320<em>USD</em></span>
            <span className="view">VIEW ACCESS ▸</span>
          </div>
          <div className="meta" style={{ marginTop: 10 }}><span className="chip amber">DEMO ENDS 11:59 PM DHAKA · {dseTime(now)}</span></div>
        </div>
      </div>

      <div className="section-label">ENGINE // BUILD MARKETPLACE · {engines.length} BUILDS INDEXED</div>
      <div className="grid">
        {others.map((e) => (
          <EngineCard key={e.id} engine={e} onOpen={openDetail} />
        ))}
      </div>

      <div className="section-label">END OF DIRECTORY // SECURE INDEX</div>

      <AnimatePresence>
        {dseOpen && <DsePreview key="dse-preview" onClose={() => setDseOpen(false)} now={now} />}
        {detail && (
          <DetailModal
            engine={detail}
            onClose={() => setDetail(null)}
            onInitiate={(e) => {
              pushFeed(`» INITIATE ACCESS CHAIN :: ${short(e)}`, 'in')
              pushFeed(`» requesting private node 0x${hex(6)}`, 'warn')
              setDetail(null)
              onInitiate(e)
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
