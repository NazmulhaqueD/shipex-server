export type IUserPayload = {
  name: string;
  email: string;
  password: string;
  role: "admin" | "user" | "agent";
};
