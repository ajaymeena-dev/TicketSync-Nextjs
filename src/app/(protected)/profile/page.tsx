"use client";

import { useState } from "react";
import { EVENTS } from "@/lib/data";
import { Calendar, MapPin, Clock, Ticket, User, Settings, Bell, ChevronRight, Check } from "lucide-react";
import { motion } from "motion/react";
import { useAppContext } from "@/lib/context";

export default function Profile() {
  const { user } = useAppContext();
  const [activeTab, setActiveTab] = useState("active");

  const myTickets = EVENTS.slice(0, 2); // mock data

  return (
    <div className="flex-1 bg-background">
      {/* Header */}
      <div className="sticky top-16 sm:top-20 z-30 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex items-center gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary font-extrabold text-2xl sm:text-3xl border-2 border-primary/20 shadow-lg">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-['Plus_Jakarta_Sans']">
              {user?.name || "User Name"}
            </h1>
            <p className="text-muted-foreground font-medium">{user?.email || "user@example.com"}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex gap-6 overflow-x-auto scrollbar-hide">
          {[
            { id: "active", label: "Active Tickets" },
            { id: "past", label: "Past Bookings" },
            { id: "settings", label: "Settings" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 text-sm sm:text-base font-bold transition-colors relative whitespace-nowrap ${
                activeTab === tab.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
              } font-['Plus_Jakarta_Sans']`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="profile-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {activeTab === "active" && (
          <div className="grid gap-6">
            {myTickets.map((ticket, i) => (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border/50 rounded-[24px] overflow-hidden flex flex-col md:flex-row shadow-lg shadow-primary/5 group hover:border-primary/30 transition-all duration-300"
              >
                {/* Event Image */}
                <div className="md:w-64 h-48 md:h-auto relative shrink-0">
                  <img src={ticket.image} alt={ticket.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 md:hidden">
                    <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full mb-2 inline-block font-['Plus_Jakarta_Sans']">
                      1x Ticket
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-center border-b md:border-b-0 md:border-r border-dashed border-border/50 relative">
                  <div className="absolute -bottom-4 md:-bottom-auto md:-right-4 left-auto md:top-1/2 -translate-y-1/2 w-8 h-8 bg-background rounded-full border-t border-border/50 hidden md:block" style={{ clipPath: 'inset(0 50% 0 0)' }} />
                  <div className="absolute -bottom-4 md:-bottom-auto md:-right-4 left-auto md:top-1/2 -translate-y-1/2 w-8 h-8 bg-background rounded-full border-l border-border/50 md:hidden" style={{ clipPath: 'inset(0 0 50% 0)' }} />
                  
                  <span className="hidden md:inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full mb-3 w-fit font-['Plus_Jakarta_Sans']">
                    1x Ticket
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-foreground mb-4 font-['Plus_Jakarta_Sans'] leading-tight">
                    {ticket.title}
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1"><Calendar className="w-3 h-3"/> Date & Time</p>
                      <p className="font-semibold text-sm">{ticket.date} • {ticket.time}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1"><MapPin className="w-3 h-3"/> Venue</p>
                      <p className="font-semibold text-sm line-clamp-1">{ticket.venue}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1"><Ticket className="w-3 h-3"/> Seat Info</p>
                      <p className="font-bold text-primary font-['JetBrains_Mono'] bg-primary/5 px-3 py-1.5 rounded-lg w-fit">General Admission • Free Seating</p>
                    </div>
                  </div>
                </div>

                {/* QR Code Section */}
                <div className="p-6 md:w-56 flex flex-col items-center justify-center bg-muted/20 shrink-0">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Scan at Gate</p>
                  <div className="bg-white p-2 rounded-xl border border-border/50 shadow-sm mb-3">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=TM-${ticket.id}-89432`} alt="QR" className="w-24 h-24 sm:w-32 sm:h-32" />
                  </div>
                  <p className="font-extrabold text-sm text-foreground font-['JetBrains_Mono']">#TM-89432</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "past" && (
          <div className="text-center py-20 bg-card rounded-[24px] border border-border/50 border-dashed">
            <Calendar className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
            <p className="text-lg font-medium text-muted-foreground">No past bookings found.</p>
          </div>
        )}

        {activeTab === "settings" && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl bg-card border border-border/50 rounded-[24px] shadow-sm overflow-hidden"
          >
            <div className="p-6 sm:p-8 border-b border-border/50">
              <h3 className="text-xl font-extrabold text-foreground font-['Plus_Jakarta_Sans'] mb-1">Profile Details</h3>
              <p className="text-sm text-muted-foreground font-medium">Update your personal information.</p>
            </div>
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">Full Name</label>
                  <input type="text" defaultValue={user?.name || "User Name"} className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">Email</label>
                  <input type="email" defaultValue={user?.email || "user@example.com"} className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Phone Number</label>
                <input type="tel" placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>

            <div className="p-6 sm:p-8 border-t border-border/50 bg-muted/20">
              <h3 className="text-xl font-extrabold text-foreground font-['Plus_Jakarta_Sans'] mb-6">Notification Preferences</h3>
              <div className="space-y-6">
                {[
                  { id: "email", title: "Email Notifications", desc: "Receive order confirmations and updates via email." },
                  { id: "sms", title: "SMS Alerts", desc: "Get important ticket alerts on your phone." },
                  { id: "marketing", title: "Marketing & Promos", desc: "Hear about new events and exclusive pre-sales." },
                ].map((item, i) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground font-medium">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input type="checkbox" className="sr-only peer" defaultChecked={i !== 2} />
                      <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary transition-colors border border-border/50"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-6 sm:p-8 border-t border-border/50 bg-card">
              <button className="px-6 py-3 rounded-xl bg-primary text-white font-bold hover:opacity-90 active:scale-95 transition-all shadow-md shadow-primary/20 font-['Plus_Jakarta_Sans']">
                Save Changes
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
