"use server";
import { db } from "../db";
import { event } from "../db/schema";
import { EVENTS } from "../data";
export async function seedEvents() {
  try {
    const newEvents = EVENTS.map((curElm) => ({
      id: curElm.id,
      title: curElm.title,
      date: curElm.date,
      time: curElm.time,
      venue: curElm.venue,
      price: curElm.price,
      category: curElm.category,
      image: curElm.image,
      rating: curElm.rating.toString(),
      totalSeats: 600,
      availableSeats: curElm.left,
      status: curElm.status === "filling" ? "filling" : "available",
    }));

    await db.insert(event).values(newEvents);
    return { success: true, message: "Database seeded successfully!" };
  } catch (error) {
    console.error("Seed error:", error);
    return { success: false, error: "Failed to seed database" };
  }
}
