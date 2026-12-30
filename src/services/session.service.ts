import { randomBytes } from "crypto";
import {
  createSession,
  deleteSessionByToken,
  findSessionByToken,
} from "@/repositories/session.repository";
import { getToken } from "@/lib/getSession";

type CreateSessionServiceResult =
  | {
      success: true;
      session: Awaited<ReturnType<typeof createSession>>;
    }
  | {
      success: false;
      message: string;
    };

export async function createSessionService(
  userId: string,
): Promise<CreateSessionServiceResult> {
  const token = randomBytes(32).toString("hex");

  if (!userId || !token) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  const session = await createSession({ token, userId, expiresAt });
  return { success: true, session };
}
export async function findSessionService() {
  const token = await getToken();
  if (!token) {
    return null;
  }

  const session = await findSessionByToken(token);
  if (!session || session.expiresAt <= new Date()) {
    return null;
  }
  return session;
}

export async function endCurrentSessionService() {
  const token = await getToken();
  if (!token) {
    return;
  }

  await deleteSessionByToken(token);
}
