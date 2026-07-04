import { BRANDS } from '@/lib/brands'

export default function BrandsMarquee({ variant = 'dark' }) {
  const items = [...BRANDS, ...BRANDS, ...BRANDS]
  const isDark = variant === 'dark'

  return (
    <div style={{
      background: isDark ? 'var(--navy-soft)' : 'var(--bg-light)',
      borderTop: isDark ? '1px solid #1E3A5C' : '1px solid var(--border-light)',
      borderBottom: isDark ? '1px solid #1E3A5C' : '1px solid var(--border-light)',
      padding: '0.85rem 0',
      overflow: 'hidden',
    }}>
      <div className="marquee-track">
        {items.map((brand, i) => (
          <span key={i} className="marquee-item">
            {brand.logo ? (
              <img
                src={brand.logo}
                alt={brand.name}
                style={{
                  height: '18px',
                  width: 'auto',
                  objectFit: 'contain',
                  filter: isDark ? 'brightness(0) invert(1)' : 'none',
                  opacity: isDark ? 0.75 : 0.85,
                }}
              />
            ) : (
              <span style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 800,
                fontSize: '0.8rem',
                color: brand.color,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}>
                {brand.name}
              </span>
            )}
            <span className="brand-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

