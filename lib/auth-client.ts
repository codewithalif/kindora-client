import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";
import { API } from "./utils";

// Better Auth runs on the Express server (NEXT_PUBLIC_API_URL).
// JWT plugin gives us signed tokens (15m) for protected REST APIs.
export const authClient = createAuthClient({
  baseURL: API,
  plugins: [jwtClient()],
});
export const { useSession, signIn, signUp, signOut } = authClient;
