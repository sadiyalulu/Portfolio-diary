export default function CoverPage() {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Paper background with texture */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 shadow-2xl" />

      {/* Decorative tape marks - positioned for open book */}
      <div
        className="absolute top-8 left-1/4 w-28 h-2 bg-amber-300 opacity-50 rounded-sm shadow-md"
        style={{ boxShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-2xl">
        {/* Decorative flourish - pressed flower effect */}
        <div className="mb-8 flex justify-center">
          <svg width="80" height="80" viewBox="0 0 80 80" className="text-accent-burgundy opacity-40">
            <circle cx="40" cy="40" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <path d="M40,8 L45,30 L40,40 L35,30 Z" fill="currentColor" opacity="0.3" />
            <path d="M72,40 L50,45 L40,40 L50,35 Z" fill="currentColor" opacity="0.3" />
            <path d="M40,72 L35,50 L40,40 L45,50 Z" fill="currentColor" opacity="0.3" />
            <path d="M8,40 L30,35 L40,40 L30,45 Z" fill="currentColor" opacity="0.3" />
          </svg>
        </div>

        <h1
          className="text-6xl md:text-7xl font-light text-accent-burgundy mb-4"
          style={{ fontFamily: "var(--font-serif)", letterSpacing: "0.15em" }}
        >
          SADIYA LULU
        </h1>

        {/* Decorative gold line */}
        <div className="flex items-center justify-center gap-4 my-6">
          <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-accent-gold" />
          <span className="text-accent-gold text-lg">✦</span>
          <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-accent-gold" />
        </div>

        {/* Subtitle */}
        <p
          className="text-xl md:text-2xl text-accent-burgundy opacity-85 mb-8"
          style={{ fontFamily: "var(--font-serif-body)" }}
        >
          A Journey Through Code & Creativity
        </p>

        {/* Gold badge - PORTFOLIO 2025 */}
        <div className="flex justify-center mt-10">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg width="140" height="140" viewBox="0 0 140 140" className="absolute w-full h-full">
              <circle cx="70" cy="70" r="65" fill="none" stroke="#d4a574" strokeWidth="2" strokeDasharray="5,3" />
            </svg>
            <div className="text-center">
              <p className="text-xs uppercase tracking-widest text-accent-gold font-bold">Portfolio</p>
              <p className="text-4xl font-light text-accent-gold mt-1">2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative pressed leaf - bottom right */}
      <div className="absolute bottom-12 right-12 opacity-15">
        <svg width="100" height="100" viewBox="0 0 100 100" className="text-accent-green">
          <ellipse cx="50" cy="50" rx="40" ry="50" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.8" />
          <path d="M50,5 Q58,25 50,50 Q42,25 50,5" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.6" />
          <line x1="42" y1="30" x2="58" y2="30" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
          <line x1="40" y1="45" x2="60" y2="45" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
        </svg>
      </div>
    </div>
  )
}
