import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiMiniArrowRight } from 'react-icons/hi2';
import { HeroScrim } from './HeroScrim';

interface PackageCardProps {
  to: string;
  title: string;
  summary: string;
  image: string;
  imageAlt?: string;
  imageSrcSet?: string;
  priceLabel?: string | null;
  meta?: string;
  index?: number;
  variant?: 'catalog' | 'feature';
}

export function PackageCard({
  to,
  title,
  summary,
  image,
  imageAlt = '',
  imageSrcSet,
  priceLabel,
  meta,
  index = 0,
  variant = 'catalog',
}: PackageCardProps) {
  const feature = variant === 'feature';
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={to} className="group block">
        <div className="gold-border-gradient rounded-card p-px">
        <div className={`relative overflow-hidden rounded-[calc(var(--radius-card)-1px)] ${feature ? 'aspect-square' : 'aspect-[4/3]'}`}>
          {image ? (
            <img
              src={image}
              alt={imageAlt}
              srcSet={imageSrcSet}
              sizes={imageSrcSet ? '(min-width: 1024px) 33vw, 100vw' : undefined}
              className={`size-full object-cover transition duration-700 ease-out group-hover:scale-105 ${feature ? 'object-bottom' : ''}`}
              loading="lazy"
            />
          ) : (
            <div className="size-full bg-surface" />
          )}
          <HeroScrim tone="card" />
          {meta && (
            <span className="absolute top-3 left-3 rounded-pill border border-gold/40 bg-navy/75 px-2.5 py-1 text-xs font-medium text-gold">
              {meta}
            </span>
          )}
          <p className={`text-shadow-hero absolute right-14 bottom-4 left-4 font-display text-cream ${feature ? 'line-clamp-2 text-xl leading-tight' : 'text-2xl'}`}>
            {title}
          </p>
          <span className="gold-button absolute right-3 bottom-3 inline-flex size-9 items-center justify-center rounded-pill transition">
            <HiMiniArrowRight className="size-4" aria-hidden />
          </span>
        </div>
        </div>
        <p className={`mt-3 text-sm leading-relaxed text-cream-muted ${feature ? 'sr-only' : ''}`}>{summary}</p>
        {priceLabel && !feature ? <p className="mt-2 text-sm font-medium text-gold">{priceLabel}</p> : null}
      </Link>
    </motion.article>
  );
}
