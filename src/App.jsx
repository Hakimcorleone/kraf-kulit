import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, ChevronDown, Hammer, MessageCircle, Minus, Plus, Ruler, Scissors, ShoppingBag, Sparkles, X } from 'lucide-react'
import { BRAND, CATS, LEATHERS, PRODUCTS, THREADS, bagMessage, leather, product, thread, wa } from './data'
import { Wallet } from './Wallet'

const cn = (...a) => a.filter(Boolean).join(' ')

/* ---------------- state: pilihan (enquiry list) ---------------- */
function useBag() {
  const [items, setItems] = useState(() => { try { return JSON.parse(localStorage.getItem('kk-bag') || '[]') } catch { return [] } })
  useEffect(() => { localStorage.setItem('kk-bag', JSON.stringify(items)) }, [items])
  const add = (it) => setItems((xs) => {
    const k = (x) => `${x.id}|${x.leather}|${x.thread}|${x.initials}`
    const i = xs.findIndex((x) => k(x) === k(it))
    if (i < 0) return [...xs, it]
    const c = [...xs]; c[i] = { ...c[i], qty: c[i].qty + it.qty }; return c
  })
  const setQty = (i, q) => setItems((xs) => q <= 0 ? xs.filter((_, j) => j !== i) : xs.map((x, j) => j === i ? { ...x, qty: q } : x))
  return { items, add, setQty, clear: () => setItems([]) }
}

function useReveal() {
  useEffect(() => {
    const chk = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('in') })
    chk(); const t = setTimeout(chk, 300)
    addEventListener('scroll', chk, { passive: true }); addEventListener('resize', chk)
    return () => { clearTimeout(t); removeEventListener('scroll', chk); removeEventListener('resize', chk) }
  })
}

/* ---------------- small UI ---------------- */
const Btn = ({ as = 'button', variant = 'dark', className, ...p }) => {
  const C = as
  const v = {
    dark: 'bg-ink text-paper hover:bg-hide',
    tan: 'bg-saddle text-paper hover:bg-tan',
    wa: 'bg-[#25D366] text-ink hover:brightness-95',
    ghost: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink/5',
    ghostLight: 'border border-paper/30 text-paper hover:border-paper hover:bg-paper/10',
  }[variant]
  return <C className={cn('inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[14px] font-semibold tracking-wide transition active:scale-[.98] [&_svg]:size-4', v, className)} {...p} />
}
const Eyebrow = ({ children, light }) => <p className={cn('font-mono text-[11.5px] font-bold uppercase tracking-[.22em]', light ? 'text-thread' : 'text-saddle')}>{children}</p>
const Swatch = ({ hex, on, onClick, label }) => (
  <button type="button" onClick={onClick} aria-label={label} aria-pressed={on} title={label}
    className={cn('size-9 rounded-full ring-offset-2 ring-offset-paper transition hover:scale-110', on ? 'ring-2 ring-ink' : 'ring-1 ring-ink/15')} style={{ background: hex }} />
)

function Logo({ light }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label={BRAND.name}>
      <span className="stitch grid size-10 place-items-center rounded-lg bg-saddle text-kraft"><Scissors className="size-4.5 -rotate-45" /></span>
      <span className={cn('font-display text-[19px] font-semibold leading-none', light ? 'text-paper' : 'text-ink')}>{BRAND.name}<span className="mt-1 block font-mono text-[9.5px] font-bold uppercase tracking-[.25em] opacity-60">Leather craft</span></span>
    </a>
  )
}

/* ---------------- header ---------------- */
function Header({ count, onBag, bump }) {
  const [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <header className={cn('fixed inset-x-0 top-0 z-40 transition-all duration-500', solid ? 'bg-paper/92 py-2 shadow-[0_10px_30px_-20px_rgb(27_20_16/.5)] backdrop-blur' : 'py-4')}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <Logo light={!solid} />
        <nav className={cn('hidden items-center gap-8 text-[13.5px] font-semibold md:flex', solid ? 'text-ink/70' : 'text-paper/80')}>
          {[['#koleksi', 'Koleksi'], ['#custom', 'Custom'], ['#proses', 'Proses'], ['#soalan', 'Soalan']].map(([h, l]) => <a key={h} href={h} className="transition hover:opacity-60">{l}</a>)}
        </nav>
        <button onClick={onBag} className={cn('relative flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition', solid ? 'bg-ink text-paper' : 'bg-paper text-ink')}>
          <ShoppingBag className="size-4" /><span className="hidden sm:inline">Pilihan saya</span>
          <span key={bump} className={cn('grid min-w-5 place-items-center rounded-full bg-saddle px-1.5 text-[11px] leading-5 text-paper', bump && 'bump')}>{count}</span>
        </button>
      </div>
    </header>
  )
}

