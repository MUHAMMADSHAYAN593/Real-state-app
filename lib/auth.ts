import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const AUTH_API_URL = process.env.EXPO_PUBLIC_AUTH_API_URL;
const SESSION_TOKEN_KEY = "restate.session.token";
const USER_CACHE_KEY = "restate.session.user";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  picture: string;
  provider: "google";
  createdAt: string;
  updatedAt: string;
}

interface LoginResponse {
  sessionToken: string;
  user: AuthUser;
}

class AuthRequestError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "AuthRequestError";
    this.status = status;
  }
}

function getApiUrl() {
  if (!AUTH_API_URL) {
    throw new Error(
      "EXPO_PUBLIC_AUTH_API_URL is not configured. Add it to your .env.local file."
    );
  }

  const normalizedUrl = AUTH_API_URL.replace(/\/$/, "");
  const inferredHost = getExpoHost();

  if (normalizedUrl.includes("://localhost") || normalizedUrl.includes("://127.0.0.1")) {
    if (inferredHost) {
      return replaceLocalhostHost(normalizedUrl, inferredHost);
    }

    if (Platform.OS === "android") {
      return replaceLocalhostHost(normalizedUrl, "10.0.2.2");
    }
  }

  return normalizedUrl;
}

function getExpoHost() {
  const possibleHostUris = [
    Constants.expoConfig?.hostUri,
    Constants.expoGoConfig?.debuggerHost,
    Constants.manifest2?.extra?.expoClient?.hostUri,
  ];

  for (const hostUri of possibleHostUris) {
    if (typeof hostUri === "string" && hostUri.length > 0) {
      return hostUri.split(":")[0];
    }
  }

  return null;
}

function replaceLocalhostHost(url: string, host: string) {
  return url
    .replace("://localhost", `://${host}`)
    .replace("://127.0.0.1", `://${host}`);
}

async function saveSession(sessionToken: string, user: AuthUser) {
  await Promise.all([
    SecureStore.setItemAsync(SESSION_TOKEN_KEY, sessionToken),
    SecureStore.setItemAsync(USER_CACHE_KEY, JSON.stringify(user)),
  ]);
}

async function clearSession() {
  await Promise.all([
    SecureStore.deleteItemAsync(SESSION_TOKEN_KEY),
    SecureStore.deleteItemAsync(USER_CACHE_KEY),
  ]);
}

async function getCachedUser() {
  const cachedUser = await SecureStore.getItemAsync(USER_CACHE_KEY);

  if (!cachedUser) {
    return null;
  }

  try {
    return JSON.parse(cachedUser) as AuthUser;
  } catch (error) {
    console.error("Failed to parse cached user", error);
    await SecureStore.deleteItemAsync(USER_CACHE_KEY);
    return null;
  }
}

async function request<T>(path: string, init?: RequestInit) {
  const response = await fetch(`${getApiUrl()}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const body = isJson ? await response.json() : null;

  if (!response.ok) {
    const message =
      body && typeof body.message === "string"
        ? body.message
        : "Authentication request failed";

    throw new AuthRequestError(message, response.status);
  }

  return body as T;
}

export async function pingAuthServer() {
  if (!AUTH_API_URL) {
    return false;
  }

  try {
    const response = await fetch(`${getApiUrl()}/health`);
    return response.ok;
  } catch (error) {
    console.error("Auth server ping failed", error);
    return false;
  }
}

export async function login() {
  try {
    const { sessionToken, user } = await request<LoginResponse>("/auth/google-login", {
      method: "POST",
      body: JSON.stringify({ provider: "google" }),
    });

    await saveSession(sessionToken, user);
    return user;
  } catch (error) {
    console.error("Login failed", {
      error,
      apiUrl: getApiUrl(),
      platform: Platform.OS,
    });
    return null;
  }
}

export async function logout() {
  const sessionToken = await SecureStore.getItemAsync(SESSION_TOKEN_KEY);

  try {
    if (sessionToken && AUTH_API_URL) {
      await request("/auth/sign-out", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${sessionToken}`,
        },
      });
    }

    await clearSession();
    return true;
  } catch (error) {
    console.error("Logout failed", error);
    await clearSession();
    return false;
  }
}

export async function getUser() {
  const sessionToken = await SecureStore.getItemAsync(SESSION_TOKEN_KEY);

  if (!sessionToken) {
    return null;
  }

  try {
    const { user } = await request<{ user: AuthUser }>("/auth/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${sessionToken}`,
      },
    });

    await SecureStore.setItemAsync(USER_CACHE_KEY, JSON.stringify(user));
    return user;
  } catch (error) {
    if (error instanceof AuthRequestError && error.status === 401) {
      await clearSession();
      return null;
    }

    console.error("Get user failed, using cached session", error);
    return getCachedUser();
  }
}
