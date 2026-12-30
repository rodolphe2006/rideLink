import { randomBytes, scryptSync } from "crypto";

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");

  return { salt, hash };
}

export function verifyPassword(
  password: string,
  storedHash: string,
  salt: string,
) {
  const hash = scryptSync(password, salt, 64).toString("hex");
  return hash === storedHash;
}
