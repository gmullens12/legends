'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { ShoppingCart, Search, Sparkles, ShieldCheck, Package, Truck, CreditCard, Instagram, Facebook, Youtube, Plus, Minus, X, Star } from 'lucide-react'
import clsx from 'clsx'

type Product = {
  id: string
  title: string
  price: number
  image: string
  tag: string
  rating: number
}

const CATEGORIES = [
  { key: 'pokemon', label: 'Pokémon' },
  { key: 'sports', label: 'Sports' },
  { key: 'supplies', label: 'Supplies' },
]

const FEATURED: Product[] = [
  { id: 'pika-vmax-001', title: 'Pikachu VMAX (Secret) — 2020 Vivid Voltage', price: 189.99, image: 'https://images.unsplash.com/photo-1612182062535-4c0b3f3e5b3a?q=80&w=1600&auto=format&fit=crop', tag: 'Pokémon', rating: 5 },
  { id: 'topps-rc-2023-01', title: '2023 Topps Chrome Rookie Auto — Baseball', price: 249.0, image: 'https://images.unsplash.com/photo-1617043983671-adaadcaa55b6?q=80&w=1600&auto=format&fit=crop', tag: 'Sports', rating: 5 },
  { id: 'charizard-151-psa10', title: 'Charizard ex 151 — PSA 10', price: 399.0, image: 'https://images.unsplash.com/photo-1612036781288-0e5f0f1e0c2b?q=80&w=1600&auto=format&fit=crop', tag: 'Pokémon', rating: 5 },
  { id: 'nba-prizm-sealed-24', title: '2024 Panini Prizm Basketball — Mega Box (Sealed)', price: 109.0, image: 'https://images.unsplash.com/photo-1546549039-49eefa6a9a4c?q=80&w=1600&auto=format&fit=crop', tag: 'Sports', rating: 5 },
]

