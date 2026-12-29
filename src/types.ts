export type PageRoute =
  | 'home'
  | 'rooms'
  | 'pricing'
  | 'amenities'
  | 'location'
  | 'policies'
  | 'contact';

export type RoomCategory = 'all' | 'ac' | 'non-ac' | 'group';

export interface RoomOption {
  id: string;
  name: string;
  category: Exclude<RoomCategory, 'all'>;
  summary: string;
  description: string;
  capacityLabel: string;
  baseGuests: number;
  maxGuests: number;
  coolingLabel: string;
  bathLabel: string;
  floorNote: string;
  image?: string;
  imageAlt?: string;
  indicativeMin: number;
  indicativeMax: number;
  rateUnit: 'per night' | 'per bed / night' | 'on request';
  depositNote: string;
  highlights: string[];
  visualType?: 'photo' | 'floorplan';
}

export interface AmenityItem {
  id: string;
  number: string;
  name: string;
  group: 'Core Comfort' | 'Room & Bath' | 'Yatra & Arrival';
  detail: string;
  availability: string;
}

export interface HouseRule {
  id: string;
  title: string;
  description: string;
}

export interface PolicyConfig {
  standardCheckIn: string;
  standardCheckOut: string;
  earlyArrivalNote: string;
  lateCheckoutNote: string;
  depositPolicyNote: string;
  rules: HouseRule[];
}

export interface StayQuery {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomId: string;
  extraBeds: number;
}
