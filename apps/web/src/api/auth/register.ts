import type { User } from "@fujishops/shared-types";
import { apiClient, ensureCsrfCookie, unwrap } from "@/api/client";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export async function register(input: RegisterInput): Promise<User> {
  await ensureCsrfCookie();
  const res = await apiClient.post<{ data: User }>("/api/register", input);
  return unwrap(res);
}
