"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { EVENTS, formatINR } from "@/lib/data";
import { Calendar, Clock, MapPin, ChevronLeft, Ticket } from "lucide-react";
import { motion } from "motion/react";
import { useAppContext } from "@/lib/context";

export default function EventDetails() {
  const { id } = useParams();
  const router = useRouter();
  const { openAuth, user } = useAppContext();
  const event = EVENTS.find((e) => e.id === id);

  if (!event) return <div className="p-10 text-center font-bold">Event not found</div>;

  const handleBook = () => {
    if (!user) {
      openAuth();
    } else {
      router.push(`/checkout/${event.id}`);
    }
  };

  return (
    <div className="flex-1 bg-background pb-32 sm:pb-40 relative">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 relative z-10">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors bg-card border border-border/50 px-4 py-2 rounded-full shadow-sm hover:shadow-md">
          <ChevronLeft className="w-4 h-4" />
          Back to Events
        </Link>
      </div>

      {/* Hero Image */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-[32px] overflow-hidden aspect-square sm:aspect-[21/9] bg-muted shadow-2xl shadow-primary/10 border border-border/50"
        >
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
          
          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10">
            <span className="inline-flex px-4 py-2 rounded-full text-sm font-bold text-white mb-4 backdrop-blur-md bg-white/20 border border-white/30 shadow-lg font-['Plus_Jakarta_Sans']">
              {event.category}
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight font-['Plus_Jakarta_Sans'] tracking-tight max-w-4xl drop-shadow-lg">
              {event.title}
            </h1>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-3 gap-8">
        {/* Left: Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Date/Time/Venue Container */}
          <div className="bg-card border border-border/50 rounded-[24px] p-6 sm:p-8 shadow-sm">
            <h3 className="font-extrabold text-xl text-foreground mb-6 font-['Plus_Jakarta_Sans']">
              Event Details
            </h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { icon: Calendar, label: "Date", val: event.date },
                { icon: Clock, label: "Time", val: event.time },
                { icon: MapPin, label: "Venue", val: event.venue },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex flex-col sm:items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center">
                    <Icon className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
                    <p className="font-semibold text-foreground text-base sm:text-lg">{val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* About */}
          <div className="bg-card border border-border/50 rounded-[24px] p-6 sm:p-8 shadow-sm">
            <h3 className="font-extrabold text-xl text-foreground mb-4 font-['Plus_Jakarta_Sans']">About the Event</h3>
            <p className="text-base text-muted-foreground leading-relaxed font-medium">
              Experience an unforgettable night of world-class entertainment. This critically acclaimed event brings together top talent in an electric atmosphere. Whether you are a long-time fan or a first-timer, this is an evening you will never forget. Premium sound, spectacular staging, and an audience that&apos;s ready to make memories.
            </p>
          </div>
        </div>

        {/* Right: Availability Box */}
        <div className="space-y-6">
          {/* Live Redis Feature Box */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-950/40 dark:to-rose-900/20 border-2 border-rose-200 dark:border-rose-800 rounded-[24px] p-6 sm:p-8 overflow-hidden shadow-xl shadow-rose-500/10"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-rose-500/10 blur-3xl rounded-full" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4 bg-white/50 dark:bg-black/20 w-fit px-3 py-1.5 rounded-full border border-rose-200/50 dark:border-rose-700/50">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                </span>
                <span className="text-sm font-extrabold text-rose-600 dark:text-rose-400 uppercase tracking-widest font-['Plus_Jakarta_Sans']">Live Availability</span>
              </div>
              <p className="text-base font-bold text-rose-700/80 dark:text-rose-300/80 mb-2 font-['Plus_Jakarta_Sans']">Hurry! Tickets are going fast.</p>
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-6xl sm:text-7xl font-extrabold text-rose-600 dark:text-rose-400 leading-none font-['JetBrains_Mono'] tracking-tighter">
                  {event.left}
                </span>
                <span className="text-xl font-bold text-rose-500 dark:text-rose-400">tickets left</span>
              </div>
              <div className="h-2 bg-rose-200 dark:bg-rose-900/50 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, 100 - (event.left / 600) * 100)}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-rose-500 rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-2xl border-t border-border/50 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4">
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-0.5">Price per ticket</p>
            <p className="text-2xl font-extrabold text-foreground font-['JetBrains_Mono']">{formatINR(event.price)}</p>
          </div>
          <button
            onClick={handleBook}
            className="flex-1 sm:flex-none sm:min-w-[300px] flex items-center justify-center gap-2 py-4 px-8 rounded-2xl bg-primary text-white font-extrabold text-lg sm:text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/30 font-['Plus_Jakarta_Sans']"
          >
            <Ticket className="w-5 h-5 sm:w-6 sm:h-6" />
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
