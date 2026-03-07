import { queryClient } from "./queryClient";
import type { Property, Booking } from "@shared/schema";

const API_BASE = "/api";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`);
  if (!res.ok) throw new Error(`API error: ${res.statusText}`);
  return res.json();
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "API error");
  }
  return res.json();
}

async function patchJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("API error");
  return res.json();
}

export const api = {
  getProperties: (search?: string) => fetchJson<Property[]>(`/properties${search ? `?search=${encodeURIComponent(search)}` : ""}`),
  getProperty: (id: string) => fetchJson<Property>(`/properties/${id}`),
  createProperty: (data: unknown) => postJson<Property>("/properties", data),
  getBookings: () => fetchJson<Booking[]>("/bookings"),
  getMyBookings: () => fetchJson<Booking[]>("/my/bookings"),
  createBooking: (data: unknown) => postJson<Booking>("/bookings", data),
  updateBookingStatus: (id: string, status: string) => patchJson<Booking>(`/bookings/${id}/status`, { status }),
  getReviews: (propertyId: string) => fetchJson<any[]>(`/properties/${propertyId}/reviews`),
  createReview: (data: unknown) => postJson<any>("/reviews", data),
  getStats: () => fetchJson<{ users: number; properties: number; bookings: number; revenue: number }>("/admin/stats"),
  getUsers: () => fetchJson<any[]>("/users"),
  updateProfile: (data: { firstName?: string; lastName?: string }) => patchJson<any>("/auth/profile", data),
};
