import { useMemo, useState } from 'react'
import { C } from './copy'
import { T } from '../copy'
import { CONFIG, PRICES, som } from '../config'
import { scrollToId, useLead } from '../store'
import { PRODUCTS, SERIES, fitKey, powerLabel } from '../data/products'
import Icon from '../components/Icon'
import VoltageMonitor from '../components/VoltageMonitor'
import { Head } from '../components/Sections'

const go = (id) => (e) => { e?.preventDefault?.(); scrollToId(id) }

// Mahsulot ostidagi "tok chizig‘i": chapda sakrayotgan tarmoq (qizil zigzag, doimiy oqadi),
// o‘rtada RUTIM belgisi, o‘ngda tekis 220 V (ko‘k, ustidan yorug‘ impuls o‘tadi).
// Zigzag 150 birlik davr bilan takrorlanadi — CSS uni bir davrga suradi, shuning uchun uzluksiz ko‘rinadi.
const ZIG_PERIOD = [[0, 50], [12, 42], [22, 60], [34, 24], [44, 74], [56, 46], [66, 54], [78, 18], [90, 80], [102, 40], [114, 58], [126, 32], [138, 62], [150, 50]]
const ZIG = Array.from({ length: 4 }, (_, k) =>
  ZIG_PERIOD.map(([x, y], i) => `${k === 0 && i === 0 ? 'M' : 'L'}${x + k * 150} ${y}`).join(' ')).join(' ')

function Wave() {
  return (
    <svg className="bc-wave" viewBox="0 0 600 100" aria-hidden="true">
      <defs>
        <clipPath id="bc-wave-in"><rect x="0" y="0" width="286" height="100" /></clipPath>
        <linearGradient id="bc-wave-fade" x1="0" x2="1">
          <stop offset="0" stopColor="#ff4a4d" stopOpacity="0" />
          <stop offset=".35" stopColor="#ff4a4d" />
        </linearGradient>
      </defs>
      <g clipPath="url(#bc-wave-in)">
        <path className="bc-wave__in" d={ZIG} stroke="url(#bc-wave-fade)" />
      </g>
      <line className="bc-wave__out" x1="314" y1="50" x2="600" y2="50" />
      <line className="bc-wave__pulse" x1="314" y1="50" x2="600" y2="50" />
    </svg>
  )
}

