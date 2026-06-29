"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Download, Home, MapPin, Calendar, Clock, Ticket } from "lucide-react";
import { EVENTS } from "@/lib/data";
import { motion } from "motion/react";
import confetti from "canvas-confetti";

function SuccessContent() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("eventId");
  const event = EVENTS.find((e) => e.id === eventId);

  useEffect(() => {
    // Fire confetti on load
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#4f46e5', '#10b981', '#f59e0b']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#4f46e5', '#10b981', '#f59e0b']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  if (!event) return null;

  return (
    <div className="flex-1 bg-background flex flex-col items-center py-12 px-4">
      {/* Success Header */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 20 }}
        className="flex flex-col items-center text-center mb-10"
      >
        <div className="w-24 h-24 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20">
          <CheckCircle className="w-12 h-12 text-emerald-500" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3 font-['Plus_Jakarta_Sans']">
          Payment Successful!
        </h1>
        <p className="text-lg text-muted-foreground font-medium">
          Your ticket is confirmed. See you there!
        </p>
      </motion.div>

      {/* Digital Ticket UI */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-md"
      >
        <div className="relative bg-card rounded-[32px] overflow-hidden shadow-2xl border border-border/50">
          {/* Top image */}
          <div className="relative h-48 w-full">
            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full mb-2 inline-block font-['Plus_Jakarta_Sans']">
                1x {event.category}
              </span>
              <h2 className="text-xl font-extrabold text-white leading-tight font-['Plus_Jakarta_Sans'] line-clamp-2">
                {event.title}
              </h2>
            </div>
          </div>

          {/* Body */}
          <div className="px-6 py-8">
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1"><Calendar className="w-3 h-3"/> Date</p>
                <p className="font-bold text-foreground text-sm">{event.date}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1"><Clock className="w-3 h-3"/> Time</p>
                <p className="font-bold text-foreground text-sm">{event.time}</p>
              </div>
              <div className="col-span-2 space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1"><MapPin className="w-3 h-3"/> Venue</p>
                <p className="font-bold text-foreground text-sm">{event.venue}</p>
              </div>
              <div className="col-span-2 space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1"><Ticket className="w-3 h-3"/> Seats</p>
                <p className="font-bold text-primary text-lg font-['JetBrains_Mono']">VIP • Row B • Seat 14</p>
              </div>
            </div>
          </div>

          {/* Dashed cutout divider */}
          <div className="relative h-8 flex items-center justify-between w-full overflow-hidden">
            <div className="absolute left-0 w-8 h-8 -translate-x-1/2 bg-background rounded-full border-r border-border/50 z-10" />
            <div className="w-full border-t-[3px] border-dashed border-border mx-6" />
            <div className="absolute right-0 w-8 h-8 translate-x-1/2 bg-background rounded-full border-l border-border/50 z-10" />
          </div>

          {/* Bottom QR Section */}
          <div className="px-6 py-6 bg-muted/30 flex items-center justify-between">
            <div className="bg-white p-2 rounded-xl border border-border/50 shadow-sm">
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=TM-${event.id}-89432`} alt="Ticket QR" className="w-20 h-20" />
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Order ID</p>
              <p className="font-extrabold text-xl text-foreground font-['JetBrains_Mono']">#TM-89432</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-border/50 bg-card text-foreground font-bold hover:bg-muted transition-colors font-['Plus_Jakarta_Sans']">
            <Download className="w-5 h-5" />
            Download PDF
          </button>
          <Link href="/" className="flex items-center justify-center gap-2 py-4 rounded-xl bg-primary text-white font-bold hover:opacity-90 transition-colors shadow-lg shadow-primary/20 font-['Plus_Jakarta_Sans']">
            <Home className="w-5 h-5" />
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function Success() {
  return (
    <Suspense fallback={<div className="flex-1 bg-background" />}>
      <SuccessContent />
    </Suspense>
  );
}