/* ---------------- hero ---------------- */
function Hero() {
  return (
    <section id="top" className="denim relative overflow-hidden pb-24 pt-32 text-paper md:pb-32 md:pt-40">
      {/* leather tag swinging */}
      <div aria-hidden className="tagswing absolute right-[8%] top-0 hidden md:block">
        <div className="mx-auto h-20 w-px bg-kraft/40" />
        <div className="stitch rounded-md bg-kraft px-4 py-5 text-center text-ink shadow-xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[.2em] text-saddle">Handmade</p>
          <p className="font-display text-[22px] font-bold leading-none">Craft</p>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[.2em]">Kulit</p>
        </div>
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="rise"><Eyebrow light>Craft kulit · Gaya denim</Eyebrow></div>
          <h1 className="rise d1 mt-5 font-display text-[46px] font-semibold leading-[.98] tracking-tight md:text-[76px]">
            Wallet kulit yang <em className="font-normal text-thread">makin lama</em>, makin cantik.
          </h1>
          <p className="rise d2 mt-6 max-w-md text-[16.5px] leading-relaxed text-paper/75">Dibuat dengan tangan, satu persatu. Pilih model, warna kulit dan benang, ukir nama anda. Tempah terus di WhatsApp.</p>
          <div className="rise d3 mt-9 flex flex-wrap gap-3">
            <Btn as="a" href="#koleksi" variant="tan" className="group">Tengok koleksi<ArrowRight className="transition group-hover:translate-x-1" /></Btn>
            <Btn as="a" href="#custom" variant="ghostLight">Design sendiri</Btn>
          </div>
          <div className="rise d4 mt-12 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11.5px] font-bold uppercase tracking-[.14em] text-paper/60">
            <span className="flex items-center gap-2"><Check className="size-3.5 text-thread" />Ukir nama</span>
            <span className="flex items-center gap-2"><Check className="size-3.5 text-thread" />Pilih warna</span>
            <span className="flex items-center gap-2"><Check className="size-3.5 text-thread" />Hadiah siap bungkus</span>
          </div>
        </div>
        <div className="relative h-[340px] md:h-[460px]">
          <div className="absolute -inset-10 rounded-full bg-saddle/25 blur-3xl" />
          <Wallet shape="denimLong" leather="choc" thread="mustard" initials="AK" className="sway2 absolute right-0 top-4 w-[66%] drop-shadow-[0_30px_30px_rgba(0,0,0,.45)]" />
          <Wallet shape="denim" leather="saddle" thread="mustard" initials="MKH" sew className="sway absolute bottom-0 left-0 w-[78%] drop-shadow-[0_34px_34px_rgba(0,0,0,.5)]" />
        </div>
      </div>
      {/* torn/stitched edge */}
      <svg aria-hidden viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-10 w-full text-paper"><path d="M0 40 V18 Q 60 6 120 18 T 240 18 T 360 18 T 480 18 T 600 18 T 720 18 T 840 18 T 960 18 T 1080 18 T 1200 18 T 1320 18 T 1440 18 V40 Z" fill="currentColor" /><path d="M0 26 H1440" stroke="#e4b363" strokeWidth="2" strokeDasharray="10 8" opacity=".7" /></svg>
    </section>
  )
}

function Marquee() {
  const w = ['Buatan tangan', 'Ukir nama free', 'Gaya denim', 'Benang tebal', 'Rivet tembaga', 'Custom warna', 'Hadiah lelaki']
  const row = [...w, ...w]
  return (
    <div className="overflow-hidden border-b border-ink/10 bg-paper py-5" aria-hidden>
      <div className="marquee flex w-max">{[0, 1].map((k) => <div key={k} className="flex">{row.map((x, i) => <span key={i} className="flex items-center gap-6 px-6 font-display text-[22px] italic text-ink/80">{x}<Scissors className="size-4 text-saddle" /></span>)}</div>)}</div>
    </div>
  )
}

