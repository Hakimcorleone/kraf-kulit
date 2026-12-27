import { useId } from 'react'
import { leather as L, thread as T } from './data'

const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16)
  const c = (v) => Math.max(0, Math.min(255, Math.round(v + amt)))
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`
}

/**
 * Drawn leather goods (used until real photos arrive).
 * Grain is an SVG turbulence filter; stitching is a dashed path that can "sew itself" (sew prop).
 */
export function Wallet({ shape = 'denim', leather = 'saddle', thread = 'mustard', initials = '', sew = false, className = '' }) {
  const id = useId().replace(/:/g, '')
  const base = L(leather).hex
  const th = T(thread).hex
  const dark = shade(base, -38)
  const light = shade(base, 26)
  const st = { stroke: th, strokeWidth: 3.2, fill: 'none', strokeLinecap: 'round' }
  const stitchCls = sew ? 'sew-path' : 'thread'
  const sewStyle = sew ? undefined : { strokeDasharray: '7 6' }

  const defs = (
    <defs>
      <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={light} />
        <stop offset=".55" stopColor={base} />
        <stop offset="1" stopColor={dark} />
      </linearGradient>
      <filter id={`grain${id}`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="4" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .35 0" result="a" />
        <feComposite in="a" in2="SourceGraphic" operator="in" result="g" />
        <feBlend in="SourceGraphic" in2="g" mode="multiply" />
      </filter>
      <radialGradient id={`sh${id}`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#1b1410" stopOpacity=".38" /><stop offset="1" stopColor="#1b1410" stopOpacity="0" /></radialGradient>
      <linearGradient id={`cu${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0b47a" /><stop offset=".5" stopColor="#b87333" /><stop offset="1" stopColor="#6e3f17" /></linearGradient>
    </defs>
  )
  const body = (x, y, w, h, r = 22) => <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#g${id})`} filter={`url(#grain${id})`} />
  const edge = (x, y, w, h, r = 22) => <rect x={x} y={y} width={w} height={h} rx={r} fill="none" stroke={dark} strokeWidth="3" />
  const rivet = (cx, cy, r = 7) => (
    <g key={`${cx}-${cy}`}>
      <circle cx={cx} cy={cy} r={r} fill={`url(#cu${id})`} />
      <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.3} fill="#fff" opacity=".45" />
    </g>
  )
  const patch = (x, y, w, h) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={shade(base, -60)} opacity=".55" />
      <rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} rx="4" fill="none" stroke={th} strokeWidth="1.6" strokeDasharray="4 3" opacity=".9" />
      <text x={x + w / 2} y={y + h / 2 + 7} textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="20" fontWeight="700" letterSpacing="3" fill={light} opacity=".95">
        {(initials || '·').slice(0, 4).toUpperCase()}
      </text>
    </g>
  )
  const shadow = (cx, cy, rx) => <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.09} fill={`url(#sh${id})`} />

  let art
  if (shape === 'denim' || shape === 'bifold') {
    art = (
      <>
        {shadow(200, 300, 175)}
        {body(40, 50, 320, 230)}
        {edge(40, 50, 320, 230)}
        <path d="M200 52 V278" stroke={dark} strokeWidth="2" opacity=".5" />
        <rect x="52" y="62" width="296" height="206" rx="16" {...st} className={stitchCls} style={sewStyle} />
        {shape === 'denim' && (
          <>
            {/* front pocket panel with double arc stitch */}
            <path d="M216 70 H340 V214 L278 250 L216 214 Z" fill={shade(base, -14)} opacity=".9" />
            <path d="M216 70 H340 V214 L278 250 L216 214 Z" fill="none" stroke={dark} strokeWidth="2" />
            <path d="M224 78 H332 V209 L278 240 L224 209 Z" {...st} className={stitchCls} style={sewStyle} />
            <path d="M234 104 Q 278 132 322 104" {...st} strokeWidth="2.6" className={stitchCls} style={sewStyle} />
            <path d="M234 118 Q 278 146 322 118" {...st} strokeWidth="2.6" className={stitchCls} style={sewStyle} />
            {rivet(222, 76)}{rivet(334, 76)}
            {patch(76, 92, 104, 52)}
          </>
        )}
        {shape === 'bifold' && patch(240, 196, 92, 46)}
      </>
    )
  } else if (shape === 'denimLong' || shape === 'long') {
    art = (
      <>
        {shadow(200, 312, 185)}
        {body(20, 60, 360, 236, 18)}
        {edge(20, 60, 360, 236, 18)}
        <rect x="32" y="72" width="336" height="212" rx="12" {...st} className={stitchCls} style={sewStyle} />
        {/* flap */}
        <path d="M20 78 Q20 60 38 60 H362 Q380 60 380 78 V170 H20 Z" fill={shade(base, -10)} opacity=".85" />
        <path d="M32 164 H368" {...st} className={stitchCls} style={sewStyle} />
        <circle cx="348" cy="230" r="12" fill="none" stroke={dark} strokeWidth="5" />
        {shape === 'denimLong' ? (
          <>
            <path d="M48 196 H200 V258 L124 280 L48 258 Z" fill={shade(base, -16)} />
            <path d="M56 204 H192 V252 L124 272 L56 252 Z" {...st} strokeWidth="2.6" className={stitchCls} style={sewStyle} />
            {rivet(54, 202, 6)}{rivet(194, 202, 6)}
            {patch(240, 92, 110, 52)}
          </>
        ) : (
          <>{rivet(200, 116, 9)}{patch(60, 200, 110, 52)}</>
        )}
      </>
    )
  } else if (shape === 'denimCard' || shape === 'card') {
    art = (
      <>
        {shadow(200, 312, 130)}
        {body(80, 40, 240, 260, 20)}
        {edge(80, 40, 240, 260, 20)}
        <rect x="92" y="52" width="216" height="236" rx="14" {...st} className={stitchCls} style={sewStyle} />
        <path d="M80 130 Q200 168 320 130 V300 H80 Z" fill={shade(base, -14)} opacity=".9" />
        <path d="M92 140 Q200 176 308 140" {...st} className={stitchCls} style={sewStyle} />
        {shape === 'denimCard' && <>{rivet(98, 138, 6)}{rivet(302, 138, 6)}<path d="M150 214 Q200 236 250 214" {...st} strokeWidth="2.4" className={stitchCls} style={sewStyle} /></>}
        {patch(148, 238, 104, 44)}
      </>
    )
  } else if (shape === 'key') {
    art = (
      <>
        {shadow(200, 318, 70)}
        <circle cx="200" cy="58" r="34" fill="none" stroke="#9aa0a6" strokeWidth="7" />
        <circle cx="200" cy="58" r="34" fill="none" stroke="#fff" strokeWidth="2" opacity=".4" strokeDasharray="20 200" />
        <path d="M160 96 H240 V262 L200 302 L160 262 Z" fill={`url(#g${id})`} filter={`url(#grain${id})`} />
        <path d="M160 96 H240 V262 L200 302 L160 262 Z" fill="none" stroke={dark} strokeWidth="3" />
        <path d="M170 106 H230 V258 L200 288 L170 258 Z" {...st} className={stitchCls} style={sewStyle} />
        {rivet(200, 120, 8)}
        <text x="200" y="210" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="26" fontWeight="700" fill={light}>{(initials || '·').slice(0, 2).toUpperCase()}</text>
      </>
    )
  } else {
    // strap
    art = (
      <>
        {shadow(200, 318, 170)}
        <path d="M40 210 C 120 120, 280 300, 360 170" fill="none" stroke={dark} strokeWidth="44" strokeLinecap="round" />
        <path d="M40 210 C 120 120, 280 300, 360 170" fill="none" stroke={base} strokeWidth="38" strokeLinecap="round" filter={`url(#grain${id})`} />
        <path d="M40 202 C 120 112, 280 292, 360 162" {...st} strokeWidth="2.4" className={stitchCls} style={sewStyle} />
        <path d="M40 218 C 120 128, 280 308, 360 178" {...st} strokeWidth="2.4" className={stitchCls} style={sewStyle} />
        <circle cx="34" cy="214" r="20" fill="none" stroke="#9aa0a6" strokeWidth="7" />
        <path d="M368 166 l26 -14 v34 z" fill="#9aa0a6" />
        {rivet(80, 172, 7)}{rivet(330, 190, 7)}
      </>
    )
  }

  return (
    <svg viewBox="0 0 400 340" className={className} role="img" aria-label="Lukisan produk kulit">
      {defs}
      {art}
    </svg>
  )
}
