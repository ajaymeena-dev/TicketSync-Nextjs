"use client";

import Link from "next/link";
import { ChevronLeft, UploadCloud, Image as ImageIcon } from "lucide-react";
import { CATEGORIES } from "@/lib/data";

export default function EventNew() {
  return (
    <div className="flex-1 overflow-y-auto bg-muted/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 pb-32">
        <Link href="/admin/events" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-6 w-fit bg-card border border-border/50 px-4 py-2 rounded-full shadow-sm">
          <ChevronLeft className="w-4 h-4" />
          Back to Events
        </Link>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-['Plus_Jakarta_Sans'] mb-8">
          Create New Event
        </h1>

        <div className="space-y-6">
          {/* Basic Info */}
          <div className="bg-card border border-border/50 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg font-extrabold text-foreground font-['Plus_Jakarta_Sans'] mb-6">Basic Information</h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Event Name</label>
                <input type="text" placeholder="e.g. Coldplay Music of the Spheres" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-base" />
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Category</label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-base appearance-none">
                  <option value="" disabled selected>Select a category</option>
                  {CATEGORIES.filter(c => c !== "All").map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Description</label>
                <textarea rows={4} placeholder="Describe what makes this event special..." className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-base resize-none"></textarea>
              </div>
            </div>
          </div>

          {/* Date & Location */}
          <div className="bg-card border border-border/50 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg font-extrabold text-foreground font-['Plus_Jakarta_Sans'] mb-6">Date & Location</h2>
            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Date</label>
                <input type="date" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Time</label>
                <input type="time" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-foreground mb-2">Venue</label>
              <input type="text" placeholder="e.g. Wankhede Stadium, Mumbai" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
            </div>
          </div>

          {/* Ticketing Details */}
          <div className="bg-card border border-border/50 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg font-extrabold text-foreground font-['Plus_Jakarta_Sans'] mb-6">Ticketing Details</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Price per Ticket (₹)</label>
                <input type="number" placeholder="0" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-['JetBrains_Mono'] font-bold outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Total Capacity</label>
                <input type="number" placeholder="1000" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-['JetBrains_Mono'] font-bold outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>
          </div>

          {/* Media Upload */}
          <div className="bg-card border border-border/50 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg font-extrabold text-foreground font-['Plus_Jakarta_Sans'] mb-6">Media Banner</h2>
            <div className="w-full h-48 sm:h-64 border-2 border-dashed border-border hover:border-primary/50 bg-muted/30 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors group">
              <div className="w-16 h-16 rounded-full bg-card shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud className="w-8 h-8 text-primary" />
              </div>
              <p className="font-bold text-foreground mb-1">Click to upload or drag and drop</p>
              <p className="text-sm text-muted-foreground">SVG, PNG, JPG or GIF (max. 5MB)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-xl border-t border-border/50 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.05)] md:left-64">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-end gap-4">
          <button className="px-6 py-3 rounded-xl font-bold text-foreground bg-muted hover:bg-muted/80 transition-colors">
            Save as Draft
          </button>
          <button className="px-8 py-3 rounded-xl bg-primary text-white font-bold hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20 font-['Plus_Jakarta_Sans']">
            Publish Event
          </button>
        </div>
      </div>
    </div>
  );
}
