import { useEffect, useState } from 'react'
import crossImg from './assets/cross.png'
import candoImg from './assets/cando.png'
import campImg from './assets/camp.png'
import scrufitImg from './assets/scrufit.png'
import naghaviImg from './assets/naghavi.png'
import falakafeImg from './assets/falakafe.png'
import sofrehImg from './assets/sofreh.png'
import ebiteImg from './assets/ebite.png'
import chashniImg from './assets/chashni.png'
import abidiImg from './assets/abidi.png'
import kabanaImg from './assets/kabana.png'
import heartImg from './assets/heart.png'
import farabImg from './assets/farab.png'
import wordmark from './assets/wordmark.png'
import frameImg from './assets/frame.png'

/* Brand mark, traced from the reference artwork */
function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="48 50 517 586" className={className} fill="currentColor" aria-hidden>
      <path d="M137 262V250C137 140 220 50 340 50H565V440C565 550 470 636 345 636H340V583H345C440 583 516 515 516 425V100H345C260 100 188 170 188 255V262Z" />
      <path d="M137 356H187V583H291V636H137Z" />
      <path d="M48 304H516V356H48Z" />
      <path d="M395 152h62v62h-62z" />
    </svg>
  )
}

/* Station + lines, using the coordinates of the brand line-language sheet.
   up / right / down / left are line lengths in drawing units. */
function Junction({ className = '', mono = false, up = 3000, right = 3000, down = 3000, left = 3000 }: { className?: string; mono?: boolean; up?: number; right?: number; down?: number; left?: number }) {
  const c = (v: string) => (mono ? 'currentColor' : `var(${v})`)
  return (
    <svg viewBox="438 1026 227 310" className={`junction ${className}`} aria-hidden>
      <rect x="437" y={1161 - up} width="28" height={up} fill={c('--line-1')} />
      <rect x="637" y={1001 - up} width="28" height={up} fill={c('--line-2')} />
      <rect x="689" y="1031" width={right} height="29" fill={c('--line-3')} />
      <rect x={414 - left} y="1308" width={left} height="28" fill={c('--line-4')} />
      <rect x="520" y="1356" width="28" height={down} fill={c('--line-5')} />
      <g fill={c('--brand')}>
        <path d="M491 1043C508 1032 525 1027 548 1026H665V1222C665 1285 612 1336 548 1336H546V1310H553C600 1310 640 1270 640 1222V1052H548C532 1053 518 1058 505 1066Z" />
        <path d="M438 1196H464V1310H520V1335H438Z" />
      </g>
    </svg>
  )
}

