// SAMPLE catalogue. Photos are Pexels stock (free licence) until the owner's own photos arrive.
// Prices show RM__ until confirmed.
export const BRAND = {
  name: 'Qi’s Made',
  wa: '601137448422',
  waText: '011-3744 8422',
  area: 'Machang, Kelantan', tagline: 'Made in Mache',
  leadTime: '[__] hari bekerja',
}

export const img = (id, w = 1200) => `${import.meta.env.BASE_URL}img/px-${id}-${w}.webp`

export const LEATHERS = [
  { id: 'tan', name: 'Tan', hex: '#b0703a' },
  { id: 'brown', name: 'Coklat', hex: '#6b3f22' },
  { id: 'dark', name: 'Coklat gelap', hex: '#3e2618' },
  { id: 'black', name: 'Hitam', hex: '#1d1a18' },
]
export const THREADS = [
  { id: 'gold', name: 'Kuning denim', hex: '#e0a94a' },
  { id: 'cream', name: 'Cream', hex: '#efe4cf' },
  { id: 'black', name: 'Hitam', hex: '#1d1a18' },
]

export const CATS = ['Semua', 'Wallet', 'Card holder', 'Aksesori']

export const PRODUCTS = [
  { id: 'denim-bifold', name: 'Denim Bifold', cat: 'Wallet', photo: '33277784', alt: '33109351', tag: 'Paling laku',
    desc: 'Bifold gaya denim dengan jahitan benang tebal. Nipis, muat kad dan duit kertas.', specs: ['Slot kad [__]', 'Ruang duit kertas', 'Jahitan benang tebal', 'Boleh ukir nama'] },
  { id: 'classic-bifold', name: 'Classic Bifold', cat: 'Wallet', photo: '12495664',
    desc: 'Bifold ringkas, jahitan tepi penuh. Lagi lama pakai, lagi cantik warna kulit.', specs: ['Slot kad [__]', 'Ruang duit kertas', 'Tepi digilap'] },
  { id: 'snap-bifold', name: 'Snap Bifold', cat: 'Wallet', photo: '13225343',
    desc: 'Bifold dengan tali butang. Tekstur kulit timbul, nampak kemas untuk kerja.', specs: ['Tali butang', 'Slot kad [__]', 'Poket syiling'] },
  { id: 'long-wallet', name: 'Long Wallet', cat: 'Wallet', photo: '4452378',
    desc: 'Long wallet untuk duit kertas tanpa lipat. Sesuai dengan rantai wallet.', specs: ['Duit tak perlu lipat', 'Slot kad [__]', 'Lubang rantai'] },
  { id: 'two-tone-card', name: 'Two Tone Card', cat: 'Card holder', photo: '37326704',
    desc: 'Card holder dua tona. Muat dalam poket depan jeans.', specs: ['Slot kad [__]', 'Nipis'] },
  { id: 'card-sleeve', name: 'Card Sleeve', cat: 'Card holder', photo: '11676702',
    desc: 'Sleeve kad ringkas, dua warna kulit. Untuk yang bawa kad je.', specs: ['Slot kad [__]', 'Sangat nipis'] },
  { id: 'slim-card', name: 'Slim Card', cat: 'Card holder', photo: '37326711',
    desc: 'Card holder paling nipis. Boleh pilih banyak warna, sesuai buat hadiah set.', specs: ['Slot kad [__]', 'Banyak warna'] },
  { id: 'coin-pouch', name: 'Coin Pouch', cat: 'Aksesori', photo: '12444594',
    desc: 'Pouch syiling lipat dengan rivet. Satu keping kulit, tiada jahitan.', specs: ['Rivet tembaga', 'Satu keping kulit'] },
  { id: 'key-fob', name: 'Key Fob', cat: 'Aksesori', photo: '37383648',
    desc: 'Keychain kulit dengan ring besi. Boleh ukir inisial.', specs: ['Ring besi', 'Ukir inisial'] },
]

export const product = (id) => PRODUCTS.find((p) => p.id === id)
export const leather = (id) => LEATHERS.find((l) => l.id === id) ?? LEATHERS[0]
export const thread = (id) => THREADS.find((t) => t.id === id) ?? THREADS[0]
export const wa = (text) => `https://wa.me/${BRAND.wa}?text=${encodeURIComponent(text)}`

export function listMessage(items) {
  const lines = items.map((it, i) => {
    const p = product(it.id)
    const opt = [`kulit ${leather(it.leather).name.toLowerCase()}`, `benang ${thread(it.thread).name.toLowerCase()}`, it.initials ? `ukir "${it.initials}"` : null].filter(Boolean).join(', ')
    return `${i + 1}. ${p.name} x${it.qty} (${opt})`
  })
  return `Salam ${BRAND.name}, saya nak tempah:\n${lines.join('\n')}\n\nBoleh bagi harga dan bila boleh siap?`
}
