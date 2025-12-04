export default function PassionsPage() {
  const passions = [
    {
      title: "Open Source Contributor",
      description: "Actively contributing to open source projects and collaborating with the developer community.",
      icon: "🌐",
    },
    {
      title: "Continuous Learning",
      description: "Passionate about staying updated with emerging technologies and expanding technical expertise.",
      icon: "📚",
    },
    {
      title: "Innovation & Problem Solving",
      description: "Enthusiastic about applying innovative solutions to real-world challenges and making an impact.",
      icon: "💡",
    },
  ]

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Paper background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 shadow-2xl" />

      {/* Decorative tape */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-20 h-2 bg-amber-200 opacity-50 rounded-sm" />
      <div className="absolute bottom-6 right-8 w-20 h-2 bg-amber-200 opacity-50 rounded-sm" />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-8 py-8">
        <h2 className="text-3xl md:text-4xl text-accent-burgundy mb-2" style={{ fontFamily: "var(--font-serif)" }}>
          Passions & Interests
        </h2>
        <div className="w-16 h-0.5 bg-accent-gold mb-8" />

        <div className="space-y-4">
          {passions.map((passion, idx) => (
            <div
              key={idx}
              className="p-5 bg-white border-2 border-dashed border-accent-green rounded-lg hover:bg-opacity-80 transition-all"
              style={{
                backgroundColor: "#faf9f7",
                transform: `rotate(${idx === 0 ? 1 : idx === 1 ? -1 : 0}deg)`,
              }}
            >
              <h3 className="text-xl text-accent-burgundy font-semibold mb-2 flex items-center gap-2">
                <span className="text-2xl">{passion.icon}</span>
                {passion.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">{passion.description}</p>
            </div>
          ))}
        </div>

        {/* Declaration section */}
        <div className="mt-8 p-4 bg-white bg-opacity-50 rounded border-l-4 border-accent-burgundy">
          <p className="text-xs uppercase tracking-widest text-accent-burgundy font-semibold mb-2">Self Declaration</p>
          <p className="text-sm text-gray-800 italic">
            "I hereby declare that all the information provided is true and accurate to the best of my knowledge and
            belief"
          </p>
          <p className="text-xs text-gray-600 mt-3">Place: Mangalore</p>
        </div>

        {/* Decorative pressed flowers */}
        <div className="absolute top-20 right-8 opacity-15">
          <svg width="50" height="50" viewBox="0 0 50 50" className="text-accent-green">
            <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.8" />
            <path d="M25,5 L28,20 L25,25 L22,20 Z" fill="currentColor" opacity="0.4" />
            <path d="M45,25 L30,28 L25,25 L30,22 Z" fill="currentColor" opacity="0.4" />
            <path d="M25,45 L22,30 L25,25 L28,30 Z" fill="currentColor" opacity="0.4" />
            <path d="M5,25 L20,22 L25,25 L20,28 Z" fill="currentColor" opacity="0.4" />
          </svg>
        </div>

        <div className="absolute bottom-20 left-8 opacity-20">
          <svg width="40" height="40" viewBox="0 0 40 40" className="text-accent-green">
            <ellipse cx="20" cy="20" rx="18" ry="22" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <path d="M20,0 Q24,12 20,20 Q16,12 20,0" stroke="currentColor" strokeWidth="0.5" fill="none" />
          </svg>
        </div>
      </div>
    </div>
  )
}
