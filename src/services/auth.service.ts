import { hashPassword } from "@/lib/password";
import { createUser, findUserByMail } from "@/repositories/user.repository";
import { RegisterUserInput } from "@/schema/signUpSchema";
import { findSessionService } from "./session.service";

import { verifyPassword } from "@/lib/password";

type LoginServiceResult =
  | {
      success: true;
      message: string;
      user: { id: string; role: string };
    }
  | {
      success: false;
      message: string;
    };
type CreateUserServiceResponse =
  | {
      success: true;
      message: string;
      user: {
        id: string;
      };
    }
  | {
      success: false;
      message: string;
    };
export async function createUserService(
  data: RegisterUserInput,
): Promise<CreateUserServiceResponse> {
  const userExist = await findUserByMail(data.mail);

  if (userExist) {
    return {
      success: false,
      message: "User already exists",
    };
  }
  const { password, ...userData } = data;
  const { salt, hash } = hashPassword(password);

  const user = await createUser({
    ...userData,
    passwordHash: hash,
    salt,
  });
  return {
    success: true,
    message: "user successfully created",
    user: {
      id: user.id,
    },
  };
}

export async function loginService(
  mail: string,
  password: string,
): Promise<LoginServiceResult> {
  const userExist = await findUserByMail(mail);
  if (!userExist) {
    return { success: false, message: "No account was found with this email." };
  }
  const { passwordHash, salt } = userExist;
  const passwordVerified = verifyPassword(password, passwordHash, salt);
  if (!passwordVerified) {
    return { success: false, message: "The password is incorrect." };
  }
  return {
    success: true,
    message: "Login successful.",
    user: { id: userExist.id, role: userExist.role },
  };
}

export async function getCurrentUser() {
  const session = await findSessionService();
  if (!session || session?.expiresAt < new Date()) {
    return null;
  }
  return session.user;
}
