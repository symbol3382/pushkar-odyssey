import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppTranslation } from '../i18n/useAppTranslation';
import { images } from '../content/images';
import { markWelcomeSeen } from '../lib/welcome';

interface WelcomeLoaderProps {
  onDone: () => void;
}

export function WelcomeLoader({ onDone }: WelcomeLoaderProps) {
  const { t } = useAppTranslation('common');
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setProgress(Math.round(eased * 100));
      if (elapsed < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        markWelcomeSeen();
        setVisible(false);
        window.setTimeout(onDone, 450);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [onDone]);

  const progressWidth = `${String(progress)}%`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden bg-navy-deep"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          aria-label={t($ => $.welcome.aria)}
        >
          <img
            src={images.welcomeScreen}
            alt=""
            className="absolute inset-0 size-full object-cover object-center"
          />

          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center bg-gradient-to-t from-navy-deep/70 to-transparent px-6 pt-16 pb-8 sm:pb-10">
            <div className="h-1 w-48 overflow-hidden rounded-full bg-cream/25 sm:w-64">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-gold via-gold-hover to-sand"
                style={{ width: progressWidth }}
              />
            </div>
            <p className="mt-3 text-xs tracking-[0.25em] text-cream/80 uppercase">
              {t($ => $.welcome.opening)}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
