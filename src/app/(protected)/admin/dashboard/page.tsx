"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, Ticket, CalendarDays, Activity, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { EVENTS, formatINR } from "@/lib/data";

const data = [
  { name: '1', total: 12000 },
  { name: '5', total: 25000 },
  { name: '10', total: 18000 },
  { name: '15', total: 35000 },
  { name: '20', total: 28000 },
  { name: '25', total: 45000 },
  { name: '30', total: 52000 },
];

const RECENT_BOOKINGS = [
  { id: 1, user: "Sarah Jenkins", avatar: "S", ticket: "Coldplay: Music of the Spheres", time: "2 mins ago", amount: 3499 },
  { id: 2, user: "Raj Patel", avatar: "R", ticket: "IPL Final 2025: MI vs RCB", time: "5 mins ago", amount: 1999 },
  { id: 3, user: "Emily Chen", avatar: "E", ticket: "Phantom of the Opera", time: "12 mins ago", amount: 2299 },
  { id: 4, user: "Michael Ross", avatar: "M", ticket: "Zakir Khan: Haq Se Single", time: "18 mins ago", amount: 899 },
  { id: 5, user: "Aisha Gupta", avatar: "A", ticket: "AR Rahman Tour", time: "24 mins ago", amount: 2799 },
];

export default function Dashboard() {
  return (
    <div className="flex-1 flex flex-col p-4 sm:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-['Plus_Jakarta_Sans']">
            Dashboard
          </h1>
        </div>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: "Total Revenue", val: "₹1,24,500", icon: DollarSign, trend: "+12.5%", color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
          { title: "Tickets Sold", val: "1,204", icon: Ticket, trend: "+8.2%", color: "text-primary", bg: "bg-primary/10", mono: true },
          { title: "Active Events", val: "24", icon: CalendarDays, trend: "+2 this week", color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-500/10" },
          { title: "Live Traffic", val: "892", icon: Activity, trend: "42 checking out", color: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-500/10", pulse: true },
        ].map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card border border-border/50 rounded-2xl p-6 shadow-sm flex flex-col"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.bg}`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              {card.pulse && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">Live</span>
                </div>
              )}
            </div>
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">{card.title}</p>
            <h3 className={`text-2xl font-extrabold text-foreground ${card.mono ? "font-['JetBrains_Mono']" : "font-['Plus_Jakarta_Sans']"}`}>
              {card.val}
            </h3>
            <p className={`text-xs font-bold mt-2 ${card.color}`}>{card.trend}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Chart Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-card border border-border/50 rounded-2xl p-6 shadow-sm flex flex-col"
        >
          <div className="mb-6">
            <h3 className="text-lg font-extrabold text-foreground font-['Plus_Jakarta_Sans']">Revenue Overview</h3>
            <p className="text-sm text-muted-foreground font-medium">Last 30 days performance</p>
          </div>
          <div className="flex-1 min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)', fontFamily: 'JetBrains Mono' }} tickFormatter={(value) => `₹${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px', fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}
                  itemStyle={{ color: 'var(--color-primary)', fontFamily: 'JetBrains Mono' }}
                  formatter={(value: any) => [`₹${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="total" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Bookings Feed */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card border border-border/50 rounded-2xl shadow-sm flex flex-col overflow-hidden"
        >
          <div className="p-6 border-b border-border/50 bg-muted/20">
            <h3 className="text-lg font-extrabold text-foreground font-['Plus_Jakarta_Sans']">Recent Bookings</h3>
            <p className="text-sm text-muted-foreground font-medium">Real-time ticket sales</p>
          </div>
          <div className="p-0 flex-1 overflow-y-auto">
            {RECENT_BOOKINGS.map((booking, i) => (
              <div key={booking.id} className={`p-4 flex items-start gap-4 ${i !== RECENT_BOOKINGS.length - 1 ? 'border-b border-border/50' : ''} hover:bg-muted/30 transition-colors`}>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0 shadow-inner">
                  {booking.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground truncate">{booking.user}</p>
                  <p className="text-xs text-muted-foreground truncate mb-1">{booking.ticket}</p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">{booking.time}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="inline-flex px-2 py-1 rounded bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold font-['JetBrains_Mono']">
                    +{formatINR(booking.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-border/50">
            <button className="w-full py-2 text-sm font-bold text-primary hover:bg-primary/5 rounded-lg transition-colors">
              View All Transactions
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
