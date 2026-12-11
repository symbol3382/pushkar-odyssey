import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { messageKey, useAppTranslation } from '../i18n/useAppTranslation';
import { HiMiniBars3, HiMiniChevronDown, HiMiniXMark } from 'react-icons/hi2';
import { images } from '../content/images';
import { NavItemIcon } from '../content/navIcons';
import { useLocalizedSite } from '../hooks/useLocalizedContent';

const experiences = [
  { labelKey: messageKey(($) => $.nav.darshan), to: '/darshan' },
  { labelKey: messageKey(($) => $.nav.cultural), to: '/cultural-program' },
  { labelKey: messageKey(($) => $.nav.events), to: '/events' },
] as const;

const more = [
  { labelKey: messageKey(($) => $.nav.works), to: '/works' },
  { labelKey: messageKey(($) => $.nav.history), to: '/history' },
  { labelKey: messageKey(($) => $.nav.contact), to: '/contact' },
] as const;

export function Header() {
  const { t } = useAppTranslation('common');
  const site = useLocalizedSite().data;
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(() => window.scrollY > 12);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<'experiences' | null>(null);
  const brand = site?.brandName ?? 'Pushkar Odyssey';
  const [brandFirst, ...brandRest] = brand.split(' ');
  const brandSecond = brandRest.join(' ') || 'Odyssey';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setMenu(null);
  };

  const pill = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-pill px-3.5 py-2 text-sm font-semibold tracking-wide transition ${
      active ? 'gold-button' : 'text-cream hover:text-gold'
    }`;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b border-gold/25 transition-colors ${
        scrolled || open ? 'glass-panel' : 'bg-navy-deep/35 backdrop-blur-md'
      }`}
    >
      <div className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={close}>
          <img src={images.logo} alt="" className="size-11 shrink-0 object-contain" />
          <span className="hidden h-9 w-px bg-cream/25 sm:block" aria-hidden />
          <span className="min-w-0 leading-none">
            <span className="block truncate font-sans text-[10px] font-semibold tracking-[0.28em] text-cream uppercase">
              {brandFirst}
            </span>
            <span className="mt-1 block truncate font-display text-lg tracking-[0.18em] text-cream uppercase">
              {brandSecond}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => pill(isActive)}>
            {t($ => $.nav.home)}
          </NavLink>
          <div
            className="relative"
            onMouseEnter={() => {
              setMenu('experiences');
            }}
            onMouseLeave={() => {
              setMenu(null);
            }}
          >
            <button
              type="button"
              className={pill(experiences.some((item) => pathname.startsWith(item.to)))}
              aria-expanded={menu === 'experiences'}
              onClick={() => {
                setMenu((current) => (current === 'experiences' ? null : 'experiences'));
              }}
            >
              {t($ => $.nav.experiences)}
              <HiMiniChevronDown className="size-3.5" aria-hidden />
            </button>
            <AnimatePresence>
              {menu === 'experiences' && (
                <Dropdown items={experiences} onNavigate={close} />
              )}
            </AnimatePresence>
          </div>
          <NavLink to="/tours" className={({ isActive }) => pill(isActive)}>
            {t($ => $.nav.stays)}
          </NavLink>
          <NavLink to="/best-sellers" className={({ isActive }) => pill(isActive)}>
            {t($ => $.nav.shop)}
          </NavLink>
          <Link to="/tours" className={pill(false)}>
            {t($ => $.nav.packages)}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-pill border border-cream/25 text-cream transition hover:border-gold hover:text-gold"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => {
              setOpen((value) => !value);
            }}
          >
            {open ? <HiMiniXMark className="size-5" aria-hidden /> : <HiMiniBars3 className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="glass-panel max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-gold/20"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Menu">
              {[
                { labelKey: messageKey(($) => $.nav.home), to: '/' },
                ...experiences,
                { labelKey: messageKey(($) => $.nav.stays), to: '/tours' },
                { labelKey: messageKey(($) => $.nav.shop), to: '/best-sellers' },
                { labelKey: messageKey(($) => $.nav.packages), to: '/tours' },
                ...more,
              ].map((item) => (
                <NavLink
                  key={`${item.to}-${item.labelKey}`}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={close}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2.5 rounded-pill px-3 py-3 text-base font-semibold ${
                      isActive ? 'gold-button' : 'text-cream'
                    }`
                  }
                >
                  <NavItemIcon path={item.to} className="size-4 shrink-0" />
                  {t(item.labelKey)}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Dropdown({
  items,
  onNavigate,
}: {
  items: readonly { labelKey: string; to: string }[];
  onNavigate: () => void;
}) {
  const { t } = useAppTranslation('common');
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full left-0 pt-2"
    >
      <div className="glass-panel min-w-56 overflow-hidden rounded-card border border-gold/35">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-cream transition hover:bg-cream/5 hover:text-gold"
          >
            <NavItemIcon path={item.to} className="size-4 shrink-0 text-gold" />
            {t(item.labelKey)}
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