/* ---------------- catalogue ---------------- */
function Catalogue({ onOpen, onQuick }) {
  const [cat, setCat] = useState('Semua')
  const list = PRODUCTS.filter((p) => cat === 'Semua' || p.cat === cat)
  return (
    <section id="koleksi" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="reveal flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>Koleksi</Eyebrow>
          <h2 className="mt-3 font-display text-[38px] font-semibold leading-tight tracking-tight md:text-[54px]">Pilih yang <em className="font-normal text-saddle">kena dengan gaya</em> anda</h2>
        </div>
        <p className="max-w-xs text-[14px] text-ink/60">Tekan produk untuk pilih warna dan ukir nama. Semua masuk ke "Pilihan saya", lepas tu hantar sekali di WhatsApp.</p>
      </div>
      <div className="no-scrollbar reveal -mx-5 mt-10 flex gap-2 overflow-x-auto px-5">
        {CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
            className={cn('shrink-0 rounded-full border px-4 py-2 font-mono text-[11.5px] font-bold uppercase tracking-[.12em] transition', cat === c ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:border-ink')}>{c}</button>
        ))}
      </div>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {list.map((p, i) => (
          <article key={p.id} style={{ '--d': `${(i % 4) * 0.08}s` }} className="reveal group">
            <button onClick={() => onOpen(p.id)} className="lift relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-kraft text-left">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgb(255_255_255/.55),transparent_60%)]" />
              <Wallet shape={p.shape} leather={p.leather} thread={p.thread} className="absolute inset-x-[8%] top-[16%] w-[84%] transition duration-700 group-hover:-translate-y-2 group-hover:rotate-[-3deg]" />
              {p.tag && <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-[.14em] text-paper">{p.tag}</span>}
              <span className="absolute bottom-3 left-3 flex gap-1">{LEATHERS.slice(0, 4).map((l) => <i key={l.id} className="size-3 rounded-full ring-1 ring-ink/20" style={{ background: l.hex }} />)}</span>
            </button>
            <div className="mt-3.5 flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-[19px] font-semibold leading-tight">{p.name}</h3>
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-[.12em] text-ink/50">{p.cat}</p>
              </div>
              <button onClick={() => onQuick(p)} aria-label={`Tambah ${p.name}`} className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/20 transition hover:border-ink hover:bg-ink hover:text-paper"><Plus className="size-4" /></button>
            </div>
            <p className="mt-1 text-[13.5px] font-semibold text-saddle">RM__</p>
          </article>
        ))}
      </div>
      <p className="mt-10 text-center text-[12px] text-ink/45">Gambar di atas ialah lukisan contoh. Gambar produk sebenar akan dimasukkan. Harga RM__ menunggu pengesahan.</p>
    </section>
  )
}

