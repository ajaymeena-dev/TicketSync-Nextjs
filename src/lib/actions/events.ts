"use server";
import { db } from "../db";
import { event } from "../db/schema";
import { eq } from "drizzle-orm";

export const fetchAllEvents = async () => {
  try {
    const allEvents = await db.select().from(event);
    return { success: true, data: allEvents };
  } catch (error) {
    console.error("Failed to fetch:", error);
    return { success: false, error: "Failed to fetch events" };
  }
};
