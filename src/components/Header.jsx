import { useEffect, useState } from 'react'
import { T } from '../copy'
import { scrollToId } from '../store'

const LINKS = ['about', 'calc', 'products', 'faq'].map((id) => ({ id, label: T.nav[id] }))

// B2B (do‘konlar) sarlavhasi standart. B2C sahifa o‘z havolalari, tugmasi va qorong‘i varianti bilan chaqiradi.
// aside — CTA oldidan qo‘shimcha element (masalan, boshqa sahifaga havola).
export default function Header({ links = LINKS, cta = T.nav.cta, dark = false, aside = null }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const go = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <header className={`header ${dark ? 'header--dark' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__row">
        <a href="#top" className="header__logo" onClick={go('top')} aria-label="RUTIM electric">
          <img src={dark ? '/brand/logo-light.png' : '/brand/logo-dark.png'} alt="RUTIM electric" width="140" height="38" />
        </a>

        <nav className="header__nav" aria-label="Asosiy">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={go(id)}>{label}</a>
          ))}
        </nav>

        <div className="header__actions">
          {aside}
          <a href="#lead" className="btn btn--primary btn--sm header__cta" onClick={go('lead')}>{cta}</a>
        </div>
      </div>
    </header>
  )
}
