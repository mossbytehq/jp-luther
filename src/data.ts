import type { ArtName } from './art'

/* ------------------------------------------------------------------ *
 * Business facts. Sources: jpluther.com, the 2026-2027 catalogue and
 * the order form PDF linked there. See README for known discrepancies.
 * ------------------------------------------------------------------ */
const FILES = 'https://img1.wsimg.com/blobby/go/f8b2a2e0-b194-4eb4-8e7f-43e9e4c9e64a/downloads'

export const CATALOGUE_PDF = `${FILES}/1265e454-2641-47db-99ea-198025b44bfd/2026-2027%20complete%20resized%20for%20web2.pdf`
export const ORDER_FORM_PDF = `${FILES}/2098099d-631f-45e9-9e00-750647b5f945/orderform%20adjusted.pdf`
/** The company's own logo, from jpluther.com. Relative path, so it works under any Pages repo name. */
export const LOGO = { src: './jp-luther-logo.png', width: 800, height: 251 }
export const OFFICIAL_SITE = 'https://jpluther.com/'

export const CONTACT = {
  tollFree: '800-558-8292',
  local: '920-361-1555',
  email: 'jpluther@jpluther.com',
  ordersEmail: 'orders@jpluther.com',
  street: '173 S. Pearl St.',
  mailing: 'P.O. Box 344',
  city: 'Berlin, WI 54923',
  hours: 'Monday to Friday, 8:00 AM to 4:30 PM Central',
}

export const tel = (n: string) => `tel:+1${n.replace(/\D/g, '')}`

/** Printed pages are scanned as two-page spreads, so page 31 sits on PDF page 17. */
export const cataloguePage = (page: number) => `${CATALOGUE_PDF}#page=${Math.floor(page / 2) + 2}`

/* ------------------------------------------------------------------ */

export type CategoryId = 'aprons' | 'jewels' | 'apparel' | 'furnishings' | 'accessories' | 'custom'

export interface Category {
  id: CategoryId
  name: string
  blurb: string
  pages: string
}

export const CATEGORIES: Category[] = [
  { id: 'aprons', name: 'Aprons & regalia', blurb: 'Candidate, member, officer, Past Master and Grand Lodge aprons, with cases to keep them in.', pages: 'pp. 2–12' },
  { id: 'jewels', name: 'Officer jewels', blurb: 'Jewels, collars and cords for every station.', pages: 'pp. 38–41' },
  { id: 'apparel', name: 'Apparel', blurb: 'Shirts, jackets, hats and ties.', pages: 'pp. 32–33, 55–59' },
  { id: 'furnishings', name: 'Lodge furnishings', blurb: 'Drapes, gavels, flags, candles and ballots.', pages: 'pp. 30–31, 36' },
  { id: 'accessories', name: 'Accessories', blurb: 'Badges, coins, money clips and socks.', pages: 'pp. 13, 25, 37, 54' },
  { id: 'custom', name: 'Custom merchandise', blurb: 'Embroidered flap linings, engraved plaques, lodge coins and road signs, made with your lodge’s name and number.', pages: 'pp. 2, 25, 30, 33, 45' },
]

export const categoryName = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!.name

export interface ProductOption {
  label: string
  values: string[]
  /** Catalogue charges per unit ordered, by value. Included in the sample subtotal. */
  charges?: Record<string, number>
}

export interface Personalization {
  label: string
  hint: string
  required?: boolean
}

export interface Product {
  item: string
  name: string
  category: CategoryId
  /** null = quoted by staff */
  price: number | null
  unit: string
  page: number | null
  art: ArtName
  summary: string
  details: string[]
  options?: ProductOption[]
  personalization?: Personalization
  minQty?: number
  keywords?: string
}

