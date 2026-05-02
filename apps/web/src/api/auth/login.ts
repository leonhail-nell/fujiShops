import type { User } from "@fujishops/shared-types";
import { apiClient, ensureCsrfCookie, unwrap } from "@/api/client";

export interface LoginInput {
  email: string;
  password: string;
}

export async function login(input: LoginInput): Promise<User> {
  await ensureCsrfCookie();
  const res = await apiClient.post<{ data: User }>("/api/login", input);
  return unwrap(res);
}
