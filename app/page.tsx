"use client"

import { useState } from "react"
import CoverPage from "@/components/pages/cover-page"
import InfoPage from "@/components/pages/info-page"
import EducationPage from "@/components/pages/education-page"
import SkillsPage from "@/components/pages/skills-page"
import ProjectsPage from "@/components/pages/projects-page"
import InternshipPage from "@/components/pages/internship-page"
import PassionsPage from "@/components/pages/passions-page"

const pages = [
  { id: "cover", component: CoverPage, title: "Cover" },
  { id: "info", component: InfoPage, title: "Personal Info" },
  { id: "education1", component: EducationPage, title: "Education" },
  { id: "skills", component: SkillsPage, title: "Skills" },
  { id: "projects", component: ProjectsPage, title: "Projects" },
  { id: "internship", component: InternshipPage, title: "Internship" },
  { id: "passions", component: PassionsPage, title: "Passions" },
]

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0)

  const handleNextPage = () => {
    setCurrentPage((prev) => (prev + 1) % pages.length)
  }

  const handlePrevPage = () => {
    setCurrentPage((prev) => (prev - 1 + pages.length) % pages.length)
  }

  const CurrentPage = pages[currentPage].component
  const NextPageComponent = pages[(currentPage + 1) % pages.length].component

  return (
    <main className="w-full min-h-screen flex flex-col items-center justify-center bg-accent-green p-4 md:p-8">
      {/* Decorative botanical corners */}
      <div className="fixed top-0 left-0 w-32 h-32 opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full text-accent-gold">
          <path fill="currentColor" d="M10,50 Q20,30 30,40 T50,30 Q40,50 50,60 T40,80 Q30,70 20,80 T10,70 Z" />
        </svg>
      </div>
      <div className="fixed bottom-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full text-accent-gold">
          <path fill="currentColor" d="M90,50 Q80,30 70,40 T50,30 Q60,50 50,60 T60,80 Q70,70 80,80 T90,70 Z" />
        </svg>
      </div>

      {/* Main diary container */}
      <div className="w-full max-w-6xl">
        {/* Open book layout - Two pages side by side */}
        <div className="flex items-center justify-center gap-0 mb-8">
          {/* Left page */}
          <div
            key={`left-${currentPage}`}
            className="w-full md:w-1/2 aspect-[3/4] max-h-[600px] md:max-h-[700px] rounded-tl-lg rounded-bl-lg overflow-hidden shadow-2xl animate-fadeIn"
            style={{
              animation: "fadeIn 0.6s ease-in-out forwards",
              borderRight: "3px solid #0d2818",
              boxShadow: "inset 10px 0 30px rgba(0,0,0,0.2), -20px 10px 40px rgba(0,0,0,0.3)",
            }}
          >
            <CurrentPage />
          </div>

          {/* Spine divider */}
          <div
            className="w-1 h-full hidden md:block"
            style={{
              background: "linear-gradient(to right, rgba(13,40,24,0.5), rgba(13,40,24,0.3))",
              boxShadow: "-2px 0 10px rgba(0,0,0,0.2), 2px 0 10px rgba(0,0,0,0.2)",
            }}
          />

          {/* Right page */}
          <div
            key={`right-${currentPage}`}
            className="w-full md:w-1/2 aspect-[3/4] max-h-[600px] md:max-h-[700px] rounded-tr-lg rounded-br-lg overflow-hidden shadow-2xl animate-fadeIn"
            style={{
              animation: "fadeIn 0.6s ease-in-out forwards",
              borderLeft: "3px solid #0d2818",
              boxShadow: "inset -10px 0 30px rgba(0,0,0,0.2), 20px 10px 40px rgba(0,0,0,0.3)",
            }}
          >
            <NextPageComponent />
          </div>
        </div>

        {/* Navigation controls */}
        <div className="flex flex-col items-center justify-center gap-6 p-6 md:p-8">
          {/* Page indicators and buttons */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <button
              onClick={handlePrevPage}
              className="px-6 py-3 rounded-full bg-accent-gold text-primary font-semibold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl"
              aria-label="Previous page"
            >
              ← Previous
            </button>

            <div className="flex items-center gap-3">
              <span className="text-secondary text-base font-semibold">
                Page {currentPage + 1} / {pages.length}
              </span>
              <div className="flex gap-2">
                {pages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(idx)}
                    className={`rounded-full transition-all duration-300 ${
                      idx === currentPage ? "bg-accent-gold w-3 h-3" : "bg-text-muted w-2 h-2 hover:bg-text-secondary"
                    }`}
                    aria-label={`Go to page ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={handleNextPage}
              className="px-6 py-3 rounded-full bg-accent-gold text-primary font-semibold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl"
              aria-label="Next page"
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-in-out forwards;
        }

        @media (max-width: 768px) {
          .w-1\/2 {
            width: 100% !important;
          }
        }
      `}</style>
    </main>
  )
}
