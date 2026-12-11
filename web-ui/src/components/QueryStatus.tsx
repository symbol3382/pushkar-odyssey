import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useAppTranslation } from '../i18n/useAppTranslation';
import type { ContentQuery } from '../hooks/useContentQuery';

export function QueryStatus({
  query,
  children,
}: {
  query: ContentQuery<unknown>;
  children: ReactNode;
}) {
  const { t } = useAppTranslation('common');

  if (query.status === 'loading') {
    return (
      <div className="mx-auto max-w-page px-4 py-24 sm:px-6" role="status" aria-live="polite">
        <p className="text-sm text-cream-muted">{t($ => $.pages.loading)}</p>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {['one', 'two', 'three'].map((item) => (
            <div key={item} className="aspect-[4/3] animate-pulse rounded-card bg-surface" />
          ))}
        </div>
      </div>
    );
  }

  if (query.status === 'error') {
    return (
      <div className="mx-auto max-w-lg px-4 py-32 text-center" role="alert">
        <p className="text-lg text-cream">{t($ => $.pages.loadError)}</p>
        <button
          type="button"
          onClick={query.retry}
          className="gold-button mt-5 rounded-button px-5 py-2.5 text-sm font-medium"
        >
          {t($ => $.actions.tryAgain)}
        </button>
      </div>
    );
  }

  return children;
}

export function EmptyCatalog({ message }: { message: string }) {
  return <p className="py-16 text-center text-cream-muted">{message}</p>;
}

export function MissingContent({
  title,
  to,
  action,
}: {
  title: string;
  to: string;
  action: string;
}) {
  return (
    <div className="mx-auto max-w-lg px-4 py-32 text-center">
      <h1 className="font-display text-3xl text-cream">{title}</h1>
      <Link to={to} className="mt-4 inline-block text-gold hover:underline">
        {action}
      </Link>
    </div>
  );
}