const OFFICES = ['Worshipful Master', 'Senior Warden', 'Junior Warden', 'Treasurer', 'Secretary', 'Chaplain', 'Senior Deacon', 'Junior Deacon', 'Senior Steward', 'Junior Steward', 'Tyler']
const EMBLEMS = ['Master Mason', 'Past Master', 'Royal Arch', 'Knights Templar', 'Scottish Rite 32°', 'Shrine', 'Eastern Star', 'Other (describe below)']

const EMBROIDERY: Personalization = {
  label: 'Embroidery text',
  hint: 'Lodge name, number or a personal name. Catalogue rates: $10 for a first line, $5 for a second.',
}

export const PRODUCTS: Product[] = [
  {
    item: 'BL-14-1', name: 'Leather officer apron', category: 'aprons', price: 95, unit: 'each', page: 6, art: 'apronOfficer',
    summary: 'White leather with royal blue moiré borders and a chain-stitched emblem of office.',
    details: ['Royal blue satin lining', '1½" royal blue moiré borders', 'Royal blue rayon cord and tassels', 'All-Seeing Eye on the flap'],
    options: [{ label: 'Office', values: OFFICES }, { label: 'Wreath around emblem', values: ['No wreath', 'Small wreath (WSW)', 'Large wreath (WLW)'], charges: { 'Small wreath (WSW)': 25, 'Large wreath (WLW)': 35 } }],
    personalization: { label: 'Lodge number', hint: 'Can take the place of the All-Seeing Eye.' },
    keywords: 'master warden deacon steward secretary treasurer chaplain tyler blue lodge',
  },
  {
    item: '678-1', name: 'Officer jewel, 3"', category: 'jewels', price: 40, unit: 'each', page: 39, art: 'jewelSquare',
    summary: 'Single Blue Lodge officer’s jewel in a bright Silv-X finish.',
    details: ['3" size', 'Bright Silv-X finish', 'Gold plating available at $5 per jewel'],
    options: [{ label: 'Office', values: OFFICES }, { label: 'Finish', values: ['Silv-X', 'Gold plated'], charges: { 'Gold plated': 5 } }],
    keywords: 'silver square level plumb master warden blue lodge',
  },
  {
    item: '5-AD-SAT', name: 'Altar drape, blue satin', category: 'furnishings', price: 265, unit: 'each', page: 36, art: 'altar',
    summary: 'Royal blue satin with an embroidered emblem and gold fringe on each end.',
    details: ['76" long by 54" wide', 'Embroidered emblem', 'Gold fringe at both ends', 'Also offered in velvet as 5-AD-VEL'],
    personalization: { label: 'Lodge name and number', hint: 'Placed above or below the emblem. Tell us which.' },
    keywords: 'cloth cover embroidery fringe',
  },
  {
    item: '100', name: 'Micro Tech performance polo', category: 'apparel', price: 28, unit: 'each', page: 55, art: 'polo',
    summary: 'Moisture-wicking polo with your choice of embroidered emblem.',
    details: ['Snag and wrinkle resistant', '30+ UPF protection', 'Antimicrobial poly mesh'],
    options: [{ label: 'Size', values: ['M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'] }, { label: 'Color', values: ['Black', 'Carbon', 'Navy', 'Royal', 'White'] }, { label: 'Emblem', values: EMBLEMS }],
    personalization: EMBROIDERY, keywords: 'shirt golf embroidered',
  },
  {
    item: 'P-8010', name: 'Engraved plaque, 8" × 10"', category: 'custom', price: 40, unit: 'each', page: 45, art: 'plaque',
    summary: 'Presentation plaque with your choice of emblem and an engraved plate.',
    details: ['8" × 10"', 'Emblems for most Masonic bodies', 'Engraving at 20¢ per character', 'The catalogue asks for two weeks'],
    options: [{ label: 'Emblem', values: EMBLEMS }],
    personalization: { label: 'Engraving text', hint: 'Type it exactly as it should appear. Staff confirm engraving in writing.', required: true },
    keywords: 'award gift recognition mason of the year engraving',
  },
  {
    item: 'C-1013', name: 'King Hiram upright gavel', category: 'furnishings', price: 45, unit: 'each', page: 31, art: 'gavel',
    summary: 'Polished walnut upright gavel with a Masonic emblem and its own sound block.',
    details: ['10½" upright gavel', '3½" sound block', 'Polished walnut'],
    keywords: 'wood master hammer maul',
  },
  {
    item: 'L-1599', name: 'Master’s wool top hat', category: 'apparel', price: 60, unit: 'each', page: 32, art: 'topHat',
    summary: 'Satin-lined wool top hat with a sweatband.',
    details: ['Wool with satin lining', 'Sweatband', 'Made in USA'],
    options: [{ label: 'Size', values: ['S', 'M', 'L', 'XL'] }],
    keywords: 'worshipful master hat',
  },
  {
    item: '190-E', name: 'Engraved name badge', category: 'accessories', price: 11, unit: 'each', page: 13, art: 'badge',
    summary: 'Name badge engraved with the wearer’s name, lodge and emblem.',
    details: ['1¼" × 3"', 'Engraved emblem', 'Magnetic back adds $2'],
    options: [{ label: 'Color', values: ['Blue', 'Black', 'Purple', 'Red', 'White', 'Silver', 'Gold'] }, { label: 'Back', values: ['Pocket insert', 'Magnetic', 'Clutch and post', 'Safety pin'], charges: { Magnetic: 2 } }],
    personalization: { label: 'Badge text', hint: 'Name, lodge name and number, and title.', required: true },
    keywords: 'name tag engraving pin',
  },
  {
    item: '7003W', name: 'Masonic challenge coin', category: 'accessories', price: 5, unit: 'each', page: 25, art: 'coin',
    summary: 'Heavy full-color coin with Masonic symbolism on both faces.',
    details: ['1¾" diameter', '⅛" thick', 'Full-color 3D design'],
    keywords: 'pocket piece gift souvenir',
  },
  {
    item: 'BCS-15-1', name: 'Deluxe Crown Satin officer apron', category: 'aprons', price: 100, unit: 'each', page: 7, art: 'apronDeluxe',
    summary: 'Detailed computerized embroidery on dry-cleanable white twill, with blue velvet trim.',
    details: ['13" × 15"', 'Rich blue velvet trim', 'Blue polyester lining', 'Royal blue rayon cord and tassels'],
    options: [{ label: 'Office', values: OFFICES }],
    keywords: 'embroidered velvet master warden deacon set',
  },
  {
    item: '22-C-D', name: 'Best Value candidate apron', category: 'aprons', price: 460, unit: 'per dozen', page: 3, art: 'apronPlain',
    summary: 'White leather candidate apron with cotton lining and cotton cord.',
    details: ['13" × 15" with 6" flap', 'Edges bound in fine white cotton', 'Sold by the dozen'],
    options: [{ label: 'Masonic Record insert', values: ['Style 4, lodge details printed', 'Style 5, write-in blank', 'None'] }],
    personalization: { label: 'Lodge name, number, city and state', hint: 'Printed on the Style 4 record insert.' },
    keywords: 'lambskin entered apprentice new member dozen',
  },
  {
    item: 'M-33-LT-S', name: 'Presentation apron, light blue', category: 'aprons', price: 80, unit: 'each', page: 3, art: 'apronLight',
    summary: 'White leather with light blue moiré borders and a printed emblem in a wreath.',
    details: ['Size 13" × 15"', '1½" moiré ribbon borders', 'Satin lining to match', 'White and royal borders also listed'],
    keywords: 'master mason gift best quality',
  },
  {
    item: '675-B', name: 'Deluxe traveling apron case', category: 'aprons', price: 90, unit: 'each', page: 12, art: 'case',
    summary: 'Black leatherette case with blue nylon lining and a pocket for gloves and collar.',
    details: ['17" × 21"', 'Straps hold one apron in place', 'Zips around three sides', 'Purple (675-P) and red (675-R) linings listed'],
    personalization: { label: 'Gold stamping', hint: 'Up to 3 lines of 25 characters. Catalogue rate: $20 per line (GSC).' },
    keywords: 'bag storage carry',
  },
  {
    item: '678-1-11', name: 'Officer jewel set of 11, 3"', category: 'jewels', price: 400, unit: 'per set', page: 39, art: 'jewelSet',
    summary: 'A full set of eleven Blue Lodge officers’ jewels.',
    details: ['Eleven 3" jewels', 'Bright Silv-X finish', 'Gold plating at $5 per jewel, $55 for the set', '4" set listed as 678-2-11'],
    // $5 per jewel, eleven jewels in the set
    options: [{ label: 'Finish', values: ['Silv-X', 'Gold plated'], charges: { 'Gold plated': 55 } }],
    keywords: 'new lodge blue lodge silver',
  },
  {
    item: 'RBL-33-G', name: 'Past Master jewel with square', category: 'jewels', price: 56, unit: 'each', page: 39, art: 'jewelPM',
    summary: 'Past Master’s jewel with compasses, quadrant and square in gold.',
    details: ['Gold finish', 'Silvex version listed as RBL-33-S'],
    keywords: 'gift installation past master',
  },
  {
    item: '6', name: 'Officer collar, blue velvet', category: 'jewels', price: 32, unit: 'each', page: 38, art: 'collar',
    summary: 'Two-inch royal blue velvet collar for wearing an officer’s jewel.',
    details: ['2" wide', 'Royal blue velvet', '3" version listed as No. 7', 'Made in USA'],
    keywords: 'jewel collar cord regalia',
  },
  {
    item: '480', name: 'Team Leader soft shell jacket', category: 'apparel', price: 48, unit: 'each', page: 33, art: 'jacket',
    summary: 'Breathable three-layer jacket with a left-chest emblem included.',
    details: ['Wind and water resistant', '94% polyester, 6% spandex', 'Color-matched zipper with chin guard'],
    options: [{ label: 'Size', values: ['M', 'L', 'XL', '2XL', '3XL', '4XL'] }, { label: 'Color', values: ['Black', 'Gold', 'Light blue', 'Dark navy', 'Red', 'Royal'] }, { label: 'Emblem', values: EMBLEMS }],
    personalization: EMBROIDERY, keywords: 'coat outerwear embroidered',
  },
  {
    item: '224', name: 'Emblem-embroidered cap', category: 'apparel', price: 15, unit: 'each', page: 32, art: 'cap',
    summary: 'Solid cotton twill cap with your choice of embroidered emblem.',
    details: ['Solid front and back', 'Cotton twill'],
    options: [{ label: 'Color', values: ['Navy', 'Royal', 'Light blue', 'Red', 'Black', 'White'] }, { label: 'Emblem', values: EMBLEMS }],
    personalization: { label: 'Embroidery text', hint: 'Lodge number or title. Catalogue rates: $10 for a first line, $5 for a second.' },
    keywords: 'hat baseball',
  },
  {
    item: '2200-1', name: 'Masonic tie, navy', category: 'apparel', price: 20, unit: 'each', page: 59, art: 'tie',
    summary: 'Navy necktie with a small repeated square and compasses.',
    details: ['Navy', 'Many other patterns shown on catalogue page 59'],
    keywords: 'necktie formal',
  },
  {
    item: '5918', name: 'Superior wax candles', category: 'furnishings', price: 55, unit: 'box of 24', page: 36, art: 'candles',
    summary: 'Slow-burning polar white candles for the lodge room.',
    details: ['⅞" diameter × 13½" tall', '24 candles per box'],
    keywords: 'lights altar',
  },
  {
    item: 'N-35-MAS-FG', name: 'Masonic flag, 3\' × 5\'', category: 'furnishings', price: 70, unit: 'each', page: 30, art: 'flag',
    summary: 'Royal blue nylon flag with a large white emblem and brass grommets.',
    details: ['Sunlight-resistant nylon', '28" emblem', 'Parade hem version listed as N-35-MAS-PH'],
    keywords: 'banner outdoor parade',
  },
  {
    item: '707WCB', name: 'White china ballot balls', category: 'furnishings', price: 5, unit: 'per 100', page: 36, art: 'ballots',
    summary: 'White china balls for the ballot box.',
    details: ['100 per pack', 'Black balls (707BCB) and black cubes (707BWC) listed'],
    keywords: 'voting ballot box cubes',
  },
  {
    item: '4000-1', name: 'Masonic money clip', category: 'accessories', price: 15, unit: 'each', page: 37, art: 'moneyClip',
    summary: 'Gold-tone money clip with a square and compasses medallion.',
    details: ['Other fraternal emblems shown on catalogue page 37'],
    keywords: 'gift wallet',
  },
  {
    item: 'M-59-BK-L', name: 'Masonic dress socks', category: 'accessories', price: 9, unit: 'per pair', page: 54, art: 'socks',
    summary: 'Black dress socks with a gold square and compasses.',
    details: ['Fits sizes 9–13', 'Sizes 5–9 listed as M-59-BK-M', 'Made in USA'],
    keywords: 'gift formal',
  },
  {
    item: 'EMF', name: 'Embroidered flap lining', category: 'custom', price: 20, unit: 'one line', page: 2, art: 'flap',
    summary: 'A gold rayon script inscription on the lining of an apron flap.',
    details: ['One line $20 (EMF-1)', 'Two or three lines $25 (EMF-3)', 'Four lines, the maximum, $30 (EMF-4)', 'For officer and Past Master aprons'],
    personalization: { label: 'Inscription', hint: 'Up to four lines: a year, a name, a lodge name and number.', required: true },
    keywords: 'embroidery inscription past master personalized',
  },
  {
    item: '7003W-P', name: 'Challenge coin with your lodge name', category: 'custom', price: 6, unit: 'each, minimum 100', page: 25, art: 'coin', minQty: 100,
    summary: 'The challenge coin customized with your lodge name and number for an anniversary.',
    details: ['1¾" diameter, full color', 'Minimum order of 100', 'Fully custom artwork is quoted by staff'],
    personalization: { label: 'Lodge name, number and anniversary', hint: 'Staff confirm the design with you before anything is struck.', required: true },
    keywords: 'commemorative anniversary',
  },
  {
    item: '824-R', name: 'Reflective lodge road sign', category: 'custom', price: 100, unit: 'each', page: 30, art: 'sign',
    summary: 'Aluminum road sign with your lodge name and meeting nights.',
    details: ['8" × 24" reflective aluminum', 'Up to three lines', 'Not returnable', 'Confirmed in writing or by email'],
    personalization: { label: 'Sign text', hint: 'Up to three lines, such as lodge name, meeting nights and time.', required: true },
    keywords: 'outdoor meeting street',
  },
]

