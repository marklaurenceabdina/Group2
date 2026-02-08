// Mock data for the Resort Management System

export interface Reservation {
  id: string;
  guestName: string;
  guestEmail: string;
  accommodationType: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  status: 'pending' | 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled';
  totalAmount: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  nationality: string;
  totalStays: number;
  totalSpent: number;
  lastVisit: string;
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'villa' | 'suite' | 'room' | 'bungalow';
  status: 'available' | 'occupied' | 'maintenance';
  pricePerNight: number;
  capacity: number;
  amenities: string[];
}

export interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: string;
  bookingsToday: number;
  revenue: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minStock: number;
  unit: string;
  lastUpdated: string;
}

export interface Payment {
  id: string;
  guestName: string;
  reservationId: string;
  amount: number;
  method: 'card' | 'cash' | 'transfer';
  status: 'pending' | 'completed' | 'refunded';
  date: string;
}

export interface UserLog {
  id: string;
  user: string;
  action: string;
  details: string;
  timestamp: string;
}

// Mock Reservations
export const reservations: Reservation[] = [
  {
    id: 'RES001',
    guestName: 'Emma Thompson',
    guestEmail: 'emma.t@email.com',
    accommodationType: 'Ocean Villa',
    roomNumber: 'V-101',
    checkIn: '2024-01-15',
    checkOut: '2024-01-20',
    nights: 5,
    status: 'confirmed',
    totalAmount: 4500,
  },
  {
    id: 'RES002',
    guestName: 'Michael Chen',
    guestEmail: 'm.chen@email.com',
    accommodationType: 'Garden Suite',
    roomNumber: 'S-205',
    checkIn: '2024-01-16',
    checkOut: '2024-01-18',
    nights: 2,
    status: 'checked-in',
    totalAmount: 1200,
  },
  {
    id: 'RES003',
    guestName: 'Sofia Rodriguez',
    guestEmail: 'sofia.r@email.com',
    accommodationType: 'Beach Bungalow',
    roomNumber: 'B-003',
    checkIn: '2024-01-17',
    checkOut: '2024-01-22',
    nights: 5,
    status: 'pending',
    totalAmount: 3000,
  },
  {
    id: 'RES004',
    guestName: 'James Wilson',
    guestEmail: 'jwilson@email.com',
    accommodationType: 'Premium Room',
    roomNumber: 'R-412',
    checkIn: '2024-01-14',
    checkOut: '2024-01-16',
    nights: 2,
    status: 'checked-out',
    totalAmount: 600,
  },
  {
    id: 'RES005',
    guestName: 'Aiko Tanaka',
    guestEmail: 'aiko.t@email.com',
    accommodationType: 'Ocean Villa',
    roomNumber: 'V-102',
    checkIn: '2024-01-18',
    checkOut: '2024-01-25',
    nights: 7,
    status: 'confirmed',
    totalAmount: 6300,
  },
];

// Mock Customers
export const customers: Customer[] = [
  {
    id: 'CUST001',
    name: 'Emma Thompson',
    email: 'emma.t@email.com',
    phone: '+1 234 567 8901',
    nationality: 'United States',
    totalStays: 3,
    totalSpent: 12500,
    lastVisit: '2024-01-20',
  },
  {
    id: 'CUST002',
    name: 'Michael Chen',
    email: 'm.chen@email.com',
    phone: '+852 9876 5432',
    nationality: 'Hong Kong',
    totalStays: 5,
    totalSpent: 28000,
    lastVisit: '2024-01-18',
  },
  {
    id: 'CUST003',
    name: 'Sofia Rodriguez',
    email: 'sofia.r@email.com',
    phone: '+34 612 345 678',
    nationality: 'Spain',
    totalStays: 1,
    totalSpent: 3000,
    lastVisit: '2024-01-22',
  },
  {
    id: 'CUST004',
    name: 'James Wilson',
    email: 'jwilson@email.com',
    phone: '+44 7911 123456',
    nationality: 'United Kingdom',
    totalStays: 2,
    totalSpent: 4200,
    lastVisit: '2024-01-16',
  },
];

