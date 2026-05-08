import Link from 'next/link'
import { Zap, ChevronRight } from 'lucide-react'
import { Metadata } from 'next'
import { LandingNavbar } from "@/components/layout/landing-navbar";

export const metadata: Metadata = {
  title: 'Velox Task Manager',
  description: 'Visualize workflows, master efficiency, and deploy results..',
}

export default function LandingPage() {
  return (
    <div className="min-h-screen text-white overflow-hidden bg-[#020617]">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px]" />
        
        {/* Abstract light trails (simulated with CSS) */}
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent rotate-12" />
        <div className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent -rotate-12" />
      </div>

      <LandingNavbar />

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-32 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/20 text-cyan-400 text-[10px] font-black tracking-[0.2em] uppercase mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          Professional Task
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[0.9]">
          Velox Task<br />
          <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent italic">
            Manager
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium text-balance">
          Visualize workflows, master efficiency, and deploy results with the world&apos;s most sophisticated Kanban platform.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
          <Link
            href="/signup"
            className="
              inline-flex items-center justify-center gap-2
              h-[56px] px-10 rounded-full
              bg-cyan-400 text-gray-900 font-bold text-lg
              hover:bg-cyan-300 active:scale-[0.97]
              transition-all duration-150
              focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2
            "
          >
            Build Your First Board
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-3 gap-8 text-gray-600 font-bold text-xs tracking-widest uppercase">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
            Cloud Sync
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Team RLS
          </div>
          <div className="flex items-center gap-2 md:col-span-1 col-span-2 justify-center md:justify-start">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            Real-time
          </div>
        </div>
      </main>
    </div>
  )
}
