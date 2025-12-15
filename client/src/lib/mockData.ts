import type { ParkingZone, VehicleType } from './api';

const staticOccupancy = [
  { heavy: 3, medium: 5, light: 7 },
  { heavy: 4, medium: 6, light: 8 },
  { heavy: 2, medium: 4, light: 6 },
  { heavy: 5, medium: 7, light: 9 },
  { heavy: 3, medium: 5, light: 8 },
  { heavy: 4, medium: 6, light: 7 },
  { heavy: 2, medium: 5, light: 9 },
  { heavy: 5, medium: 4, light: 6 },
  { heavy: 3, medium: 6, light: 8 },
  { heavy: 4, medium: 5, light: 7 },
  { heavy: 2, medium: 7, light: 9 },
  { heavy: 5, medium: 4, light: 6 },
  { heavy: 3, medium: 6, light: 8 },
  { heavy: 4, medium: 5, light: 7 },
  { heavy: 2, medium: 4, light: 9 },
  { heavy: 5, medium: 7, light: 6 },
  { heavy: 3, medium: 5, light: 8 },
  { heavy: 4, medium: 6, light: 7 },
  { heavy: 2, medium: 5, light: 9 },
  { heavy: 5, medium: 4, light: 6 },
];

const zonePredictionProbs = [72, 65, 78, 82, 68, 75, 81, 69, 74, 77, 83, 66, 79, 71, 76, 84, 67, 73, 80, 70];

export const mockZones: ParkingZone[] = Array.from({ length: 20 }, (_, i) => {
  const zoneNum = i + 1;
  const capacity = 50;
  const heavyLimit = 10;
  const mediumLimit = 15;
  const lightLimit = 25;
  
  const stats = staticOccupancy[i];
  const occupied = stats.heavy + stats.medium + stats.light;

  const vehicles: Array<{ number: string; type: VehicleType; entryTime: string; ticketId: string; slot: string }> = [];
  let vehicleIndex = 0;
  
  for (let h = 0; h < stats.heavy; h++) {
    vehicles.push({
      number: `KL-${10 + zoneNum}-A${1000 + vehicleIndex}`,
      type: 'heavy',
      entryTime: '2025-01-15T08:30:00.000Z',
      ticketId: `TKT-${zoneNum}-${1000 + vehicleIndex}`,
      slot: `S${vehicleIndex + 1}`,
    });
    vehicleIndex++;
  }
  
  for (let m = 0; m < stats.medium; m++) {
    vehicles.push({
      number: `KL-${10 + zoneNum}-B${1000 + vehicleIndex}`,
      type: 'medium',
      entryTime: '2025-01-15T09:15:00.000Z',
      ticketId: `TKT-${zoneNum}-${1000 + vehicleIndex}`,
      slot: `S${vehicleIndex + 1}`,
    });
    vehicleIndex++;
  }
  
  for (let l = 0; l < stats.light; l++) {
    vehicles.push({
      number: `KL-${10 + zoneNum}-C${1000 + vehicleIndex}`,
      type: 'light',
      entryTime: '2025-01-15T10:00:00.000Z',
      ticketId: `TKT-${zoneNum}-${1000 + vehicleIndex}`,
      slot: `S${vehicleIndex + 1}`,
    });
    vehicleIndex++;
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
      heavy: stats.heavy,
      medium: stats.medium,
      light: stats.light,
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
  zonePredictions: mockZones.map((z, i) => ({
    id: z.id,
    name: z.name,
    prob: zonePredictionProbs[i],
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
