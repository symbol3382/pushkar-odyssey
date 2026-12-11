import { Link } from 'react-router-dom';
import { useAppTranslation } from '../i18n/useAppTranslation';
import { Seo } from '../components/Seo';

export function NotFoundPage() {
  const { t } = useAppTranslation('common');
  return (
    <div className="mx-auto max-w-lg px-4 py-32 text-center">
      <Seo title={t($ => $.pages.notFoundTitle)} description={t($ => $.pages.notFoundBody)} path="/404" />
      <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">404</p>
      <h1 className="mt-3 font-display text-4xl text-cream">{t($ => $.pages.notFoundTitle)}</h1>
      <p className="mt-3 text-cream-muted">{t($ => $.pages.notFoundBody)}</p>
      <Link to="/" className="mt-6 inline-block text-gold hover:underline">
        {t($ => $.actions.backHome)}
      </Link>
    </div>
  );
}
