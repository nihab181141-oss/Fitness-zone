import React from 'react'

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'modal' | 'compact'
  className?: string
  showText?: boolean
  linkToTop?: boolean
}

export default function BrandLogo({
  variant = 'header',
  className = '',
  showText = true,
  linkToTop = true,
}: BrandLogoProps) {
  const sizeMap = {
    header: { width: 48, height: 26 },
    footer: { width: 56, height: 30 },
    modal: { width: 44, height: 24 },
    compact: { width: 38, height: 20 },
  }

  const { width, height } = sizeMap[variant] || sizeMap.header

  const content = (
    <div className={`brand-identity-wrap brand-${variant} ${className}`}>
      <img
        src="/images/fitness-zone-logo.png"
        alt="Fitness Zone Rajshahi emblem"
        width={width}
        height={height}
        referrerPolicy="no-referrer"
        className="brand-logo-img"
      />
      {showText && (
        <span className="brand-name-title">
          <span className="brand-name-light">FITNESS</span> ZONE<span className="brand-dot">.</span>
        </span>
      )}
    </div>
  )

  if (linkToTop) {
    return (
      <a
        href="#top"
        className="brand-logo-link"
        aria-label="Fitness Zone Rajshahi Home"
      >
        {content}
      </a>
    )
  }

  return content
}
