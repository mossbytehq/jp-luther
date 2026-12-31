import { useState, type ReactNode } from 'react'
import { CATALOGUE_PDF, CATEGORIES, CONTACT, LOGO, OFFICIAL_SITE, ORDER_FORM_PDF, SPECIAL_ORDER, findProduct, money, tel, type CategoryId, type Product } from '../data'
import { Art, HeroPlate, type ArtName } from '../art'
import { Icon, btn, field, link } from './ui'

/* ---------------------------------- Hero ---------------------------------- */
const FIGURES = ['BL-14-1', '678-1', 'L-1599', 'C-1013', '7003W'].map((i) => findProduct(i)!)

export function Hero({ onOpen }: { onOpen: (p: Product) => void }) {
  return (
    <section className="bg-brand-900 text-ivory-50">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:py-16">
        <div>
          <h1 className="enter font-serif text-[2.5rem] leading-[1.12] sm:text-5xl xl:text-[3.6rem]">Tradition, craftsmanship and everything your lodge needs.</h1>
          <p className="enter enter-2 mt-6 max-w-[34rem] text-lg leading-relaxed text-ivory-200">
            Aprons made in Berlin, Wisconsin, with officer jewels, apparel and furnishings for the lodge room. Find an item, build a request list and let the staff take it from there.
          </p>
          <div className="enter enter-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#catalogue" className={`${btn.base} ${btn.gold}`}>Browse catalogue</a>
            <a href={CATALOGUE_PDF} target="_blank" rel="noreferrer" className={`${btn.base} ${btn.outlineLight}`}><Icon name="download" />Download catalogue</a>
          </div>
          <p className="enter enter-3 mt-4 text-sm text-ivory-300">The complete 2026–2027 edition, as a PDF.</p>
        </div>
        <figure className="enter enter-2 bg-ivory-100 p-2.5 text-ink">
          <div className="border border-gold-500/70 px-3 pb-4 pt-3 sm:px-5">
            <HeroPlate className="h-auto w-full" />
            <figcaption className="border-t border-gold-500/50 pt-3">
              <ol className="grid gap-x-6 text-[0.92rem] sm:grid-cols-2">
                {FIGURES.map((p, i) => (
                  <li key={p.item}>
                    <button type="button" onClick={() => onOpen(p)} className="group flex w-full items-baseline gap-2 py-1.5 text-left">
                      <span className="w-10 shrink-0 font-serif italic text-gold-700">Fig. {i + 1}</span>
                      <span className="underline decoration-gold-500/60 underline-offset-4 group-hover:decoration-gold-700 group-hover:decoration-2">{p.name}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}

/* ------------------------------- Categories ------------------------------- */
const CAT_ART: Record<CategoryId, ArtName> = { aprons: 'apronLight', jewels: 'jewelPM', apparel: 'jacket', furnishings: 'altar', accessories: 'moneyClip', custom: 'flap' }

export function Categories({ onPick }: { onPick: (c: CategoryId) => void }) {
  const [aprons, ...rest] = CATEGORIES
  const custom = rest.pop()!
  const pages = (s: string, cls = 'text-muted') => <span className={`mt-3 block text-sm ${cls}`}>Catalogue {s}</span>
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <h2 className="reveal font-serif text-4xl text-brand-900 lg:text-5xl lg:leading-[1.12]">Shop by category</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto_auto]">
        <button type="button" onClick={() => onPick(aprons.id)} className="reveal group flex flex-col justify-between rounded bg-brand-900 p-6 text-left text-ivory-50 sm:col-span-2 lg:row-span-2 lg:p-8">
          <Art name={CAT_ART.aprons} className="mx-auto h-56 w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] sm:h-72 lg:h-[23rem]" />
          <span className="mt-6 block">
            <span className="block font-serif text-3xl underline-offset-8 group-hover:underline group-hover:decoration-gold-400">{aprons.name}</span>
            <span className="mt-2 block max-w-md leading-relaxed text-ivory-200">{aprons.blurb}</span>
            {pages(aprons.pages, 'text-gold-300')}
          </span>
        </button>
        {rest.map((c) => (
          <button key={c.id} type="button" onClick={() => onPick(c.id)} className="reveal group flex items-center gap-5 rounded border border-ivory-300 bg-ivory-100 p-5 text-left transition-colors hover:border-brand-900/60 sm:block">
            <Art name={CAT_ART[c.id]} className="h-24 w-28 shrink-0 transition-transform duration-500 ease-out group-hover:scale-105 sm:h-36 sm:w-full" />
            <span className="block sm:mt-4">
              <span className="block font-serif text-xl text-brand-900 underline-offset-4 group-hover:underline group-hover:decoration-gold-500">{c.name}</span>
              <span className="mt-1.5 block text-[0.95rem] leading-relaxed">{c.blurb}</span>
              {pages(c.pages)}
            </span>
          </button>
        ))}
        <button type="button" onClick={() => onPick(custom.id)} className="reveal group flex flex-col gap-6 rounded bg-burgundy-800 p-6 text-left text-ivory-50 sm:col-span-2 sm:flex-row sm:items-center lg:col-span-4 lg:px-10 lg:py-7">
          <Art name={CAT_ART.custom} className="h-32 w-full shrink-0 transition-transform duration-500 ease-out group-hover:scale-105 sm:w-52" />
          <span className="block">
            <span className="block font-serif text-3xl underline-offset-8 group-hover:underline group-hover:decoration-gold-400">{custom.name}</span>
            <span className="mt-2 block max-w-2xl leading-relaxed text-ivory-200">{custom.blurb}</span>
            {pages(custom.pages, 'text-gold-300')}
          </span>
        </button>
      </div>
    </section>
  )
}

/* ------------------------------ Custom orders ----------------------------- */
const DEFAULT_LINES = ['2026', 'Your Brother’s Name', 'Your Lodge No. 000, F. & A. M.']

export function CustomOrders({ onAdd, onOpen }: { onAdd: (p: Product, qty: number, options: Record<string, string>, note: string) => void; onOpen: (p: Product) => void }) {
  const [text, setText] = useState('')
  const typed = text.split('\n').slice(0, 4)
  const filled = typed.filter((l) => l.trim())
  const lines = filled.length ? filled : DEFAULT_LINES
  const price = filled.length >= 4 ? 30 : filled.length >= 2 ? 25 : 20
  // Triangular flap: each lower line has less width. Shrink text to fit its row.
  const rows = lines.map((line, i) => {
    const step = lines.length > 3 ? 38 : 44
    const y = 78 + i * step
    const width = 520 * (1 - (y + 6) / 330) - 30
    return { line, y, size: Math.min(36, width / (Math.max(line.length, 1) * 0.45)) }
  })
  const kinds: [string, string][] = [
    ['Embroidery', 'Shirts, jackets, caps, drapes and apron flap linings. Most fraternal emblems come at no extra charge on shirts. A first line of lettering is listed at $10 and a second at $5.'],
    ['Engraving', 'Plaques, badges, nameplates and gavel bands. The catalogue lists plaque engraving at 20¢ per character. Send the wording in writing, exactly as it should read.'],
    ['Special orders', 'Coins with your own design, back-of-jacket embroidery, or something you can’t find listed. Staff review each enquiry, then tell you whether they can take it on and what it will cost.'],
  ]
  return (
    <section id="custom" className="bg-brand-950 py-16 text-ivory-50 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="reveal max-w-3xl font-serif text-4xl lg:text-5xl lg:leading-[1.12]">Made with your lodge’s name on it</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <svg viewBox="0 0 560 345" className="reveal w-full" role="img" aria-label={`Preview of an embroidered flap lining reading: ${lines.join(', ')}`}>
              <path d="M10 8h540L280 338z" fill="#1f3872" />
              <path d="M34 20h492L280 322z" fill="#2a4a94" />
              <path d="M44 25h472L280 315z" fill="none" stroke="#dcc48f" strokeOpacity=".45" strokeDasharray="5 4" />
              {rows.map((r, i) => <text key={i} x="280" y={r.y} fontSize={r.size} textAnchor="middle" fill="#e6c878" fontFamily="Playball, cursive">{r.line}</text>)}
            </svg>
            <form className="mt-4" onSubmit={(e) => { e.preventDefault(); const p = findProduct('EMF')!; onAdd(p, 1, {}, filled.join('\n')); setText('') }}>
              <label htmlFor="inscription" className="block font-semibold">Try an apron flap inscription</label>
              <p id="inscription-hint" className="mt-1 text-sm text-ivory-200">Up to four lines. The preview gives a rough idea; staff confirm the final layout.</p>
              <textarea id="inscription" aria-describedby="inscription-hint" required rows={4} value={text} placeholder={DEFAULT_LINES.join('\n')} className={`${field} mt-3`}
                onChange={(e) => setText(e.target.value.split('\n').slice(0, 4).map((l) => l.slice(0, 34)).join('\n'))} />
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                <button type="submit" className={`${btn.base} ${btn.gold}`}>Add lining to request list</button>
                <p className="text-sm text-ivory-200">Item EMF, {money(price)} sample price</p>
              </div>
            </form>
          </div>
          <div>
            <dl className="divide-y divide-ivory-50/20 border-y border-ivory-50/20">
              {kinds.map(([t, d]) => <div key={t} className="reveal py-6"><dt className="font-serif text-2xl text-gold-300">{t}</dt><dd className="mt-2 leading-relaxed text-ivory-200">{d}</dd></div>)}
            </dl>
            <p className="mt-6 leading-relaxed text-ivory-200">Allow time for approval of wording and artwork. Personalized and made-to-order items can’t be returned.</p>
            <button type="button" onClick={() => onOpen(SPECIAL_ORDER)} className={`${btn.base} ${btn.outlineLight} mt-6 w-full sm:w-auto`}>Start a special-order enquiry</button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ About / contact --------------------------- */
export function About() {
  const rows: [string, ReactNode][] = [
    ['Telephone', <><a className={link} href={tel(CONTACT.tollFree)}>{CONTACT.tollFree}</a> toll free<br /><a className={link} href={tel(CONTACT.local)}>{CONTACT.local}</a> local</>],
    ['Fax', CONTACT.fax],
    ['Email', <><a className={link} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br /><a className={link} href={`mailto:${CONTACT.ordersEmail}`}>{CONTACT.ordersEmail}</a> for orders</>],
    ['Visit or ship to', <>{CONTACT.street}, {CONTACT.city}</>],
    ['Mail', <>{CONTACT.mailing}, {CONTACT.city}</>],
    ['Hours', <>{CONTACT.hours}. Closed on listed holidays.</>],
  ]
  return (
    <section id="about" className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-24">
      <div className="reveal">
        <h2 className="font-serif text-4xl text-brand-900 lg:text-5xl lg:leading-[1.12]">In Berlin, Wisconsin, since 1902</h2>
        <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed">
          <p>J.P. Luther Co. supplies Masonic lodges and their members with regalia, apparel and the everyday goods a lodge runs on. The company marks its 125th year with the 2026–2027 catalogue.</p>
          <p>Its Masonic aprons are assembled at the Berlin factory by a sewing staff that carries on the town’s tradition of leather garment making.</p>
        </div>
        <div className="mt-10 border-l-4 border-gold-500 bg-ivory-100 p-6">
          <h3 className="font-serif text-2xl text-brand-900">2026–2027 catalogue and order form</h3>
          <p className="mt-2 leading-relaxed">Prefer paper? Both documents are still here, and mail, fax, email and telephone orders work as they always have.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a href={CATALOGUE_PDF} target="_blank" rel="noreferrer" className={`${btn.base} ${btn.primary}`}><Icon name="download" />Catalogue (PDF)</a>
            <a href={ORDER_FORM_PDF} target="_blank" rel="noreferrer" className={`${btn.base} ${btn.outline}`}><Icon name="download" />Order form (PDF)</a>
          </div>
        </div>
      </div>
      <div id="contact" className="reveal scroll-mt-6">
        <h2 className="font-serif text-3xl text-brand-900">Contact J.P. Luther</h2>
        <dl className="mt-6 border-t border-brand-900">
          {rows.map(([t, d]) => <div key={t} className="grid gap-1 border-b border-ivory-300 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-semibold text-brand-900">{t}</dt><dd className="leading-relaxed">{d}</dd></div>)}
        </dl>
        <p className="mt-4 text-sm text-muted">These details reach the real company. This page is only a concept.</p>
      </div>
    </section>
  )
}

/* --------------------------------- Footer --------------------------------- */
export function Footer() {
  const a = 'hover:underline hover:decoration-gold-400 underline-offset-4'
  const ordering: [string, string][] = [
    ['Lodge accounts', 'Opened on request from the Lodge Secretary, on letterhead with the embossed lodge seal. Terms are net 30 days from shipment.'],
    ['Personal orders', 'Prepaid by check, money order or credit card. No COD.'],
    ['Shipping', 'Charged by weight and zone. Call for a quote on heavy or oversized items.'],
    ['Returns', 'Within 30 days, after calling for an authorization number. A restocking fee applies.'],
  ]
  return (
    <footer className="bg-brand-900 text-ivory-200">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_2fr_0.8fr]">
        <div>
          <img {...LOGO} alt="J.P. Luther Co., established in 1902" className="h-16 w-auto brightness-0 invert" />
          <address className="mt-4 not-italic leading-relaxed">
            {CONTACT.street}<br />{CONTACT.city}<br />
            <a className={a} href={tel(CONTACT.tollFree)}>{CONTACT.tollFree}</a><br />
            <a className={a} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </address>
        </div>
        <div>
          <h2 className="font-serif text-xl text-ivory-50">Ordering information</h2>
          <dl className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {ordering.map(([t, d]) => <div key={t}><dt className="font-semibold text-ivory-50">{t}</dt><dd className="mt-1 text-[0.95rem] leading-relaxed">{d}</dd></div>)}
          </dl>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-serif text-xl text-ivory-50">Links</h2>
          <ul className="mt-3 [&_a]:inline-block [&_a]:py-1.5">
            <li><a className={a} href="#catalogue">Browse samples</a></li>
            <li><a className={a} href={CATALOGUE_PDF} target="_blank" rel="noreferrer">Catalogue (PDF)</a></li>
            <li><a className={a} href={ORDER_FORM_PDF} target="_blank" rel="noreferrer">Order form (PDF)</a></li>
            <li><a className={a} href="#custom">Custom orders</a></li>
            <li><a className={a} href="#request">Request list</a></li>
            <li><a className={a} href={OFFICIAL_SITE} target="_blank" rel="noreferrer">Official website</a></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-ivory-50/15 px-4 py-6 text-center text-sm leading-relaxed">
        Independent website redesign concept by MossByte Agency. Not the official J.P. Luther website.<br />
        Product drawings are original illustrations. The J.P. Luther name and logo belong to J.P. Luther Co.
      </div>
    </footer>
  )
}