/* Real brand logo, never cropped or stretched */
function BrandLogo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-contain ${className}`} />
}

const projects = [
  { n: '۰۱', t: 'کن‌دو', img: candoImg, c: 'هویت بصری و باشگاه کودک', y: '۱۴۰۳', k: 'برندینگ', d: 'برای باشگاهی که کودکان را به کشف علاقه‌هایشان دعوت می‌کند، هویتی ساختیم که از یک نقطه شروع می‌شود و به مجموعه‌ای از ایستگاه‌های بازی و یادگیری می‌رسد.' },
  { n: '۰۲', t: 'نقوی‌وود', img: naghaviImg, c: 'استراتژی برند و سیستم بسته‌بندی', y: '۱۴۰۳', k: 'استراتژی', d: 'از شناخت بازار چوب و دکور تا موقعیت‌یابی برند؛ بسته‌بندی و زبان بصری که اصالت متریال را با ساختاری دقیق و مدرن روایت می‌کند.' },
  { n: '۰۳', t: 'اسکروفیت', img: scrufitImg, c: 'بازطراحی هویت و ارتباطات تبلیغاتی', y: '۱۴۰۲', k: 'تبلیغات', d: 'بازتعریف هویت برای حوزهٔ سلامت؛ نظامی بصری آرام و قابل اعتماد، و کمپین‌هایی که پیام را در همهٔ نقاط تماس یکدست می‌کنند.' },
  { n: '۰۴', t: 'ای‌بایت', img: ebiteImg, c: 'جهان بصری و تولید محتوا', y: '۱۴۰۲', k: 'محتوا', d: 'جهانی بصری و کلامی که برند را از یک لوگو به یک اکوسیستم محتوایی تبدیل می‌کند؛ با ریتم و ساختار مشخص در شبکه‌های اجتماعی.' },
]

const clients = [
  { img: crossImg, name: 'همراه برندورا' },
  { img: candoImg, name: 'Can Do Kids Club' },
  { img: campImg, name: 'Can Do' },
  { img: scrufitImg, name: 'Scrufit' },
  { img: naghaviImg, name: 'Naghavi Wood' },
  { img: falakafeImg, name: 'فلاکافه' },
  { img: sofrehImg, name: 'سفره‌خانه' },
  { img: ebiteImg, name: 'ebite' },
  { img: chashniImg, name: 'همراه برندورا' },
  { img: abidiImg, name: 'عبیدی' },
  { img: kabanaImg, name: 'کابانا' },
  { img: heartImg, name: 'همراه برندورا' },
  { img: farabImg, name: 'Farab CIP' },
]

const steps = [
  { t: 'نقطه', d: 'شناخت دقیق مخاطب، بازار و ریشه‌های برند.' },
  { t: 'مسیر', d: 'استراتژی و موقعیت‌یابی که مسیر را روشن می‌کند.' },
  { t: 'ایستگاه', d: 'هویت بصری و کلامی در هر نقطهٔ تماس.' },
  { t: 'اکوسیستم', d: 'کمپین و محتوایی که برند را زنده نگه می‌دارد.' },
]

type Project = (typeof projects)[number]

function Detail({ i, onClose, onNav }: { i: number; onClose: () => void; onNav: (n: number) => void }) {
  const p: Project = projects[i]
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onNav((i + 1) % projects.length)
      if (e.key === 'ArrowRight') onNav((i + projects.length - 1) % projects.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [i, onClose, onNav])
  return (
    <div className="sweep fixed inset-0 z-50 overflow-y-auto bg-[var(--night)] text-white" role="dialog" aria-modal="true" aria-label={p.t}>
      <div key={i} className="mx-auto grid min-h-full max-w-[1320px] gap-8 px-6 pb-12 pt-24 md:gap-10 md:py-24 md:grid-cols-12 md:items-center md:px-10">
        <div className="fadeup md:col-span-5" style={{ ['--d' as string]: '.5s' }}>
          <div className="tile mx-auto aspect-square w-full max-w-[280px] p-[14%] md:max-w-none"><BrandLogo src={p.img} alt={p.t} /></div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="fadeup text-sm text-[var(--mint)]" style={{ ['--d' as string]: '.7s' }}>{p.n} — {p.k} · {p.y}</p>
          <h3 className="fadeup mt-4 text-4xl font-black md:text-7xl" style={{ ['--d' as string]: '.8s' }}>{p.t}</h3>
          <p className="fadeup mt-3 text-xl font-light text-[var(--line-soft)]" style={{ ['--d' as string]: '.9s' }}>{p.c}</p>
          <div className="fadeup my-8 h-2 w-24 bg-[var(--line-1)]" style={{ ['--d' as string]: '1s' }} />
          <p className="fadeup max-w-xl text-lg font-light leading-[2.1] text-[var(--line-soft)]" style={{ ['--d' as string]: '1.05s' }}>{p.d}</p>
          <div className="fadeup mt-12 flex items-center gap-3" style={{ ['--d' as string]: '1.2s' }}>
            <button onClick={() => onNav((i + projects.length - 1) % projects.length)} className="h-12 w-12 border border-white/50 transition hover:bg-white hover:text-[var(--night)]" aria-label="قبلی">→</button>
            <button onClick={() => onNav((i + 1) % projects.length)} className="h-12 w-12 border border-white/50 transition hover:bg-white hover:text-[var(--night)]" aria-label="بعدی">←</button>
            <span className="ms-4 text-sm text-[var(--line-3)]">{p.n} / ۰۴</span>
          </div>
        </div>
      </div>
      <button onClick={onClose} className="fixed right-6 top-6 z-10 flex items-center gap-3 border border-white/60 px-5 py-2 text-sm transition hover:bg-white hover:text-[var(--night)] md:right-10" aria-label="بستن">
        بستن <span className="relative h-3 w-3"><i className="absolute inset-x-0 top-1/2 h-px rotate-45 bg-current" /><i className="absolute inset-x-0 top-1/2 h-px -rotate-45 bg-current" /></span>
      </button>
    </div>
  )
}

const sections = [['top', 'آغاز'], ['about', 'مسیر'], ['work', 'پروژه‌ها'], ['clients', 'همراهان'], ['contact', 'تماس']]

export default function App() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.15 },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    const plx = Array.from(document.querySelectorAll<HTMLElement>('[data-plx]'))
    const prog = Array.from(document.querySelectorAll<HTMLElement>('[data-prog]'))
    const secs = sections.map(([id]) => document.getElementById(id)!)
    let raf = 0, cur = 0
    const update = () => {
      raf = 0
      const vh = innerHeight
      const max = root.scrollHeight - vh
      root.style.setProperty('--p', String(max > 0 ? Math.min(1, scrollY / max) : 0))
      if (!reduce) {
        plx.forEach((el) => {
          const r = el.getBoundingClientRect()
          if (r.bottom < -300 || r.top > vh + 300) return
          el.style.setProperty('--o', String(Math.round(r.top + r.height / 2 - vh / 2)))
        })
        prog.forEach((el) => {
          const r = el.getBoundingClientRect()
          const j = Math.max(0, Math.min(1, (vh * 0.8 - r.top) / (r.height + vh * 0.1)))
          el.style.setProperty('--j', j.toFixed(3))
        })
      } else prog.forEach((el) => el.style.setProperty('--j', '1'))
      let n = 0
      secs.forEach((el, i) => { if (el.getBoundingClientRect().top < vh * 0.5) n = i })
      if (n !== cur) { cur = n; setActive(n) }
    }
    const req = () => { if (!raf) raf = requestAnimationFrame(update) }
    addEventListener('scroll', req, { passive: true })
    addEventListener('resize', req)
    update()

    return () => { io.disconnect(); removeEventListener('scroll', req); removeEventListener('resize', req); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div dir="rtl" className="overflow-x-clip">
      {/* Mobile progress bar */}
      <div className="fixed inset-x-0 top-0 z-40 h-[3px] md:hidden"><div className="bar-fill h-full bg-[var(--mint)]" /></div>
      {/* Desktop station rail */}
      <nav aria-label="بخش‌ها" className="fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 md:block">
        <div className="relative flex flex-col gap-9">
          <span className="absolute left-[5px] top-1 bottom-1 w-px bg-[var(--muted)]/50" />
          <span className="rail-fill absolute left-[5px] top-1 bottom-1 w-px bg-[var(--mint)]" />
          {sections.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className="group relative flex items-center gap-3" aria-label={label}>
              <span className={`relative block h-[11px] w-[11px] border transition-all duration-700 ${i === active ? 'rotate-45 scale-125 border-[var(--mint)] bg-[var(--mint)]' : i < active ? 'border-[var(--mint)] bg-[var(--mint)]/0 bg-[var(--muted)]' : 'border-[var(--muted)] bg-transparent'}`} />
              <span className={`absolute left-6 whitespace-nowrap text-xs mix-blend-difference text-white transition-all duration-500 ${i === active ? 'opacity-100' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`}>{label}</span>
            </a>
          ))}
        </div>
      </nav>
      {open !== null && <Detail i={open} onClose={() => setOpen(null)} onNav={setOpen} />}
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-5 md:px-10">
          <a href="#top" className="flex min-h-11 items-center gap-3 text-white" aria-label="برندورا">
            <Logo className="h-10 w-9" />
            <span className="text-xl font-black">برندورا</span>
          </a>
          <nav className="over-lines hidden gap-10 bg-[var(--brand)] text-sm text-white/85 md:flex">
            <a href="#about" className="nav-link">درباره ما</a>
            <a href="#work" className="nav-link">پروژه‌ها</a>
            <a href="#clients" className="nav-link">مشتریان</a>
          </nav>
          <a href="#contact" className="over-lines hidden border-2 border-white bg-[var(--brand)] px-6 py-2 text-sm text-white transition hover:bg-white hover:text-[var(--brand)] md:block">تماس</a>
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-menu" className="min-h-11 border-2 border-white px-4 text-sm text-white md:hidden">{menu ? 'بستن' : 'منو'}</button>
        </div>
        {menu && (
          <nav id="mobile-menu" className="mx-5 bg-white text-[var(--brand)] md:hidden">
            {[['about', 'درباره ما'], ['work', 'پروژه‌ها'], ['clients', 'مشتریان'], ['contact', 'تماس']].map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="flex min-h-12 items-center border-b border-[var(--brand)]/20 px-5 last:border-0">{label}</a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--brand)] text-white">
        <div className="pointer-events-none absolute left-[18%] top-[48%] hidden md:block">
          <Junction mono className="w-32 lg:w-44" right={60} />
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-6 pb-10 pt-28 md:px-10 md:pb-48">
          <div className="md:max-w-[56%]">
            <p className="reveal in mb-6 text-sm text-[var(--mint)]">استودیوی استراتژی برند و تبلیغات</p>
            <div className="wipe"><img src={wordmark} alt="برندورا" className="h-auto w-full max-w-[560px]" /></div>
            <h1 className="reveal in mt-8 text-balance text-[1.75rem] font-black leading-[1.7] sm:text-4xl lg:text-5xl">از یک نقطه تا یک اکوسیستم</h1>
            <p className="reveal in mt-3 text-lg font-light leading-[1.9] text-[var(--mint)] sm:text-2xl">برندهایی که در دل می‌مانند.</p>
            <a href="#work" className="reveal in btn mt-8 bg-white text-[var(--brand)] hover:bg-[var(--mint)]">مشاهده نمونه‌کارها <span>←</span></a>
          </div>
        </div>
        <div className="pointer-events-none relative flex h-52 shrink-0 justify-center pt-12 md:hidden">
          <Junction mono className="w-20" up={70} />
        </div>
      </section>

      {/* Frame straddles the hero / about boundary without taking its own section */}
      <div className="pointer-events-none relative z-10 h-0" dir="ltr">
        <div className="absolute right-0 top-0 w-[38vw] max-w-[190px] -translate-y-1/2 md:w-[26vw] md:max-w-[300px] md:-translate-y-[30%]">
          <img data-plx src={frameImg} alt="" width={458} height={854} className="frame-spin h-auto w-full" />
        </div>
      </div>

      {/* Intro */}
      <section id="about" className="relative bg-[#fafbfa] pb-20 pt-40 md:py-40">
        <div className="mx-auto grid max-w-[1320px] gap-4 px-6 md:gap-16 md:grid-cols-12 md:px-10">
          <div className="md:col-span-4">
            <p className="reveal mb-4 text-sm font-medium text-[var(--brand)]">۰۱ — هستی برندورا</p>
          </div>
          <div className="md:col-span-8">
            <h2 className="reveal text-2xl font-bold leading-[1.8] sm:text-3xl md:text-5xl md:leading-[1.6]">
              ما برای خلق هویت‌هایی ساخته شده‌ایم که <span className="text-[var(--brand)]">اصیل، هوشمند و اثرگذار</span> باشند.
            </h2>
            <p className="reveal mt-10 max-w-2xl text-lg font-light leading-[2.2] text-[#2b2f2d]" style={{ ['--d' as string]: '.15s' }}>
              برندورا استودیوی خلاق تبلیغات و برندینگ است؛ خود را همدم و معمار هویت بصری و کلامی برندها می‌داند. با تمرکز بر استراتژی‌های هوشمندانه و طراحی دقیق، هویتی می‌سازیم که با عمق احساسات ارتباط برقرار کند و در گذر زمان، ماندگار بماند.
            </p>
            <p dir="ltr" className="reveal mt-8 text-right text-lg font-bold text-[var(--line-5)]">“Designing Brands That Touch Hearts!”</p>
          </div>
        </div>

        {/* Journey */}
        <div className="mx-auto mt-16 max-w-[1320px] px-6 md:mt-24 md:px-10">
          <ol data-prog className="journey">
            <span className="jline" aria-hidden />
            {steps.map((s, i) => (
              <li key={s.t} className="jstep reveal" style={{ ['--d' as string]: `${i * 0.12}s` }}>
                <span className="stn" style={{ transitionDelay: `${i * 0.1 + 0.2}s` }} />
                <p className="text-sm text-[var(--muted)]">۰{['۱', '۲', '۳', '۴'][i]}</p>
                <h3 className="mt-1 text-2xl font-bold md:mt-3">{s.t}</h3>
                <p className="mt-2 font-light leading-8 text-[var(--text-soft)] md:mt-3 md:max-w-[260px]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="bg-[#e9eeeb] py-20 md:py-40">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <div className="mb-10 flex items-end md:mb-16 justify-between gap-6 border-b border-[var(--brand)]/30 pb-8">
            <div>
              <p className="reveal mb-4 text-sm font-medium text-[var(--brand)]">۰۲ — پروژه‌های منتخب</p>
              <h2 className="reveal text-3xl font-black leading-[1.6] md:text-6xl md:leading-tight">کارهایی که مسیر را نشان می‌دهند</h2>
            </div>
            <span className="hidden text-sm text-[var(--muted)] md:block">۰۴ پروژه</span>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10 lg:grid-cols-4">
            {projects.map((p, i) => (
              <article key={p.n} style={{ ['--d' as string]: `${i * 0.08}s` }} className="reveal">
                <button type="button" onClick={() => setOpen(i)} className="card group block w-full cursor-pointer text-start" aria-label={`${p.t} — مشاهده پروژه`}>
                  <span className="tile block aspect-square p-[14%]"><BrandLogo src={p.img} alt={p.t} /></span>
                  <span className="rule" />
                  <span className="mt-3 block text-lg font-bold md:mt-4 md:text-2xl">{p.t}</span>
                  <span className="mt-1 block text-sm font-light leading-7 md:text-base md:leading-8 text-[var(--text-soft)]">{p.c}</span>
                  <span className="mt-1 block text-xs text-[var(--line-5)] md:mt-2 md:text-sm">{p.k}، {p.y}</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section id="clients" className="bg-[var(--night)] py-20 text-white md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <h2 className="reveal mb-12 text-center text-2xl font-bold leading-[1.8] md:text-4xl">تنها بخشی از کسب‌وکارانی که به ما اعتماد کردند</h2>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-6 md:gap-x-10 md:gap-y-10">
            {clients.map((c, i) => (
              <li key={i} className="flex h-20 w-[calc(33.333%-0.75rem)] items-center justify-center p-1 sm:w-32 md:h-24 md:w-36">
                <BrandLogo src={c.img} alt={c.name} className="max-h-20 transition-transform duration-500 hover:scale-105" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mint relative overflow-hidden pb-56 pt-20 text-[var(--brand)] md:py-44">
        <div className="pointer-events-none absolute bottom-24 left-1/2 -translate-x-1/2 md:bottom-auto md:left-[20%] md:top-1/3 md:translate-x-0">
          <div className="md:hidden"><Junction className="w-20" up={30} /></div>
          <div className="hidden md:block"><Junction className="w-40" right={50} /></div>
        </div>
        <div className="relative mx-auto max-w-[1320px] px-6 md:px-10">
          <div className="md:max-w-[52%]">
            <h2 className="reveal text-4xl font-black leading-[1.6] md:text-6xl md:leading-[1.5]">برند شما از کجا شروع می‌شود؟</h2>
            <p className="reveal mt-6 max-w-xl text-lg font-light leading-9">یک گفتگوی کوتاه کافی است تا نقطهٔ آغاز و مسیر رشد برندتان روشن شود.</p>
            <a href="#contact" className="reveal btn mt-10 bg-[var(--brand)] text-white hover:bg-[var(--line-5)]">شروع گفتگو <span>←</span></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[var(--night)] text-white">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-6 py-20 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <div className="inline-block"><Logo className="h-20 w-[72px] text-white" /></div>
            <p className="mt-8 text-4xl font-black">برندورا</p>
            <p className="mt-3 font-light text-[var(--mint)]">طراحی برندهایی که به دل می‌نشینند.</p>
            <p className="mt-1 text-sm text-[var(--line-3)]" dir="ltr">Advertising &amp; The Art of Branding</p>
          </div>
          <div className="md:col-span-4 md:border-s md:border-white/20 md:ps-10">
            <p className="mb-6 text-sm text-[var(--line-3)]">تماس</p>
            <ul className="space-y-2 text-lg [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
              <li><a href="tel:09130706495" dir="ltr" className="hover:text-[var(--mint)]">0913 070 6495</a></li>
              <li><a href="https://brandora-agency.ir" dir="ltr" className="hover:text-[var(--mint)]">brandora-agency.ir</a></li>
              <li><a href="mailto:brandoraco@gmail.com" dir="ltr" className="hover:text-[var(--mint)]">brandoraco@gmail.com</a></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="mb-6 text-sm text-[var(--line-3)]">پیمایش</p>
            <ul className="font-light text-[var(--line-soft)] [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
              <li><a href="#about" className="hover:text-white">درباره ما</a></li>
              <li><a href="#work" className="hover:text-white">پروژه‌ها</a></li>
              <li><a href="#clients" className="hover:text-white">مشتریان</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}
