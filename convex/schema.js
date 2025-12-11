// File: convex/schema.js
import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    picture: v.string(),
    uid: v.string(),
    token: v.optional(v.number()),
  }),
  workspace: defineTable({
    messages: v.any(), // JSON OBJECT
    fileData: v.optional(
      v.record(
        v.string(),
        v.union(
          // Legacy: plain string
          v.string(),
          // Legacy: {code: string}
          v.object({ code: v.string() }),
          // New structured: {content: string, locked: boolean?}
          v.object({
            content: v.string(),
            locked: v.optional(v.boolean()),
          }),
          // Folder marker
          v.object({
            type: v.literal('folder'),
          })
        )
      )
    ),
    user: v.id('users'),
  }),
});