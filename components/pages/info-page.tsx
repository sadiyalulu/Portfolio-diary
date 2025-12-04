export default function InfoPage() {
  const info = [
    { label: "Location", value: "Mangalore" },
    { label: "Date of Birth", value: "12-03-2004" },
    { label: "Languages", value: "English, Hindi, Kannada, Beary, Tulu, Urdu" },
  ]

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Paper background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50" />

      {/* Decorative tape marks */}
      <div className="absolute top-6 right-8 w-20 h-2 bg-amber-300 opacity-50 rounded-sm shadow-md" />
      <div className="absolute bottom-8 left-8 w-20 h-2 bg-amber-300 opacity-50 rounded-sm shadow-md" />

      <div className="relative z-10 w-full h-full max-w-2xl mx-auto px-8 py-10 flex flex-col overflow-y-auto">
        <h2 className="text-4xl text-accent-burgundy mb-1" style={{ fontFamily: "var(--font-serif)" }}>
          About Me
        </h2>
        <div className="w-20 h-0.5 bg-accent-gold mb-6" />

        {/* Career Summary */}
        <div className="mb-8 p-6 bg-white bg-opacity-70 rounded-lg border-l-4 border-accent-green shadow-sm">
          <p className="text-gray-800 leading-relaxed text-sm">
            Enthusiastic and detail-oriented Computer Science and Engineering student. Passionate about learning new
            technologies and applying innovative solutions to real-world challenges. Seeking an opportunity to leverage
            my technical skills and academic knowledge in a dynamic and growth-oriented environment.
          </p>
        </div>

        {/* Personal details as handwritten-style notes */}
        <div className="space-y-3 flex-grow">
          {info.map((item, idx) => (
            <div
              key={idx}
              className="p-4 bg-white bg-opacity-60 rounded border border-amber-200 hover:shadow-md transition-all"
            >
              <p className="text-xs uppercase tracking-widest text-accent-burgundy font-semibold mb-1">{item.label}</p>
              <p className="text-gray-800 text-sm">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Decorative leaf corner */}
        <div className="absolute bottom-8 right-8 opacity-15">
          <svg width="60" height="60" viewBox="0 0 60 60" className="text-accent-green">
            <ellipse cx="30" cy="30" rx="25" ry="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <path d="M30,0 Q37,15 30,30 Q23,15 30,0" stroke="currentColor" strokeWidth="0.5" fill="none" />
          </svg>
        </div>
      </div>
    </div>
  )
}
