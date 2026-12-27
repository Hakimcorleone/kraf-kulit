// SAMPLE catalogue. Names are descriptive; prices are RM__ until the owner confirms.
export const BRAND = {
  name: '[Nama Brand]',
  wa: '601137448422',
  ig: '', // e.g. 'namabrand'
  area: '[Lokasi workshop]',
  leadTime: '[__] hari bekerja', // owner to confirm
}

export const LEATHERS = [
  { id: 'tan', name: 'Tan', hex: '#b0703a' },
  { id: 'saddle', name: 'Saddle', hex: '#784421' },
  { id: 'choc', name: 'Coklat gelap', hex: '#4a2c1c' },
  { id: 'black', name: 'Hitam', hex: '#1f1a17' },
  { id: 'natural', name: 'Natural', hex: '#d2a679' },
]

export const THREADS = [
  { id: 'mustard', name: 'Kuning denim', hex: '#e4b363' },
  { id: 'cream', name: 'Cream', hex: '#efe4cf' },
  { id: 'black', name: 'Hitam', hex: '#1b1410' },
  { id: 'red', name: 'Merah', hex: '#a33a2b' },
]

export const CATS = ['Semua', 'Denim style', 'Bifold', 'Long wallet', 'Card holder', 'Aksesori']

// shape: which drawing to use in <Wallet>
export const PRODUCTS = [
  { id: 'denim-bifold', name: 'Denim Bifold', cat: 'Denim style', shape: 'denim', leather: 'saddle', thread: 'mustard', tag: 'Paling laku',
    desc: 'Bifold gaya poket jeans. Jahitan benang tebal, rivet tembaga dan patch kulit untuk ukir nama.', specs: ['Slot kad [__]', 'Ruang duit kertas', 'Rivet tembaga', 'Patch ukir nama'] },
  { id: 'denim-long', name: 'Denim Long', cat: 'Denim style', shape: 'denimLong', leather: 'choc', thread: 'mustard',
    desc: 'Long wallet gaya denim. Muat duit kertas tanpa lipat, sesuai dengan rantai wallet.', specs: ['Slot kad [__]', 'Duit tak perlu lipat', 'Lubang rantai', 'Patch ukir nama'] },
  { id: 'denim-card', name: 'Denim Card', cat: 'Denim style', shape: 'denimCard', leather: 'tan', thread: 'mustard',
    desc: 'Card holder nipis gaya poket depan jeans. Masuk poket seluar dengan selesa.', specs: ['Slot kad [__]', 'Nipis', 'Jahitan arc'] },
  { id: 'classic-bifold', name: 'Classic Bifold', cat: 'Bifold', shape: 'bifold', leather: 'tan', thread: 'cream',
    desc: 'Bifold ringkas, kulit penuh. Lagi lama pakai, lagi cantik warna dia.', specs: ['Slot kad [__]', 'Ruang duit kertas', 'Tepi digilap'] },
  { id: 'long-wallet', name: 'Rider Long', cat: 'Long wallet', shape: 'long', leather: 'black', thread: 'red',
    desc: 'Long wallet tebal untuk yang suka rantai wallet. Gaya rider.', specs: ['Slot kad [__]', 'Poket syiling', 'Lubang rantai'] },
  { id: 'card-slim', name: 'Slim Card', cat: 'Card holder', shape: 'card', leather: 'natural', thread: 'black',
    desc: 'Card holder 2 sisi. Untuk yang bawa kad je.', specs: ['Slot kad [__]', 'Sangat nipis'] },
  { id: 'keychain', name: 'Key Fob', cat: 'Aksesori', shape: 'key', leather: 'saddle', thread: 'mustard',
    desc: 'Keychain kulit dengan rivet tembaga. Hadiah kecil yang orang simpan lama.', specs: ['Ring besi', 'Ukir inisial'] },
  { id: 'chain', name: 'Wallet Chain Strap', cat: 'Aksesori', shape: 'strap', leather: 'choc', thread: 'cream',
    desc: 'Strap kulit untuk sambung wallet ke tali pinggang.', specs: ['Hook besi', 'Panjang [__] cm'] },
]

export const leather = (id) => LEATHERS.find((l) => l.id === id) ?? LEATHERS[0]
export const thread = (id) => THREADS.find((t) => t.id === id) ?? THREADS[0]
export const product = (id) => PRODUCTS.find((p) => p.id === id)

export const wa = (text) => `https://wa.me/${BRAND.wa}?text=${encodeURIComponent(text)}`

export function bagMessage(items) {
  const lines = items.map((it, i) => {
    const p = product(it.id)
    const extra = [leather(it.leather).name + ' leather', 'benang ' + thread(it.thread).name.toLowerCase(), it.initials ? `ukir "${it.initials}"` : null].filter(Boolean).join(', ')
    return `${i + 1}. ${p.name} x${it.qty} (${extra})`
  })
  return `Salam ${BRAND.name}, saya nak tempah:\n${lines.join('\n')}\n\nBoleh bagi harga dan bila siap?`
}
