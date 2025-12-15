import { mockZones, mockAnalytics, mockAdmin } from './mockData';

export type VehicleType = 'heavy' | 'medium' | 'light';

export interface ParkingZone {
  id: string;
  name: string;
  capacity: number;
  occupied: number;
  limits: {
    heavy: number;
    medium: number;
    light: number;
  };
  stats: {
    heavy: number;
    medium: number;
    light: number;
  };
  vehicles: Array<{
    number: string;
    type: VehicleType;
    entryTime: string;
    ticketId: string;
    slot?: string;
  }>;
}

let zones = [...mockZones];
let isLoggedIn = false;
let ticketCounter = 5000;

export const api = {
  async adminLogin(username: string, password: string) {
    await delay(300);
    if (username && password) {
      isLoggedIn = true;
      return { success: true, admin: { id: mockAdmin.id, username: mockAdmin.username, name: mockAdmin.name } };
    }
    return { success: false, message: "Invalid credentials" };
  },

  async adminRegister(username: string, password: string, name: string, policeId: string) {
    await delay(300);
    return { success: true, admin: { id: "new-admin", username, name } };
  },

  async getZones(): Promise<ParkingZone[]> {
    await delay(100);
    return zones;
  },

  async createZone(zone: { id: string; name: string; capacity: number; heavyLimit: number; mediumLimit: number; lightLimit: number }) {
    await delay(200);
    const newZone: ParkingZone = {
      id: zone.id,
      name: zone.name,
      capacity: zone.capacity,
      occupied: 0,
      limits: {
        heavy: zone.heavyLimit,
        medium: zone.mediumLimit,
        light: zone.lightLimit,
      },
      stats: { heavy: 0, medium: 0, light: 0 },
      vehicles: [],
    };
    zones.push(newZone);
    return { success: true, zone: newZone };
  },

  async updateZone(id: string, updates: Partial<{ name: string; capacity: number; heavyLimit: number; mediumLimit: number; lightLimit: number }>) {
    await delay(200);
    const zone = zones.find(z => z.id === id);
    if (zone) {
      if (updates.name) zone.name = updates.name;
      if (updates.capacity) zone.capacity = updates.capacity;
      if (updates.heavyLimit) zone.limits.heavy = updates.heavyLimit;
      if (updates.mediumLimit) zone.limits.medium = updates.mediumLimit;
      if (updates.lightLimit) zone.limits.light = updates.lightLimit;
      return { success: true, zone };
    }
    return { success: false, message: "Zone not found" };
  },

  async deleteZone(id: string) {
    await delay(200);
    zones = zones.filter(z => z.id !== id);
    return { success: true };
  },

  async enterVehicle(vehicleNumber: string, type: VehicleType, zoneId?: string, slot?: string) {
    await delay(300);
    const targetZone = zoneId ? zones.find(z => z.id === zoneId) : zones.find(z => z.occupied < z.capacity);
    
    if (!targetZone) {
      return { success: false, message: "No available parking zones" };
    }

    ticketCounter++;
    const ticketId = `TKT-${targetZone.id}-${ticketCounter}`;
    const vehicle = {
      number: vehicleNumber.toUpperCase(),
      type,
      entryTime: new Date().toISOString(),
      ticketId,
      slot: slot || `S${targetZone.vehicles.length + 1}`,
    };

    targetZone.vehicles.push(vehicle);
    targetZone.occupied++;
    targetZone.stats[type]++;

    return {
      success: true,
      ticket: {
        ticketId,
        vehicleNumber: vehicle.number,
        zoneName: targetZone.name,
        zoneId: targetZone.id,
        slot: vehicle.slot,
        type,
        entryTime: vehicle.entryTime,
      },
    };
  },

  async searchVehicle(number: string) {
    await delay(200);
    for (const zone of zones) {
      const vehicle = zone.vehicles.find(v => v.number.toLowerCase().includes(number.toLowerCase()));
      if (vehicle) {
        return { success: true, vehicle, zone: { id: zone.id, name: zone.name } };
      }
    }
    return { success: false, message: "Vehicle not found" };
  },

  async exitVehicle(id: string) {
    await delay(200);
    for (const zone of zones) {
      const idx = zone.vehicles.findIndex(v => v.ticketId === id || v.number === id);
      if (idx !== -1) {
        const vehicle = zone.vehicles[idx];
        zone.vehicles.splice(idx, 1);
        zone.occupied--;
        zone.stats[vehicle.type]--;
        return { success: true };
      }
    }
    return { success: false, message: "Vehicle not found" };
  },

  async getAnalyticsSummary() {
    await delay(200);
    return { success: true, data: mockAnalytics };
  },

  async seedAnalyticsData() {
    await delay(500);
    return { success: true, message: "Sample data generated" };
  },
};

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
