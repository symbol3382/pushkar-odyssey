import { Link, useParams } from 'react-router-dom';
import { useAppTranslation } from '../i18n/useAppTranslation';
import { BookCTA } from '../components/BookCTA';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BulletList, Gallery, TextBlock } from '../components/DetailBits';
import { HeroScrim } from '../components/HeroScrim';
import { MarkdownText } from '../components/MarkdownText';
import { MissingContent, QueryStatus } from '../components/QueryStatus';
import { Seo } from '../components/Seo';
import { StickyBookBar } from '../components/StickyBookBar';
import { catalogById, type CatalogId } from '../content/catalogs';
import { useLocalizedCatalogItem, useLocalizedSite } from '../hooks/useLocalizedContent';
import { pageJsonLd } from '../lib/structuredData';

export function CatalogDetailPage({ catalogId }: { catalogId: CatalogId }) {
  const { slug } = useParams();
  const { t } = useAppTranslation('common');
  const catalog = catalogById(catalogId);
  const site = useLocalizedSite();
  const listing = useLocalizedCatalogItem(catalogId, slug);
  const item = listing.data;
  const brand = site.data?.brandName ?? t($ => $.site.brandName, { ns: 'content' });

  if (listing.status !== 'ready' || !item) {
    return (
      <QueryStatus query={listing}>
        <MissingContent
          title={t(catalog.copy.notFound)}
          to={catalog.path}
          action={t(catalog.copy.all)}
        />
      </QueryStatus>
    );
  }

  const title = item.seoTitle ?? `${item.title} · ${brand}`;
  const description = item.seoDescription ?? item.summary;

  return (
    <article className="pb-24 lg:pb-0">
      <Seo
        title={title}
        description={description}
        path={`${catalog.path}/${item.slug}`}
        image={item.seoImage ?? item.image}
        jsonLd={
          listing.source === 'sanity'
            ? pageJsonLd(catalog.jsonLd, item.title, description, `${catalog.path}/${item.slug}`)
            : null
        }
      />
      <div className="relative h-[50vh] min-h-80 overflow-hidden pt-16">
        {item.image ? (
          <img
            src={item.image}
            alt={item.imageAlt}
            srcSet={item.imageSrcSet}
            sizes="100vw"
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}
        <HeroScrim tone="bottom" />
        <div className="text-shadow-hero absolute inset-x-0 bottom-0 mx-auto max-w-page px-4 pb-10 sm:px-6 lg:px-8">
          {item.meta ? (
            <p className="text-xs tracking-[0.2em] text-gold uppercase">{item.meta}</p>
          ) : null}
          <h1 className="mt-2 font-display text-4xl text-cream sm:text-5xl">{item.title}</h1>
          {item.priceLabel ? <p className="mt-2 text-lg text-gold">{item.priceLabel}</p> : null}
        </div>
      </div>
      <Breadcrumbs
        items={[
          { label: t($ => $.nav.home), to: '/' },
          { label: t(catalog.copy.nav), to: catalog.path },
          { label: item.title },
        ]}
      />
      <div className="mx-auto grid max-w-page gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
        <div>
          <MarkdownText source={item.bodyMarkdown} fallback={item.description} />
          {item.startTime ? (
            <p className="mt-6 text-sm text-cream-muted">
              {t($ => $.pages.startTime)}: {item.startTime}
            </p>
          ) : null}
          {item.seasonal ? <p className="mt-6 text-sm text-cream-muted">{t($ => $.pages.seasonal)}</p> : null}
          {item.programFlow.length > 0 ? (
            <BulletList title={t($ => $.pages.programFlow)} items={item.programFlow} />
          ) : null}
          {item.itinerary.length > 0 ? (
            <>
              <h2 className="mt-10 font-display text-2xl text-cream">{t($ => $.pages.itinerary)}</h2>
              <ol className="mt-4 space-y-4">
                {item.itinerary.map((step) => (
                  <li key={`${step.day}-${step.title}`} className="border-l-2 border-gold/50 pl-4">
                    <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                      {step.day}
                    </p>
                    <p className="font-medium text-cream">{step.title}</p>
                    {step.location ? <p className="text-sm text-gold">{step.location}</p> : null}
                    <p className="mt-1 text-sm text-cream-muted">{step.details}</p>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
          {item.notes.length > 0 ? (
            <>
              <h2 className="mt-10 font-display text-2xl text-cream">{t($ => $.pages.notes)}</h2>
              <div className="mt-4 space-y-4">
                {item.notes.map((note) => (
                  <div key={note.question}>
                    <p className="font-medium text-cream">{note.question}</p>
                    <p className="mt-1 text-sm text-cream-muted">{note.answer}</p>
                  </div>
                ))}
              </div>
            </>
          ) : null}
          <BulletList title={t($ => $.pages.inclusions)} items={item.inclusions} />
          <BulletList title={t($ => $.pages.highlights)} items={item.highlights} />
          <BulletList title={t($ => $.pages.exclusions)} items={item.exclusions} />
          <TextBlock title={t($ => $.pages.format)} text={item.format} />
          <TextBlock title={t($ => $.pages.when)} text={item.when} />
          <TextBlock title={t($ => $.pages.enquiryNote)} text={item.enquiryNote} />
          <Gallery images={item.gallery} title={t($ => $.pages.gallery)} />
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-card border border-gold/30 bg-surface/60 p-6">
            <p className="font-display text-xl text-cream">{t(catalog.copy.book)}</p>
            <p className="mt-2 text-sm text-cream-muted">{t(catalog.copy.hint)}</p>
            <BookCTA
              type={catalog.bookingType}
              title={item.title}
              slug={item.slug}
              className="mt-5"
              compact
            />
            <Link to={catalog.path} className="mt-4 inline-block text-sm text-gold hover:underline">
              ← {t(catalog.copy.all)}
            </Link>
          </div>
        </aside>
      </div>
      <StickyBookBar type={catalog.bookingType} title={item.title} slug={item.slug} />
    </article>
  );
}
