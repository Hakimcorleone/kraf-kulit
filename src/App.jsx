import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Briefcase, Check, Gift, Hammer, Heart, MessageCircle, Minus, PenLine, Plus, Ruler, Scissors, ShoppingBag, Sparkles, Truck, User, Users, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import { BRAND, CATS, LEATHERS, PRODUCTS, THREADS, img, leather, listMessage, product, thread, wa } from './data'

/* ---------- hooks ---------- */
function useList() {
  const [items, setItems] = useState(() => { try { return JSON.parse(localStorage.getItem('kk-list') || '[]') } catch { return [] } })
  useEffect(() => { localStorage.setItem('kk-list', JSON.stringify(items)) }, [items])
  const key = (x) => `${x.id}|${x.leather}|${x.thread}|${x.initials}`
  return {
    items,
    add: (it) => setItems((xs) => { const i = xs.findIndex((x) => key(x) === key(it)); if (i < 0) return [...xs, it]; const c = [...xs]; c[i] = { ...c[i], qty: c[i].qty + it.qty }; return c }),
    setQty: (i, q) => setItems((xs) => (q <= 0 ? xs.filter((_, j) => j !== i) : xs.map((x, j) => (j === i ? { ...x, qty: q } : x)))),
  }
}
function useReveal() {
  useEffect(() => {
    const chk = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('in') })
    chk(); const t = setTimeout(chk, 300)
    addEventListener('scroll', chk, { passive: true }); addEventListener('resize', chk)
    return () => { clearTimeout(t); removeEventListener('scroll', chk); removeEventListener('resize', chk) }
  })
}

/* ---------- bits ---------- */
const Photo = ({ id, alt, className, sizes = '(min-width:768px) 50vw, 100vw', eager }) => (
  <img src={img(id, 1200)} srcSet={`${img(id, 600)} 600w, ${img(id, 1200)} 1200w`} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} />
)
const Eyebrow = ({ children, className }) => <p className={cn('text-xs font-semibold uppercase tracking-[.16em] text-tan', className)}>{children}</p>
const Swatches = ({ list, value, onChange }) => (
  <div className="flex flex-wrap gap-2">
    {list.map((x) => (
      <button key={x.id} type="button" onClick={() => onChange(x.id)} aria-pressed={value === x.id} title={x.name}
        className={cn('flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs font-medium transition', value === x.id ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'hover:bg-accent')}>
        <span className="size-4 rounded-full ring-1 ring-black/10" style={{ background: x.hex }} />{x.name}
      </button>
    ))}
  </div>
)

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2" aria-label={BRAND.name}>
      <span className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground"><Scissors className="size-4 -rotate-45" /></span>
      <span className="leading-none"><span className="block text-[15px] font-bold tracking-tight">{BRAND.name}</span><span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[.18em] text-tan">{BRAND.tagline}</span></span>
    </a>
  )
}

