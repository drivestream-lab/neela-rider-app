export type RideStatus = "requested" | "assigned" | "picked-up" | "completed" | "cancelled";

export async function getRide(id: string) {
  const r = await fetch(`${process.env.RIDES_URL}/rides/${id}`);
  return r.json();
}
