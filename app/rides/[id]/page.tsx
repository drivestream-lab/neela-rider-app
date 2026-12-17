import { getRide } from "../../../lib/rides";

const LABEL: Record<string, string> = {
  requested: "Finding you a driver…",
  assigned: "Your driver is on the way",
  "picked-up": "On your way",
  completed: "You have arrived",
  cancelled: "Ride cancelled",
};

export default async function RidePage({ params }: { params: { id: string } }) {
  const ride = await getRide(params.id);
  return (
    <main>
      <h1>Ride {ride.id}</h1>
      <p>{LABEL[ride.status]}</p>
    </main>
  );
}
