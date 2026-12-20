import { z } from "zod";
import { MAX_FIELD_LENGTHS } from "@/lib/sanitize";

/**
 * Server-side schema for the contact form (Zod).
 *
 * This is the authoritative validation: the Server Action parses every
 * submission against it before anything is sanitized or emailed. The client
 * mirrors these rules for instant feedback, but the client is never trusted.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(MAX_FIELD_LENGTHS.name, `Max ${MAX_FIELD_LENGTHS.name} characters`),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .max(MAX_FIELD_LENGTHS.email, `Max ${MAX_FIELD_LENGTHS.email} characters`)
    .refine(
      (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      "Please enter a valid email address"
    ),
  subject: z
    .string()
    .trim()
    .max(MAX_FIELD_LENGTHS.subject, `Max ${MAX_FIELD_LENGTHS.subject} characters`)
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(MAX_FIELD_LENGTHS.message, `Max ${MAX_FIELD_LENGTHS.message} characters`),
});

export type ContactInput = z.output<typeof contactSchema>;
