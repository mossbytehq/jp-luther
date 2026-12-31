import { useEffect, useRef, useState } from 'react'
import { LOGO, cataloguePage, searchIndex, searchProducts, type Product } from '../data'
import { Art } from '../art'
import { Icon } from './ui'

const NAV = [
  ['Catalogue', '#catalogue'],
  ['Categories', '#categories'],
  ['Custom orders', '#custom'],
  ['About', '#about'],
  ['Contact', '#contact'],
]

interface Props {
  query: string
  setQuery: (q: string) => void
  onSearch: () => void
  onOpenProduct: (p: Product) => void
  count: number
  onOpenList: () => void
}

function Search({ query, setQuery, onSearch, onOpenProduct }: Omit<Props, 'count' | 'onOpenList'>) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLFormElement>(null)
  const products = searchProducts(query, 'all')
  const pages = searchIndex(query)

  useEffect(() => {
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [])

  return (
    <form
      ref={box} role="search" className="relative w-full"
      onSubmit={(e) => { e.preventDefault(); setOpen(false); onSearch() }}
      onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false) }}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    >
      <label htmlFor="site-search" className="sr-only">Search products by name, item number or office</label>
      <input
        id="site-search" type="search" autoComplete="off" value={query}
        placeholder="Search by product, item no. or office"
        className="h-12 w-full rounded border border-brand-900/40 bg-white pl-4 pr-14 text-base text-ink placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
      />
      <button type="submit" aria-label="Search the catalogue" className="absolute right-0 top-0 grid h-12 w-12 place-items-center rounded-r transition-colors bg-brand-900 text-ivory-50 hover:bg-brand-800">
        <Icon name="search" />
      </button>
      {open && query.trim() && (
        <div className="drop absolute inset-x-0 top-full z-10 mt-1 max-h-[65vh] overflow-y-auto rounded border border-brand-900/25 bg-ivory-50 shadow-xl">
          {products.slice(0, 5).map((p) => (
            <button key={p.item} type="button" className="flex w-full items-center gap-3 border-b border-ivory-300 px-3 py-2 text-left hover:bg-ivory-200" onClick={() => { setOpen(false); onOpenProduct(p) }}>
              <Art name={p.art} className="h-11 w-14 shrink-0" />
              <span className="min-w-0"><span className="block truncate font-semibold text-brand-900">{p.name}</span><span className="text-sm text-muted">No. {p.item}</span></span>
            </button>
          ))}
          {products.length > 5 && <button type="submit" className="w-full px-4 py-3 text-left font-semibold text-brand-900 hover:bg-ivory-200">Show all {products.length} sample products</button>}
          {pages.slice(0, 4).map(([name, page, label]) => (
            <a key={name} href={cataloguePage(page)} target="_blank" rel="noreferrer" className="flex justify-between gap-4 border-t border-ivory-300 px-4 py-2.5 text-sm hover:bg-ivory-200">
              <span>{name} in the printed catalogue (PDF)</span><span className="whitespace-nowrap text-muted">p. {label}</span>
            </a>
          ))}
          {!products.length && !pages.length && <p className="px-4 py-4 text-sm">No sample matches “{query}”. The full catalogue lists many more items.</p>}
        </div>
      )}
    </form>
  )
}

export function Header(props: Props) {
  const [menu, setMenu] = useState(false)
  return (
    <>
      <p className="bg-brand-950 px-4 py-2 text-center text-[0.8rem] leading-snug text-ivory-200">
        Independent website redesign concept by MossByte Agency. Not the official J.P. Luther website.
      </p>
      <header className="sticky top-0 z-30 border-b border-brand-900/20 bg-ivory-50 lg:border-b-0">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6 lg:grid-cols-[auto_1fr_auto] lg:gap-x-12">
          <a href="#top" className="justify-self-start">
            <img {...LOGO} alt="J.P. Luther Co., established in 1902" className="h-12 w-auto lg:h-14" />
          </a>
          <div className="order-last col-span-2 lg:order-none lg:col-span-1"><Search {...props} /></div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={props.onOpenList} className="inline-flex h-12 items-center gap-2 rounded border border-brand-900/40 px-3 font-semibold text-brand-900 hover:border-brand-900" aria-label={`Open request list, ${props.count} ${props.count === 1 ? 'item' : 'items'}`}>
              <Icon name="list" />
              <span className="hidden sm:inline">Request list</span>
              <span key={props.count} className={`${props.count ? 'pop' : ''} grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs tabular-nums ${props.count ? 'bg-burgundy-700 text-white' : 'bg-ivory-300 text-ink'}`}>{props.count}</span>
            </button>
            <button type="button" className="grid h-12 w-12 place-items-center rounded border border-brand-900/40 text-brand-900 lg:hidden" aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}>
              <Icon name={menu ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
        <nav aria-label="Main" className="hidden bg-brand-900 lg:block">
          <ul className="mx-auto flex max-w-7xl px-3">
            {NAV.map(([label, href]) => <li key={href}><a href={href} className="nav-link relative block px-3 py-2.5 text-[0.95rem] text-ivory-100 transition-colors hover:text-white">{label}</a></li>)}
          </ul>
        </nav>
        <nav id="mobile-nav" aria-label="Main" inert={!menu} className={`${menu ? '' : 'invisible -translate-y-2 opacity-0'} transition-all duration-200 ease-out absolute inset-x-0 top-full border-t border-brand-900/20 bg-brand-900 shadow-xl lg:hidden`}>
          <ul>{NAV.map(([label, href]) => <li key={href} className="border-b border-ivory-50/15"><a href={href} onClick={() => setMenu(false)} className="block px-6 py-4 font-serif text-lg text-ivory-50">{label}</a></li>)}</ul>
        </nav>
      </header>
    </>
  )
}
