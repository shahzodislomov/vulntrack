import { z } from "zod";

export const severitySchema = z.enum(["critical", "high", "medium", "low", "info"]);
export const findingStatusSchema = z.enum(["open", "in_progress", "resolved", "accepted"]);

export const findingInputSchema = z.object({
  title: z.string().trim().min(3).max(160),
  description: z.string().trim().min(10).max(10_000),
  severity: severitySchema,
  status: findingStatusSchema.default("open"),
  projectId: z.string().trim().min(1),
});

export type FindingInput = z.infer<typeof findingInputSchema>;
export type FindingSeverity = z.infer<typeof severitySchema>;
export type FindingStatus = z.infer<typeof findingStatusSchema>;
