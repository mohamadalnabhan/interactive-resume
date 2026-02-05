import { z } from "zod";
import {
  insertResumeMessageSchema,
  type ResumeMessageResponse,
} from "./schema";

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
  resume: {
    contact: {
      method: "POST" as const,
      path: "/api/resume/contact",
      input: insertResumeMessageSchema.extend({
        email: z.string().email(),
        name: z.string().min(1),
        message: z.string().min(1),
        company: z.string().optional(),
      }),
      responses: {
        201: z.custom<ResumeMessageResponse>(),
        400: errorSchemas.validation,
      },
    },
  },
};

export function buildUrl(
  path: string,
  params?: Record<string, string | number>
): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ContactInput = z.infer<typeof api.resume.contact.input>;
export type ContactResponse = z.infer<typeof api.resume.contact.responses[201]>;
export type ValidationError = z.infer<typeof errorSchemas.validation>;