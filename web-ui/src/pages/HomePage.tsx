import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { messageKey, useAppTranslation } from '../i18n/useAppTranslation';
import { BookCTA } from '../components/BookCTA';
import { PackageCard } from '../components/PackageCard';
import { QueryStatus } from '../components/QueryStatus';
import { Seo } from '../components/Seo';
import { WorksBanner } from '../components/WorksBanner';
import type { CardView, HomeHeroImage } from '../content/views';
import {
  useLocalizedHome,
  useLocalizedSite,
  useLocalizedTestimonials,
} from '../hooks/useLocalizedContent';
import { organizationJsonLd } from '../lib/structuredData';
import {
  LuBuilding2,
  LuCalendarDays,
  LuFlower2,
  LuLeaf,
  LuMap,
  LuShieldCheck,
  LuShoppingBag,
  LuTent,
  LuUsers,
} from 'react-icons/lu';

const HERO_ROTATE_MS = 7000;

export function HomePage() {
  const { t } = useAppTranslation(['common', 'content']);
  const home = useLocalizedHome();
  const site = useLocalizedSite();
  const testimonials = useLocalizedTestimonials();
  const hero = home.data;
  const brand = t($ => $.site.brandName, { ns: 'content' });
  const heroTitle = t($ => $.home.heroTitle, { ns: 'content' });
  const heroKicker = t($ => $.home.heroKicker, { ns: 'content' });
  const heroSubtitle = t($ => $.home.heroSubtitle, { ns: 'content' });
  const heroImages = hero?.heroImages ?? [];
  const seoImage = heroImages[0]?.src;
  const featured = {
    darshan: hero?.featuredDarshan ?? [],
    cultural: hero?.featuredCultural ?? [],
    tour: hero?.featuredTours ?? [],
    events: hero?.featuredEvents ?? [],
    bestsellers: hero?.featuredBestsellers ?? [],
  };
  const featuredCards = pickFeatured(featured);

  return (
    <div className="bg-navy-deep">
      <Seo
        title={site.data?.seoTitle ?? brand}
        description={site.data?.seoDescription ?? t($ => $.site.shortDescription, { ns: 'content' })}
        path="/"
        image={seoImage || site.data?.seoImage}
        jsonLd={site.data ? organizationJsonLd(site.data) : null}
      />

      <section className="relative min-h-[88vh] overflow-hidden bg-navy-deep">
        <HomeHeroSlideshow images={heroImages} alt={heroTitle} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/70 via-navy-deep/20 to-transparent" />
        <div className="hero-bottom-fade pointer-events-none absolute inset-x-0 bottom-0 h-[38%]" aria-hidden />
        <div className="relative mx-auto flex min-h-[88vh] max-w-page flex-col justify-center px-4 pt-28 pb-28 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-shadow-hero max-w-3xl"
          >
            <p className="font-display text-3xl text-cream italic sm:text-4xl">{heroKicker}</p>
            <h1 className="mt-1 font-display text-6xl leading-none text-gold sm:text-7xl lg:text-8xl">
              {heroTitle}
            </h1>
            <p className="mt-4 max-w-xl text-sm font-medium tracking-wide text-cream sm:text-base">
              {heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <QuickCategories />

      {featuredCards.length > 0 ? (
        <section className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
          <RuledHeading title={t($ => $.home.featuredTitle)} />
          <div className="mt-10 flex flex-wrap items-start justify-start gap-4 sm:gap-5 lg:gap-6">
            {featuredCards.map((item, index) => (
              <PackageCard
                key={`${item.to}-${item.slug}`}
                to={item.to}
                title={item.title}
                summary={item.summary}
                image={item.image}
                imageAlt={item.imageAlt}
                imageSrcSet={item.imageSrcSet}
                variant="feature"
                index={index}
              />
            ))}
          </div>
        </section>
      ) : null}

      <StaysBanner image={featured.tour[0]?.image || featured.cultural[0]?.image || seoImage} />

      <WhyChoose />

      <WorksBanner />

      <QueryStatus query={testimonials}>
        {testimonials.data && testimonials.data.length > 0 ? (
          <section className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
            <RuledHeading
              eyebrow={t($ => $.home.testimonialsEyebrow)}
              title={t($ => $.pages.testimonialsTitle)}
            />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {testimonials.data.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-card border border-gold/30 bg-surface/50 p-6"
                >
                  <p className="text-cream-muted">“{item.quote}”</p>
                  {item.name || item.detail ? (
                    <footer className="mt-4 text-sm text-gold">
                      {item.name}
                      {item.name && item.detail ? ' · ' : ''}
                      {item.detail}
                    </footer>
                  ) : null}
                </blockquote>
              ))}
            </div>
          </section>
        ) : null}
      </QueryStatus>

      <section className="relative mx-auto max-w-page overflow-hidden px-4 pb-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-card border border-gold/35 bg-gradient-to-br from-navy-deep to-surface px-8 py-12 sm:px-12">
          <div className="bg-mandala absolute inset-0 opacity-40" aria-hidden />
          <div className="relative">
            <h2 className="font-display text-3xl text-cream italic sm:text-4xl">{t($ => $.home.ctaTitle)}</h2>
            <p className="mt-3 max-w-3xl text-cream-muted">{t($ => $.home.ctaBody)}</p>
            <BookCTA type="general" title={t($ => $.home.customPlan)} className="mt-6" />
          </div>
        </div>
      </section>
    </div>
  );
}

