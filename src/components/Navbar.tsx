"use client";

import { Sun, Moon, LogIn, Ticket, LogOut, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useAppContext } from "@/lib/context";

export function Navbar() {
  const { theme, toggleTheme, user, setUser, openAuth } = useAppContext();

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-indigo-500/10 dark:border-indigo-400/20 bg-white/80 dark:bg-slate-900/70 backdrop-blur-2xl shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform duration-300">
            <Ticket className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-base sm:text-xl tracking-tight text-foreground font-['Plus_Jakarta_Sans']">
            TicketMaster<span className="text-primary hidden sm:inline">Pro</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          {user ? (
            <div className="flex items-center gap-1 sm:gap-2 pl-2 border-l border-border/50">
              <Link
                href="/admin/dashboard"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                title="Admin Dashboard"
              >
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
              <Link 
                href="/profile" 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold hover:bg-primary/20 transition-colors"
                title="Profile"
              >
                {user.name.charAt(0)}
              </Link>
              <button
                onClick={() => setUser(null)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          ) : (
            <button
              onClick={openAuth}
              className="flex items-center gap-2 px-4 sm:px-5 h-9 sm:h-10 rounded-full text-sm font-bold bg-primary text-white hover:opacity-90 hover:scale-105 transition-all duration-200 shadow-md shadow-primary/25 font-['Plus_Jakarta_Sans']"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Sign In</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
