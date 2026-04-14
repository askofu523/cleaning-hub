import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().min(2, "Name is required").max(100, "Name is too long"),
  phone: z
    .string()
    .min(7, "Phone number is required")
    .max(20, "Phone number is too long"),
  email: z.string().email("Enter a valid email address"),
  serviceType: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Please provide a few more details").max(1000)
});

export const quoteStatusSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "BOOKED", "COMPLETED", "ARCHIVED"])
});

export type QuoteInput = z.infer<typeof quoteSchema>;
