import { Link } from 'react-router-dom';
import { useAppTranslation } from '../i18n/useAppTranslation';
import { FaWhatsapp } from 'react-icons/fa6';
import { LuMail, LuPhone } from 'react-icons/lu';
import { images } from '../content/images';
import { nav } from '../content/nav';
import { useLocalizedSite } from '../hooks/useLocalizedContent';
import { buildCallUrl, buildWhatsAppUrl } from '../lib/whatsapp';

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const { t } = useAppTranslation(['common', 'content']);
  const siteQuery = useLocalizedSite();
  const site = siteQuery.data;
  const whatsapp = site
    ? buildWhatsAppUrl(
        t($ => $.site.footerWhatsApp, { ns: 'content', brand: site.brandName }),
        site.contact.whatsapp,
      )
    : null;
  const call = site ? buildCallUrl(site.contact.phone) : null;
  const socials = [
    site?.social.instagram ? { href: site.social.instagram, label: 'Instagram' } : null,
    site?.social.facebook ? { href: site.social.facebook, label: 'Facebook' } : null,
    site?.social.youtube ? { href: site.social.youtube, label: 'YouTube' } : null,
  ].filter((item) => item !== null);

  return (
    <footer className="relative mt-16 bg-footer text-cream">
      <DesertSkyline />
      <div className="relative mx-auto grid max-w-page gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img src={images.logo} alt="" className="size-12 shrink-0 object-contain" />
            <p className="font-display text-3xl text-cream">{site?.brandName}</p>
          </div>
          {site?.tagline && (
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream-muted">{site.tagline}</p>
          )}
          {site?.footerText && (
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream-muted">{site.footerText}</p>
          )}
          {site?.contact.address && (
            <p className="mt-4 text-sm text-cream-muted">{site.contact.address}</p>
          )}
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            {t($ => $.footer.explore)}
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {nav.footer.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm text-cream/85 transition hover:text-gold">
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            {t($ => $.footer.reachUs)}
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cream hover:text-gold"
              >
                <FaWhatsapp className="size-4 shrink-0" aria-hidden />
                {t($ => $.footer.whatsapp)}
              </a>
            )}
            {call && site?.contact.phone && (
              <a href={call} className="inline-flex items-center gap-2 hover:text-gold">
                <LuPhone className="size-4 shrink-0" aria-hidden />
                {t($ => $.footer.callUs)}
              </a>
            )}
            {site?.contact.email && (
              <a
                href={`mailto:${site.contact.email}`}
                className="inline-flex items-center gap-2 hover:text-gold"
              >
                <LuMail className="size-4 shrink-0" aria-hidden />
                {t($ => $.footer.writeToUs)}
              </a>
            )}
            {socials.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="relative border-t border-gold/25 py-4 text-center text-xs text-cream-muted">
        {t($ => $.footer.copyright, { year: COPYRIGHT_YEAR, brand: site?.brandName ?? '' })}
      </div>
    </footer>
  );
}

function DesertSkyline() {
  return (
    <svg
      viewBox="0 0 1200 170"
      className="block h-32 w-full sm:h-40"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
    >
      <path
        fill="var(--color-sand)"
        d="M0 108c90-48 170-18 260-40 100-24 150 34 250 14 90-18 130-52 230-36 110 18 160 42 270 12 80-22 130-8 190 18v94H0Z"
      />
      <path
        fill="var(--color-gold)"
        d="M0 128c100-30 180-6 280-22 110-18 160 26 270 8 100-16 150-40 250-18 120 26 190 8 250 22 60 12 100 4 150-10v60H0Z"
      />
      <g fill="var(--color-navy-deep)">
        <path d="M36 132v-28l18-22 18 22v28H36Z" />
        <path d="M48 82h12v-16h-12v16Z" />
        <path d="M78 132c0-22 16-40 36-40s36 18 36 40H78Z" />
        <path d="M108 92h12V72h-12v20Z" />
        <circle cx="114" cy="66" r="6" />
        <path d="M156 132v-36l22-26 22 26v36h-44Z" />
        <path d="M170 70h16V52h-16v18Z" />
        <path d="M214 132c0-18 12-32 28-32s28 14 28 32h-56Z" />
        <path d="M236 100h12V84h-12v16Z" />
      </g>
      <g fill="var(--color-navy)">
        <circle cx="860" cy="96" r="4.5" />
        <path d="M858 102h4l1 18h-5l0-18Z" />
        <path d="M862 108h16" stroke="var(--color-navy)" strokeWidth="1.5" />
        <ellipse cx="930" cy="112" rx="26" ry="11" />
        <ellipse cx="910" cy="100" rx="11" ry="9" />
        <path d="M952 106c10 0 16-12 14-20 6 4 8 14 4 20" />
        <path d="M908 120h4v16h-4v-16Zm12 0h4v16h-4v-16Zm22 2h4v14h-4v-14Zm12 0h4v14h-4v-14Z" />
        <ellipse cx="1048" cy="116" rx="24" ry="10" />
        <ellipse cx="1030" cy="105" rx="10" ry="8" />
        <path d="M1068 110c9 0 14-11 12-18 5 4 7 12 4 18" />
        <path d="M1028 124h4v14h-4v-14Zm12 0h4v14h-4v-14Zm20 1h4v13h-4v-13Zm11 0h4v13h-4v-13Z" />
      </g>
    </svg>
  );
}
