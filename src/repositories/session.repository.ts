import prisma from "@/lib/prisma";
import { SessionType } from "@/types/sessionType";

export async function createSession(data: SessionType) {
  return await prisma.session.create({ data });
}
export async function findSessionByToken(token: string) {
  return await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });
}
export async function deleteSessionByToken(token: string) {
  return prisma.session.deleteMany({ where: { token } });
}
