export default function Hero({
  title,
  subtitle,
  backgroundImage,
  align = 'center',
  variant = 'overlay',
  figure,
  figureReverse = false,
  children
}) {
  const alignClasses = {
    left: 'text-left justify-start',
    center: 'text-center justify-center',
    right: 'text-right justify-end',
  }

  if (variant === 'figure') {
    const flexDir = figureReverse ? 'flex-col lg:flex-row-reverse' : 'flex-col lg:flex-row'
    return (
      <div className="hero bg-base-200 min-h-screen">
        <div className={`hero-content ${flexDir} ${alignClasses[align] || alignClasses.center}`}>
          {figure && (
            <img
              src={figure}
              className="max-w-sm rounded-lg shadow-2xl"
              alt={title || 'Hero image'}
            />
          )}
          <div>
            {title && <h1 className="text-5xl font-bold">{title}</h1>}
            {subtitle && <p className="py-6">{subtitle}</p>}
            {children}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div    
      className="hero min-h-screen"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <div className="hero-overlay"></div>
      <div className={`hero-content text-neutral-content ${alignClasses[align] || alignClasses.center}`}>
        <div className="max-w-md">
          {title && <h1 className="mb-5 text-5xl font-bold">{title}</h1>}
          {subtitle && <p className="mb-5">{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  )
}
