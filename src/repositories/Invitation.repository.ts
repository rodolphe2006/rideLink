import prisma from "@/lib/prisma";
import { UserRole } from "@prisma/client";

export async function sendInvitation(data: {
  userId: string;
  token: string;
  expiresAt: Date;
  email: string;
}) {
  return await prisma.invitation.create({ data });
}
export async function promote(id: string) {
  await prisma.user.update({
    where: {
      id,
    },
    data: {
      role: UserRole.EMPLOYEE,
    },
  });
}

export async function checkToken(token: string) {
  return await prisma.invitation.findUnique({ where: { token } });
}

export async function getInvitationByEmail(email: string) {
  return await prisma.invitation.findFirst({ where: { email } });
}
