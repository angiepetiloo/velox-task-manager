import Link from "next/link";
import { Zap } from "lucide-react";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";

export function LandingFooter() {
  return (
    <footer className="relative z-10 w-full border-t border-white/10 bg-[#020617] py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center gap-10">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <Zap className="h-8 w-8 text-cyan-400 fill-cyan-400" />
            <span className="text-2xl font-black tracking-tighter text-white">VELOX</span>
          </div>
          <p className="text-gray-400 max-w-xs text-sm font-medium">
            Architecting the future of task management and team efficiency.
          </p>
        </div>

        <div className="w-full max-w-xs">
          <GoogleSignInButton label="Build with Google" redirectTo="/dashboard" />
        </div>

        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-sm font-bold text-gray-500 uppercase tracking-widest">
          <Link href="/login" className="hover:text-white transition-colors">Sign In</Link>
          <Link href="/signup" className="hover:text-white transition-colors">Sign Up</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms</Link>
          <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
        </div>

        <div className="pt-8 border-t border-white/5 w-full text-center">
          <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} Velox Task Architect. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
