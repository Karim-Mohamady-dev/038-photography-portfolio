import { useEffect, useMemo, useRef, useState } from 'react'
import { Aperture, ArrowRight, Camera, Check, List, X } from '@phosphor-icons/react'
import { tr, trArr, trObjArr, type Lang } from './i18n'

type FaqItem = { q: string; a: string }
type GalleryItem = { title: string; cat: string; date: string }
type Plan = { name: string; price: string; text: string; features: string[] }

function Tagline({ text }: { text: string }) {
  const words = text.split(' ')
  const [visible, setVisible] = useState(0)
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let i = 0
        const t = setInterval(() => { i += 1; setVisible(i); if (i >= words.length) clearInterval(t) }, 90)
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <p ref={ref} className="heading-3 max-w-[680px] mx-auto text-center" aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="motion-base inline-block" style={{ opacity: i < visible ? 1 : 0.3 }}>{w}{i < words.length - 1 ? '\u00a0' : ''}</span>
      ))}
    </p>
  )
}

const tones = ['#e8e0d4', '#d9d2c4', '#c9c0ae', '#e3d9c8', '#d5cfc0', '#cfc4b2']

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('038-lang') === 'ar' ? 'ar' : 'en'))
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<string | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [modal, setModal] = useState<'privacy' | 'terms' | null>(null)
  const [cookie, setCookie] = useState(() => localStorage.getItem('038-cookie') !== null)
  const [form, setForm] = useState({ name: '', email: '', date: '', session: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null)
  const t = useMemo(() => (p: string) => tr(lang, p), [lang])
  const gallery = trObjArr<GalleryItem>(lang, 'gallery.items')
  const plans = trObjArr<Plan>(lang, 'pricing.plans')
  const faqs = trObjArr<FaqItem>(lang, 'faq.items')
  const cats = trArr(lang, 'categories.items')
  const sessions = trArr(lang, 'booking.sessions')

  useEffect(() => {
    localStorage.setItem('038-lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const shown = filter ? gallery.filter((g) => g.cat === filter) : gallery
  const navItems = [['#gallery', t('nav.gallery')], ['#pricing', t('nav.pricing')], ['#faq', t('nav.faq')], ['#booking', t('nav.booking')], ['#contact', t('nav.contact')]] as const

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = t('booking.errors.name')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t('booking.errors.email')
    if (!form.date || new Date(form.date) <= new Date(new Date().toDateString())) errs.date = t('booking.errors.date')
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  return (
    <div className="min-h-screen bg-white text-[#181818] overflow-x-hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-black focus:text-white focus:px-4 focus:py-2">Skip to content</a>
      <header className="fixed top-4 inset-x-4 z-40 flex justify-center">
        <nav aria-label="Main" className="flex items-center gap-4 rounded-2xl bg-white/90 backdrop-blur px-4 py-2 border border-[#e3e3e3] max-w-full shadow-sm">
          <a href="#top" className="title-2 font-semibold shrink-0 flex items-center gap-2"><Aperture size={22} /> Mara Ellison</a>
          <div className="hidden md:flex items-center gap-4">
            {navItems.map(([href, label]) => <a key={href} href={href} className="body-6 text-[#555555] hover:text-black motion-hover">{label}</a>)}
          </div>
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="button-sm rounded-lg bg-black text-white px-3 py-2 active:scale-[0.98] motion-hover shrink-0">{t('nav.lang')}</button>
          <a href="#booking" className="button-sm hidden sm:inline-block rounded-lg border border-black px-3 py-2 active:scale-[0.98] motion-hover">{t('nav.booking')}</a>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" className="md:hidden p-2 rounded-lg border border-[#e3e3e3]">{menuOpen ? <X size={20} /> : <List size={20} />}</button>
        </nav>
      </header>
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-white/95 backdrop-blur pt-24 px-8 md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map(([href, label], i) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="heading-5 motion-base" style={{ transitionDelay: `${i * 60}ms` }}>{label}</a>
            ))}
          </div>
        </div>
      )}
      <main id="main">
        <section id="top" className="px-4 pt-32 pb-16 md:pt-40">
          <div className="max-w-[680px] mx-auto text-center">
            <p className="caption-4 mb-4">{t('hero.eyebrow')}</p>
            <h1 className="heading-1 hero-gradient-light">{t('hero.title')}</h1>
            <p className="body-3 text-[#555555] mt-6">{t('hero.sub')}</p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <a href="#booking" className="button-md rounded-xl bg-black text-white px-3 py-2 inline-flex items-center gap-2 active:scale-[0.98] motion-hover">{t('hero.cta')} <ArrowRight size={18} /></a>
              <a href="#gallery" className="button-md rounded-xl border border-[#e3e3e3] px-3 py-2 active:scale-[0.98] motion-hover">{t('hero.secondary')}</a>
            </div>
            <p className="caption-2 text-[#777777] mt-6">{t('hero.proof')}</p>
          </div>
          <div className="max-w-6xl mx-auto mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {tones.slice(0, 4).map((c, i) => (
              <div key={c} className={`rounded-2xl flex items-end p-4 ${i % 2 === 0 ? 'aspect-[3/4]' : 'aspect-square mt-8'}`} style={{ backgroundColor: c }}>
                <span className="caption-4 bg-white/90 rounded-lg px-3 py-2 flex items-center gap-2"><Camera size={14} /> {gallery[i]?.title ?? ''}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="px-4 py-16 md:py-24"><Tagline text={t('tagline')} /></section>
        <section id="gallery" className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
          <h2 className="heading-3 text-center">{t('gallery.title')}</h2>
          <p className="body-3 text-[#555555] text-center mt-4">{t('gallery.sub')}</p>
          <div className="flex flex-wrap justify-center gap-2 mt-8" role="group" aria-label={t('categories.title')}>
            <button onClick={() => setFilter(null)} className={`button-sm rounded-full px-4 py-2 motion-hover ${filter === null ? 'bg-black text-white' : 'border border-[#e3e3e3]'}`}>{t('categories.all')}</button>
            {cats.map((c) => (
              <button key={c} onClick={() => setFilter(c)} className={`button-sm rounded-full px-4 py-2 motion-hover ${filter === c ? 'bg-black text-white' : 'border border-[#e3e3e3]'}`}>{c}</button>
            ))}
          </div>
          {shown.length === 0 ? (
            <p className="body-3 text-center mt-12">{t('categories.all')}</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
              {shown.map((g, i) => (
                <button key={g.title} onClick={() => setLightbox(g)} className="text-start rounded-2xl border border-[#e3e3e3] overflow-hidden motion-hover hover:shadow-md active:scale-[0.98]">
                  <div className="h-48 flex items-center justify-center" style={{ backgroundColor: tones[i % tones.length] }}><Camera size={40} className="text-[#181818]/40" /></div>
                  <div className="p-6">
                    <div className="flex justify-between gap-4"><span className="caption-4">{g.cat}</span><span className="caption-5 text-[#777777]">{g.date}</span></div>
                    <h3 className="title-1 mt-2">{g.title}</h3>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
        <section className="px-4 py-16 max-w-3xl mx-auto text-center">
          <h2 className="heading-3">{t('story.title')}</h2>
          <p className="body-3 text-[#555555] mt-4">{t('story.sub')}</p>
        </section>
        <section id="pricing" className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
          <h2 className="heading-3 text-center">{t('pricing.title')}</h2>
          <p className="body-3 text-[#555555] text-center mt-4">{t('pricing.sub')}</p>
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            {plans.map((p) => (
              <article key={p.name} className="rounded-2xl border border-[#e3e3e3] p-8 flex flex-col motion-hover hover:shadow-md">
                <h3 className="title-1">{p.name}</h3>
                <p className="heading-5 mt-4">{p.price}</p>
                <p className="body-6 text-[#555555] mt-2">{p.text}</p>
                <ul className="mt-6 space-y-2 flex-1">{p.features.map((f) => <li key={f} className="body-6 flex gap-2"><Check size={16} className="shrink-0 mt-1" />{f}</li>)}</ul>
                <a href="#booking" className="button-md rounded-xl bg-black text-white text-center px-3 py-2 mt-8 active:scale-[0.98] motion-hover">{t('pricing.cta')}</a>
              </article>
            ))}
          </div>
          <p className="caption-2 text-[#777777] text-center mt-6">{t('pricing.note')}</p>
        </section>
        <section id="faq" className="px-4 py-16 md:py-24 max-w-3xl mx-auto">
          <h2 className="heading-3 text-center">{t('faq.title')}</h2>
          <div className="mt-12 space-y-4">
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-2xl border border-[#e3e3e3]">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} className="w-full flex justify-between items-center gap-4 text-start p-6">
                  <span className="title-3">{f.q}</span><span className="shrink-0">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <p className="body-6 text-[#555555] px-6 pb-6">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>
        <section id="booking" className="px-4 py-16 md:py-24 max-w-3xl mx-auto">
          <h2 className="heading-3 text-center">{t('booking.title')}</h2>
          <p className="body-3 text-[#555555] text-center mt-4">{t('booking.sub')}</p>
          {sent ? <p role="status" className="rounded-2xl border border-black p-8 text-center mt-12 body-2">{t('booking.success')}</p> : (
            <form onSubmit={submit} noValidate className="mt-12 space-y-4">
              <div><label htmlFor="name" className="title-4 block mb-2">{t('booking.name')}</label>
                <input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-[#e3e3e3] px-4 py-3 body-3" />
                {errors.name && <p className="caption-2 text-red-700 mt-2">{errors.name}</p>}</div>
              <div><label htmlFor="email" className="title-4 block mb-2">{t('booking.email')}</label>
                <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-[#e3e3e3] px-4 py-3 body-3" />
                {errors.email && <p className="caption-2 text-red-700 mt-2">{errors.email}</p>}</div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label htmlFor="date" className="title-4 block mb-2">{t('booking.date')}</label>
                  <input id="date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full rounded-xl border border-[#e3e3e3] px-4 py-3 body-3" />
                  {errors.date && <p className="caption-2 text-red-700 mt-2">{errors.date}</p>}</div>
                <div><label htmlFor="session" className="title-4 block mb-2">{t('booking.session')}</label>
                  <select id="session" value={form.session} onChange={(e) => setForm({ ...form, session: e.target.value })} className="w-full rounded-xl border border-[#e3e3e3] px-4 py-3 body-3">
                    <option value="">{t('booking.session')}</option>
                    {sessions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select></div>
              </div>
              <button type="submit" className="button-md w-full rounded-xl bg-black text-white px-3 py-2 active:scale-[0.98] motion-hover">{t('booking.submit')}</button>
            </form>
          )}
        </section>
        <section id="contact" className="px-4 py-16 md:py-24 text-center">
          <h2 className="heading-3 max-w-[680px] mx-auto">{t('final.title')}</h2>
          <a href="#booking" className="button-md inline-flex items-center gap-2 rounded-xl bg-black text-white px-3 py-2 mt-8 active:scale-[0.98] motion-hover">{t('final.cta')} <ArrowRight size={18} /></a>
          <p className="caption-2 text-[#777777] mt-6">{t('contact.title')}: {t('contact.email')}</p>
        </section>
      </main>
      <footer className="border border-[#e3e3e3] rounded-2xl mx-4 mb-4 p-8">
        <p className="caption-2 text-[#777777]">{t('footer.note')}</p>
        <div className="flex gap-4 mt-4">
          <button onClick={() => setModal('privacy')} className="button-sm underline">{t('footer.privacy')}</button>
          <button onClick={() => setModal('terms')} className="button-sm underline">{t('footer.terms')}</button>
        </div>
      </footer>
      {lightbox && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center"><h3 className="title-1">{lightbox.title}</h3><button onClick={() => setLightbox(null)} aria-label="Close"><X size={20} /></button></div>
            <p className="caption-2 text-[#777777] mt-2">{lightbox.cat} · {lightbox.date}</p>
            <div className="h-56 rounded-xl mt-6 flex items-center justify-center bg-[#e8e0d4]"><Camera size={48} className="text-[#181818]/40" /></div>
          </div>
        </div>
      )}
      {modal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/70 flex items-end sm:items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center"><h3 className="title-1">{modal === 'privacy' ? t('footer.privacy') : t('footer.terms')}</h3><button onClick={() => setModal(null)} aria-label="Close"><X size={20} /></button></div>
            <p className="body-6 text-[#555555] mt-4">{modal === 'privacy' ? t('footer.privacyText') : t('footer.termsText')}</p>
          </div>
        </div>
      )}
      {!cookie && (
        <div className="fixed bottom-4 inset-x-4 z-40 max-w-2xl mx-auto rounded-2xl bg-white border border-[#e3e3e3] shadow-md p-4 flex flex-wrap items-center gap-4 justify-between">
          <p className="body-6 flex-1 min-w-[200px]">{t('cookie.text')}</p>
          <div className="flex gap-2">
            <button onClick={() => { localStorage.setItem('038-cookie', 'accepted'); setCookie(true) }} className="button-sm rounded-lg bg-black text-white px-3 py-2">{t('cookie.accept')}</button>
            <button onClick={() => { localStorage.setItem('038-cookie', 'declined'); setCookie(true) }} className="button-sm rounded-lg border border-[#e3e3e3] px-3 py-2">{t('cookie.decline')}</button>
          </div>
        </div>
      )}
    </div>
  )
}
