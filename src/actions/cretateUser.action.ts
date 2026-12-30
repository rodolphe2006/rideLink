"use server";

import { createUserService } from "@/services/auth.service";

import {
  type RegisterUserInput,
  registerUserSchema,
} from "@/schema/signUpSchema";
import { createSessionService } from "@/services/session.service";
import { setSessionCookie } from "@/lib/setSessionCookie";

type CreateUserResponse =
  | {
      success: true;
      message: string;
      userId: string;
    }
  | {
      success: false;
      message?: string;
      errors?: Record<string, string[] | undefined>;
    };

export async function createUserAction(
  data: RegisterUserInput,
): Promise<CreateUserResponse> {
  const result = registerUserSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const response = await createUserService(result.data);

    if (!response.success) {
      return response;
    }
    const sessionResult = await createSessionService(response.user.id);

    if (!sessionResult.success) {
      return {
        success: false,
        message: sessionResult.message,
      };
    }

    await setSessionCookie(
      sessionResult.session.token,
      sessionResult.session.expiresAt,
    );

    return {
      success: true,
      message: response.message,
      userId: response.user.id,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
    };
  }
}
