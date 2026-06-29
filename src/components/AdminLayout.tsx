"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CalendarDays, Users, TrendingUp, LogOut, Ticket } from "lucide-react";
import { useAppContext } from "../lib/context";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAppContext();

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Events", path: "/admin/events", icon: CalendarDays },
    { name: "Users", path: "/admin/users", icon: Users },
    { name: "Sales", path: "/admin/sales", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-card border-r border-border/50 flex flex-col md:sticky md:top-0 md:h-screen z-20">
        <div className="p-6 border-b border-border/50">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-md shadow-primary/20">
              <Ticket className="w-4 h-4 text-white" />
            </div>
            <span className="font-extrabold text-lg tracking-tight text-foreground font-['Plus_Jakarta_Sans']">
              TicketMasterPro
            </span>
          </Link>
          <div className="mt-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">Admin Panel</div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto hidden md:block">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground border border-transparent"
                } font-['Plus_Jakarta_Sans']`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Nav */}
        <div className="flex md:hidden overflow-x-auto border-b border-border/50 p-2 scrollbar-hide">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap ${
                  isActive ? "bg-primary/10 text-primary" : "text-muted-foreground"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-border/50 hidden md:block mt-auto">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/30 border border-border/50">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              {user?.name?.charAt(0) || "A"}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-foreground truncate">{user?.name || "Admin User"}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email || "admin@ticketsync.com"}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#f8fafc] dark:bg-[#020617] h-screen overflow-hidden">
        <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-md border-b border-border/50 h-16 flex items-center justify-between px-4 sm:px-8 shrink-0">
          <div className="flex items-center text-sm font-bold text-muted-foreground gap-2">
            <span className="hidden sm:inline">Admin</span>
            <span className="hidden sm:inline">/</span>
            <span className="text-foreground capitalize">{pathname.split('/').pop() || 'Dashboard'}</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold md:hidden">
              {user?.name?.charAt(0) || "A"}
            </button>
            <Link href="/" className="text-sm font-bold text-muted-foreground hover:text-foreground hidden sm:flex items-center gap-2">
              <LogOut className="w-4 h-4" />
              Exit Admin
            </Link>
          </div>
        </header>
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
