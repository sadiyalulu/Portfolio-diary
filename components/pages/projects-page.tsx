export default function ProjectsPage() {
  const projects = [
    {
      title: "Medical Store Management System",
      description:
        "DBMS Miniproject that reduces complexities of record keeping and documentation in inventory management, payments and supplier lists.",
      tag: "DBMS",
    },
    {
      title: "Power BI Dashboard",
      description:
        "Designed and implemented a dashboard using PowerBI that analyzes datasets through various visualizations and preprocessing using Python and SQL.",
      tag: "Data Analytics",
    },
    {
      title: "Volume Control using Python",
      description:
        "Created a PC volume controller using Python libraries: OpenCV, MediaPipe, and PyAutoGUI for gesture recognition.",
      tag: "Computer Vision",
    },
    {
      title: "Chat Application",
      description: "Developed a messaging app allowing users to create friendships and chat using the MERN stack.",
      tag: "Full Stack",
    },
  ]

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Paper background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 shadow-2xl" />

      {/* Decorative tape */}
      <div className="absolute top-6 left-6 w-20 h-2 bg-amber-200 opacity-50 rounded-sm" />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-8 py-8 overflow-y-auto max-h-full">
        <h2 className="text-3xl md:text-4xl text-accent-burgundy mb-2" style={{ fontFamily: "var(--font-serif)" }}>
          Projects
        </h2>
        <div className="w-16 h-0.5 bg-accent-gold mb-6" />

        <div className="space-y-4">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="relative p-5 bg-white border-4 border-gray-300 rounded shadow-lg hover:shadow-xl transition-shadow"
              style={{
                backgroundColor: "#fff9f0",
                transform: `rotate(${idx % 2 === 0 ? -1 : 1}deg)`,
              }}
            >
              {/* Tape effect */}
              <div className="absolute -top-2 left-6 w-16 h-2 bg-amber-200 opacity-60 rounded-sm shadow-md" />

              <div className="mb-3">
                <h3 className="text-base md:text-lg font-bold text-gray-800 mb-1">{project.title}</h3>
                <span className="inline-block px-2 py-1 bg-accent-green text-white text-xs rounded">{project.tag}</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{project.description}</p>
            </div>
          ))}
        </div>

        {/* Decorative clip */}
        <div className="absolute top-20 right-6 opacity-20">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            className="text-gray-400"
            strokeWidth="1.5"
          >
            <path d="M10 6 Q6 10 6 16 Q6 22 10 26" />
            <path d="M22 6 Q26 10 26 16 Q26 22 22 26" />
            <line x1="10" y1="6" x2="22" y2="6" />
            <line x1="10" y1="26" x2="22" y2="26" />
          </svg>
        </div>
      </div>
    </div>
  )
}
