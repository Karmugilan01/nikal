import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { add } from "date-fns";
import { register } from "next/dist/next-devtools/userspace/pages/pages-dev-overlay-setup";

export default defineSchema({
    //user table
    users:defineTable({
        name: v.string(),
        tokenIdentifier: v.string(), // clerk user id for authentication
        email: v.string(),
        imageUrl: v.optional(v.string()),

        //Onboarding
        hasCompletedOnboarding: v.boolean(),

        //Locations
        location: v.optional(v.object({
            city: v.string(),
            state: v.number(),
            country: v.number(),
        })),

        interests : v.optional(v.array(v.string())), // min 3 categories of interest

        //Organizer tracking (User Subscriptions)
        freeEventsCreated: v.number(),

        //Timestamps
        createdAt: v.number(),
        updatedAt: v.number(),


    }).index("by_token", ["tokenIdentifier"]),

    events: defineTable({
        title: v.string(),
        description: v.string(),
        slug: v.string(),

        //organizer
        organizerId: v.id("users"), // user id of the organizer
        organizerName: v.string(), // name of the organizer

        category: v.string(), // category of the event
        tags: v.array(v.string()), // tags for the event

        startDate: v.number(), // start date of the event
        endDate: v.number(), // end date of the event
        timezone: v.string(), // timezone of the event

        location: v.union(v.literal("physical"), v.literal("online")),
        venue: v.optional(v.string()), // venue of the event if physical
        address: v.optional(v.string()), // address of the event if physical
        city: v.string(), // city of the event
        state: v.optional(v.string()), 

        capacity: v.number(),
        ticketType: v.union(v.literal("free"), v.literal("paid")),
        ticketPrice: v.optional(v.number()), // paid at event offline
        registrationCount: v.number(),

        coverImage: v.optional(v.string()),
        themeColor: v.optional(v.string()),

        createdAt: v.number(),
        updatedAt: v.number(),
    }).index("by_organizer", ["organizerId"])
      .index("by_category", ["category"])
      .index("by_start_date", ["startDate"])
      .index("by_slug", ["slug"])
      .index("search_title", { searchField : "title"}),   
    

    registrations: defineTable({
        eventId: v.id("events"),
        userId: v.id("users"),

        // Attendee Info
        attendeeName: v.string(),
        attendeeEmail: v.string(),

        //QR Code for entry
        qrCode: v.string(), // Unique 

        //Check-in status
        checkedIn: v.boolean(),
        checkedInAt: v.optional(v.number()),

        //Status
        status: v.union(v.literal("confirmed"), v.literal("cancelled")),

        registeredAt: v.number()
    }).index("by_user", ["userId"])
      .index("by_event", ["eventId"])
      .index("by_event_user", ["eventId", "userId"])
      .index("by_qr_Code", ["qrCode"]),
});