// ─── Hero ────────────────────────────────────────────────────────────────────
// Sodda: chapda bitta xabar va bitta asosiy tugma; o‘ngda bitta mahsulot va uning ishini ko‘rsatuvchi chiziq.
// Elementlar navbat bilan paydo bo‘ladi (--d — kechikish), keyin faqat chiziq tinch harakatlanadi.
export function Hero() {
  const H = C.hero
  const d = (s) => ({ '--d': `${s}s` })

  return (
    <section className="bc-hero" id="top">
      <div className="container bc-hero__grid">
        <div className="bc-hero__copy">
          <p className="bc-eyebrow bc-rise" style={d(0)}><i aria-hidden="true" /> {H.eyebrow}</p>
          <h1 className="bc-hero__title">
            <span className="bc-rise" style={d(0.08)}>{H.title1}</span>{' '}
            <span className="accent bc-rise" style={d(0.18)}>{H.title2}</span>
          </h1>
          <p className="bc-hero__lead bc-rise" style={d(0.3)}>{H.lead}</p>

          <div className="bc-hero__cta bc-rise" id="hero-cta" style={d(0.42)}>
            <a href="#lead" className="btn btn--primary btn--lg" onClick={go('lead')}>
              {H.cta} <Icon name="arrow" size={18} />
            </a>
            <a href="#picker" className="bc-hero__pick" onClick={go('picker')}>
              {H.pick} <Icon name="arrow" size={16} />
            </a>
          </div>

          <ul className="bc-hero__meta bc-rise" style={d(0.54)}>
            {H.meta.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>

        <div className="bc-stage">
          <div className="bc-stage__glow" aria-hidden="true" />
          <div className="bc-stage__orb">
            <img src="/products/RRC95-2000VA/01.webp" alt="RUTIM RRC95-2000VA stabilizatori" width="900" height="1200" fetchPriority="high" />
          </div>
          <div className="bc-stage__wave"><Wave /></div>
          <div className="bc-stage__seal" aria-hidden="true">
            <img src="/brand/mark.png" alt="" width="30" height="30" />
          </div>
          <p className="bc-stage__label bc-stage__label--in"><small>{H.waveIn.k}</small><b>{H.waveIn.v}</b></p>
          <p className="bc-stage__label bc-stage__label--out"><small>{H.waveOut.k}</small><b>{H.waveOut.v}</b></p>
        </div>
      </div>
    </section>
  )
}

// ─── Brend lentasi ───────────────────────────────────────────────────────────
export function Ticker() {
  const row = (hidden) => (
    <ul className="bc-ticker__row" aria-hidden={hidden || undefined}>
      {C.ticker.map((t) => (
        <li key={t}><img src="/brand/mark.png" alt="" width="22" height="22" /> {t}</li>
      ))}
    </ul>
  )
  return (
    <div className="bc-ticker-wrap">
      <div className="bc-ticker">
        <div className="bc-ticker__track">{row(false)}{row(true)}</div>
      </div>
    </div>
  )
}

// ─── Muammo + jonli monitor ──────────────────────────────────────────────────
export function Problem() {
  const P = C.problem
  return (
    <section className="section bc-problem" id="why-need">
      <div className="container">
        <Head kicker={P.kicker} title={P.title} lead={P.lead} />
        <div className="bc-problem__grid">
          <div className="bc-risks">
            {P.items.map((it) => (
              <article key={it.t} className="bc-risk">
                <span className="bc-risk__icon"><Icon name={it.icon} size={24} /></span>
                <h3>{it.t}</h3>
                <p>{it.d}</p>
              </article>
            ))}
          </div>
          <div className="bc-live">
            <img className="bc-live__mark" src="/brand/mark-hd.webp" alt="" aria-hidden="true" width="913" height="900" loading="lazy" />
            <h3>{P.monitorTitle}</h3>
            <VoltageMonitor />
            <p>{P.monitorText}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Quvvat tanlagich ────────────────────────────────────────────────────────
const APPS = C.picker.appliances
const RESERVE = 1.25 // 25% zaxira (relelik stabilizator past kirishda quvvati kamayadi)
const ladder = (low) => PRODUCTS.filter((p) => p.series === (low ? 'RRC45' : 'RRC95')).sort((a, b) => a.va - b.va)
const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

function recommend(selected, low) {
  const items = APPS.filter((a) => selected.includes(a.id))
  if (!items.length) return null
  const watts = items.reduce((s, a) => s + a.w, 0)
  // Bir vaqtda faqat bitta dvigatel ishga tushadi deb olamiz — eng kattasining ishga tushish yuklamasi qo‘shiladi
  const need = Math.ceil((watts * RESERVE + Math.max(...items.map((a) => a.surge))) / 50) * 50
  const list = ladder(low)
  const top = list[list.length - 1]
  const p = list.find((x) => x.va >= need) || top
  return { items, watts, need, p, list, over: need > top.va, load: Math.min(100, Math.round((watts / p.va) * 100)) }
}

export function Picker({ onOpen }) {
  const P = C.picker
  const { requestLead } = useLead()
  const [sel, setSel] = useState([])
  const [low, setLow] = useState(false)
  const r = useMemo(() => recommend(sel, low), [sel, low])

  const toggle = (id) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const preset = (items) => setSel(items)
  const activePreset = P.presets.find((p) => p.items.length === sel.length && p.items.every((i) => sel.includes(i)))?.id

  const ask = () => requestLead({ model: r.p.model, appliances: r.items.map((a) => a.t).join(', ') + (low ? ' · past kuchlanish' : '') })

  return (
    <section className="section bc-picker" id="picker">
      <div className="container">
        <Head kicker={P.kicker} title={P.title} lead={P.lead} />
        <div className="bc-picker__box">
          <div className="bc-picker__inputs">
            <div className="bc-presets">
              <span>{P.presetsLabel}</span>
              {P.presets.map((p) => (
                <button key={p.id} type="button" className={`bc-pill ${activePreset === p.id ? 'is-on' : ''}`} onClick={() => preset(p.items)}>{p.t}</button>
              ))}
            </div>

            <div className="bc-apps" role="group" aria-label={P.title}>
              {APPS.map((a) => {
                const on = sel.includes(a.id)
                return (
                  <button key={a.id} type="button" className={`bc-app ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => toggle(a.id)}>
                    <span className="bc-app__check"><Icon name="check" size={14} strokeWidth={3} /></span>
                    <Icon name={a.icon} size={30} strokeWidth={1.6} />
                    <b>{a.t}</b>
                    <small>~{fmt(a.w)} W</small>
                  </button>
                )
              })}
            </div>

            <label className="bc-switch">
              <input type="checkbox" checked={low} onChange={(e) => setLow(e.target.checked)} />
              <span className="bc-switch__ui" aria-hidden="true" />
              <span><b>{P.low}</b><small>{P.lowHint}</small></span>
            </label>
          </div>

          <div className="bc-result" aria-live="polite">
            {!r ? (
              <div className="bc-result__empty">
                <img src="/brand/mark-hd.webp" alt="" aria-hidden="true" width="913" height="900" loading="lazy" />
                <b>{P.empty}</b>
                <p>{P.emptyText}</p>
              </div>
            ) : (
              <>
                <p className="bc-result__kicker">{P.fit}</p>
                <div className="bc-result__product">
                  <button type="button" className="bc-result__img" onClick={() => onOpen(r.p.model)} aria-label={`RUTIM ${r.p.name} — ${P.more}`}>
                    <img key={r.p.model} src={r.p.images[0].sm} alt={`RUTIM ${r.p.name}`} width="480" height="640" />
                  </button>
                  <div>
                    <span className={`tag tag--${r.p.series}`}>{r.p.series} · {T.series[r.p.series].tag}</span>
                    <h3>RUTIM <span className="nowrap">{r.p.name}</span></h3>
                    <p className="bc-result__power">{powerLabel(r.p.va)}</p>
                    <p className="bc-result__fit">{T.fit[fitKey(r.p.va)]}</p>
                  </div>
                </div>

                <div className="bc-ladder" aria-hidden="true">
                  {r.list.map((x) => (
                    <span key={x.model} className={x.model === r.p.model ? 'is-pick' : x.va < r.need ? 'is-small' : ''}>
                      {x.va >= 1000 ? `${x.va / 1000}k` : x.va}
                    </span>
                  ))}
                </div>

                <dl className="bc-result__rows">
                  <div><dt>{P.load}</dt><dd>{fmt(r.watts)} W</dd></div>
                  <div><dt>{P.need}</dt><dd>~{fmt(r.need)} VA</dd></div>
                </dl>
                <div className="bc-meter">
                  <div className="bc-meter__head"><span>{P.usage}</span><b>{r.load}%</b></div>
                  <div className="bc-meter__bar"><i style={{ width: `${r.load}%` }} /></div>
                </div>

                {r.over && <p className="bc-result__warn"><Icon name="bolt" size={16} /> {P.over}</p>}
                {low && !r.over && r.need < 5000 && <p className="bc-result__info">{P.lowNote}</p>}

                <div className="bc-result__actions">
                  <button type="button" className="btn btn--primary btn--block" onClick={ask}>
                    {P.cta} <Icon name="arrow" size={18} />
                  </button>
                  <button type="button" className="btn btn--sm bc-btn-outline" onClick={() => onOpen(r.p.model)}>{P.more}</button>
                </div>
                <p className="bc-result__note">{P.note}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Nega RUTIM ──────────────────────────────────────────────────────────────
export function Why() {
  const W = C.why
  return (
    <section className="section bc-why" id="benefits">
      <img className="bc-why__mark" src="/brand/mark-hd.webp" alt="" aria-hidden="true" width="913" height="900" loading="lazy" />
      <div className="container">
        <Head kicker={W.kicker} title={W.title} light />
        <div className="bc-why__grid">
          {W.items.map((it, i) => (
            <article key={it.t} className="bc-feat">
              <span className="bc-feat__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="bc-feat__icon"><Icon name={it.icon} size={24} /></span>
              <h3>{it.t}</h3>
              <p>{it.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Katalog ─────────────────────────────────────────────────────────────────
const FILTERS = {
  all: () => true,
  flat: (p) => p.va <= 3000,
  house: (p) => p.va >= 5000 && p.va <= 10000,
  big: (p) => p.va >= 15000,
  low: (p) => p.series === 'RRC45',
}
const RETAIL = Object.fromEntries(PRICES.map((p) => [p.model, p.retailPrice]))
const LIST = [...PRODUCTS].sort((a, b) => a.va - b.va || SERIES.indexOf(a.series) - SERIES.indexOf(b.series))

export function Products({ onOpen }) {
  const P = C.products
  const { requestLead } = useLead()
  const [f, setF] = useState('all')
  const list = LIST.filter(FILTERS[f])

  return (
    <section className="section bc-products" id="products">
      <div className="container">
        <Head kicker={P.kicker} title={P.title} lead={P.lead} />
        <div className="bc-filters" role="tablist" aria-label={P.title}>
          {P.filters.map((x) => (
            <button key={x.id} type="button" role="tab" aria-selected={f === x.id} className={`bc-pill ${f === x.id ? 'is-on' : ''}`} onClick={() => setF(x.id)}>
              {x.t} <small>{LIST.filter(FILTERS[x.id]).length}</small>
            </button>
          ))}
        </div>
        <div className="pgrid">
          {list.map((p) => (
            <article key={p.model} className="card">
              <button type="button" className="card__media" onClick={() => onOpen(p.model)} aria-label={`RUTIM ${p.name} — rasmlar va xususiyatlar`}>
                <img src={p.images[0].sm} alt={`RUTIM ${p.name}`} loading="lazy" width="480" height="640" />
                <span className="card__power">{powerLabel(p.va)}</span>
                <span className={`tag tag--${p.series} card__series`}>{p.series}</span>
              </button>
              <div className="card__body">
                <button type="button" className="card__name" onClick={() => onOpen(p.model)}>{p.name}</button>
                <span className="card__fit">{T.fit[fitKey(p.va)]}</span>
                <span className={`card__price ${RETAIL[p.model] > 0 ? 'is-set' : ''}`}>{RETAIL[p.model] > 0 ? som(RETAIL[p.model]) : P.price}</span>
                <button type="button" className="btn btn--primary btn--sm btn--block card__cta" onClick={() => requestLead({ model: p.model })}>
                  {P.cta}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Qadamlar ────────────────────────────────────────────────────────────────
const STEP_ICONS = ['doc', 'phone', 'truck']

export function Steps() {
  const S = C.steps
  return (
    <section className="section bc-steps">
      <div className="container">
        <Head kicker={S.kicker} title={S.title} />
        <ol className="bc-steps__list">
          {S.items.map((s, i) => (
            <li key={s.t}>
              <span className="bc-steps__num">{i + 1}</span>
              <span className="bc-steps__icon"><Icon name={STEP_ICONS[i]} size={22} /></span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="bc-steps__cta">
          <a href="#lead" className="btn btn--primary btn--lg" onClick={go('lead')}>{S.cta} <Icon name="arrow" size={18} /></a>
        </div>
      </div>
    </section>
  )
}

// ─── Savollar ────────────────────────────────────────────────────────────────
export function Faq() {
  const F = C.faq
  return (
    <section className="section faq bc-faq" id="faq">
      <div className="container faq__wrap">
        <Head kicker={F.kicker} title={F.title} />
        <div className="faq__list">
          {F.items.map((it) => (
            <details key={it.q} className="faq__item">
              <summary>{it.q}<Icon name="plus" size={20} /></summary>
              <p>{it.a(CONFIG)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

