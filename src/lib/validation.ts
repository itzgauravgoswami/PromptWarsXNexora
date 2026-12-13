import { z } from "zod";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_UPLOAD_SIZE_BYTES,
} from "@/config/constants";

export const incidentSubmissionSchema = z.object({
  description: z
    .string()
    .trim()
    .min(10, "Please provide at least 10 characters describing the situation.")
    .max(2000, "Description must be 2000 characters or fewer."),
  locationText: z
    .string()
    .trim()
    .max(200, "Location text must be 200 characters or fewer.")
    .optional(),
  inputMode: z.enum(["text", "image", "voice", "screenshot"]),
});

export const reviewerNoteSchema = z.object({
  notes: z
    .string()
    .trim()
    .max(1000, "Reviewer notes must be 1000 characters or fewer."),
});

export const preferencesSchema = z.object({
  language: z.enum(["en", "hi", "gu"]),
  theme: z.enum(["light", "high-contrast"]),
  reducedMotion: z.boolean(),
  notificationsEnabled: z.boolean(),
  criticalAlertsOnly: z.boolean(),
  compactTables: z.boolean(),
  demoUserName: z.string().min(1).max(80),
  demoUserRole: z.string().min(1).max(80),
});

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: {
  type: string;
  size: number;
  name: string;
}): FileValidationResult {
  if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: "Unsupported file type. Please upload JPEG, PNG, or WebP images.",
    };
  }
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return {
      valid: false,
      error: "File exceeds the 5 MB size limit.",
    };
  }
  return { valid: true };
}

export function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
}
