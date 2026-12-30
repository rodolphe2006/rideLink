import { z } from "zod";

export const inviteSchema = z.object({
  mail: z.string().email("Invalid email address"),
});
export type InviteInput = z.infer<typeof inviteSchema>;