/** Not in the grid: opened from the special-order buttons. */
export const SPECIAL_ORDER: Product = {
  item: 'SPECIAL', name: 'Special-order enquiry', category: 'custom', price: null, unit: 'quoted by staff', page: null, art: 'flap',
  summary: 'Describe what your lodge needs, listed in the catalogue or not. Staff may be able to make it or find it.',
  details: ['No price until staff have reviewed it', 'Staff decide which custom work they can accept'],
  personalization: { label: 'What do you need?', hint: 'Include sizes, colors, emblem, wording and the date you need it by.', required: true },
}

export const findProduct = (item: string) => (item === SPECIAL_ORDER.item ? SPECIAL_ORDER : PRODUCTS.find((p) => p.item === item))

/** The printed catalogue's own table of contents: [heading, first page, page label] */
export const CATALOGUE_INDEX: [string, number, string][] = [
  ['Aprons', 2, '2–11, 26'], ['Apron & hat cases', 12, '12'], ['Badges', 13, '13'], ['Banquet supplies', 13, '13'],
  ['Belt buckles', 14, '14'], ['Bibles', 14, '14'], ['Books', 15, '15–16'], ['Candidate supplies', 17, '17'],
  ['Car emblems', 18, '18–19'], ['Cards', 20, '20–21'], ['Certificates', 22, '22–24'], ['Coins', 25, '25'],
  ['Cuff links', 26, '26'], ['Drinkware', 27, '27–28'], ['Facemasks', 28, '28'], ['Fezzes & funeral supplies', 29, '29'],
  ['Flags & signs', 30, '30'], ['Gavels', 31, '31'], ['Hats', 32, '32'], ['Jackets', 33, '33'], ['Jewelry', 34, '34'],
  ['Key tags & knives', 35, '35'], ['Lodge furnishings', 36, '36'], ['Money clips', 37, '37'], ['Officer collars & cords', 38, '38'],
  ['Officer jewels', 39, '39–41'], ['Patches & pens', 42, '42'], ['Pins', 43, '43–44'], ['Plaques', 45, '45'], ['Rings', 46, '46–51'],
  ['Secretary supplies', 52, '52–53'], ['Shirt studs', 54, '54'], ['Shirts', 55, '55'], ['Tie bars', 56, '56'], ['Tie tacks', 57, '57'],
  ['Ties', 58, '58–59'], ['Wallets', 60, '60'], ['Watches', 61, '61–62'], ['Working tools', 63, '63'],
]

