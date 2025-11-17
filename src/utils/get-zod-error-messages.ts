import { ZodFormattedError } from 'zod';

export function getZodErrorMessages<T>(error: ZodFormattedError<T>): string[] {
  return Object.values(error)
    .flatMap((field) => {
      if (!field) return [];
      if (Array.isArray(field)) return field; // caso raro
      const f = field as ZodFormattedError<unknown>;
      return f._errors || [];
    })
    .filter(Boolean);
}
