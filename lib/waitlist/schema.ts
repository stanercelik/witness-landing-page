import { z } from "zod";

export const waitlistSchema = z.object({
  email: z.string().trim().email("Enter a valid email."),
  firstName: z.string().trim().max(80).optional().or(z.literal("")),
  source: z.string().trim().max(120).optional().or(z.literal("")),
  locale: z.literal("en"),
});

export const honeypotSchema = z.object({
  website: z.string().max(0).optional().or(z.literal("")),
});
