import { useEffect, useMemo, useRef, useState } from 'react'
import { C } from './copy'
import { T } from '../copy'
import { CONFIG, PRICES, som } from '../config'
import { scrollToId, useLead } from '../store'
import { PRODUCTS, SERIES, fitKey, powerLabel } from '../data/products'
import Icon from '../components/Icon'
import VoltageMonitor from '../components/VoltageMonitor'
import { Head } from '../components/Sections'

const go = (id) => (e) => { e?.preventDefault?.(); scrollToId(id) }

// ─── Hero: jonli qurilma ─────────────────────────────────────────────────────
// G‘oya: foydalanuvchi slayder bilan tarmoq kuchlanishini o‘zi o‘zgartiradi. Qurilma rasmidagi displey
// jonlanadi: IN — tarmoq (o‘zgaradi), OUT — doim 220 V. Sahifa ochilganda slayder bir marta o‘zi
// sekin harakatlanib ko‘rsatadi va to‘xtaydi; foydalanuvchi tegishi bilan demo o‘chadi.
const V_MIN = 100
const V_MAX = 270 // rasmdagi RRC95-2000VA kirishi: 95–270 V
const DEMO_STEPS = [220, 168, 252, 187]

const voltState = (v) => (v < 130 ? 'veryLow' : v < 200 ? 'low' : v <= 240 ? 'ok' : 'high')

function useDemoVoltage() {
  const [v, setV] = useState(DEMO_STEPS[0])
  const touched = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const dur = 1000
    const pause = 450
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
    let raf = 0
    let seg = 0
    let start = 0
    const step = (ts) => {
      if (touched.current) return
      if (!start) start = ts
      const t = (ts - start) / dur
      if (t >= 1) {
        seg += 1
        setV(DEMO_STEPS[seg])
        if (seg >= DEMO_STEPS.length - 1) return
        start = ts + pause
      } else if (t >= 0) {
        const a = DEMO_STEPS[seg]
        const b = DEMO_STEPS[seg + 1]
        setV(Math.round(a + (b - a) * ease(t)))
      }
      raf = requestAnimationFrame(step)
    }
    const timer = setTimeout(() => { raf = requestAnimationFrame(step) }, 1300)
    return () => { clearTimeout(timer); cancelAnimationFrame(raf) }
  }, [])

  const set = (x) => { touched.current = true; setV(x) }
  return [v, set]
}

const SAFE_ICONS = ['fridge', 'boiler', 'ac', 'tv']
const pct = (v) => `${((v - V_MIN) / (V_MAX - V_MIN)) * 100}%`

export function Hero() {
  const H = C.hero
  const D = H.demo
  const [v, setV] = useDemoVoltage()
  const state = voltState(v)
  const bad = state !== 'ok'
  const d = (s) => ({ '--d': `${s}s` })

  return (
    <section className="bc-hero" id="top">
      <div className="container bc-hero__grid">
        <div className="bc-hero__copy">
          <h1 className="bc-hero__title">
            <span className="bc-rise" style={d(0)}>{H.title1}</span>{' '}
            <span className="accent bc-rise" style={d(0.1)}>{H.title2}</span>
          </h1>
          <p className="bc-hero__lead bc-rise" style={d(0.22)}>{H.lead}</p>

          <div className="bc-hero__cta bc-rise" id="hero-cta" style={d(0.34)}>
            <a href="#lead" className="btn btn--primary btn--lg" onClick={go('lead')}>
              {H.cta} <Icon name="arrow" size={18} />
            </a>
            <a href="#picker" className="bc-hero__pick" onClick={go('picker')}>
              {H.pick} <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>

        {/* Bitta yaxlit karta: tepada qurilma (displeyi jonli), pastda slayder. Hech narsa ustma-ust tushmaydi. */}
        <div className="bc-demo">
          <div className="bc-device-frame">
            <div className="bc-device">
              <div className="bc-device__view">
                <div className="bc-device__photo">
                  <img src="/products/RRC95-2000VA/01.webp" alt="RUTIM RRC95-2000VA stabilizatori" width="900" height="1200" fetchPriority="high" />
                  <div className="bc-screen" aria-hidden="true">
                    <p className={`bc-screen__in ${bad ? 'is-bad' : ''}`}><small>IN</small><b>{v}</b><i>V</i></p>
                    <p className="bc-screen__out"><small>OUT</small><b>220</b><i>V</i></p>
                  </div>
                </div>
              </div>

              <div className="bc-ctrl">
                <p className="bc-ctrl__title"><Icon name="bolt" size={16} /> {D.title}</p>
                <div className="bc-ctrl__head">
                  <label htmlFor="bc-volt">{D.label}</label>
                  <b className={bad ? 'is-bad' : ''}>{v} V</b>
                </div>
                <input id="bc-volt" className="bc-range" type="range" min={V_MIN} max={V_MAX} step="1" value={v}
                  onChange={(e) => setV(Number(e.target.value))} aria-valuetext={`${v} volt`} />
                <div className="bc-ctrl__scale" aria-hidden="true">
                  <span style={{ left: 0 }}>{V_MIN} V</span>
                  <span style={{ left: pct(220) }}>220 V</span>
                  <span style={{ right: 0 }}>{V_MAX} V</span>
                </div>
                <p className="bc-ctrl__status"><Icon name="check" size={16} strokeWidth={2.6} /> {D.status[state]}</p>
                <div className="bc-ctrl__safe">
                  <ul aria-hidden="true">
                    {SAFE_ICONS.map((ic) => <li key={ic}><Icon name={ic} size={16} /></li>)}
                  </ul>
                  <span>{D.safe}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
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
      <div className="container">
        <Head kicker={W.kicker} title={W.title} light />
        <div className="bc-why__grid">
          {W.items.map((it) => (
            <article key={it.t} className="bc-feat">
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

