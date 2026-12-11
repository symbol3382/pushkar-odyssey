import { motion } from 'framer-motion';
import { useAppTranslation } from '../i18n/useAppTranslation';
import { useLocalizedWorks } from '../hooks/useLocalizedContent';
import { HeroScrim } from './HeroScrim';
import { QueryStatus } from './QueryStatus';

export function WorksBanner() {
  const { t } = useAppTranslation('common');
  const works = useLocalizedWorks();
  if (works.status === 'error') {
    return (
      <div className="border-y border-gold/20 bg-navy">
        <QueryStatus query={works}>{null}</QueryStatus>
      </div>
    );
  }
  if (!works.data || works.data.length === 0) return null;
  const loop = [
    ...works.data.map((item) => ({ ...item, key: `${item.id}-a` })),
    ...works.data.map((item) => ({ ...item, key: `${item.id}-b` })),
  ];

  return (
    <section
      className="relative border-y border-gold/20 bg-navy py-8"
      aria-label={t($ => $.works.eyebrow)}
    >
      <div className="mx-auto mb-5 flex max-w-page items-end justify-between px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            {t($ => $.works.eyebrow)}
          </p>
          <h2 className="mt-1 font-display text-3xl text-cream italic sm:text-4xl">
            {t($ => $.works.bannerTitle)}
          </h2>
        </div>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-navy to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-navy to-transparent" />
        <motion.div
          className="flex w-max animate-marquee gap-5 motion-reduce:animate-none hover:[animation-play-state:paused]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {loop.map((item) => (
            <article
              key={item.key}
              className="relative w-72 shrink-0 overflow-hidden rounded-card border border-gold/30 sm:w-80"
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                srcSet={item.imageSrcSet}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
              <HeroScrim tone="card" />
              <div className="text-shadow-hero absolute inset-x-0 bottom-0 p-4">
                <p className="text-[10px] tracking-[0.18em] text-gold uppercase">
                  {item.category}
                </p>
                <p className="font-display text-xl text-cream">{item.title}</p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
