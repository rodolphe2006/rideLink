"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { endCurrentSessionService } from "@/services/session.service";

export async function logoutAction() {
  await endCurrentSessionService();
  const cookieStore = await cookies();
  cookieStore.delete("session_token");
  redirect("/login");
}
