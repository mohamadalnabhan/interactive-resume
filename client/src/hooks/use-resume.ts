import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type ContactInput } from "@shared/routes";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useContactResume() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: ContactInput) => {
      const validated = parseWithLogging(api.resume.contact.input, input, "resume.contact input");

      const res = await fetch(api.resume.contact.path, {
        method: api.resume.contact.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const err = parseWithLogging(
            api.resume.contact.responses[400],
            await res.json(),
            "resume.contact 400",
          );
          throw new Error(err.field ? `${err.field}: ${err.message}` : err.message);
        }
        const text = (await res.text()) || res.statusText;
        throw new Error(`${res.status}: ${text}`);
      }

      return parseWithLogging(
        api.resume.contact.responses[201],
        await res.json(),
        "resume.contact 201",
      );
    },
    onSuccess: async () => {
      // No list endpoint to invalidate, but keep it consistent for future.
      await queryClient.invalidateQueries({ queryKey: [api.resume.contact.path] });
    },
  });
}
