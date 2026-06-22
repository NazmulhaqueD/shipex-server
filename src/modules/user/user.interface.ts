export type IUser = {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "user" | "admin" | "agent";
  created_at?: string;
  updated_at?: string;
};