/* ---------------- product dialog ---------------- */
function ProductDialog({ id, onClose, onAdd }) {
  const p = product(id)
  const [lt, setLt] = useState(p.leather)
  const [th, setTh] = useState(p.thread)
  const [ini, setIni] = useState('')
  const [qty, setQty] = useState(1)
  useEffect(() => { const k = (e) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); document.body.style.overflow = 'hidden'; return () => { removeEventListener('keydown', k); document.body.style.overflow = '' } }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-label={p.name}>
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm [animation:rise_.3s_both]" onClick={onClose} />
      <div className="relative grid max-h-[92svh] w-full max-w-4xl overflow-auto rounded-t-3xl bg-paper md:grid-cols-2 md:rounded-3xl [animation:rise_.45s_cubic-bezier(.2,.7,.2,1)_both]">
        <button onClick={onClose} aria-label="Tutup" className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-paper/90 shadow"><X className="size-4" /></button>
        <div className="relative grid min-h-[300px] place-items-center bg-kraft p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgb(255_255_255/.6),transparent_60%)]" />
          <Wallet key={lt + th} shape={p.shape} leather={lt} thread={th} initials={ini} sew className="relative w-full max-w-[360px] drop-shadow-[0_24px_22px_rgba(27,20,16,.35)]" />
        </div>
        <div className="p-6 md:p-8">
          <Eyebrow>{p.cat}</Eyebrow>
          <h3 className="mt-2 font-display text-[34px] font-semibold leading-tight">{p.name}</h3>
          <p className="mt-1 text-[15px] font-semibold text-saddle">RM__</p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink/70">{p.desc}</p>
          <ul className="mt-4 grid grid-cols-2 gap-1.5 text-[13px] text-ink/70">{p.specs.map((s) => <li key={s} className="flex gap-2"><Check className="mt-0.5 size-3.5 shrink-0 text-saddle" />{s}</li>)}</ul>

          <div className="mt-6 space-y-5 border-t border-ink/10 pt-5">
            <div>
              <p className="mb-2.5 text-[13px] font-semibold">Warna kulit: <span className="font-normal text-ink/60">{leather(lt).name}</span></p>
              <div className="flex flex-wrap gap-2.5">{LEATHERS.map((l) => <Swatch key={l.id} hex={l.hex} label={l.name} on={lt === l.id} onClick={() => setLt(l.id)} />)}</div>
            </div>
            <div>
              <p className="mb-2.5 text-[13px] font-semibold">Warna benang: <span className="font-normal text-ink/60">{thread(th).name}</span></p>
              <div className="flex flex-wrap gap-2.5">{THREADS.map((t) => <Swatch key={t.id} hex={t.hex} label={t.name} on={th === t.id} onClick={() => setTh(t.id)} />)}</div>
            </div>
            <label className="block">
              <span className="mb-2 block text-[13px] font-semibold">Ukir nama / inisial <span className="font-normal text-ink/50">(pilihan, max 4 huruf)</span></span>
              <input value={ini} onChange={(e) => setIni(e.target.value.replace(/[^a-zA-Z0-9 ]/g, '').slice(0, 4))} placeholder="cth: AMIR" className="h-12 w-full rounded-xl border border-ink/20 bg-white px-4 font-mono text-[15px] uppercase tracking-[.2em] outline-none focus:border-saddle focus:ring-2 focus:ring-saddle/20" />
            </label>
            <div className="flex items-center gap-3">
              <div className="flex h-12 items-center rounded-full border border-ink/20">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid size-12 place-items-center" aria-label="Kurang"><Minus className="size-4" /></button>
                <span className="w-6 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="grid size-12 place-items-center" aria-label="Tambah"><Plus className="size-4" /></button>
              </div>
              <Btn variant="dark" className="flex-1" onClick={() => { onAdd({ id: p.id, leather: lt, thread: th, initials: ini.trim(), qty }); onClose() }}><ShoppingBag />Tambah ke pilihan</Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- custom builder ---------------- */
function Custom({ onAdd }) {
  const shapes = [['denim-bifold', 'Bifold'], ['denim-long', 'Long'], ['denim-card', 'Card']]
  const [pid, setPid] = useState('denim-bifold')
  const [lt, setLt] = useState('saddle')
  const [th, setTh] = useState('mustard')
  const [ini, setIni] = useState('ABC')
  const p = product(pid)
  const msg = `Salam ${BRAND.name}, saya nak custom ${p.name}: kulit ${leather(lt).name}, benang ${thread(th).name.toLowerCase()}${ini ? `, ukir "${ini}"` : ''}. Boleh bagi harga?`
  return (
    <section id="custom" className="leather relative overflow-hidden py-20 text-paper md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="reveal order-2 md:order-1">
          <div className="relative grid aspect-square place-items-center rounded-[32px] border border-paper/10 bg-[radial-gradient(circle_at_50%_40%,rgb(233_217_191/.18),transparent_65%)]">
            <Wallet key={pid + lt + th} shape={p.shape} leather={lt} thread={th} initials={ini} sew className="w-[86%] drop-shadow-[0_30px_30px_rgba(0,0,0,.55)]" />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-paper/10 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[.16em] text-paper/70">Preview langsung</span>
          </div>
        </div>
        <div className="reveal order-1 md:order-2">
          <Eyebrow light>Custom</Eyebrow>
          <h2 className="mt-3 font-display text-[38px] font-semibold leading-tight md:text-[52px]">Design wallet <em className="font-normal text-thread">anda sendiri</em></h2>
          <p className="mt-4 max-w-md text-paper/70">Tukar pilihan kat bawah, tengok wallet berubah. Suka? Hantar design tu terus ke WhatsApp.</p>
          <div className="mt-8 space-y-6">
            <div>
              <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[.18em] text-paper/60">1 · Model</p>
              <div className="flex gap-2">{shapes.map(([id, l]) => <button key={id} onClick={() => setPid(id)} className={cn('rounded-full border px-4 py-2 text-[13px] font-semibold transition', pid === id ? 'border-thread bg-thread text-ink' : 'border-paper/25 hover:border-paper')}>{l}</button>)}</div>
            </div>
            <div>
              <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[.18em] text-paper/60">2 · Kulit: {leather(lt).name}</p>
              <div className="flex flex-wrap gap-2.5 [&_button]:ring-offset-hide">{LEATHERS.map((l) => <Swatch key={l.id} hex={l.hex} label={l.name} on={lt === l.id} onClick={() => setLt(l.id)} />)}</div>
            </div>
            <div>
              <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[.18em] text-paper/60">3 · Benang: {thread(th).name}</p>
              <div className="flex flex-wrap gap-2.5 [&_button]:ring-offset-hide">{THREADS.map((t) => <Swatch key={t.id} hex={t.hex} label={t.name} on={th === t.id} onClick={() => setTh(t.id)} />)}</div>
            </div>
            <label className="block">
              <span className="mb-3 block font-mono text-[11px] font-bold uppercase tracking-[.18em] text-paper/60">4 · Ukir nama</span>
              <input value={ini} onChange={(e) => setIni(e.target.value.replace(/[^a-zA-Z0-9 ]/g, '').slice(0, 4))} className="h-12 w-full max-w-xs rounded-xl border border-paper/20 bg-paper/5 px-4 font-mono text-[15px] uppercase tracking-[.25em] text-paper outline-none focus:border-thread" />
            </label>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Btn as="a" variant="wa" href={wa(msg)} target="_blank" rel="noopener"><MessageCircle />WhatsApp design ni</Btn>
            <Btn variant="ghostLight" onClick={() => onAdd({ id: pid, leather: lt, thread: th, initials: ini.trim(), qty: 1 })}><Plus />Tambah ke pilihan</Btn>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- process ---------------- */
function Process() {
  const steps = [
    [Ruler, 'Ukur & potong', 'Kulit diukur dan dipotong ikut pola, satu persatu.'],
    [Scissors, 'Jahit tangan', 'Benang tebal dijahit ikut lubang yang ditebuk.'],
    [Hammer, 'Rivet & kemas', 'Rivet dipasang, tepi kulit digosok sampai licin.'],
    [Sparkles, 'Ukir & bungkus', 'Nama diukir, wallet dibungkus siap untuk hadiah.'],
  ]
  return (
    <section id="proses" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="reveal max-w-2xl"><Eyebrow>Proses</Eyebrow><h2 className="mt-3 font-display text-[38px] font-semibold leading-tight md:text-[52px]">Dari sekeping kulit, <em className="font-normal text-saddle">jadi wallet anda</em></h2></div>
      <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
        <svg aria-hidden className="absolute left-0 top-7 hidden h-2 w-full md:block" preserveAspectRatio="none" viewBox="0 0 100 2"><path d="M0 1 H100" stroke="#784421" strokeWidth=".6" strokeDasharray="2 1.5" vectorEffect="non-scaling-stroke" /></svg>
        {steps.map(([I, t, d], i) => (
          <li key={t} style={{ '--d': `${i * 0.12}s` }} className="reveal group relative">
            <span className="stitch relative grid size-14 place-items-center rounded-2xl bg-saddle text-kraft transition duration-500 group-hover:-rotate-6 group-hover:scale-110"><I className="size-6" /></span>
            <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[.18em] text-saddle">Langkah 0{i + 1}</p>
            <h3 className="mt-1 font-display text-[23px] font-semibold">{t}</h3>
            <p className="mt-1.5 text-[14px] text-ink/65">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ---------------- gift band ---------------- */
function Gift() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <div className="reveal denim relative grid overflow-hidden rounded-[32px] text-paper md:grid-cols-[1.1fr_.9fr]">
        <div className="p-8 md:p-14">
          <Eyebrow light>Hadiah</Eyebrow>
          <h2 className="mt-3 font-display text-[34px] font-semibold leading-tight md:text-[46px]">Hadiah yang dia <em className="font-normal text-thread">pakai hari-hari</em></h2>
          <p className="mt-4 max-w-md text-paper/70">Untuk suami, ayah, kawan atau team pejabat. Ukir nama masing-masing. Nak tempah banyak untuk event atau company, WhatsApp kami untuk harga.</p>
          <Btn as="a" variant="tan" className="mt-8" href={wa(`Salam ${BRAND.name}, saya nak tanya harga tempahan banyak untuk hadiah. Kuantiti: `)} target="_blank" rel="noopener"><MessageCircle />Tanya tempahan banyak</Btn>
        </div>
        <div className="relative min-h-[260px]">
          <Wallet shape="key" leather="saddle" thread="mustard" initials="AB" className="sway absolute left-[6%] top-[8%] w-[40%]" />
          <Wallet shape="denimCard" leather="tan" thread="mustard" initials="IZ" className="sway2 absolute bottom-[6%] right-[6%] w-[58%] drop-shadow-[0_24px_24px_rgba(0,0,0,.45)]" />
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
function Faq() {
  const q = [
    ['Berapa lama siap?', `Biasanya ${BRAND.leadTime} selepas confirm. Untuk tempahan banyak, kami bagi tarikh dalam WhatsApp.`],
    ['Ukir nama ada caj?', 'Akan disahkan. [Owner isi]'],
    ['Boleh pos?', 'Boleh, seluruh Malaysia. Caj pos diberitahu dalam WhatsApp.'],
    ['Macam mana jaga wallet kulit?', 'Elakkan basah lama. Lap dengan kain kering, dan sapu leather balm sekali sekala. Warna kulit akan jadi lebih gelap dan cantik ikut masa.'],
    ['Boleh tengok barang dulu?', `WhatsApp kami. Kami boleh hantar gambar atau video produk sebenar.`],
  ]
  return (
    <section id="soalan" className="mx-auto max-w-3xl px-5 pb-24">
      <div className="reveal text-center"><Eyebrow>Soalan</Eyebrow><h2 className="mt-3 font-display text-[38px] font-semibold">Soalan biasa</h2></div>
      <div className="reveal mt-10 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white/60">
        {q.map(([t, a]) => (
          <details key={t} className="group p-5 md:p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{t}<ChevronDown className="size-5 shrink-0 text-saddle transition group-open:rotate-180" /></summary>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink/65">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="leather text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 text-center">
        <h2 className="reveal mx-auto max-w-2xl font-display text-[38px] font-semibold leading-tight md:text-[56px]">Jom buat wallet <em className="font-normal text-thread">yang ada nama anda.</em></h2>
        <Btn as="a" variant="wa" className="reveal mt-8" href={wa(`Salam ${BRAND.name}, saya nak tanya pasal wallet kulit.`)} target="_blank" rel="noopener"><MessageCircle />WhatsApp kami</Btn>
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-paper/10 pt-8 text-[12.5px] text-paper/50 md:flex-row">
          <Logo light />
          <p>{BRAND.area} · WhatsApp 011-3744 8422</p>
          <p>© {new Date().getFullYear()} {BRAND.name}</p>
        </div>
        <p className="mt-6 text-[11px] text-paper/35">Prototaip: gambar produk ialah lukisan, harga dan nama brand belum disahkan.</p>
      </div>
    </footer>
  )
}

/* ---------------- bag drawer ---------------- */
function Bag({ open, onClose, bag }) {
  const total = bag.items.reduce((a, x) => a + x.qty, 0)
  return (
    <div className={cn('fixed inset-0 z-50 transition', open ? 'visible' : 'invisible')} aria-hidden={!open}>
      <div onClick={onClose} className={cn('absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0')} />
      <aside className={cn('absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-paper shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)]', open ? 'translate-x-0' : 'translate-x-full')} role="dialog" aria-label="Pilihan saya">
        <div className="flex items-center justify-between border-b border-ink/10 p-5">
          <h3 className="font-display text-[26px] font-semibold">Pilihan saya <span className="text-ink/40">({total})</span></h3>
          <button onClick={onClose} className="grid size-10 place-items-center rounded-full hover:bg-ink/5" aria-label="Tutup"><X className="size-5" /></button>
        </div>
        <div className="flex-1 overflow-auto p-5">
          {bag.items.length === 0 ? (
            <div className="grid place-items-center gap-3 py-16 text-center">
              <Wallet shape="denim" leather="natural" thread="cream" className="w-40 opacity-60" />
              <p className="font-display text-[22px]">Belum ada pilihan</p>
              <p className="text-[13.5px] text-ink/60">Tekan + pada produk untuk tambah.</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {bag.items.map((it, i) => { const p = product(it.id); return (
                <li key={i} className="flex gap-3 rounded-2xl bg-white/70 p-3 ring-1 ring-ink/5">
                  <div className="grid w-24 shrink-0 place-items-center rounded-xl bg-kraft p-2"><Wallet shape={p.shape} leather={it.leather} thread={it.thread} initials={it.initials} /></div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[18px] font-semibold leading-tight">{p.name}</p>
                    <p className="text-[12px] text-ink/60">{leather(it.leather).name} · benang {thread(it.thread).name.toLowerCase()}{it.initials && <> · "{it.initials}"</>}</p>
                    <div className="mt-2 flex items-center gap-1">
                      <button onClick={() => bag.setQty(i, it.qty - 1)} className="grid size-8 place-items-center rounded-full border border-ink/15" aria-label="Kurang"><Minus className="size-3.5" /></button>
                      <span className="w-7 text-center text-[14px] font-semibold">{it.qty}</span>
                      <button onClick={() => bag.setQty(i, it.qty + 1)} className="grid size-8 place-items-center rounded-full border border-ink/15" aria-label="Tambah"><Plus className="size-3.5" /></button>
                      <button onClick={() => bag.setQty(i, 0)} className="ml-auto text-[12px] text-ink/50 underline">Buang</button>
                    </div>
                  </div>
                </li>) })}
            </ul>
          )}
        </div>
        <div className="space-y-2 border-t border-ink/10 p-5">
          {bag.items.length > 0 ? (
            <>
              <Btn as="a" variant="wa" className="w-full" href={wa(bagMessage(bag.items))} target="_blank" rel="noopener"><MessageCircle />Hantar pilihan ke WhatsApp</Btn>
              <p className="text-center text-[12px] text-ink/50">Kami balas dengan harga dan tarikh siap.</p>
            </>
          ) : <Btn as="a" href="#koleksi" onClick={onClose} variant="dark" className="w-full">Tengok koleksi</Btn>}
        </div>
      </aside>
    </div>
  )
}

function Toast({ msg }) {
  return <div aria-live="polite" className={cn('fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-[13.5px] font-semibold text-paper shadow-xl transition duration-300', msg ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0')}><Check className="mr-1.5 inline size-4 text-thread" />{msg}</div>
}

/* ---------------- app ---------------- */
export default function App() {
  const bag = useBag()
  const [open, setOpen] = useState(false)
  const [pid, setPid] = useState(null)
  const [toast, setToast] = useState('')
  const [bump, setBump] = useState(0)
  useReveal()
  const add = (it) => { bag.add(it); setBump((b) => b + 1); setToast(`${product(it.id).name} masuk pilihan`); clearTimeout(window.__t); window.__t = setTimeout(() => setToast(''), 2200) }
  const count = useMemo(() => bag.items.reduce((a, x) => a + x.qty, 0), [bag.items])
  return (
    <div className="grain">
      <Header count={count} bump={bump} onBag={() => setOpen(true)} />
      <main>
        <Hero />
        <Marquee />
        <Catalogue onOpen={setPid} onQuick={(p) => add({ id: p.id, leather: p.leather, thread: p.thread, initials: '', qty: 1 })} />
        <Custom onAdd={add} />
        <Process />
        <Gift />
        <Faq />
      </main>
      <Footer />
      {pid && <ProductDialog id={pid} onClose={() => setPid(null)} onAdd={add} />}
      <Bag open={open} onClose={() => setOpen(false)} bag={bag} />
      <Toast msg={toast} />
      <a href={wa(`Salam ${BRAND.name}, saya nak tanya pasal wallet kulit.`)} target="_blank" rel="noopener" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-ink shadow-[0_12px_28px_-8px_rgb(37_211_102/.6)] transition hover:scale-105"><MessageCircle className="size-6" /></a>
    </div>
  )
}
