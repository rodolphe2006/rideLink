import prisma from "@/lib/prisma";

import { User } from "@/types/userType";

export async function createUser(data: User) {
  return await prisma.user.create({ data });
}
export async function findUserByMail(mail: string) {
  return prisma.user.findUnique({ where: { mail } });
}
export async function deleteUser(id: string) {
  return await prisma.user.delete({ where: { id } });
}
