"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Plus, MoreHorizontal, Filter, ChevronLeft, ChevronRight, Edit, PauseCircle, Trash2 } from "lucide-react";
import { EVENTS } from "@/lib/data";

export default function Events() {
  const [query, setQuery] = useState("");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const toggleMenu = (id: string) => {
    if (activeMenu === id) setActiveMenu(null);
    else setActiveMenu(id);
  };

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-8 relative h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-['Plus_Jakarta_Sans']">
            Event Management
          </h1>
          <p className="text-sm text-muted-foreground font-medium mt-1">Manage all your active and upcoming events.</p>
        </div>
        <Link 
          href="/admin/events/new"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:opacity-90 active:scale-95 transition-all shadow-md shadow-primary/20 font-['Plus_Jakarta_Sans'] whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Create New Event
        </Link>
      </div>

      <div className="bg-card border border-border/50 rounded-2xl shadow-sm flex flex-col flex-1 min-h-0">
        {/* Toolbar */}
        <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row items-center gap-4 bg-muted/20">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search events..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-input-background text-sm font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card text-foreground font-bold text-sm hover:bg-muted transition-colors w-full sm:w-auto justify-center">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-muted/50 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border/50">Event</th>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border/50">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border/50 text-right">Total Tickets</th>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border/50 text-right">Sold</th>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border/50 text-center">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border/50 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {EVENTS.map((event) => {
                const totalTickets = 600; // mock total
                const soldTickets = totalTickets - event.left;
                
                return (
                  <tr key={event.id} className="hover:bg-muted/20 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-border/50">
                          <img src={event.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-extrabold text-foreground text-sm font-['Plus_Jakarta_Sans'] line-clamp-1">{event.title}</p>
                          <p className="text-xs text-muted-foreground font-medium mt-0.5">{event.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-foreground">{event.date}</p>
                      <p className="text-xs text-muted-foreground">{event.time}</p>
                    </td>
                    <td className="px-6 py-4 text-right font-['JetBrains_Mono'] font-bold text-sm">
                      {totalTickets}
                    </td>
                    <td className="px-6 py-4 text-right font-['JetBrains_Mono'] font-bold text-sm">
                      {soldTickets}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {event.status === "available" ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold font-['Plus_Jakarta_Sans']">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold font-['Plus_Jakarta_Sans']">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          Filling Fast
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right relative">
                      <button 
                        onClick={() => toggleMenu(event.id)}
                        className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                      
                      {activeMenu === event.id && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setActiveMenu(null)} />
                          <div className="absolute right-8 top-10 w-48 bg-popover border border-border rounded-xl shadow-xl z-20 py-1 overflow-hidden animate-in fade-in slide-in-from-top-2">
                            <button className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-foreground hover:bg-muted transition-colors text-left">
                              <Edit className="w-4 h-4 text-muted-foreground" /> Edit Event
                            </button>
                            <button className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-colors text-left">
                              <PauseCircle className="w-4 h-4" /> Pause Sales
                            </button>
                            <div className="h-px bg-border/50 my-1" />
                            <button className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-destructive hover:bg-destructive/10 transition-colors text-left">
                              <Trash2 className="w-4 h-4" /> Delete Event
                            </button>
                          </div>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border/50 flex items-center justify-between bg-muted/20">
          <p className="text-sm font-medium text-muted-foreground">
            Showing <span className="font-bold text-foreground">1</span> to <span className="font-bold text-foreground">6</span> of <span className="font-bold text-foreground">24</span> events
          </p>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-50 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
