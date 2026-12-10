import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { HiMiniArrowRight } from 'react-icons/hi2';
import { catalogs, type Catalog } from '../content/catalogs';
import type { CardView } from '../content/views';

type FeaturedMap = Record<Catalog['id'], CardView[]>;

const goldButton =
  'mt-8 inline-flex rounded-button bg-gold px-5 py-3 text-sm font-semibold text-ink transition hover:bg-gold-hover';

export function HomeCategorySections({ featured }: { featured: FeaturedMap }) {
  return (
    <div>
      {catalogs.map((catalog) => (
        <CategoryPanel key={catalog.id} catalog={catalog} items={featured[catalog.id]} />
      ))}
    </div>
  );
}

function CategoryPanel({ catalog, items }: { catalog: Catalog; items: CardView[] }) {
  const { t } = useTranslation('common');
  const preview = items.slice(0, catalog.homeLayout === 'celebration' ? 4 : 3);

  if (catalog.homeLayout === 'sacred') {
    return (
      <section className="relative overflow-hidden bg-navy-deep text-cream">
        <div className="bg-mandala absolute inset-0 opacity-30" aria-hidden />
        <div className="relative mx-auto grid max-w-page gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <Intro catalog={catalog} />
          <div className="grid gap-3">
            {(preview.length > 0 ? preview : placeholderCards(3)).map((item, index) => (
              <PreviewLink key={item.slug} item={item} catalog={catalog}>
                <p className="text-[11px] tracking-[0.2em] text-gold uppercase">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <p className="mt-1 font-display text-2xl text-cream">{item.title}</p>
                <p className="mt-1 text-sm text-cream-muted">{item.summary}</p>
              </PreviewLink>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (catalog.homeLayout === 'desert') {
    return (
      <section className="relative overflow-hidden border-y border-gold/20 bg-surface">
        <div className="relative mx-auto flex max-w-page flex-col gap-10 px-4 py-20 sm:px-6 lg:flex-row lg:items-end lg:px-8 lg:py-28">
          <Intro catalog={catalog} className="max-w-xl" />
          <div className="grid flex-1 gap-4 sm:grid-cols-3">
            {(preview.length > 0 ? preview : placeholderCards(3)).map((item) => (
              <PreviewLink key={item.slug} item={item} catalog={catalog} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (catalog.homeLayout === 'journey') {
    return (
      <section className="border-y border-gold/20 bg-navy">
        <div className="mx-auto max-w-page px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Intro catalog={catalog} className="max-w-2xl" showButton={false} />
            <Link
              to={catalog.path}
              className="text-sm font-semibold text-gold underline-offset-4 hover:underline"
            >
              {t(catalog.copy.homeCta)} →
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {(preview.length > 0 ? preview : placeholderCards(3)).map((item, index) => (
              <PreviewLink key={item.slug} item={item} catalog={catalog}>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">
                  {item.meta ?? t('home.journeyStep', { step: index + 1 })}
                </p>
                <p className="mt-3 font-display text-2xl text-cream">{item.title}</p>
                <p className="mt-2 text-sm text-cream-muted">{item.summary}</p>
              </PreviewLink>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (catalog.homeLayout === 'celebration') {
    return (
      <section className="relative overflow-hidden bg-navy-deep text-cream">
        <div className="absolute -left-20 top-10 size-72 rounded-full bg-gold/15 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-page px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Intro catalog={catalog} className="max-w-2xl" buttonClass={outlineButton} />
          <div className="mt-12 flex gap-4 overflow-x-auto pb-2">
            {(preview.length > 0 ? preview : placeholderCards(4)).map((item) => (
              <PreviewLink
                key={item.slug}
                item={item}
                catalog={catalog}
                className="min-w-[240px] flex-1"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-surface/70">
      <div className="mx-auto max-w-page px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Intro catalog={catalog} />
          <div className="grid gap-3 sm:grid-cols-2">
            {(preview.length > 0 ? preview : placeholderCards(4)).map((item, index) => (
              <PreviewLink
                key={item.slug}
                item={item}
                catalog={catalog}
                className={index === 0 ? 'sm:col-span-2' : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const outlineButton =
  'mt-8 inline-flex rounded-button border border-cream/40 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-cream/10';

function Intro({
  catalog,
  className = '',
  buttonClass = goldButton,
  showButton = true,
}: {
  catalog: Catalog;
  className?: string;
  buttonClass?: string;
  showButton?: boolean;
}) {
  const { t } = useTranslation('common');
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">
        {t(catalog.copy.homeEyebrow)}
      </p>
      <h2 className="mt-3 font-display text-4xl text-cream italic sm:text-5xl">
        {t(catalog.copy.homeTitle)}
      </h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-cream-muted">
        {t(catalog.copy.homeBody)}
      </p>
      {showButton ? (
        <Link to={catalog.path} className={buttonClass}>
          {t(catalog.copy.homeCta)}
        </Link>
      ) : null}
    </motion.div>
  );
}

function PreviewLink({
  item,
  catalog,
  className = '',
  children,
}: {
  item: CardView;
  catalog: Catalog;
  className?: string;
  children?: ReactNode;
}) {
  const to = item.to.startsWith('/') ? item.to : catalog.path;
  if (item.image && !children) {
    return (
      <Link
        to={to}
        className={`group relative block overflow-hidden rounded-card border border-gold/40 ${className}`}
      >
        <img
          src={item.image}
          alt={item.imageAlt}
          srcSet={item.imageSrcSet}
          className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy/10 to-transparent" />
        <p className="absolute right-14 bottom-4 left-4 font-display text-xl text-cream">{item.title}</p>
        <span className="absolute right-3 bottom-3 inline-flex size-9 items-center justify-center rounded-pill bg-gold text-ink">
          <HiMiniArrowRight className="size-4" aria-hidden />
        </span>
      </Link>
    );
  }

  return (
    <Link
      to={to}
      className={`block rounded-card border border-gold/30 bg-navy/40 px-5 py-4 transition hover:border-gold/60 ${className}`}
    >
      {children ?? (
        <>
          <p className="font-display text-xl text-cream">{item.title}</p>
          <p className="mt-2 text-sm text-cream-muted">{item.summary}</p>
        </>
      )}
    </Link>
  );
}

function placeholderCards(count: number): CardView[] {
  return Array.from({ length: count }, (_, index) => ({
    slug: `placeholder-${String(index)}`,
    title: 'Coming soon',
    summary: 'Ask on WhatsApp for the latest offerings in this category.',
    image: '',
    imageAlt: '',
    priceLabel: null,
    to: '#',
  }));
}
