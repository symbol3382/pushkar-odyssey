/** Soft overlays that keep the photo visible while giving text a readable zone. */
export function HeroScrim({
  tone = 'bottom',
}: {
  tone?: 'bottom' | 'page' | 'card';
}) {
  if (tone === 'page') {
    return (
      <>
        <div className="absolute inset-0 bg-navy/25" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy from-[12%] via-navy/35 via-[42%] to-navy/15"
          aria-hidden
        />
      </>
    );
  }

  if (tone === 'card') {
    return (
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 from-[10%] to-transparent to-60%"
        aria-hidden
      />
    );
  }

  return (
    <>
      <div className="absolute inset-0 bg-navy/20" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy/30 to-transparent"
        aria-hidden
      />
    </>
  );
}
