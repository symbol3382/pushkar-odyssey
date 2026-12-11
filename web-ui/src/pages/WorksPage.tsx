import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppTranslation } from '../i18n/useAppTranslation';
import { HeroScrim } from '../components/HeroScrim';
import { PageHero } from '../components/PageHero';
import { EmptyCatalog, QueryStatus } from '../components/QueryStatus';
import { Seo } from '../components/Seo';
import { useLocalizedSite, useLocalizedWorks } from '../hooks/useLocalizedContent';

export function WorksPage() {
  const { t } = useAppTranslation(['common', 'content']);
  const site = useLocalizedSite();
  const works = useLocalizedWorks();
  const items = works.data ?? [];
  const brand = site.data?.brandName ?? t($ => $.site.brandName, { ns: 'content' });

  return (
    <>
      <Seo
        title={`${t($ => $.works.pageTitle)} · ${brand}`}
        description={t($ => $.works.pageSubtitle)}
        path="/works"
        image={items[0]?.image}
      />
      <PageHero
        eyebrow={t($ => $.works.pageEyebrow)}
        title={t($ => $.works.pageTitle)}
        subtitle={t($ => $.works.pageSubtitle)}
        image={items[0]?.image}
        imageAlt={items[0]?.imageAlt}
      />
      <QueryStatus query={works}>
        <div className="mx-auto max-w-page px-4 py-14 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <EmptyCatalog message={t($ => $.pages.emptyWorks)} />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, i) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  className="group overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-gold/30">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        srcSet={item.imageSrcSet}
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="size-full object-cover transition duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    )}
                    <HeroScrim tone="card" />
                    {item.category && (
                      <span className="absolute top-3 left-3 rounded-pill border border-gold/40 bg-navy/75 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-gold uppercase">
                        {item.category}
                      </span>
                    )}
                    <div className="text-shadow-hero absolute inset-x-0 bottom-0 p-4">
                      {item.date && <p className="text-xs text-cream/75">{item.date}</p>}
                      <h2 className="font-display text-2xl text-cream">{item.title}</h2>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-cream-muted">{item.description}</p>
                </motion.article>
              ))}
            </div>
          )}
          <p className="mt-12 text-center">
            <Link
              to="/contact"
              className="gold-button inline-flex rounded-button px-6 py-3 text-sm font-medium"
            >
              {t($ => $.actions.planVisit)}
            </Link>
          </p>
        </div>
      </QueryStatus>
    </>
  );
}
