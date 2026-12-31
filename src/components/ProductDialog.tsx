import { useState } from 'react'
import { cataloguePage, categoryName, money, optionCharges, type Product } from '../data'
import { Art } from '../art'
import { Icon, Modal, QtyInput, btn, field, link } from './ui'

interface Props {
  open: boolean
  product: Product
  onClose: () => void
  onAdd: (p: Product, qty: number, options: Record<string, string>, note: string) => void
}

export function ProductDialog({ open, product: p, onClose, onAdd }: Props) {
  const min = p.minQty ?? 1
  const [qty, setQty] = useState(min)
  const [chosen, setChosen] = useState<Record<string, string>>({})
  const special = p.price === null
  const extra = optionCharges(p, chosen)

  return (
    <Modal open={open} label={p.name} onClose={onClose} className="m-auto max-h-[94dvh] w-[min(60rem,calc(100vw-1.5rem))] max-w-none overflow-y-auto rounded bg-ivory-50">
      <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded bg-ivory-50 text-brand-900 hover:bg-ivory-200"><Icon name="close" /></button>
      <div className={special ? '' : 'md:grid md:grid-cols-[5fr_6fr]'}>
        {!special && (
          <div className="flex flex-col justify-center bg-ivory-200/70 p-6 md:p-8">
            <Art name={p.art} className="mx-auto h-44 w-full md:h-72" />
            <p className="mt-4 text-center text-sm text-muted">Original illustration, not a product photograph</p>
          </div>
        )}
        <form
          className="p-6 md:p-8"
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            const options = Object.fromEntries((p.options ?? []).map((o) => [o.label, String(data.get(o.label) ?? '')]))
            onAdd(p, qty, options, String(data.get('note') ?? '').trim())
          }}
        >
          {!special && <p className="pr-12 text-sm text-muted">No. {p.item}. {categoryName(p.category)}</p>}
          <h2 className="mt-1 pr-12 font-serif text-3xl leading-tight text-brand-900">{p.name}</h2>
          {!special && <p className="mt-3"><span className="text-2xl font-semibold tabular-nums text-brand-900">{money(p.price! + extra)}</span> <span className="text-muted">{p.unit}, sample price{extra > 0 && `, including ${money(extra)} for options`}</span></p>}
          <p className="mt-3 leading-relaxed">{p.summary}</p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-[0.95rem] marker:text-gold-500">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
          {p.page && <p className="mt-4"><a className={link} href={cataloguePage(p.page)} target="_blank" rel="noreferrer">See it on catalogue page {p.page} (PDF)</a></p>}

          <div className="mt-6 grid gap-4 border-t border-ivory-300 pt-6 sm:grid-cols-2">
            {p.options?.map((o) => (
              <label key={o.label} className="block font-semibold text-brand-900">
                {o.label}
                <select name={o.label} required value={chosen[o.label] ?? ''} onChange={(e) => setChosen({ ...chosen, [o.label]: e.target.value })} className={`${field} mt-1.5 font-normal`}>
                  <option value="" disabled>Choose…</option>
                  {o.values.map((v) => <option key={v} value={v}>{v}{o.charges?.[v] ? ` (+${money(o.charges[v])})` : ''}</option>)}
                </select>
              </label>
            ))}
            {p.personalization && (
              <label className="block font-semibold text-brand-900 sm:col-span-2">
                {p.personalization.label} {!p.personalization.required && <span className="font-normal text-muted">(optional)</span>}
                <span className="mt-0.5 block text-sm font-normal text-ink">{p.personalization.hint}</span>
                <textarea name="note" rows={special ? 5 : 3} maxLength={600} required={p.personalization.required} className={`${field} mt-1.5 font-normal`} />
              </label>
            )}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QtyInput value={qty} min={min} onChange={setQty} label="Quantity" />
            <button type="submit" className={`${btn.base} ${btn.primary} flex-1`}>Add to request list</button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {p.personalization ? 'Personalized items can’t be returned, though J.P. Luther says it will make every effort to put them right. ' : ''}Staff confirm price, availability and shipping before any order is accepted.
          </p>
        </form>
      </div>
    </Modal>
  )
}