const flat = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '')
/** "gavels" should find "gavel". */
const stem = (t: string) => (t.length > 3 ? t.replace(/s$/, '') : t)
const terms = (q: string) => flat(q).split(/\s+/).filter(Boolean).map(stem)

const haystacks = new Map(
  PRODUCTS.map((p) => [p.item, flat([p.item, p.name, categoryName(p.category), p.summary, p.keywords ?? ''].join(' '))]),
)

export function searchProducts(query: string, category: CategoryId | 'all'): Product[] {
  const t = terms(query)
  const compact = flat(query).replace(/ /g, '')
  const hits = PRODUCTS.filter((p) => {
    if (category !== 'all' && p.category !== category) return false
    return t.every((w) => haystacks.get(p.item)!.includes(w))
  })
  if (!compact) return hits
  // Item-number matches first, then name matches.
  const rank = (p: Product) => (flat(p.item).startsWith(compact) ? 0 : t.some((w) => flat(p.name).includes(w)) ? 1 : 2)
  return hits.sort((a, b) => rank(a) - rank(b))
}

export function searchIndex(query: string) {
  const t = terms(query)
  return t.length ? CATALOGUE_INDEX.filter(([name]) => t.some((w) => w.length > 2 && flat(name).includes(w))) : []
}

export const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

/* ------------------------------ Request list ------------------------------ */

export interface Line {
  id: string
  item: string
  qty: number
  options: Record<string, string>
  note: string
}

/** Listed charges for the chosen options, per unit. */
export const optionCharges = (p: Product, options: Record<string, string>) =>
  (p.options ?? []).reduce((sum, o) => sum + (o.charges?.[options[o.label]] ?? 0), 0)

/** Price per unit including listed option charges. Lettering, engraving and stamping are
    left to staff, except flap linings, whose listed price is set by the number of lines. */
export function unitPrice(line: Line): number | null {
  const p = findProduct(line.item)
  if (!p) return null
  if (p.item === 'EMF') {
    const n = line.note.split('\n').filter((l) => l.trim()).length
    return n >= 4 ? 30 : n >= 2 ? 25 : 20
  }
  return p.price === null ? null : p.price + optionCharges(p, line.options)
}
