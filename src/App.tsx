import { useEffect, useState } from 'react'
import { findProduct, type CategoryId, type Line, type Product } from './data'
import { Header } from './components/Header'
import { About, Categories, CustomOrders, Footer, Hero } from './components/Sections'
import { Catalogue } from './components/Catalogue'
import { ProductDialog } from './components/ProductDialog'
import { ListDrawer, RequestSection } from './components/Request'
import { useExit } from './components/ui'

const KEY = 'jpl-concept-request-list'

/** Only the item list is remembered between visits, never contact details. */
function loadLines(): Line[] {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(saved) ? saved.filter((l) => l && findProduct(l.item) && l.qty > 0 && l.options && typeof l.note === 'string') : []
  } catch {
    return []
  }
}

const scrollTo = (id: string) => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())

export default function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const [lines, setLines] = useState(loadLines)
  const [product, setProduct] = useState<Product | null>(null)
  const [drawer, setDrawer] = useState(false)
  const [toast, setToast] = useState('')
  const shownProduct = useExit(product)
  const shownDrawer = useExit(drawer || null)
  const shownToast = useExit(toast || null)

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(lines)) } catch { /* private mode */ } }, [lines])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 5000)
    return () => clearTimeout(t)
  }, [toast, lines])

  const add = (p: Product, qty = p.minQty ?? 1, options: Record<string, string> = {}, note = '') => {
    const id = JSON.stringify([p.item, options, note])
    setLines((ls) => ls.some((l) => l.id === id)
      ? ls.map((l) => (l.id === id ? { ...l, qty: Math.min(9999, l.qty + qty) } : l))
      : [...ls, { id, item: p.item, qty, options, note }])
    setProduct(null)
    setToast(`${p.name} added to your request list.`)
  }
  const list = {
    lines,
    setQty: (id: string, qty: number) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, qty } : l))),
    remove: (id: string) => { setToast(''); setLines((ls) => ls.filter((l) => l.id !== id)) },
  }

  return (
    <div id="top" className="bg-ivory-50 font-sans text-ink">
      <a href="#main" className="sr-only z-50 bg-brand-900 px-4 py-3 text-ivory-50 focus:not-sr-only focus:fixed focus:left-2 focus:top-2">Skip to content</a>
      <Header query={query} setQuery={setQuery} count={lines.length} onOpenList={() => { setToast(''); setDrawer(true) }} onOpenProduct={setProduct} onSearch={() => { setCategory('all'); scrollTo('catalogue') }} />
      <main id="main">
        <Hero onOpen={setProduct} />
        <Categories onPick={(c) => { setQuery(''); setCategory(c); scrollTo('catalogue') }} />
        <Catalogue {...{ query, setQuery, category, setCategory }} onOpen={setProduct} onAdd={(p) => add(p)} />
        <CustomOrders onAdd={add} onOpen={setProduct} />
        <RequestSection {...list} clear={() => setLines([])} onOpen={setProduct} />
        <About />
      </main>
      <Footer />

      {shownProduct && <ProductDialog key={shownProduct.item} open={!!product} product={shownProduct} onClose={() => setProduct(null)} onAdd={add} />}
      {shownDrawer && <ListDrawer open={drawer} {...list} onClose={() => setDrawer(false)} onReview={() => { setDrawer(false); scrollTo('order-blank') }} />}
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-40 p-4">
        {shownToast && (
          <div className={`${toast ? 'toast-in pointer-events-auto' : 'toast-out'} mx-auto flex max-w-lg items-center justify-between gap-4 rounded bg-brand-950 py-2 pl-5 pr-2 text-ivory-50 shadow-xl ring-1 ring-gold-500/60`}>
            <span className="text-[0.95rem]">{shownToast}</span>
            <button type="button" className="shrink-0 rounded px-3 py-2.5 font-semibold text-gold-300 hover:bg-ivory-50/10" onClick={() => { setToast(''); setDrawer(true) }}>View list</button>
          </div>
        )}
      </div>
    </div>
  )
}