/* ---------- header ---------- */
function Header({ count, onList }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          {[['#koleksi', 'Koleksi'], ['#hadiah', 'Hadiah'], ['#custom', 'Custom'], ['#soalan', 'Soalan']].map(([h, l]) => <a key={h} href={h} className="transition hover:text-foreground">{l}</a>)}
        </nav>
        <Button variant="outline" onClick={onList} className="relative">
          <ShoppingBag />Pilihan<span className="grid min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[11px] leading-5 text-primary-foreground">{count}</span>
        </Button>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */
function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-[1fr_1.05fr] md:pb-24 md:pt-16">
      <div>
        <Badge variant="secondary" className="rise mb-5 rounded-full px-3 py-1"><Sparkles />{BRAND.tagline} · Handmade · Pos seluruh Malaysia</Badge>
        <h1 className="rise d1 text-[42px] font-extrabold leading-[1.02] tracking-tight md:text-[64px]">Wallet kulit yang ada <span className="text-primary">nama anda.</span></h1>
        <p className="rise d2 mt-5 max-w-md text-[17px] leading-relaxed text-muted-foreground">Dijahit tangan, gaya denim. Anda pilih warna kulit dan benang, kami ukir nama. Tempah terus di WhatsApp, tak perlu daftar akaun.</p>
        <div className="rise d3 mt-8 flex flex-wrap gap-3">
          <Button size="lg" asChild><a href="#koleksi">Tengok koleksi<ArrowRight /></a></Button>
          <Button size="lg" variant="outline" asChild><a href="#custom">Custom sendiri</a></Button>
        </div>
        <div className="rise d3 mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {['Ukir nama', 'Pilih warna kulit & benang', 'Boleh minta video produk dulu'].map((t) => <span key={t} className="flex items-center gap-1.5"><Check className="size-4 text-primary" />{t}</span>)}
        </div>
      </div>
      <div className="rise d2 relative">
        <div className="grid grid-cols-5 grid-rows-6 gap-3 md:h-[540px]">
          <div className="col-span-3 row-span-6 overflow-hidden rounded-2xl bg-muted">
            <Photo eager id="33109351" alt="Wallet kulit handmade warna coklat atas permukaan kulit hitam" className="h-full w-full object-cover transition duration-[1.2s] hover:scale-105" />
          </div>
          <div className="col-span-2 row-span-3 overflow-hidden rounded-2xl bg-muted">
            <Photo eager id="40731344" sizes="25vw" alt="Jahitan pada fabrik denim" className="h-full w-full object-cover" />
          </div>
          <div className="col-span-2 row-span-3 overflow-hidden rounded-2xl bg-muted">
            <Photo eager id="37326704" sizes="25vw" alt="Card holder kulit dua tona" className="h-full w-full object-cover" />
          </div>
        </div>
        <Card className="absolute -bottom-6 left-4 w-56 gap-1 py-4 shadow-lg md:-left-6">
          <CardContent className="px-4">
            <p className="text-xs text-muted-foreground">Tempah melalui</p>
            <p className="flex items-center gap-2 font-semibold"><MessageCircle className="size-4 text-[#25D366]" />WhatsApp</p>
            <p className="mt-1 text-xs text-muted-foreground">Kami balas dengan harga & tarikh siap</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

/* ---------- denim strip ---------- */
function Strip() {
  const w = ['Buatan tangan', 'Ukir nama', 'Gaya denim', 'Benang tebal', 'Custom warna', 'Hadiah lelaki']
  const row = [...w, ...w]
  return (
    <div className="relative overflow-hidden bg-primary py-4 text-primary-foreground" aria-hidden>
      <div className="stitch-line absolute inset-x-0 top-1.5 opacity-70" />
      <div className="marquee flex w-max">{[0, 1].map((k) => <div key={k} className="flex">{row.map((x, i) => <span key={i} className="flex items-center gap-5 px-5 text-sm font-semibold uppercase tracking-[.14em]">{x}<span className="size-1.5 rounded-full bg-thread" /></span>)}</div>)}</div>
      <div className="stitch-line absolute inset-x-0 bottom-0.5 opacity-70" />
    </div>
  )
}

/* ---------- catalogue ---------- */
function Catalogue({ onOpen, onQuick }) {
  const [cat, setCat] = useState('Semua')
  const list = PRODUCTS.filter((p) => cat === 'Semua' || p.cat === cat)
  return (
    <section id="koleksi" className="mx-auto max-w-6xl px-5 py-20">
      <div className="reveal flex flex-wrap items-end justify-between gap-5">
        <div>
          <Eyebrow>Koleksi</Eyebrow>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-[42px]">Koleksi wallet kulit handmade</h2>
          <p className="mt-2 max-w-lg text-muted-foreground">Bifold, long wallet, card holder dan keychain. Tekan produk untuk pilih warna dan ukir nama, semua masuk "Pilihan", lepas tu hantar sekali di WhatsApp.</p>
        </div>
      </div>
      <ToggleGroup type="single" value={cat} onValueChange={(v) => v && setCat(v)} className="no-scrollbar reveal -mx-5 mt-8 w-auto max-w-[100vw] overflow-x-auto px-5">
        {CATS.map((c) => <ToggleGroupItem key={c} value={c}>{c}</ToggleGroupItem>)}
      </ToggleGroup>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6">
        {list.map((p, i) => (
          <article key={p.id} style={{ '--d': `${(i % 3) * 0.08}s` }} className="reveal group">
            <button onClick={() => onOpen(p.id)} className="relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted text-left">
              <Photo id={p.photo} sizes="(min-width:768px) 33vw, 50vw" alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" />
              {p.tag && <Badge className="absolute left-3 top-3">{p.tag}</Badge>}
              <span className="absolute inset-x-3 bottom-3 hidden translate-y-2 items-center justify-center gap-1.5 rounded-md bg-background/95 py-2 text-sm font-medium opacity-0 shadow transition group-hover:translate-y-0 group-hover:opacity-100 md:flex">Pilih warna & ukir<ArrowUpRight className="size-4" /></span>
            </button>
            <div className="mt-3 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="truncate font-semibold">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.cat} · <span className="font-medium text-foreground">RM__</span></p>
                <p className="mt-0.5 line-clamp-2 hidden text-xs text-muted-foreground md:block">{p.desc}</p>
              </div>
              <Button size="icon" variant="outline" className="shrink-0 rounded-full" onClick={() => onQuick(p)} aria-label={`Tambah ${p.name}`}><Plus /></Button>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-10 text-center text-xs text-muted-foreground">Gambar contoh dari Pexels. Gambar produk sebenar dan harga akan dimasukkan.</p>
    </section>
  )
}

/* ---------- product dialog ---------- */
function ProductDialog({ id, onClose, onAdd }) {
  const p = id ? product(id) : null
  const [opt, setOpt] = useState({ leather: 'tan', thread: 'gold', initials: '', qty: 1 })
  const [shot, setShot] = useState(null)
  useEffect(() => { setOpt({ leather: 'tan', thread: 'gold', initials: '', qty: 1 }); setShot(null) }, [id])
  return (
    <Dialog open={!!p} onOpenChange={(o) => !o && onClose()}>
      {p && (
        <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-4xl md:grid md:grid-cols-2">
          <div className="bg-muted">
            <Photo id={shot || p.photo} alt={p.name} className="aspect-square w-full object-cover md:h-full" />
            {p.alt && (
              <div className="flex gap-2 p-3">
                {[p.photo, p.alt].map((x) => <button key={x} onClick={() => setShot(x)} className={cn('size-14 overflow-hidden rounded-md ring-2', (shot || p.photo) === x ? 'ring-primary' : 'ring-transparent')}><Photo id={x} sizes="60px" alt="" className="h-full w-full object-cover" /></button>)}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-5 p-6">
            <div>
              <Badge variant="secondary">{p.cat}</Badge>
              <DialogTitle className="mt-3 text-2xl font-extrabold tracking-tight">{p.name}</DialogTitle>
              <p className="mt-1 font-semibold text-primary">RM__</p>
              <DialogDescription className="mt-2 leading-relaxed">{p.desc}</DialogDescription>
              <ul className="mt-3 grid grid-cols-2 gap-1.5 text-sm text-muted-foreground">{p.specs.map((s) => <li key={s} className="flex gap-1.5"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{s}</li>)}</ul>
            </div>
            <Separator />
            <div className="space-y-2"><Label>Warna kulit</Label><Swatches list={LEATHERS} value={opt.leather} onChange={(v) => setOpt({ ...opt, leather: v })} /></div>
            <div className="space-y-2"><Label>Warna benang</Label><Swatches list={THREADS} value={opt.thread} onChange={(v) => setOpt({ ...opt, thread: v })} /></div>
            <div className="space-y-2">
              <Label htmlFor="ini">Ukir nama / inisial <span className="font-normal text-muted-foreground">(pilihan)</span></Label>
              <Input id="ini" value={opt.initials} maxLength={10} placeholder="cth: AMIR" onChange={(e) => setOpt({ ...opt, initials: e.target.value.replace(/[^a-zA-Z0-9 .&]/g, '') })} className="h-10 uppercase tracking-widest" />
            </div>
            <div className="mt-auto flex items-center gap-3">
              <div className="flex items-center rounded-md border">
                <Button variant="ghost" size="icon" onClick={() => setOpt({ ...opt, qty: Math.max(1, opt.qty - 1) })} aria-label="Kurang"><Minus /></Button>
                <span className="w-8 text-center text-sm font-semibold">{opt.qty}</span>
                <Button variant="ghost" size="icon" onClick={() => setOpt({ ...opt, qty: opt.qty + 1 })} aria-label="Tambah"><Plus /></Button>
              </div>
              <Button size="lg" className="flex-1" onClick={() => { onAdd({ id: p.id, ...opt, initials: opt.initials.trim().toUpperCase() }); onClose() }}><ShoppingBag />Tambah ke pilihan</Button>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}

/* ---------- why leather (hook) ---------- */
function Why() {
  const pts = [
    [Sparkles, 'Makin lama, makin cantik', 'Kulit berubah warna ikut cara anda pakai. Lepas setahun, wallet anda takkan sama dengan orang lain.'],
    [PenLine, 'Ada nama sendiri', 'Ukir nama atau inisial. Jadi barang peribadi, bukan barang pasar malam.'],
    [Scissors, 'Dibuat satu persatu', 'Dipotong, dijahit dan dikemaskan dengan tangan. Bukan keluar kilang beribu-ribu.'],
    [Video, 'Tengok dulu, baru bayar', 'Minta gambar atau video produk sebenar dalam WhatsApp sebelum anda confirm.'],
  ]
  return (
    <section aria-labelledby="why-h" className="border-y bg-muted/40">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="reveal max-w-2xl"><Eyebrow>Kenapa wallet kulit handmade</Eyebrow><h2 id="why-h" className="mt-2 text-3xl font-extrabold tracking-tight md:text-[40px]">Wallet murah rosak dalam setahun. Yang ni makin cantik.</h2></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pts.map(([I, t, d], i) => (
            <Card key={t} style={{ '--d': `${i * 0.08}s` }} className="reveal gap-3 py-5 shadow-none transition hover:-translate-y-1 hover:shadow-md">
              <CardContent className="px-5">
                <span className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground"><I className="size-5" /></span>
                <h3 className="mt-4 font-semibold">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- gift finder (hook) ---------- */
function GiftFor() {
  const who = [
    [Heart, 'Suami', 'Wallet dengan nama dia. Hadiah anniversary atau birthday.', 'Denim Bifold', 'Salam, saya cari hadiah untuk suami. Saya minat Denim Bifold, ukir nama: '],
    [User, 'Ayah', 'Long wallet kemas untuk Hari Bapa atau Hari Raya.', 'Long Wallet', 'Salam, saya cari hadiah untuk ayah. Saya minat Long Wallet, ukir nama: '],
    [Gift, 'Kawan', 'Card holder atau keychain. Kecil, tapi orang simpan lama.', 'Slim Card / Key Fob', 'Salam, saya cari hadiah untuk kawan. Bajet saya lebih kurang: RM'],
    [Briefcase, 'Team & company', 'Door gift atau hadiah staf, setiap satu ukir nama masing-masing.', 'Tempahan banyak', 'Salam, saya nak tempah hadiah untuk team/company. Kuantiti: '],
  ]
  return (
    <section id="hadiah" aria-labelledby="gift-h" className="mx-auto max-w-6xl px-5 pb-20">
      <div className="reveal flex flex-wrap items-end justify-between gap-4">
        <div><Eyebrow>Cari hadiah</Eyebrow><h2 id="gift-h" className="mt-2 text-3xl font-extrabold tracking-tight md:text-[40px]">Hadiah untuk siapa?</h2></div>
        <p className="max-w-sm text-sm text-muted-foreground">Tekan satu, WhatsApp terus terbuka dengan mesej siap. Kami cadangkan model ikut bajet anda.</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {who.map(([I, t, d, pick, msg], i) => (
          <a key={t} href={wa(msg)} target="_blank" rel="noopener" style={{ '--d': `${i * 0.08}s` }}
            className="reveal group flex flex-col rounded-xl border p-5 transition hover:-translate-y-1 hover:border-primary hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50 outline-none">
            <span className="grid size-10 place-items-center rounded-full bg-accent text-primary transition group-hover:bg-primary group-hover:text-primary-foreground"><I className="size-5" /></span>
            <h3 className="mt-4 text-lg font-bold">{t}</h3>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">{d}</p>
            <p className="mt-4 flex items-center justify-between text-sm font-semibold text-primary">{pick}<ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></p>
          </a>
        ))}
      </div>
    </section>
  )
}

/* ---------- custom ---------- */
function Custom() {
  return (
    <section id="custom" className="bg-muted/60">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div className="reveal grid grid-cols-2 gap-3">
          <Photo id="4452610" sizes="25vw" alt="Tukang memotong kulit" className="aspect-[3/4] w-full rounded-xl object-cover" />
          <Photo id="6653239" sizes="25vw" alt="Alat kerja kulit atas kepingan kulit" className="mt-10 aspect-[3/4] w-full rounded-xl object-cover" />
        </div>
        <div className="reveal">
          <Eyebrow>Custom</Eyebrow>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-[42px]">Nak design sendiri?</h2>
          <p className="mt-3 max-w-md text-muted-foreground">Ada idea sendiri, saiz lain, atau nak tempah banyak untuk event dan company? Bagitau je apa yang anda nak.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[['Pilih kulit & benang', 'Tan, coklat, hitam dan lain-lain'], ['Ukir nama atau logo', 'Untuk diri sendiri atau hadiah'], ['Saiz ikut keperluan', 'Kad, duit, telefon'], ['Tempahan banyak', 'Door gift, team, company']].map(([t, d]) => (
              <Card key={t} className="gap-1 py-4 shadow-none"><CardContent className="px-4"><p className="font-semibold">{t}</p><p className="text-sm text-muted-foreground">{d}</p></CardContent></Card>
            ))}
          </div>
          <Button size="lg" variant="whatsapp" className="mt-7" asChild>
            <a href={wa(`Salam ${BRAND.name}, saya nak tanya pasal tempahan custom. Idea saya: `)} target="_blank" rel="noopener"><MessageCircle />WhatsApp idea anda</a>
          </Button>
        </div>
      </div>
    </section>
  )
}

/* ---------- process ---------- */
function Process() {
  const steps = [
    [Ruler, 'Ukur & potong', 'Kulit diukur dan dipotong ikut pola.'],
    [Scissors, 'Jahit', 'Dijahit dengan benang tebal, satu persatu.'],
    [Hammer, 'Kemas', 'Tepi digosok licin, rivet dipasang.'],
    [Truck, 'Hantar', 'Dibungkus kemas dan dipos ke rumah anda.'],
  ]
  return (
    <section id="proses" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div className="reveal overflow-hidden rounded-2xl">
          <Photo id="4452605" alt="Tukang kulit bekerja di workshop" className="aspect-[4/3] w-full object-cover" />
        </div>
        <div>
          <div className="reveal"><Eyebrow>Proses</Eyebrow><h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-[42px]">Dari sekeping kulit, jadi wallet anda</h2></div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {steps.map(([I, t, d], i) => (
              <li key={t} style={{ '--d': `${i * 0.08}s` }} className="reveal flex gap-3 rounded-xl border p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/8 text-primary"><I className="size-5" /></span>
                <span><span className="text-xs font-semibold text-muted-foreground">0{i + 1}</span><b className="block font-semibold">{t}</b><span className="text-sm text-muted-foreground">{d}</span></span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------- denim banner ---------- */
function Banner() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <div className="reveal relative overflow-hidden rounded-2xl text-white">
        <Photo id="34851013" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(18_26_48/.92),rgb(18_26_48/.55))]" />
        <div className="stitch-line absolute inset-x-6 top-5 opacity-80" />
        <div className="relative grid gap-6 p-8 md:grid-cols-[1.3fr_1fr] md:items-center md:p-14">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-[40px]">Hadiah yang orang pakai hari-hari.</h2>
            <p className="mt-3 max-w-md text-white/75">Untuk suami, ayah, kawan atau team pejabat. Ukir nama masing-masing.</p>
          </div>
          <div className="flex md:justify-end">
            <Button size="lg" variant="whatsapp" asChild><a href={wa(`Salam ${BRAND.name}, saya nak tempah untuk hadiah. Kuantiti: `)} target="_blank" rel="noopener"><MessageCircle />Tanya harga hadiah</a></Button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- faq ---------- */
function Faq() {
  const q = [
    ['Berapa lama siap?', `Biasanya ${BRAND.leadTime} selepas confirm. Untuk tempahan banyak, kami bagi tarikh dalam WhatsApp.`],
    ['Ukir nama ada caj?', '[Owner sahkan]'],
    ['Boleh pos?', 'Boleh, seluruh Malaysia. Caj pos kami bagitau dalam WhatsApp.'],
    ['Macam mana jaga wallet kulit?', 'Elakkan basah lama. Lap dengan kain kering, dan sapu leather balm sekali sekala. Warna kulit akan jadi lebih gelap dan cantik ikut masa.'],
    ['Boleh tengok barang dulu?', 'WhatsApp kami, kami boleh hantar gambar atau video produk sebenar.'],
  ]
  return (
    <section id="soalan" className="mx-auto max-w-3xl px-5 pb-20">
      <div className="reveal text-center"><Eyebrow>Soalan</Eyebrow><h2 className="mt-2 text-3xl font-extrabold tracking-tight">Soalan biasa</h2></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: q.filter(([, x]) => !x.includes('[')).map(([n, x]) => ({ '@type': 'Question', name: n, acceptedAnswer: { '@type': 'Answer', text: x } })) }) }} />
      <Accordion type="single" collapsible className="reveal mt-8 rounded-xl border px-5">
        {q.map(([t, a]) => <AccordionItem key={t} value={t}><AccordionTrigger className="text-base">{t}</AccordionTrigger><AccordionContent className="text-muted-foreground">{a}</AccordionContent></AccordionItem>)}
      </Accordion>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="reveal flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">Ada soalan? WhatsApp je.</h2>
            <p className="mt-1 text-muted-foreground">{BRAND.waText} · {BRAND.area}</p>
          </div>
          <Button size="lg" variant="whatsapp" asChild><a href={wa(`Salam ${BRAND.name}, saya nak tanya pasal wallet kulit.`)} target="_blank" rel="noopener"><MessageCircle />WhatsApp kami</a></Button>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col justify-between gap-3 text-sm text-muted-foreground md:flex-row">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1">{[['#koleksi', 'Koleksi'], ['#hadiah', 'Hadiah'], ['#custom', 'Custom'], ['#soalan', 'Soalan']].map(([h, l]) => <a key={h} href={h} className="hover:text-foreground">{l}</a>)}</nav>
          <p>© {new Date().getFullYear()} {BRAND.name}. Gambar contoh: Pexels.</p>
        </div>
      </div>
    </footer>
  )
}

/* ---------- list sheet ---------- */
function ListSheet({ open, setOpen, list }) {
  const total = list.items.reduce((a, x) => a + x.qty, 0)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="gap-0">
        <SheetHeader className="border-b p-5">
          <SheetTitle className="text-lg">Pilihan saya ({total})</SheetTitle>
          <SheetDescription>Hantar senarai ni ke WhatsApp, kami balas dengan harga.</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-auto p-5">
          {list.items.length === 0 ? (
            <div className="grid place-items-center gap-2 py-16 text-center text-muted-foreground"><ShoppingBag className="size-8" /><p className="font-medium text-foreground">Belum ada pilihan</p><p className="text-sm">Tekan + pada produk untuk tambah.</p></div>
          ) : (
            <ul className="space-y-3">
              {list.items.map((it, i) => { const p = product(it.id); return (
                <li key={i} className="flex gap-3 rounded-lg border p-2.5">
                  <Photo id={p.photo} sizes="80px" alt="" className="size-20 shrink-0 rounded-md object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-tight">{p.name}</p>
                    <p className="text-xs text-muted-foreground">Kulit {leather(it.leather).name.toLowerCase()} · benang {thread(it.thread).name.toLowerCase()}{it.initials && <> · "{it.initials}"</>}</p>
                    <div className="mt-2 flex items-center gap-1">
                      <Button variant="outline" size="icon" className="size-7" onClick={() => list.setQty(i, it.qty - 1)} aria-label="Kurang"><Minus /></Button>
                      <span className="w-7 text-center text-sm font-semibold">{it.qty}</span>
                      <Button variant="outline" size="icon" className="size-7" onClick={() => list.setQty(i, it.qty + 1)} aria-label="Tambah"><Plus /></Button>
                      <Button variant="link" size="sm" className="ml-auto text-muted-foreground" onClick={() => list.setQty(i, 0)}>Buang</Button>
                    </div>
                  </div>
                </li>) })}
            </ul>
          )}
        </div>
        <SheetFooter className="border-t p-5">
          {list.items.length > 0
            ? <Button size="lg" variant="whatsapp" asChild><a href={wa(listMessage(list.items))} target="_blank" rel="noopener"><MessageCircle />Hantar ke WhatsApp</a></Button>
            : <Button size="lg" onClick={() => { setOpen(false); location.hash = 'koleksi' }}>Tengok koleksi</Button>}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

/* ---------- app ---------- */
export default function App() {
  const list = useList()
  const [open, setOpen] = useState(false)
  const [pid, setPid] = useState(null)
  const [toast, setToast] = useState('')
  useReveal()
  const add = (it) => { list.add(it); setToast(`${product(it.id).name} masuk pilihan`); clearTimeout(window.__t); window.__t = setTimeout(() => setToast(''), 2200) }
  const count = useMemo(() => list.items.reduce((a, x) => a + x.qty, 0), [list.items])
  return (
    <>
      <Header count={count} onList={() => setOpen(true)} />
      <main>
        <Hero />
        <Strip />
        <Why />
        <Catalogue onOpen={setPid} onQuick={(p) => add({ id: p.id, leather: 'tan', thread: 'gold', initials: '', qty: 1 })} />
        <GiftFor />
        <Custom />
        <Process />
        <Banner />
        <Faq />
      </main>
      <Footer />
      <ProductDialog id={pid} onClose={() => setPid(null)} onAdd={add} />
      <ListSheet open={open} setOpen={setOpen} list={list} />
      <div aria-live="polite" className={cn('fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background shadow-lg transition duration-300', toast ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0')}>
        <Check className="mr-1.5 inline size-4" />{toast}
        {toast && <button className="ml-3 underline" onClick={() => setOpen(true)}>Tengok</button>}
      </div>
      <a href={wa(`Salam ${BRAND.name}, saya nak tanya pasal wallet kulit.`)} target="_blank" rel="noopener" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-[#06331a] shadow-lg transition hover:scale-105"><MessageCircle className="size-6" /></a>
    </>
  )
}
