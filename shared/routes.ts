import { z } from "zod";
import { contactMessages, insertContactMessageSchema } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  contact: {
    create: {
      method: "POST" as const,
      path: "/api/contact" as const,
      input: insertContactMessageSchema,
      responses: {
        201: z.custom<typeof contactMessages.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
};

export function buildUrl(
  path: string,
  params?: Record<string, string | number>,
): string {
  let url = path;
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url = url.replace(`:${key}`, String(value));
    }
  }
  return url;
}

export type CreateContactMessageInput = z.infer<typeof api.contact.create.input>;
export type CreateContactMessageResponse = z.infer<
  typeof api.contact.create.responses[201]
>;
export type ValidationError = z.infer<typeof errorSchemas.validation>;
