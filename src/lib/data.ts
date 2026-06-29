export const EVENTS = [
  {
    id: "1",
    title: "Coldplay: Music of the Spheres World Tour",
    category: "Concerts",
    date: "Aug 12, 2025",
    time: "7:30 PM",
    venue: "Narendra Modi Stadium, Ahmedabad",
    price: 3499,
    status: "filling",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBuaWdodHxlbnwxfHx8fDE3ODI2MjYyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    left: 14,
  },
  {
    id: "2",
    title: "IPL Final 2025: MI vs RCB",
    category: "Sports",
    date: "May 25, 2025",
    time: "8:00 PM",
    venue: "Wankhede Stadium, Mumbai",
    price: 1999,
    status: "available",
    image: "https://images.unsplash.com/photo-1563299796-b729d0af54a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBzdGFkaXVtJTIwY3Jvd2R8ZW58MXx8fHwxNzgyNjI2Mjc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.7,
    left: 342,
  },
  {
    id: "3",
    title: "Zakir Khan: Haq Se Single Live",
    category: "Stand-up",
    date: "Jul 18, 2025",
    time: "6:00 PM",
    venue: "NCPA, Mumbai",
    price: 899,
    status: "available",
    image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFuZCUyMHVwJTIwY29tZWR5JTIwc3RhZ2V8ZW58MXx8fHwxNzgyNjI2Mjc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.8,
    left: 89,
  },
  {
    id: "4",
    title: "Phantom of the Opera — Reimagined",
    category: "Theater",
    date: "Jun 30, 2025",
    time: "5:30 PM",
    venue: "NMACC, Mumbai",
    price: 2299,
    status: "filling",
    image: "https://images.unsplash.com/photo-1503095396549-807759245b35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVhdGVyJTIwc3RhZ2UlMjBwbGF5fGVufDF8fHx8MTc4MjYyNjI3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.6,
    left: 27,
  },
];

export const CATEGORIES = ["All", "Concerts", "Sports", "Stand-up", "Theater"];
export const CONVENIENCE_FEE = 149;

export function formatINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}
