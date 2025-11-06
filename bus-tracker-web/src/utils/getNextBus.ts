// utils/getNextBus.ts
export function getNextBus(schedule: string[]): string | null {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  for (const time of schedule) {
    const [hour, minute] = time.split(":").map(Number);
    const busMinutes = hour * 60 + minute;
    if (busMinutes > currentMinutes) return time;
  }

  return null; // No more buses today
}