const quickLinks = [
  { to: '/darshan', labelKey: messageKey(($) => $.home.quickDarshan), Icon: LuFlower2 },
  { to: '/cultural-program', labelKey: messageKey(($) => $.home.quickThar), Icon: LuTent },
  { to: '/best-sellers?kind=souvenir', labelKey: messageKey(($) => $.home.quickSouvenir), Icon: LuShoppingBag },
  { to: '/tours', labelKey: messageKey(($) => $.home.quickItineraries), Icon: LuMap },
  { to: '/events', labelKey: messageKey(($) => $.home.quickEvents), Icon: LuCalendarDays },
  { to: '/best-sellers?kind=property', labelKey: messageKey(($) => $.home.quickProperty), Icon: LuBuilding2 },
] as const;

function QuickCategories() {
  const { t } = useAppTranslation('common');
  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    const panel = panelRef.current;
    if (!nav || !panel) return;
    const update = () => {
      nav.style.marginTop = `${String(-panel.offsetHeight / 2)}px`;
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(panel);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label={t($ => $.nav.explore)}
      className="relative z-10 mx-auto mb-8 max-w-page px-4 sm:px-6 lg:px-8"
    >
      <div
        ref={panelRef}
        className="gold-border-gradient rounded-2xl p-px"
      >
        <div className="grid grid-cols-3 overflow-hidden rounded-[15px] bg-navy-deep/92 backdrop-blur-md sm:grid-cols-6">
          {quickLinks.map(({ to, labelKey, Icon }, index) => {
            const endOfRow = (index + 1) % 3 === 0;
            const isLast = index === quickLinks.length - 1;
            return (
              <Link
                key={labelKey}
                to={to}
                className="relative flex flex-col items-center gap-4 px-3 py-8 text-center text-cream transition hover:bg-cream/5 hover:text-gold"
              >
                {isLast ? null : (
                  <span
                    className={`title-rule-vertical pointer-events-none absolute inset-y-5 right-0 w-[3px] ${endOfRow ? 'max-sm:hidden' : ''}`}
                    aria-hidden
                  />
                )}
                <Icon className="size-12 stroke-[1.4] text-gold sm:size-14" aria-hidden />
                <span className="text-base leading-tight font-semibold tracking-wide sm:text-lg">{t(labelKey)}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

function StaysBanner({ image }: { image?: string }) {
  const { t } = useAppTranslation('common');
  return (
    <section className="mx-auto max-w-page px-4 pb-4 sm:px-6 lg:px-8">
      <div className="gold-border-gradient rounded-2xl p-px">
        <div className="relative grid overflow-hidden rounded-[15px] bg-navy-deep md:grid-cols-2">
          {image ? (
            <img src={image} alt="" className="h-64 w-full object-cover md:h-full" />
          ) : (
            <div className="h-64 bg-surface md:h-72" />
          )}
          <div className="bg-mandala relative flex flex-col justify-center px-8 py-10 sm:px-12">
            <h2 className="font-display text-4xl text-cream sm:text-5xl">{t($ => $.home.staysBannerTitle)}</h2>
            <p className="mt-3 text-sm tracking-wide text-cream-muted">{t($ => $.home.staysBannerTags)}</p>
            <Link
              to="/tours"
              className="gold-button mt-6 inline-flex w-fit rounded-button px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
            >
              {t($ => $.home.staysBannerCta)} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  const { t } = useAppTranslation('common');
  const items = [
    { label: t($ => $.home.whyCurated), Icon: LuFlower2 },
    { label: t($ => $.home.whyExperts), Icon: LuUsers },
    { label: t($ => $.home.whyAuthentic), Icon: LuLeaf },
    { label: t($ => $.home.whySafe), Icon: LuShieldCheck },
  ];
  return (
    <section className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <RuledHeading title={t($ => $.home.whyTitle)} />
      <div className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
        {items.map(({ label, Icon }) => (
          <div key={label} className="flex flex-col items-center gap-3 text-center">
            <Icon className="size-9 stroke-[1.3] text-gold" aria-hidden />
            <p className="max-w-40 text-sm font-semibold text-cream">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function RuledHeading({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="text-center">
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">{eyebrow}</p>
      ) : null}
      <div className="mt-3 flex items-center justify-center gap-4">
        <span className="title-rule-left h-[3px] w-14 rounded-full sm:w-24" aria-hidden />
        <h2 className="font-display text-3xl text-cream italic sm:text-4xl">{title}</h2>
        <span className="title-rule-right h-[3px] w-14 rounded-full sm:w-24" aria-hidden />
      </div>
    </div>
  );
}

function pickFeatured(featured: Record<string, CardView[]>): CardView[] {
  const picked: CardView[] = [];
  for (const items of Object.values(featured)) {
    for (const item of items) {
      if (!item.image || item.to === '#') continue;
      picked.push(item);
      if (picked.length === 4) return picked;
    }
  }
  return picked;
}

function HomeHeroSlideshow({ images, alt }: { images: HomeHeroImage[]; alt: string }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const count = images.length;
  const active = count > 0 ? images[index % count] : undefined;

  useEffect(() => {
    if (reduceMotion || count < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => current + 1);
    }, HERO_ROTATE_MS);
    return () => {
      window.clearInterval(timer);
    };
  }, [count, reduceMotion]);

  if (!active) return null;

  return (
    <div className="absolute inset-0" aria-hidden={count > 1}>
      <AnimatePresence mode="sync" initial={false}>
        <motion.img
          key={`${active.src}-${String(index)}`}
          src={active.src}
          alt={count > 1 ? '' : alt}
          srcSet={active.srcSet}
          sizes="100vw"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className="absolute inset-0 size-full object-cover"
        />
      </AnimatePresence>
    </div>
  );
}
