import { offlineCheck } from "./offlineCheck";

// Flask server address (see backend/api/app.py)
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function checkMessage(message) {
  try {
    const res = await fetch(`${API_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    if (!res.ok) throw new Error("Bad response");
    return await res.json();
  } catch {
    await new Promise((r) => setTimeout(r, 700)); // short pause so the loader is visible
    return offlineCheck(message);
  }
}
