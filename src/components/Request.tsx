import { useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { CONTACT, ORDER_FORM_PDF, SPECIAL_ORDER, findProduct, money, tel, unitPrice, type Line, type Product } from '../data'
import { Art } from '../art'
import { Icon, Modal, QtyInput, btn, field, link } from './ui'

export interface ListActions {
  lines: Line[]
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
}

const subtotal = (lines: Line[]) => lines.reduce((sum, l) => sum + (unitPrice(l) ?? 0) * l.qty, 0)
const hasQuotes = (lines: Line[]) => lines.some((l) => unitPrice(l) === null)
const linePrice = (l: Line) => { const p = unitPrice(l); return p === null ? 'Quote' : money(p * l.qty) }

function LineDetails({ line }: { line: Line }) {
  const opts = Object.entries(line.options).filter(([, v]) => v)
  const charge = (label: string, value: string) => {
    const c = findProduct(line.item)?.options?.find((o) => o.label === label)?.charges?.[value]
    return c ? ` (+${money(c)} each)` : ''
  }
  return (
    <>
      {opts.length > 0 && <p className="text-sm text-muted">{opts.map(([k, v]) => `${k}: ${v}${charge(k, v)}`).join('; ')}</p>}
      {line.note && <p className="mt-1 whitespace-pre-line break-words border-l-2 border-gold-400 pl-2 text-sm">{line.note}</p>}
    </>
  )
}

const Totals = ({ lines }: { lines: Line[] }) => (
  <div className="text-right">
    <p className="font-semibold text-brand-900">Sample subtotal <span className="ml-3 text-xl tabular-nums">{money(subtotal(lines))}</span></p>
    <p className="mt-1 text-sm text-muted">{hasQuotes(lines) && 'Items marked Quote are not included. '}Includes listed option charges. Added lettering, engraving, stamping, shipping and tax are not included; staff confirm those.</p>
  </div>
)

/* --------------------------------- Drawer --------------------------------- */
export function ListDrawer({ open, lines, setQty, remove, onClose, onReview }: ListActions & { open: boolean; onClose: () => void; onReview: () => void }) {
  return (
    <Modal open={open} label="Request list" onClose={onClose} className="drawer w-[min(28rem,100vw)] max-w-none bg-ivory-50">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-ivory-300 py-3 pl-5 pr-3">
          <h2 className="font-serif text-2xl text-brand-900">Request list</h2>
          <button type="button" onClick={onClose} aria-label="Close request list" className="grid h-11 w-11 place-items-center rounded text-brand-900 hover:bg-ivory-200"><Icon name="close" /></button>
        </div>
        {lines.length === 0 ? (
          <div className="p-6">
            <p className="leading-relaxed">Nothing here yet. Add items from the catalogue and they will be listed for staff to review. No payment is taken.</p>
            <button type="button" onClick={onClose} className={`${btn.base} ${btn.primary} mt-5`}>Keep browsing</button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ivory-300 overflow-y-auto px-5">
              {lines.map((l) => {
                const p = findProduct(l.item)!
                return (
                  <li key={l.id} className="rise flex gap-4 py-5">
                    <Art name={p.art} className="h-14 w-16 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-3"><p className="font-semibold leading-snug text-brand-900">{p.name}</p><p className="tabular-nums">{linePrice(l)}</p></div>
                      {p.price !== null && <p className="text-sm text-muted">No. {l.item}</p>}
                      <LineDetails line={l} />
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <QtyInput value={l.qty} min={p.minQty} onChange={(n) => setQty(l.id, n)} label={`Quantity of ${p.name}`} />
                        <button type="button" onClick={() => remove(l.id)} className={`px-1 py-2 text-sm ${link}`} aria-label={`Remove ${p.name}`}>Remove</button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="border-t border-brand-900/30 bg-ivory-100 p-5">
              <Totals lines={lines} />
              <button type="button" onClick={onReview} className={`${btn.base} ${btn.primary} mt-4 w-full`}>Review request</button>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}

/* ------------------------------- Order blank ------------------------------ */
const EMPTY = {
  orderedBy: 'Lodge', lodge: '', lodgeNo: '', title: '', account: '', name: '', phone: '', email: '',
  street: '', city: '', state: '', zip: '', neededBy: '', priceChange: 'Contact me first', outOfStock: 'Hold and ship when available', notes: '',
}
type Details = typeof EMPTY

// 555-01xx numbers and example.com are reserved for fictional use.
const SAMPLE: Details = {
  ...EMPTY, lodge: 'Example Lodge', lodgeNo: '000', title: 'Secretary', name: 'Sample Customer', phone: '920-555-0100', email: 'secretary@example.com',
  street: '100 Example Street', city: 'Anytown', state: 'WI', zip: '00000', notes: 'Demonstration only.',
}

const STEPS = ['Items', 'Lodge and account', 'Review']

export function RequestSection({ lines, setQty, remove, clear, onOpen }: ListActions & { clear: () => void; onOpen: (p: Product) => void }) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [d, setD] = useState<Details>(EMPTY)
  const heading = useRef<HTMLHeadingElement>(null)

  const go = (n: number) => {
    setStep(n)
    requestAnimationFrame(() => { heading.current?.focus({ preventScroll: true }); document.getElementById('order-blank')?.scrollIntoView() })
  }

  // New items after a finished demo start a fresh request. An emptied list drops back to the first step.
  if (done && lines.length > 0) setDone(false)
  const current = done ? 3 : lines.length ? step : 0

  const input = (key: keyof Details, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}, cls = '') => (
    <label className={`block font-semibold text-brand-900 ${cls}`}>
      {label} {!props.required && <span className="font-normal text-muted">(optional)</span>}
      <input {...props} value={d[key]} onChange={(e) => setD({ ...d, [key]: e.target.value })} className={`${field} mt-1.5 font-normal`} />
    </label>
  )
  const choice = (key: keyof Details, legend: string, values: string[]) => (
    <fieldset>
      <legend className="font-semibold text-brand-900">{legend}</legend>
      <div className="mt-1 flex flex-wrap gap-x-6">
        {values.map((v) => <label key={v} className="flex items-center gap-2 py-2"><input type="radio" name={key} checked={d[key] === v} onChange={() => setD({ ...d, [key]: v })} className="h-4 w-4 accent-brand-900" />{v}</label>)}
      </div>
    </fieldset>
  )
  const title = (t: string) => <h3 ref={heading} tabIndex={-1} className="font-serif text-2xl text-brand-900 outline-none">{t}</h3>

  let body: ReactNode
  if (current === 3) {
    body = (
      <div className="mx-auto max-w-2xl py-4">
        <span className="draw grid h-12 w-12 place-items-center rounded-full bg-brand-900 text-gold-300"><Icon name="check" /></span>
        <h3 ref={heading} tabIndex={-1} className="mt-5 font-serif text-3xl text-brand-900 outline-none">Demo complete. Nothing was sent.</h3>
        <p className="mt-3 text-lg leading-relaxed">On a finished website, your list would now go to J.P. Luther staff. No order has been placed and no payment has been taken.</p>
        <h4 className="mt-8 font-semibold text-brand-900">What staff would do next</h4>
        <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed marker:text-gold-500">
          <li>Check the lodge account, or approve a new one.</li>
          <li>Confirm prices and availability, and quote shipping.</li>
          <li>Decide on custom work and confirm wording in writing.</li>
          <li>Contact you before anything is made or shipped.</li>
        </ul>
        <p className="mt-8 border-t border-ivory-300 pt-6 leading-relaxed">
          To place a real order today, call <a className={link} href={tel(CONTACT.tollFree)}>{CONTACT.tollFree}</a>, email <a className={link} href={`mailto:${CONTACT.ordersEmail}`}>{CONTACT.ordersEmail}</a> or use the <a className={link} href={ORDER_FORM_PDF} target="_blank" rel="noreferrer">printed order form (PDF)</a>.
        </p>
        <button type="button" className={`${btn.base} ${btn.primary} mt-6`} onClick={() => { setDone(false); setD(EMPTY); go(0) }}>Start again</button>
      </div>
    )
  } else if (current === 1) {
    body = (
      <form onSubmit={(e) => { e.preventDefault(); go(2) }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {title('Lodge and account')}
          <button type="button" onClick={() => setD(SAMPLE)} className={`py-2 text-sm font-semibold ${link}`}>Fill with sample details</button>
        </div>
        <p className="mt-1 text-muted">This is a demo. What you type stays on this page and is never sent.</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-5">
            {choice('orderedBy', 'This request is from', ['Lodge', 'Individual'])}
            <div className="grid gap-4 sm:grid-cols-[1fr_7rem]">
              {input('lodge', 'Lodge or chapter', { required: d.orderedBy === 'Lodge' })}
              {input('lodgeNo', 'No.')}
            </div>
            {input('title', 'Your lodge title or position')}
            {input('account', 'J.P. Luther account number')}
            <p className="text-sm leading-relaxed text-muted">No account? Leave it blank. New lodge accounts are approved by staff after a request from the Lodge Secretary.</p>
            {choice('priceChange', 'If a price has gone up', ['Contact me first', 'Ship and bill the difference'])}
            {choice('outOfStock', 'If something is out of stock', ['Hold and ship when available', 'Suggest a similar item'])}
          </div>
          <div className="space-y-4">
            {input('name', 'Full name', { required: true, autoComplete: 'name' })}
            <div className="grid gap-4 sm:grid-cols-2">
              {input('phone', 'Phone', { required: true, type: 'tel', autoComplete: 'tel' })}
              {input('email', 'Email', { required: true, type: 'email', autoComplete: 'email' })}
            </div>
            {input('street', 'Street address', { required: true, autoComplete: 'address-line1' })}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-[1fr_5rem_7rem]">
              {input('city', 'City', { required: true, autoComplete: 'address-level2' }, 'col-span-2 sm:col-span-1')}
              {input('state', 'State', { required: true, autoComplete: 'address-level1' })}
              {input('zip', 'ZIP', { required: true, autoComplete: 'postal-code' })}
            </div>
            {input('neededBy', 'Date needed', { type: 'date' })}
            <label className="block font-semibold text-brand-900">Notes for staff <span className="font-normal text-muted">(optional)</span>
              <textarea rows={3} maxLength={1000} value={d.notes} onChange={(e) => setD({ ...d, notes: e.target.value })} className={`${field} mt-1.5 font-normal`} />
            </label>
          </div>
        </div>
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-ivory-300 pt-6 sm:flex-row sm:justify-between">
          <button type="button" className={`${btn.base} ${btn.outline}`} onClick={() => go(0)}>Back to items</button>
          <button type="submit" className={`${btn.base} ${btn.primary}`}>Review request</button>
        </div>
      </form>
    )
  } else {
    const review = current === 2
    const rows: [string, string][] = [
      ['From', [d.lodge && `${d.lodge}${d.lodgeNo && ` No. ${d.lodgeNo}`}`, d.title].filter(Boolean).join(', ') || 'Individual'],
      ['Account', d.account || 'No account number given'],
      ['Contact', [d.name, d.phone, d.email].join('\n')],
      ['Ship to', `${d.street}\n${d.city}, ${d.state} ${d.zip}`],
      ['Needed by', d.neededBy ? new Date(`${d.neededBy}T12:00`).toLocaleDateString('en-US', { dateStyle: 'long' }) : 'No date given'],
      ['Preferences', `Price increase: ${d.priceChange.toLowerCase()}\nOut of stock: ${d.outOfStock.toLowerCase()}`],
      ...(d.notes ? [['Notes', d.notes] as [string, string]] : []),
    ]
    body = (
      <>
        {title(review ? 'Review your request' : 'Your items')}
        {lines.length === 0 ? (
          <div className="mt-4 border-y border-ivory-300 py-10 text-center">
            <p className="text-lg">Your request list is empty.</p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#catalogue" className={`${btn.base} ${btn.primary}`}>Browse catalogue</a>
              <button type="button" onClick={() => onOpen(SPECIAL_ORDER)} className={`${btn.base} ${btn.outline}`}>Describe a special order</button>
            </div>
          </div>
        ) : (
          <>
            <table className="mt-5 block w-full text-left sm:table">
              <thead className="hidden border-y border-brand-900 text-sm text-brand-900 sm:table-header-group">
                <tr>{['Quantity', 'Item no.', 'Article', 'Sample price'].map((h, i) => <th key={h} scope="col" className={`py-2 pr-4 font-semibold ${i === 3 ? 'text-right !pr-0' : ''}`}>{h}</th>)}{!review && <th><span className="sr-only">Remove</span></th>}</tr>
              </thead>
              <tbody className="block sm:table-row-group">
                {lines.map((l) => {
                  const p = findProduct(l.item)!
                  return (
                    <tr key={l.id} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 border-b border-ivory-300 py-4 align-top sm:table-row sm:py-0 [&>td]:sm:py-4">
                      <td className="order-3 sm:w-44 sm:pr-4">{review ? <span className="tabular-nums"><span className="sm:hidden">Quantity </span>{l.qty}</span> : <QtyInput value={l.qty} min={p.minQty} onChange={(n) => setQty(l.id, n)} label={`Quantity of ${p.name}`} />}</td>
                      <td className="order-1 col-span-2 text-sm text-muted sm:w-32 sm:pr-4 sm:text-base sm:text-ink">{p.price === null ? 'Special' : l.item}</td>
                      <td className="order-1 min-w-0 sm:pr-4"><p className="font-semibold text-brand-900">{p.name}</p><LineDetails line={l} /></td>
                      <td className="order-2 text-right tabular-nums">{linePrice(l)}</td>
                      {!review && <td className="order-4 self-center text-right sm:w-24"><button type="button" onClick={() => remove(l.id)} className={`px-1 text-sm ${link}`} aria-label={`Remove ${p.name}`}>Remove</button></td>}
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <div className="mt-5"><Totals lines={lines} /></div>
            {review && (
              <dl className="mt-8 grid gap-x-10 gap-y-5 border-t border-brand-900 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                {rows.map(([t, v]) => <div key={t}><dt className="text-sm text-muted">{t}</dt><dd className="mt-0.5 whitespace-pre-line break-words leading-relaxed">{v}</dd></div>)}
              </dl>
            )}
            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-ivory-300 pt-6 sm:flex-row sm:justify-between">
              {review
                ? <button type="button" className={`${btn.base} ${btn.outline}`} onClick={() => go(1)}>Edit details</button>
                : <button type="button" className={`${btn.base} ${btn.outline}`} onClick={() => onOpen(SPECIAL_ORDER)}>Add an unlisted item</button>}
              {review
                ? <button type="button" className={`${btn.base} ${btn.primary}`} onClick={() => { setDone(true); clear(); go(0) }}>Finish demo request</button>
                : <button type="button" className={`${btn.base} ${btn.primary}`} onClick={() => go(1)}>Continue to lodge details</button>}
            </div>
          </>
        )}
      </>
    )
  }

  return (
    <section id="request" className="border-y border-ivory-300 bg-ivory-200 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal max-w-3xl">
          <h2 className="font-serif text-4xl text-brand-900 lg:text-5xl lg:leading-[1.12]">Send a request, not a payment</h2>
          <p className="mt-4 text-lg leading-relaxed">This follows the printed order form: quantity, item number, article, then your lodge details. J.P. Luther staff still approve accounts, set final prices, quote shipping and accept custom work.</p>
        </div>
        <div id="order-blank" className="order-blank mt-10 scroll-mt-6 bg-ivory-50 p-5 sm:p-8 lg:p-10">
          {!done && (
            <ol className="relative mb-8 grid grid-cols-3 border-b border-brand-900/30 text-sm sm:text-base">
              {STEPS.map((s, i) => (
                <li key={s} aria-current={i === current ? 'step' : undefined} className={`pb-4 pr-2 transition-colors duration-300 ${i === current ? 'font-semibold text-brand-900' : 'text-muted'}`}>
                  {i < current ? <button type="button" onClick={() => go(i)} className={link}>{i + 1}. {s}</button> : <>{i + 1}. {s}</>}
                </li>
              ))}
              <li aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-1/3 bg-burgundy-700 transition-transform duration-500 ease-out" style={{ transform: `translateX(${current * 100}%)` }} />
            </ol>
          )}
          <div key={current} className="step">{body}</div>
        </div>
      </div>
    </section>
  )
}
