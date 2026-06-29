"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, MapPin, Search, Star, TrendingUp, Zap } from "lucide-react";
import { EVENTS, CATEGORIES, formatINR } from "@/lib/data";
import { motion } from "motion/react";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = EVENTS.filter((e) => {
    const matchCat = activeCategory === "All" || e.category === activeCategory;
    const matchQ = e.title.toLowerCase().includes(query.toLowerCase()) || e.venue.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="flex-1 flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-20 px-4">
        <div
          className="absolute inset-0 opacity-[0.15] dark:opacity-[0.25] pointer-events-none"
          style={{
            background: "radial-gradient(circle at 50% 0%, var(--color-primary) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto text-center z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-8 backdrop-blur-sm"
          >
            <Zap className="w-4 h-4 fill-primary" />
            Live availability for 10,000+ events
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.1] mb-6 font-['Plus_Jakarta_Sans'] tracking-tight"
          >
            Book The Hottest <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">
              Events
            </span>{" "}
            in Town
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg sm:text-xl mb-10 max-w-2xl mx-auto font-medium"
          >
            Concerts, sports, comedy, theater — instant booking with zero hassle. Get your tickets before they sell out.
          </motion.p>

          {/* Search bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative max-w-2xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-card/80 backdrop-blur-md border border-border/50 rounded-[28px] sm:rounded-full p-2 sm:px-5 sm:py-3.5 shadow-2xl shadow-primary/5 focus-within:border-primary/50 focus-within:shadow-primary/20 focus-within:bg-card transition-all duration-300">
              <div className="flex items-center gap-2 sm:gap-3 flex-1 px-3 py-2 sm:p-0">
                <Search className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  placeholder="Search events, artists, venues..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent min-w-0 outline-none text-foreground placeholder:text-muted-foreground text-base sm:text-lg"
                />
              </div>
              <button className="px-6 py-3 sm:py-2.5 rounded-[20px] sm:rounded-full bg-primary text-white text-base font-bold hover:shadow-lg hover:shadow-primary/30 transition-all font-['Plus_Jakarta_Sans'] active:scale-95 w-full sm:w-auto">
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-12 w-full">
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`snap-start flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105"
                  : "bg-card border border-border/50 text-muted-foreground hover:text-foreground hover:border-border hover:bg-muted/50"
              } font-['Plus_Jakarta_Sans']`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Trending Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 w-full">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-extrabold text-2xl sm:text-3xl text-foreground font-['Plus_Jakarta_Sans'] tracking-tight">
            Trending Events
          </h2>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm font-bold text-muted-foreground bg-muted px-3 py-1 rounded-full">{filtered.length}</span>
          </div>
        </div>
        
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground bg-card rounded-3xl border border-border/50">
            <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-lg font-medium">No events match your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/event/${event.id}`} className="block h-full">
                  <div className="group h-full bg-card border border-border/50 rounded-[24px] overflow-hidden hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/20 transition-all duration-500 flex flex-col">
                    <div className="relative aspect-[4/3] sm:aspect-video overflow-hidden bg-muted p-2">
                      <div className="w-full h-full rounded-[16px] overflow-hidden relative">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full text-xs font-bold text-white backdrop-blur-md bg-white/20 border border-white/20 shadow-sm font-['Plus_Jakarta_Sans']">
                          {event.category}
                        </span>
                        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full backdrop-blur-md bg-black/40 border border-white/10">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span className="text-xs font-bold text-white font-['JetBrains_Mono']">{event.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-extrabold text-lg text-foreground line-clamp-2 mb-4 leading-tight font-['Plus_Jakarta_Sans'] group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>
                      <div className="space-y-2.5 mb-6 flex-1">
                        <div className="flex items-center gap-2.5 text-sm text-muted-foreground font-medium">
                          <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center shrink-0">
                            <Calendar className="w-3.5 h-3.5 text-foreground" />
                          </div>
                          <span className="truncate">{event.date} • {event.time}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-sm text-muted-foreground font-medium">
                          <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center shrink-0">
                            <MapPin className="w-3.5 h-3.5 text-foreground" />
                          </div>
                          <span className="truncate">{event.venue}</span>
                        </div>
                      </div>
                      <div className="flex items-end justify-between pt-4 border-t border-border/50">
                        <div>
                          <p className="text-xs font-bold text-muted-foreground mb-1 uppercase tracking-wider">From</p>
                          <p className="font-bold text-xl text-foreground font-['JetBrains_Mono']">
                            {formatINR(event.price)}
                          </p>
                        </div>
                        {event.status === "filling" ? (
                          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20">
                            <span className="relative flex h-2.5 w-2.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                            </span>
                            <span className="text-xs font-bold text-rose-600 dark:text-rose-400 font-['Plus_Jakarta_Sans']">Filling Fast</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-['Plus_Jakarta_Sans']">Available</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
