"use server";

import { inviteSchema } from "@/schema/inviteSchema";
import { SendInvitationService } from "@/services/invitation.service";
import { success } from "zod";

export async function sendInvitationAction(email: string) {
  if (!email) {
    return {
      success: false,
      message: "email not valid!!",
    };
  }

  const result = inviteSchema.safeParse({ mail: email });

  if (!result.success) {
    return {
      success: false,
      message: "Please enter a valid email address.",
    };
  }
  return await SendInvitationService(result.data.mail);
}
