export default function EducationPage() {
  const education = [
    {
      degree: "BE - Computer Science and Engineering",
      school: "Bearys Institute Of Technology, Mangalore",
      university: "Visvesvaraya Technological University",
      cgpa: "8.9",
      year: "2025*",
    },
    {
      degree: "Pre-University College (P.C.M.B)",
      school: "Salihath Girls PU College, Hoode, Udupi",
      university: "Department of Pre-University Education",
      cgpa: "98%",
      year: "2021",
    },
    {
      degree: "S.S.L.C",
      school: "Salihath English Medium High School, Hoode, Udupi",
      university: "Karnataka Secondary Education Examination Board",
      cgpa: "95.20%",
      year: "2019",
    },
  ]

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Paper background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 shadow-2xl" />

      {/* Decorative tape */}
      <div className="absolute top-6 right-8 w-20 h-2 bg-amber-200 opacity-50 rounded-sm" />
      <div className="absolute bottom-6 left-8 w-20 h-2 bg-amber-200 opacity-50 rounded-sm" />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-8 py-8 overflow-y-auto max-h-full">
        <h2 className="text-3xl md:text-4xl text-accent-burgundy mb-2" style={{ fontFamily: "var(--font-serif)" }}>
          Education
        </h2>
        <div className="w-16 h-0.5 bg-accent-gold mb-6" />

        <div className="space-y-6">
          {education.map((edu, idx) => (
            <div key={idx} className="relative pl-6 pb-6 border-l-2 border-accent-green last:border-l-0">
              {/* Decorative dot */}
              <div className="absolute -left-3 top-0 w-4 h-4 bg-accent-gold rounded-full border-2 border-amber-50" />

              <div className="p-5 bg-white bg-opacity-60 rounded-lg border border-amber-200 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg md:text-xl text-accent-burgundy font-semibold mb-1">{edu.degree}</h3>
                <p className="text-sm text-gray-700 mb-2">{edu.school}</p>
                <p className="text-xs text-gray-600 mb-3">{edu.university}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-accent-green font-semibold">
                    CGPA/Score: {edu.cgpa}
                  </span>
                  <span className="text-xs text-gray-500">{edu.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative flourish */}
        <div className="mt-8 flex justify-center opacity-20">
          <svg width="40" height="40" viewBox="0 0 40 40" className="text-accent-green">
            <path
              fill="currentColor"
              d="M20,5 Q25,10 20,15 Q15,10 20,5 M20,20 Q28,25 30,32 Q22,28 20,32 Q18,28 10,32 Q12,25 20,20"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
