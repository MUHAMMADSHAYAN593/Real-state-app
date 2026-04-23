import Constants from "expo-constants";
import { Platform } from "react-native";

const AUTH_API_URL = process.env.EXPO_PUBLIC_AUTH_API_URL;

export interface PropertyAgent {
  id: string | null;
  name: string;
  email: string;
  avatar: string;
  phone: string;
}

export interface PropertyReview {
  id: string | null;
  name: string;
  avatar: string;
  review: string;
  rating: number;
}

export interface Property {
  id: string;
  name: string;
  type: string;
  description: string;
  address: string;
  city: string;
  state: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  rating: number;
  image: string;
  featured: boolean;
  facilities: string[];
  gallery: string[];
  createdAt: string | null;
  updatedAt: string | null;
  agent: PropertyAgent | null;
  reviews: PropertyReview[];
}

interface GetPropertiesParams {
  filter: string;
  query: string;
  limit?: number;
}

class PropertyRequestError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "PropertyRequestError";
    this.status = status;
  }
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

async function request<T>(path: string) {
  const response = await fetch(`${getApiUrl()}${path}`, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const body = isJson ? await response.json() : null;

  if (!response.ok) {
    const message =
      body && typeof body.message === "string"
        ? body.message
        : "Property request failed";

    throw new PropertyRequestError(message, response.status);
  }

  return body as T;
}

export async function getLatestProperties() {
  const { properties } = await request<{ properties: Property[] }>("/properties/latest");
  return properties;
}

export async function getPropertyById(id: string) {
  const { property } = await request<{ property: Property }>(`/properties/${id}`);
  return property;
}

export async function getProperties({
  filter,
  query,
  limit,
}: GetPropertiesParams = {
  filter: "All",
  query: "",
}) {
  const searchParams = new URLSearchParams();

  if (filter) {
    searchParams.set("filter", filter);
  }

  if (query) {
    searchParams.set("query", query);
  }

  if (typeof limit === "number") {
    searchParams.set("limit", String(limit));
  }

  const queryString = searchParams.toString();
  const { properties } = await request<{ properties: Property[] }>(
    `/properties${queryString ? `?${queryString}` : ""}`
  );

  return properties;
}
