export default function InternshipPage() {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Paper background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 shadow-2xl" />

      {/* Decorative tape */}
      <div className="absolute top-6 right-6 w-20 h-2 bg-amber-200 opacity-50 rounded-sm" />
      <div className="absolute bottom-6 left-6 w-20 h-2 bg-amber-200 opacity-50 rounded-sm" />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-8 py-12">
        <h2 className="text-3xl md:text-4xl text-accent-burgundy mb-2" style={{ fontFamily: "var(--font-serif)" }}>
          Experience
        </h2>
        <div className="w-16 h-0.5 bg-accent-gold mb-8" />

        {/* Internship snippet */}
        <div className="p-6 bg-white bg-opacity-70 rounded-lg border-2 border-accent-green shadow-lg">
          <div className="mb-4">
            <h3 className="text-2xl text-accent-burgundy font-semibold mb-1">Data Analytics Intern</h3>
            <p className="text-lg text-accent-green font-semibold">Codelab, Quetech Solutions</p>
            <p className="text-sm text-gray-600 mt-1">Mangalore</p>
          </div>

          <div className="mb-4 p-3 bg-amber-50 border-l-4 border-accent-gold">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Duration:</span> 25th October - 26th November 2023
            </p>
          </div>

          <p className="text-gray-800 leading-relaxed mb-4">
            During my internship at Codelab, I gained hands-on experience in data analytics, working with real-world
            datasets, performing data preprocessing, and creating meaningful visualizations. This experience enhanced my
            skills in SQL, Python, and Power BI.
          </p>

          {/* Key takeaways */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-accent-burgundy font-semibold mb-3">
              Key Skills Applied
            </p>
            <ul className="grid grid-cols-2 gap-2">
              {["Data Analysis", "SQL", "Python", "Power BI"].map((skill, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="inline-block w-1.5 h-1.5 bg-accent-gold rounded-full"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Decorative leaf */}
        <div className="absolute bottom-12 right-12 opacity-15">
          <svg width="70" height="70" viewBox="0 0 70 70" className="text-accent-green">
            <ellipse cx="35" cy="35" rx="30" ry="35" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <path d="M35,0 Q40,18 35,35 Q30,18 35,0" stroke="currentColor" strokeWidth="0.5" fill="none" />
          </svg>
        </div>
      </div>
    </div>
  )
}
