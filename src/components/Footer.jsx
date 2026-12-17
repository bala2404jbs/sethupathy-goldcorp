import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight, BadgeCheck, Mail, MapPin, Phone } from 'lucide-react'
import { company, divisions, servicesOf } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import { Magnetic, SplitHeading } from './motion'

function FacebookMark(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
    </svg>
  )
}

export default function Footer() {
  const { isTa, t } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-30%', '0%'])
  const year = new Date().getFullYear()

  return (
    <footer ref={ref} className="footer">
      <div className="container">
        <div className="footer__cta">
          <SplitHeading as="h2" className="h2" text={t('Ready to see what your *gold* is worth?', ta.nav.footerCta)} />
          <div className="footer__cta-actions">
            <Magnetic>
              <a className="btn btn-gold" href={`https://wa.me/${company.whatsapp}?text=GOLD`} target="_blank" rel="noreferrer">
                {t('WhatsApp “GOLD” for today’s rate', ta.nav.waRateBtn)} <ArrowUpRight />
              </a>
            </Magnetic>
            <Magnetic>
              <Link className="btn btn-ghost" to="/contact">{t('Visit our office', ta.nav.visitOfficeBtn)} <ArrowUpRight /></Link>
            </Magnetic>
          </div>
        </div>

        <hr className="hr" />

        <div className="footer__grid">
          <div>
            <div className="brand brand--lg">
              <img src="/img/emblem.png" alt="" width="64" height="64" />
              <span className="brand__text">
                <span className="brand__name">{t('Sethupathy', ta.brand.name)}</span>
                <span className="brand__sub">{t('Gold · Finance · Jewellers', ta.brand.sub)}</span>
              </span>
            </div>
            <p className="muted footer__about">{t(company.about, ta.brand.about)}</p>
            <div className="footer__badges">
              <span className="pill mono footer__gst">
                <BadgeCheck size={13} /> {t(`Govt Reg · GSTIN ${company.gstin}`, `அரசு பதிவு · GSTIN ${company.gstin}`)}
              </span>
            </div>
            <a className="footer__social" href={company.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <FacebookMark width={18} height={18} />
            </a>
          </div>
          {divisions.map((d) => (
            <div key={d.id}>
              <h4 className="footer__h"><Link to={d.path}>{isTa ? ta.divisions[d.id].name : d.name}</Link></h4>
              <ul className="footer__list">
                {servicesOf(d.id).map((s) => <li key={s.slug}><Link to={s.path}>{isTa ? ta.services[s.slug].nav : s.nav}</Link></li>)}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="footer__h">{t('Company', ta.nav.company)}</h4>
            <ul className="footer__list">
              <li><Link to="/">{t('Home', ta.nav.home)}</Link></li>
              <li><Link to="/about">{t('About us', ta.nav.about)}</Link></li>
              <li><Link to="/faq">{t('FAQ', ta.nav.faq)}</Link></li>
              <li><Link to="/privacy">{t('Privacy policy', ta.nav.privacy)}</Link></li>
              <li><Link to="/contact">{t('Contact', ta.nav.contact)}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="footer__h">{t('Get in touch', ta.nav.getInTouch)}</h4>
            <ul className="footer__list footer__contact">
              <li><MapPin size={16} /><a href={company.mapLink} target="_blank" rel="noreferrer">{company.addressLines.join(', ')}</a></li>
              <li><Phone size={16} /><span>{company.phones.map((p, i) => <span key={p.raw}>{i > 0 && <br />}<a href={`tel:${p.raw}`}>{p.display}</a></span>)}</span></li>
              <li><Mail size={16} /><a href={`mailto:${company.email}`}>{company.email}</a></li>
            </ul>
          </div>
        </div>
      </div>

      <motion.div className="footer__mark" style={{ y }} aria-hidden="true">{t('Sethupathy', ta.brand.name)}</motion.div>

      <div className="container footer__bottom">
        <span>© {year} {t('Sethupathy Goldcorp. All rights reserved.', ta.nav.rights)}</span>
        <span>{t('Coimbatore · Tamil Nadu · India', ta.nav.location)}</span>
      </div>
    </footer>
  )
}
