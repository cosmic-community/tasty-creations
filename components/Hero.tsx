import Link from 'next/link'

interface HeroCta {
  label: string
  href: string
}

interface HeroProps {
  imageUrl?: string
  eyebrow?: string
  title: string
  subtitle?: string
  primaryCta?: HeroCta
  secondaryCta?: HeroCta
}

export default function Hero({
  imageUrl,
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  return (
    <section className="relative h-[85vh] min-h-[560px] w-full flex items-end overflow-hidden bg-charcoal">
      {imageUrl ? (
        <img
          src={`${imageUrl}?w=2400&h=1600&fit=crop&auto=format,compress`}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-charcoal/10" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 pb-20 sm:pb-28 text-center w-full">
        {eyebrow && (
          <p className="text-gold-light tracking-[0.3em] uppercase text-xs sm:text-sm mb-4 font-body">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-ivory leading-tight mb-6">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-ivory/80 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {primaryCta && (
            <Link
              href={primaryCta.href}
              className="inline-block bg-gold hover:bg-gold-light text-charcoal font-body font-medium tracking-wide px-8 py-3.5 transition-colors duration-300"
            >
              {primaryCta.label}
            </Link>
          )}
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="inline-block border border-ivory/50 hover:border-ivory text-ivory font-body font-medium tracking-wide px-8 py-3.5 transition-colors duration-300"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}