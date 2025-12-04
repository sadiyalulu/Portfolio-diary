export default function SkillsPage() {
  const skills = {
    technical: ["Python", "Java", "HTML/CSS", "C", "MySQL", "Power BI"],
    soft: ["Team Collaboration", "Communication", "Adaptability", "Problem Solving", "Time Management"],
  }

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Paper background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 shadow-2xl" />

      {/* Decorative tape */}
      <div className="absolute top-6 left-12 w-20 h-2 bg-amber-200 opacity-50 rounded-sm" />
      <div className="absolute bottom-6 right-12 w-20 h-2 bg-amber-200 opacity-50 rounded-sm" />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-8 py-8">
        <h2 className="text-3xl md:text-4xl text-accent-burgundy mb-2" style={{ fontFamily: "var(--font-serif)" }}>
          Skills
        </h2>
        <div className="w-16 h-0.5 bg-accent-gold mb-8" />

        {/* Technical Skills - Pinned notes style */}
        <div className="mb-8">
          <h3 className="text-xl text-accent-green font-semibold mb-4 flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-accent-gold rounded-full"></span>
            Technical Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {skills.technical.map((skill, idx) => (
              <div
                key={idx}
                className="p-3 bg-yellow-100 rounded shadow-lg border border-yellow-200 hover:shadow-xl hover:-rotate-1 transition-all text-center"
                style={{ transform: `rotate(${idx % 2 === 0 ? 2 : -2}deg)` }}
              >
                <p className="text-gray-800 font-semibold text-sm">{skill}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills - Pinned notes style */}
        <div>
          <h3 className="text-xl text-accent-green font-semibold mb-4 flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-accent-gold rounded-full"></span>
            Soft Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {skills.soft.map((skill, idx) => (
              <div
                key={idx}
                className="p-3 bg-orange-100 rounded shadow-lg border border-orange-200 hover:shadow-xl hover:rotate-1 transition-all text-center"
                style={{ transform: `rotate(${idx % 2 === 0 ? -2 : 2}deg)` }}
              >
                <p className="text-gray-800 font-semibold text-sm">{skill}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pin decoration */}
        <div className="absolute top-12 right-12 text-accent-burgundy opacity-30">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="6" r="3" />
            <path d="M12 10 L12 22" strokeWidth="2" stroke="currentColor" fill="none" />
          </svg>
        </div>
      </div>
    </div>
  )
}