// Mock Accommodations
export const accommodations: Accommodation[] = [
  {
    id: 'ACC001',
    name: 'Oceanfront Villa',
    type: 'villa',
    status: 'occupied',
    pricePerNight: 900,
    capacity: 4,
    amenities: ['Private Pool', 'Ocean View', 'Butler Service', 'Jacuzzi'],
  },
  {
    id: 'ACC002',
    name: 'Garden Suite',
    type: 'suite',
    status: 'available',
    pricePerNight: 600,
    capacity: 2,
    amenities: ['Garden View', 'Mini Bar', 'Spa Access'],
  },
  {
    id: 'ACC003',
    name: 'Beach Bungalow',
    type: 'bungalow',
    status: 'available',
    pricePerNight: 450,
    capacity: 2,
    amenities: ['Beach Access', 'Outdoor Shower', 'Hammock'],
  },
  {
    id: 'ACC004',
    name: 'Premium Room',
    type: 'room',
    status: 'maintenance',
    pricePerNight: 300,
    capacity: 2,
    amenities: ['Pool View', 'Mini Bar'],
  },
  {
    id: 'ACC005',
    name: 'Sunset Villa',
    type: 'villa',
    status: 'available',
    pricePerNight: 1200,
    capacity: 6,
    amenities: ['Infinity Pool', 'Private Chef', 'Sunset View', 'Cinema Room'],
  },
];

// Mock Services
export const services: Service[] = [
  { id: 'SRV001', name: 'Balinese Massage', category: 'Spa', price: 150, duration: '90 min', bookingsToday: 8, revenue: 1200 },
  { id: 'SRV002', name: 'Sunset Yoga', category: 'Wellness', price: 50, duration: '60 min', bookingsToday: 12, revenue: 600 },
  { id: 'SRV003', name: 'Scuba Diving', category: 'Adventure', price: 200, duration: '3 hrs', bookingsToday: 4, revenue: 800 },
  { id: 'SRV004', name: 'Private Dining', category: 'Dining', price: 350, duration: '2 hrs', bookingsToday: 2, revenue: 700 },
  { id: 'SRV005', name: 'Island Tour', category: 'Excursion', price: 180, duration: '6 hrs', bookingsToday: 6, revenue: 1080 },
];

// Mock Inventory
export const inventory: InventoryItem[] = [
  { id: 'INV001', name: 'Bath Towels', category: 'Linens', quantity: 245, minStock: 100, unit: 'pcs', lastUpdated: '2024-01-15' },
  { id: 'INV002', name: 'Shampoo', category: 'Toiletries', quantity: 85, minStock: 50, unit: 'bottles', lastUpdated: '2024-01-14' },
  { id: 'INV003', name: 'Coffee Beans', category: 'F&B', quantity: 12, minStock: 20, unit: 'kg', lastUpdated: '2024-01-16' },
  { id: 'INV004', name: 'Wine Selection', category: 'F&B', quantity: 156, minStock: 50, unit: 'bottles', lastUpdated: '2024-01-15' },
  { id: 'INV005', name: 'Candles', category: 'Amenities', quantity: 340, minStock: 100, unit: 'pcs', lastUpdated: '2024-01-13' },
];

// Mock Payments
export const payments: Payment[] = [
  { id: 'PAY001', guestName: 'Emma Thompson', reservationId: 'RES001', amount: 4500, method: 'card', status: 'completed', date: '2024-01-15' },
  { id: 'PAY002', guestName: 'Michael Chen', reservationId: 'RES002', amount: 1200, method: 'transfer', status: 'completed', date: '2024-01-16' },
  { id: 'PAY003', guestName: 'Sofia Rodriguez', reservationId: 'RES003', amount: 3000, method: 'card', status: 'pending', date: '2024-01-17' },
  { id: 'PAY004', guestName: 'James Wilson', reservationId: 'RES004', amount: 600, method: 'cash', status: 'completed', date: '2024-01-14' },
];

// Mock User Logs (Manager only)
export const userLogs: UserLog[] = [
  { id: 'LOG001', user: 'James Wilson', action: 'Created Reservation', details: 'RES005 for Aiko Tanaka', timestamp: '2024-01-16 14:32:15' },
  { id: 'LOG002', user: 'Sarah Mitchell', action: 'Updated Inventory', details: 'Coffee Beans quantity adjusted', timestamp: '2024-01-16 11:20:00' },
  { id: 'LOG003', user: 'James Wilson', action: 'Processed Payment', details: 'PAY002 - ₱1,200 via transfer', timestamp: '2024-01-16 09:45:30' },
  { id: 'LOG004', user: 'Sarah Mitchell', action: 'Room Status Change', details: 'R-412 set to maintenance', timestamp: '2024-01-15 16:00:00' },
  { id: 'LOG005', user: 'James Wilson', action: 'Customer Check-in', details: 'Michael Chen - S-205', timestamp: '2024-01-16 14:00:00' },
];

// Dashboard Statistics
export const dashboardStats = {
  totalIncome: 156800,
  monthlyIncome: 42500,
  occupancyRate: 78,
  totalReservations: 156,
  todayCheckIns: 5,
  todayCheckOuts: 3,
  pendingPayments: 2,
  availableRooms: 12,
};