const NEW_ARRIVALS: Product[] = [
  { id: 'megaray-xy-psa10', title: 'Mega Rayquaza EX — PSA 10', price: 549.0, image: 'https://images.unsplash.com/photo-1612817159949-d04e2c41f2cf?q=80&w=1600&auto=format&fit=crop', tag: 'Pokémon', rating: 5 },
  { id: 'nfl-qb-rc-auto', title: 'NFL Star QB Rookie Auto — /99', price: 699.0, image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1600&auto=format&fit=crop', tag: 'Sports', rating: 5 },
  { id: 'etb-151', title: 'Pokémon 151 — Elite Trainer Box (Sealed)', price: 49.0, image: 'https://images.unsplash.com/photo-1606813907291-76bb1600a28f?q=80&w=1600&auto=format&fit=crop', tag: 'Sealed', rating: 5 },
]

function currency(n: number) {
  return `$${n.toFixed(2)}`
}

function Stars({ value = 5 }: { value?: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`Rating ${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={clsx('h-4 w-4', i < Math.round(value) ? 'fill-current' : 'fill-transparent')} />
      ))}
    </div>
  )
}

export default function Page() {
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState<{id:string, qty:number}[]>([])
  const [activeTab, setActiveTab] = useState('pokemon')
  const catalog = useMemo(() => [...FEATURED, ...NEW_ARRIVALS], [])

  const fullCart = cart.map(c => ({...catalog.find(p => p.id === c.id)!, qty: c.qty }))
  const subtotal = fullCart.reduce((s, i) => s + i.price * i.qty, 0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const byTab = catalog.filter(p => activeTab === 'all' ? true : p.tag.toLowerCase().includes(activeTab))
    if (!q) return byTab
    return byTab.filter(p => p.title.toLowerCase().includes(q))
  }, [catalog, query, activeTab])

  function addToCart(id: string) {
    setCart(prev => {
      const found = prev.find(p => p.id === id)
      if (found) return prev.map(p => p.id === id ? {...p, qty: p.qty + 1} : p)
      return [...prev, { id, qty: 1 }]
    })
    setCartOpen(true)
  }
  function changeQty(id: string, delta: number) {
    setCart(prev => prev.map(p => p.id === id ? {...p, qty: Math.max(1, p.qty + delta)} : p))
  }
  function removeItem(id: string) {
    setCart(prev => prev.filter(p => p.id !== id))
  }

  return (
    <div className="min-h-screen">
      {/* Top Bar */}
      <div className="w-full border-b bg-white/80 backdrop-blur sticky top-0 z-40">
        <div className="container">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6" />
              <span className="text-xl font-bold tracking-tight">Legends & Rookies LLC</span>
              <span className="ml-2 hidden sm:inline-flex rounded-full border px-3 py-1 text-xs">Buy • Sell • Trade</span>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <a href="#shop" className="text-sm hover:underline">Shop</a>
              <a href="#sell" className="text-sm hover:underline">Sell to Us</a>
              <a href="#drops" className="text-sm hover:underline">Upcoming Drops</a>
              <a href="#about" className="text-sm hover:underline">About</a>
              <a href="#contact" className="text-sm hover:underline">Contact</a>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative hidden sm:block">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search cards, sets, or players…"
                  className="pl-9 w-64 h-9 rounded-md border px-3 text-sm"
                />
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              </div>
              <button onClick={() => setCartOpen(true)} className="relative inline-flex items-center gap-2 h-9 rounded-md border px-3 text-sm">
                <ShoppingCart className="h-4 w-4" />
                Cart
                {cart.length > 0 && (
                  <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-900 px-1 text-xs font-medium text-white">
                    {cart.reduce((s, i) => s + i.qty, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1584285959949-1f4d8e2cf236?q=80&w=2400&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="container py-16 lg:py-24 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Buy • Sell • Trade <span className="text-slate-500">Pokémon & Sports Cards</span></h1>
            <p className="mt-4 text-lg text-slate-600 max-w-prose">
              Welcome to <strong>Legends & Rookies LLC</strong> — your hub for singles, sealed product, and graded slabs. We pay top rates and ship fast.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#shop" className="inline-flex h-10 items-center rounded-md bg-slate-900 px-5 text-white">Shop Cards</a>
              <a href="#sell" className="inline-flex h-10 items-center rounded-md border px-5">Get a Cash Offer</a>
            </div>
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Authenticity Guaranteed</span>
              <span className="inline-flex items-center gap-2"><Truck className="h-4 w-4" /> Fast, Secure Shipping</span>
              <span className="inline-flex items-center gap-2"><CreditCard className="h-4 w-4" /> Safe Checkout</span>
            </div>
          </div>
          <div className="rounded-xl border bg-white shadow">
            <div className="p-4 border-b font-semibold flex items-center gap-2"><Package className="h-5 w-5" /> Featured Sealed Drop</div>
            <div className="p-4 space-y-4">
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl">
                <Image src="https://images.unsplash.com/photo-1599940834166-5cde78b9c62b?q=80&w=1600&auto=format&fit=crop" alt="Sealed product" fill className="object-cover" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold leading-tight">Pokémon 151 — Elite Trainer Box</p>
                  <p className="text-sm text-slate-600">Limit 2 per customer</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">$49.00</p>
                  <button className="mt-2 inline-flex h-10 items-center rounded-md bg-slate-900 px-4 text-white" onClick={() => addToCart('etb-151')}>Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="container py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black tracking-tight">Shop the Catalog</h2>
            <p className="text-slate-600">Fresh pulls, vintage icons, and everything in between.</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => setActiveTab('all')} className={clsx('rounded-full px-3 py-1 text-sm border', activeTab==='all'?'bg-slate-900 text-white':'bg-white')}>All</button>
            {CATEGORIES.map(c => (
              <button key={c.key} onClick={() => setActiveTab(c.key)} className={clsx('rounded-full px-3 py-1 text-sm border', activeTab===c.key?'bg-slate-900 text-white':'bg-white')}>{c.label}</button>
            ))}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(p => (
            <div key={p.id} className="group overflow-hidden rounded-xl border bg-white">
              <div className="relative">
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-105 transition" />
                </div>
                <span className="absolute left-3 top-3 inline-flex rounded px-2 py-0.5 text-xs bg-white/90 border">{p.tag}</span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold leading-tight line-clamp-2">{p.title}</p>
                    <div className="mt-1"><Stars value={p.rating} /></div>
                  </div>
                  <p className="shrink-0 text-right text-lg font-bold">{currency(p.price)}</p>
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="inline-flex h-10 items-center rounded-md bg-slate-900 px-4 text-white" onClick={() => addToCart(p.id)}>
                    <ShoppingCart className="mr-2 h-4 w-4" /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile category pills */}
        <div className="mt-6 flex gap-2 md:hidden overflow-x-auto pb-1">
          <button onClick={() => setActiveTab('all')} className={clsx('rounded-full px-3 py-1 text-sm border', activeTab==='all'?'bg-slate-900 text-white':'bg-white')}>All</button>
          {CATEGORIES.map(c => (
            <button key={c.key} onClick={() => setActiveTab(c.key)} className={clsx('rounded-full px-3 py-1 text-sm border', activeTab===c.key?'bg-slate-900 text-white':'bg-white')}>{c.label}</button>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="bg-slate-50/60">
        <div className="container py-12">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-black tracking-tight">New Arrivals</h2>
              <p className="text-slate-600">Hot off the press — updated weekly.</p>
            </div>
            <a href="#shop" className="text-sm font-medium hover:underline">View all</a>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {NEW_ARRIVALS.map(p => (
              <div key={p.id} className="overflow-hidden rounded-xl border bg-white">
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold leading-tight line-clamp-2">{p.title}</p>
                      <span className="inline-flex rounded px-2 py-0.5 text-xs bg-white/90 border mt-1">{p.tag}</span>
                    </div>
                    <p className="shrink-0 text-right text-lg font-bold">{currency(p.price)}</p>
                  </div>
                  <button className="mt-4 w-full inline-flex h-10 items-center justify-center rounded-md bg-slate-900 px-4 text-white" onClick={() => addToCart(p.id)}>
                    <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sell to Us */}
      <section id="sell" className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-2xl font-black tracking-tight">We Buy Collections & Singles</h2>
            <p className="mt-3 text-slate-600">Get a fast, fair offer — we pay via PayPal, Zelle, or check, and provide insured labels for big deals.</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li>• Modern & vintage sports (RCs, autos, short prints)</li>
              <li>• Pokémon (WOTC to present, sealed & graded welcome)</li>
              <li>• Graded/slabbed cards (PSA, BGS, CGC)</li>
            </ul>
          </div>
          <div className="rounded-xl border bg-white">
            <div className="p-4 border-b font-semibold">Request a Cash Offer</div>
            <div className="p-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input placeholder="Name" className="h-10 rounded-md border px-3 text-sm" />
                <input placeholder="Email" type="email" className="h-10 rounded-md border px-3 text-sm" />
              </div>
              <input placeholder="Phone (optional)" className="h-10 rounded-md border px-3 text-sm" />
              <input placeholder="What are you selling? (sets, quantity, condition)" className="h-10 rounded-md border px-3 text-sm" />
              <button className="w-full inline-flex h-10 items-center justify-center rounded-md bg-slate-900 px-4 text-white">Submit</button>
              <p className="text-xs text-slate-500">Form demo only. Hook this to your email, CRM, or Shopify app.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Drops */}
      <section id="drops" className="bg-slate-50/60">
        <div className="container py-12">
          <h2 className="text-2xl font-black tracking-tight">Upcoming Drops</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              { title: 'Pokémon — Scarlet & Violet Set', eta: 'Sept 2025 • ETBs & Booster Bundles' },
              { title: 'Panini Prizm Football', eta: 'Oct 2025 • Blasters, Megas, Hobbies' },
              { title: 'Topps Chrome Update', eta: 'Nov 2025 • Sealed & Singles' },
            ].map((d, i) => (
              <div key={i} className="rounded-xl border bg-white">
                <div className="p-4 border-b font-semibold">{d.title}</div>
                <div className="p-4">
                  <p className="text-sm text-slate-600">ETA: {d.eta}</p>
                  <button className="mt-4 w-full inline-flex h-10 items-center justify-center rounded-md border px-4">Notify Me</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-2xl font-black tracking-tight">About Legends & Rookies LLC</h2>
            <p className="mt-3 text-slate-600">Founded in Ohio, we’re collectors first. Our mission is to build a trustworthy shop that treats every order like a grail pull — with accurate grading, secure packaging, and quick turnaround.</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1"><ShieldCheck className="h-4 w-4" /> Verified Inventory</span>
              <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1"><Truck className="h-4 w-4" /> 24–48h Dispatch</span>
              <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1"><CreditCard className="h-4 w-4" /> Easy Returns</span>
            </div>
          </div>
          <div className="rounded-xl border bg-white">
            <div className="p-4 border-b font-semibold">Store Policies</div>
            <div className="p-4 space-y-2 text-sm text-slate-700">
              <p>• All singles are NM/M unless stated otherwise.</p>
              <p>• Graded cards shipped in graded sleeves & boxed.</p>
              <p>• Sealed product is factory sealed (no returns if opened).</p>
              <p>• Domestic shipping with tracking & insurance options.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter & Socials */}
      <section className="bg-slate-900 text-white">
        <div className="container py-12 grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="text-2xl font-black tracking-tight">Join the Drop List</h3>
            <p className="mt-2 text-slate-300">Get early access to restocks, breaks, and show schedules.</p>
            <div className="mt-4 flex gap-2">
              <input placeholder="you@email.com" className="h-10 rounded-md bg-white px-3 text-sm text-slate-900" />
              <button className="inline-flex h-10 items-center rounded-md bg-white/10 px-4 hover:bg-white/20">Subscribe</button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><Instagram className="h-5 w-5" /></a>
            <a href="#" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><Facebook className="h-5 w-5" /></a>
            <a href="#" aria-label="YouTube" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><Youtube className="h-5 w-5" /></a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container py-12">
        <div className="rounded-xl border bg-white">
          <div className="p-4 border-b font-semibold">Contact & Store Info</div>
          <div className="p-4 grid gap-6 md:grid-cols-3">
            <div>
              <h4 className="font-semibold">Email</h4>
              <p className="text-sm text-slate-600">support@legendsandrookies.com</p>
            </div>
            <div>
              <h4 className="font-semibold">Location</h4>
              <p className="text-sm text-slate-600">Ohio, USA — Online & show circuit</p>
            </div>
            <div>
              <h4 className="font-semibold">Hours</h4>
              <p className="text-sm text-slate-600">Mon–Sat: 10am–6pm ET</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="container py-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-600">
          <p>© {new Date().getFullYear()} Legends & Rookies LLC. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Refunds</a>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setCartOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full sm:max-w-md bg-white shadow-xl flex flex-col">
            <div className="p-4 border-b flex items-center justify-between">
              <div className="font-semibold">Your Cart</div>
              <button onClick={() => setCartOpen(false)}><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 space-y-4 overflow-auto p-4">
              {fullCart.length === 0 ? (
                <p className="text-sm text-slate-600">Your cart is empty. Find something legendary!</p>
              ) : (
                fullCart.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative h-16 w-16 overflow-hidden rounded">
                      <Image src={item.image} alt="" fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium leading-tight">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.tag}</p>
                      <div className="mt-1 inline-flex items-center gap-2">
                        <button className="h-7 w-7 rounded border inline-flex items-center justify-center" onClick={() => changeQty(item.id, -1)}><Minus className="h-4 w-4" /></button>
                        <span className="w-6 text-center text-sm">{item.qty}</span>
                        <button className="h-7 w-7 rounded border inline-flex items-center justify-center" onClick={() => changeQty(item.id, +1)}><Plus className="h-4 w-4" /></button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{currency(item.price * item.qty)}</p>
                      <button className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded hover:bg-slate-100" onClick={() => removeItem(item.id)}>
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="border-t p-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-semibold">{currency(subtotal)}</span>
              </div>
              <button className="h-11 w-full rounded-md bg-slate-900 text-white">Checkout</button>
              <p className="text-xs text-slate-500">Secure payments with Stripe · Ships within 24–48h</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
