import type { ParkingZone, VehicleType } from './api';

export const mockZones: ParkingZone[] = Array.from({ length: 20 }, (_, i) => {
  const zoneNum = i + 1;
  const capacity = 50;
  const heavyLimit = 10;
  const mediumLimit = 15;
  const lightLimit = 25;
  
  const heavyCount = Math.floor(Math.random() * 0.3 * heavyLimit) + Math.floor(heavyLimit * 0.2);
  const mediumCount = Math.floor(Math.random() * 0.3 * mediumLimit) + Math.floor(mediumLimit * 0.3);
  const lightCount = Math.floor(Math.random() * 0.3 * lightLimit) + Math.floor(lightLimit * 0.2);
  const occupied = heavyCount + mediumCount + lightCount;

  const vehicles = [];
  for (let v = 0; v < occupied; v++) {
    const types: VehicleType[] = ['heavy', 'medium', 'light'];
    vehicles.push({
      number: `KL-${10 + zoneNum}-${String.fromCharCode(65 + Math.floor(v / 100))}${1000 + v}`,
      type: types[v % 3],
      entryTime: new Date(Date.now() - (v * 15 * 60000)).toISOString(),
      ticketId: `TKT-${zoneNum}-${1000 + v}`,
      slot: `S${v + 1}`,
    });
  }

  return {
    id: `Z${zoneNum}`,
    name: `Nilakkal Parking Zone ${zoneNum}`,
    capacity,
    occupied,
    limits: {
      heavy: heavyLimit,
      medium: mediumLimit,
      light: lightLimit,
    },
    stats: {
      heavy: heavyCount,
      medium: mediumCount,
      light: lightCount,
    },
    vehicles,
  };
});

export const mockAnalytics = {
  currentOccupancy: 68,
  totalVehicles: mockZones.reduce((acc, z) => acc + z.occupied, 0),
  totalCapacity: mockZones.reduce((acc, z) => acc + z.capacity, 0),
  weeklyTrend: [
    { day: "Mon", occupancy: 72 },
    { day: "Tue", occupancy: 65 },
    { day: "Wed", occupancy: 78 },
    { day: "Thu", occupancy: 82 },
    { day: "Fri", occupancy: 88 },
    { day: "Sat", occupancy: 95 },
    { day: "Sun", occupancy: 91 },
  ],
  tomorrowHourly: [
    { time: "4am", prob: 25 },
    { time: "6am", prob: 35 },
    { time: "8am", prob: 55 },
    { time: "10am", prob: 72 },
    { time: "12pm", prob: 85 },
    { time: "2pm", prob: 78 },
    { time: "4pm", prob: 70 },
    { time: "6pm", prob: 60 },
    { time: "8pm", prob: 45 },
    { time: "10pm", prob: 30 },
  ],
  zonePredictions: mockZones.map(z => ({
    id: z.id,
    name: z.name,
    prob: Math.floor(50 + Math.random() * 45),
  })),
  tomorrowOverall: {
    probability: 78,
    peakTime: "12:30 PM",
    confidence: "high" as const,
  },
  dataPoints: 1250,
};

export const mockAdmin = {
  id: "admin-001",
  username: "officer",
  name: "Officer Rajan",
  policeId: "KP-2024-001",
};
