interface role {
  role: "ADMIN" | "USER";
}

export type User = {
  phoneNumber: string;
  firstName: string;
  secondName: string;
  mail: string;
  passwordHash: string;
  salt: string;
};
