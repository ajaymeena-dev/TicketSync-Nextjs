"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { EVENTS, CONVENIENCE_FEE, formatINR } from "@/lib/data";
import { Clock, Shield, CreditCard, Landmark, QrCode, ScanLine, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

function useCountdown(initial: number) {
  const [seconds, setSeconds] = useState(initial);
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [seconds]);
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return { display: `${m}:${s}`, urgent: seconds < 60, seconds };
}

export default function Checkout() {
  const { id } = useParams();
  const router = useRouter();
  const event = EVENTS.find((e) => e.id === id);
  const { display, urgent, seconds } = useCountdown(300); // 5 minutes
  const [paymentTab, setPaymentTab] = useState<"upi" | "card" | "netbanking">("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  if (!event) return null;

  const totalAmount = event.price + CONVENIENCE_FEE;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      router.push(`/success?eventId=${event.id}`);
    }, 2000);
  };

  if (seconds === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <Clock className="w-16 h-16 text-rose-500 mb-4" />
        <h2 className="text-2xl font-extrabold mb-2 font-['Plus_Jakarta_Sans']">Time Expired</h2>
        <p className="text-muted-foreground mb-6">Your session has timed out. Please try booking again.</p>
        <button onClick={() => router.back()} className="px-6 py-3 bg-primary text-white rounded-xl font-bold">Go Back</button>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-muted/30 pb-20">
      {/* Urgency Banner */}
      <div className={`w-full ${urgent ? 'bg-rose-500 text-white' : 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border-b border-rose-200 dark:border-rose-900'} py-3 px-4 flex items-center justify-center gap-3 transition-colors duration-500 shadow-sm z-10 relative`}>
        <Clock className="w-5 h-5 shrink-0" />
        <span className="text-sm font-bold font-['Plus_Jakarta_Sans']">
          Ticket locked! Complete payment within the timer.
        </span>
        <span className={`text-lg font-extrabold font-['JetBrains_Mono'] ${urgent ? 'animate-pulse' : ''}`}>
          {display}
        </span>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-8 w-fit bg-card border border-border/50 px-4 py-2 rounded-full">
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-card border border-border/50 rounded-[24px] overflow-hidden shadow-md">
              <div className="p-4 bg-muted/50 border-b border-border/50">
                <h3 className="font-extrabold text-lg font-['Plus_Jakarta_Sans']">Order Summary</h3>
              </div>
              <div className="p-5">
                <div className="flex gap-4 mb-6">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-border/50">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-base line-clamp-2 leading-tight font-['Plus_Jakarta_Sans']">{event.title}</h4>
                    <p className="text-sm font-medium text-muted-foreground mt-1">{event.date}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6 font-medium text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">1x Ticket</span>
                    <span className="font-['JetBrains_Mono']">{formatINR(event.price)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Convenience Fee</span>
                    <span className="font-['JetBrains_Mono']">{formatINR(CONVENIENCE_FEE)}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-dashed border-border flex justify-between items-center">
                  <span className="font-extrabold text-lg text-foreground font-['Plus_Jakarta_Sans']">Total Amount</span>
                  <span className="font-extrabold text-2xl text-primary font-['JetBrains_Mono']">{formatINR(totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Gateway Container (Razorpay Style) */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border/50 rounded-[24px] shadow-xl overflow-hidden flex flex-col md:flex-row h-full min-h-[500px]">
              
              {/* Left Sidebar Tabs */}
              <div className="md:w-64 bg-muted/30 border-r border-border/50 flex flex-col p-2">
                <div className="p-4 pb-2">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Payment Methods</p>
                </div>
                <div className="space-y-1 p-2 flex-1">
                  {[
                    { id: "upi", label: "UPI / QR", icon: QrCode },
                    { id: "card", label: "Card", icon: CreditCard },
                    { id: "netbanking", label: "Netbanking", icon: Landmark },
                  ].map((t) => {
                    const active = paymentTab === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setPaymentTab(t.id as any)}
                        className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl text-left font-bold transition-all ${
                          active 
                            ? "bg-card text-primary shadow-sm border border-border/50" 
                            : "text-muted-foreground hover:bg-card/50 hover:text-foreground"
                        } font-['Plus_Jakarta_Sans']`}
                      >
                        <t.icon className={`w-5 h-5 ${active ? "text-primary" : ""}`} />
                        {t.label}
                      </button>
                    );
                  })}
                </div>
                <div className="p-4 mt-auto">
                  <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground justify-center">
                    <Shield className="w-4 h-4 text-emerald-500" />
                    100% Secure Payment
                  </div>
                </div>
              </div>

              {/* Right Content Area */}
              <div className="flex-1 flex flex-col bg-card relative">
                {isProcessing && (
                  <div className="absolute inset-0 bg-card/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
                    <p className="font-bold text-lg font-['Plus_Jakarta_Sans']">Processing Payment...</p>
                    <p className="text-muted-foreground text-sm">Please do not close this window</p>
                  </div>
                )}
                
                <div className="flex-1 p-8 flex flex-col items-center justify-center">
                  {paymentTab === "upi" && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-sm flex flex-col items-center">
                      <h4 className="font-extrabold text-xl mb-6 text-center font-['Plus_Jakarta_Sans']">Scan to Pay</h4>
                      <div className="relative p-2 bg-white rounded-2xl border-4 border-blue-100 shadow-xl mb-8 group overflow-hidden">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=ticketmasterpro" alt="QR Code" className="w-48 h-48 opacity-90" />
                        
                        {/* Scanning animation line */}
                        <motion.div 
                          animate={{ y: [0, 192, 0] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                          className="absolute left-0 right-0 h-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] z-10"
                        />
                        <div className="absolute inset-0 border-4 border-blue-500/20 rounded-xl" />
                      </div>
                      
                      <div className="w-full relative flex items-center justify-center mb-6">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border/50"></div></div>
                        <div className="relative px-4 bg-card text-xs font-bold text-muted-foreground">OR</div>
                      </div>

                      <div className="w-full">
                        <label className="block text-sm font-bold text-foreground mb-2">Enter UPI ID</label>
                        <div className="flex gap-2">
                          <input type="text" placeholder="username@upi" className="flex-1 px-4 py-3 rounded-xl border border-border bg-input-background text-foreground font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {paymentTab === "card" && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-sm">
                      <h4 className="font-extrabold text-xl mb-6 font-['Plus_Jakarta_Sans']">Credit / Debit Card</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-bold mb-2">Card Number</label>
                          <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-['JetBrains_Mono'] outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-bold mb-2">Expiry</label>
                            <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-['JetBrains_Mono'] outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                          </div>
                          <div>
                            <label className="block text-sm font-bold mb-2">CVV</label>
                            <input type="password" placeholder="•••" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background font-['JetBrains_Mono'] outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2">Name on Card</label>
                          <input type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-border bg-input-background outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {paymentTab === "netbanking" && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-sm text-center text-muted-foreground">
                      <Landmark className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="font-bold">Select your bank from the list to proceed with netbanking.</p>
                      {/* placeholder */}
                      <select className="mt-6 w-full px-4 py-3 rounded-xl border border-border bg-input-background font-bold outline-none focus:border-primary">
                        <option>HDFC Bank</option>
                        <option>SBI</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                      </select>
                    </motion.div>
                  )}
                </div>

                <div className="p-6 bg-muted/20 border-t border-border/50">
                  <button 
                    onClick={handlePay}
                    disabled={isProcessing}
                    className="w-full py-4 rounded-xl bg-[#0f172a] dark:bg-primary text-white font-extrabold text-lg flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all shadow-xl font-['Plus_Jakarta_Sans']"
                  >
                    <Shield className="w-5 h-5 text-emerald-400" />
                    Pay Securely {formatINR(totalAmount)}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
