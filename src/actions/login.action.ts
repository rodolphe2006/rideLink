"use server";

import { setSessionCookie } from "@/lib/setSessionCookie";

import { type LoginInput, loginSchema } from "@/schema/loginSchema";
import { loginService } from "../services/auth.service";
import { createSessionService } from "@/services/session.service";
type LoginResponse =
  | {
      success: true;
      message: string;
      userRole: string;
    }
  | {
      success: false;
      message: string;
      errors?: Record<string, string[] | undefined>;
    };
export async function loginAction(data: LoginInput): Promise<LoginResponse> {
  const result = loginSchema.safeParse(data);
  if (!result.success) {
    return {
      success: false,
      message: "Invalid input",
      errors: result.error.flatten().fieldErrors,
    };
  }
  const { mail, password } = result.data;
  try {
    const user = await loginService(mail, password);
    if (!user.success) {
      return {
        success: false,
        message: user.message,
      };
    }

    const session = await createSessionService(user.user.id);
    if (!session.success) {
      return {
        success: false,
        message: session.message,
      };
    }

    const { token, expiresAt } = session.session;
    await setSessionCookie(token, expiresAt);
    return {
      success: true,
      message: "Login successful",
      userRole: user.user.role,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Login failed",
    };
  }
}
