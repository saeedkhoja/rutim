import { useState } from 'react'
import Header from '../components/Header'
import ProductModal from '../components/ProductModal'
import LeadForm from '../components/LeadForm'
import { Footer, MobileBar } from '../components/Chrome'
import { C } from './copy'
import { Faq, Hero, Picker, Problem, Products, Steps, Ticker, Why } from './Sections'

const LINKS = ['picker', 'products', 'faq'].map((id) => ({ id, label: C.nav[id] }))

// B2C sahifa (/b2c): uy uchun, donalab xaridorlar. Maqsad — ariza (#lead).
export default function App() {
  const [active, setActive] = useState(null)

  return (
    <>
      <Header dark links={LINKS} cta={C.nav.cta}
        aside={<a className="header__switch" href="/b2b"><span>{C.nav.b2b}</span></a>} />
      <main>
        <Hero />
        <Ticker />
        <Problem />
        <Picker onOpen={setActive} />
        <Why />
        <Products onOpen={setActive} />
        <Steps />
        <Faq />
        <LeadForm L={C.lead} segment="b2c" className="lead--b2c" />
      </main>
      <Footer about={C.footer.about} other={{ href: '/b2b', label: C.footer.b2b }} />
      <MobileBar label={C.nav.cta} />
      {active && (
        <ProductModal key={active} model={active} onClose={() => setActive(null)}
          cta={C.products.cta} note={C.products.modalNote} />
      )}
    </>
  )
}
