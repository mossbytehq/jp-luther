import { useState } from 'react'
import { CATALOGUE_INDEX, CATALOGUE_PDF, CATEGORIES, PRODUCTS, SPECIAL_ORDER, cataloguePage, categoryName, money, searchIndex, searchProducts, type CategoryId, type Product } from '../data'
import { Art } from '../art'
import { Icon, btn, link } from './ui'

interface Props {
  query: string
  setQuery: (q: string) => void
  category: CategoryId | 'all'
  setCategory: (c: CategoryId | 'all') => void
  onOpen: (p: Product) => void
  onAdd: (p: Product) => void
}

const FIRST = 9

export function Catalogue({ query, setQuery, category, setCategory, onOpen, onAdd }: Props) {
  const [all, setAll] = useState(false)
  const results = searchProducts(query, category)
  const browsing = !query.trim() && category === 'all'
  const shown = browsing && !all ? results.slice(0, FIRST) : results
  const pages = searchIndex(query)
  const count = (c: CategoryId | 'all') => searchProducts(query, c).length

  return (
    <section id="catalogue" className="border-y border-ivory-300 bg-ivory-100 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal max-w-3xl">
          <h2 className="font-serif text-4xl text-brand-900 lg:text-5xl lg:leading-[1.12]">From the 2026–2027 catalogue</h2>
          <p className="mt-4 text-lg leading-relaxed">
            A sample of {PRODUCTS.length} products to show how searching online could work. Item numbers and prices were copied from the printed catalogue. Treat them as samples: J.P. Luther staff confirm every price.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[15rem_1fr] lg:gap-12">
          <div className="min-w-0">
            <label htmlFor="cat-search" className="mb-2 block font-semibold text-brand-900">Search the samples</label>
            <div className="relative">
              <input id="cat-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “gavel” or “BL-14-1”" className="h-12 w-full rounded border border-brand-900/40 bg-white px-3 pr-10 text-base placeholder:text-muted [&::-webkit-search-cancel-button]:hidden" />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="absolute right-0 top-0 grid h-12 w-10 place-items-center text-brand-900"><Icon name="close" className="h-4 w-4" /></button>}
            </div>
            <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 py-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:block lg:overflow-visible lg:border-t lg:border-ivory-300 lg:p-0">
              {([['all', 'All samples'], ...CATEGORIES.map((c) => [c.id, c.name])] as [CategoryId | 'all', string][]).map(([id, name]) => {
                const on = id === category
                return (
                  <button key={id} type="button" aria-pressed={on} onClick={() => setCategory(id)}
                    className={`flex shrink-0 transition-colors duration-200 items-center justify-between gap-3 whitespace-nowrap rounded border px-4 py-2.5 text-left lg:w-full lg:rounded-none lg:border-x-0 lg:border-t-0 lg:px-3 ${on ? 'border-brand-900 bg-brand-900 font-semibold text-ivory-50' : 'border-ivory-300 bg-ivory-50 text-ink hover:border-brand-900 lg:bg-transparent lg:hover:border-ivory-300 lg:hover:bg-ivory-200'}`}>
                    {name}<span className={`text-sm tabular-nums ${on ? 'text-ivory-200' : 'text-muted'}`}>{count(id)}</span>
                  </button>
                )
              })}
            </div>
            <a href={CATALOGUE_PDF} target="_blank" rel="noreferrer" className={`mt-6 hidden items-center gap-2 font-semibold text-brand-900 lg:inline-flex ${link}`}><Icon name="download" />Full catalogue (PDF)</a>
          </div>

          <div className="min-w-0">
            <p aria-live="polite" className="mb-4 text-muted">
              {results.length} {results.length === 1 ? 'sample' : 'samples'}{category !== 'all' && ` in ${categoryName(category)}`}{query.trim() && ` for “${query.trim()}”`}
            </p>

            {shown.length > 0 ? (
              <ul key={category} className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((p, i) => {
                  const simple = !p.options && !p.personalization?.required
                  return (
                    <li key={p.item} style={{ animationDelay: `${(i % FIRST) * 35}ms` }} className="rise group relative flex flex-col rounded border border-ivory-300 bg-ivory-50 transition duration-300 hover:border-brand-900/60 hover:shadow-[0_10px_24px_-14px_rgb(22_12_56/.45)]">
                      <div className="relative overflow-hidden bg-ivory-200/70 px-6 py-5">
                        <Art name={p.art} className="mx-auto h-40 w-full transition-transform duration-500 ease-out group-hover:scale-105" />
                        <span className="absolute left-0 top-3 bg-burgundy-700 px-2 py-0.5 text-xs font-semibold text-white">Sample</span>
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-sm text-muted">No. {p.item}</p>
                        <h3 className="mt-1 font-serif text-xl leading-snug text-brand-900">
                          <button type="button" onClick={() => onOpen(p)} className="text-left after:absolute after:inset-0 group-hover:underline group-hover:decoration-gold-500 group-hover:underline-offset-4">{p.name}</button>
                        </h3>
                        <p className="mt-2 text-[0.95rem] leading-relaxed">{p.summary}</p>
                        <div className="mt-auto pt-4">
                          <p><span className="text-lg font-semibold tabular-nums text-brand-900">{money(p.price!)}</span> <span className="text-sm text-muted">{p.unit}, sample price</span></p>
                          <button type="button" onClick={() => (simple ? onAdd(p) : onOpen(p))} className={`${btn.base} ${btn.outline} relative z-[1] mt-3 w-full !py-2.5`} aria-label={`${simple ? 'Add to request list' : 'Choose options'}: ${p.name}`}>
                            {simple ? 'Add to request list' : 'Choose options'}
                          </button>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="rise rounded border border-ivory-300 bg-ivory-50 p-8">
                <h3 className="font-serif text-2xl text-brand-900">No sample matches that search</h3>
                <p className="mt-2 max-w-prose leading-relaxed">This demo holds {PRODUCTS.length} products. The printed catalogue holds far more, and staff can help with unlisted items.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="button" className={`${btn.base} ${btn.primary}`} onClick={() => { setQuery(''); setCategory('all') }}>Clear search and filters</button>
                  <button type="button" className={`${btn.base} ${btn.outline}`} onClick={() => onOpen(SPECIAL_ORDER)}>Ask for a special order</button>
                </div>
              </div>
            )}

            {browsing && !all && <button type="button" onClick={() => setAll(true)} className={`${btn.base} ${btn.primary} mt-8 w-full sm:w-auto`}>Show all {results.length} samples</button>}

            {pages.length > 0 && (
              <div className="mt-8 border-t border-ivory-300 pt-6">
                <h3 className="font-serif text-xl text-brand-900">Also in the printed catalogue</h3>
                <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                  {pages.map(([name, page, label]) => <li key={name}><a className={link} href={cataloguePage(page)} target="_blank" rel="noreferrer">{name}, p. {label}</a></li>)}
                </ul>
              </div>
            )}

            <details className="mt-10 border-y border-ivory-300">
              <summary className="cursor-pointer py-4 font-serif text-xl text-brand-900 marker:text-gold-500">Index to the full printed catalogue</summary>
              <p className="pb-4 text-muted">Each link opens the PDF at that page.</p>
              <ul className="gap-x-10 pb-6 sm:columns-2 xl:columns-3">
                {CATALOGUE_INDEX.map(([name, page, label]) => (
                  <li key={name} className="break-inside-avoid">
                    <a href={cataloguePage(page)} target="_blank" rel="noreferrer" className="flex items-baseline gap-2 py-1.5 hover:text-burgundy-700">
                      <span>{name}</span><span className="flex-1 border-b border-dotted border-muted/60" /><span className="text-sm tabular-nums">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
