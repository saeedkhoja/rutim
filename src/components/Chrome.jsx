import { useEffect, useState } from 'react'
import { T } from '../copy'
import { scrollToId } from '../store'
import { CONFIG, phoneHref } from '../config'
import Icon from './Icon'

// Mobil ekranda pastda doimiy "Diler narxlarini olish" tugmasi.
// Hero’dagi tugma yoki ariza formasi ekranda bo‘lganda yashirinadi.
export function MobileBar({ label = T.nav.cta, watch = ['hero-cta', 'lead'] }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const els = watch.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length || !('IntersectionObserver' in window)) { setShow(true); return }
    const seen = new Map()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting))
      setShow(![...seen.values()].some(Boolean))
    })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`mobile-bar ${show ? 'is-visible' : ''}`}>
      <button type="button" className="btn btn--primary btn--block" onClick={() => scrollToId('lead')}>
        {label} <Icon name="arrow" size={18} />
      </button>
    </div>
  )
}

// about — logotip ostidagi matn; other — boshqa sahifaga havola { href, label } (B2B ↔ B2C)
export function Footer({ about = T.footer.about, other = { href: '/b2c', label: T.footer.other } }) {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div>
          <img src="/brand/logo-light.png" alt="RUTIM electric" width="150" height="41" loading="lazy" />
          <p>{about}</p>
          {other && <a className="footer__other" href={other.href}>{other.label} <Icon name="arrow" size={16} /></a>}
        </div>
        <ul>
          {CONFIG.phone && <li><a href={phoneHref()}><Icon name="phone" size={16} /> {CONFIG.phone}</a></li>}
          {CONFIG.telegramLink && (
            <li><a href={CONFIG.telegramLink} target="_blank" rel="noopener noreferrer"><Icon name="telegram" size={16} /> Telegram</a></li>
          )}
          <li>{CONFIG.company}</li>
          <li>{T.footer.inn}: {CONFIG.inn}</li>
        </ul>
      </div>
      <div className="container">
        <div className="footer__bottom">© {new Date().getFullYear()} RUTIM electric. {T.footer.rights}</div>
      </div>
    </footer>
  )
}
