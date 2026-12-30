import { randomBytes } from "crypto";
import { getCurrentUser } from "./auth.service";
import { redirect } from "next/navigation";
import { UserRole } from "@prisma/client";
import { getInvitationByEmail } from "@/repositories/Invitation.repository";
import {
  checkToken,
  sendInvitation,
} from "@/repositories/Invitation.repository";
import { findUserByMail } from "@/repositories/user.repository";

export async function SendInvitationService(email: string) {
  const user = await getCurrentUser();

  if (!user) {
    return redirect("/");
  }

  if (user.role !== UserRole.ADMIN) {
    return redirect("/");
  }
  // //////////////////////////////////////////////////////////////////////////////////////////////////////
  const invitationExist = await getInvitationByEmail(email);
  if (invitationExist) {
    return {
      success: false,
      message: "An invitation has already been sent to this mail.",
    };
  }
  // //////////////////////////////////////////////////////////////////////////////////////////////
  const emailExist = await findUserByMail(email);

  if (emailExist && emailExist.role === UserRole.USER) {
    return {
      success: true,
      email: emailExist.mail,
      requireConfirmation: true,
      message:
        "This account already exists. Do you want to promote this user to employee?",
    };
  }
  // ////////////////////////////////////////////////////////////////////////////////////////////

  const token = randomBytes(32).toString("hex");

  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 4);

  const data = {
    userId: user.id,
    token,
    expiresAt,
    email,
  };
  const invitation = await sendInvitation(data);
  if (!invitation) {
    return { success: false, message: "something went wrong try again!" };
  }
  return {
    success: true,
    message: "Invitation sent successfully",
  };
}

export async function checkTokenService(token: string) {
  const tokenExist = await checkToken(token);

  if (!tokenExist) {
    return {
      success: false,
      message: "Invalid invitation link.",
    };
  }

  if (tokenExist.usedAt) {
    return {
      success: false,
      message: "This invitation has already been used.",
    };
  }

  if (tokenExist.expiresAt < new Date()) {
    return {
      success: false,
      message: "This invitation has expired.",
    };
  }

  return {
    success: true,
    tokenExist,
  };
}
