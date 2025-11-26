export interface Patient {
  id: string;
  name: string;
  age: number;
  mobile: string;
  address: string;
  city: string;
  state: string;
  emergencyContact?: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  doctorName: string;
  reason: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Bill {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  items: BillItem[];
  totalAmount: number;
  paidAmount: number;
  status: 'pending' | 'partial' | 'paid';
  createdAt: string;
}

export interface BillItem {
  description: string;
  quantity: number;
  amount: number;
}

export interface Room {
  id: string;
  roomNumber: string;
  bedNumber: string;
  type: 'general' | 'private' | 'icu';
  status: 'available' | 'occupied' | 'maintenance';
  patientId?: string;
  patientName?: string;
}

export interface User {
  id: string;
  name: string;
  password: string;
  role: 'doctor' | 'nurse' | 'receptionist';
  mobile: string; // Primary identifier
  createdAt: string;
}

// Indian names for dummy data
const indianFirstNames = [
  'Rajesh', 'Priya', 'Amit', 'Kavita', 'Ravi', 'Sunita', 'Vikram', 'Anjali',
  'Suresh', 'Deepika', 'Rohit', 'Meera', 'Kiran', 'Pooja', 'Arjun', 'Neha',
  'Manish', 'Swati', 'Nikhil', 'Divya', 'Sandeep', 'Ritu', 'Gaurav', 'Shreya',
  'Anil', 'Kiran', 'Vivek', 'Anita', 'Manoj', 'Rekha'
];

const indianLastNames = [
  'Kumar', 'Sharma', 'Patel', 'Singh', 'Verma', 'Gupta', 'Reddy', 'Mehta',
  'Joshi', 'Malhotra', 'Agarwal', 'Kapoor', 'Chopra', 'Nair', 'Iyer', 'Rao',
  'Desai', 'Shah', 'Bansal', 'Arora', 'Tiwari', 'Mishra', 'Pandey', 'Jain'
];

const indianCities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune',
  'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore',
  'Thane', 'Bhopal', 'Visakhapatnam', 'Patna', 'Vadodara', 'Ghaziabad'
];

const indianStates = [
  'Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Telangana',
  'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Madhya Pradesh', 'Andhra Pradesh',
  'Bihar', 'Punjab', 'Haryana', 'Kerala', 'Odisha'
];

const doctorNames = [
  'Dr. Rajesh Kumar', 'Dr. Priya Sharma', 'Dr. Amit Patel', 'Dr. Kavita Singh',
  'Dr. Ravi Verma', 'Dr. Sunita Gupta', 'Dr. Vikram Reddy', 'Dr. Anjali Mehta'
];

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generateIndianMobile(): string {
  const prefixes = ['6', '7', '8', '9'];
  const prefix = getRandomElement(prefixes);
  const rest = Math.floor(100000000 + Math.random() * 900000000);
  return prefix + rest.toString();
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function getRandomDate(daysOffset: number = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
}

function getRandomTime(): string {
  const hours = Math.floor(Math.random() * 8) + 9; // 9 AM to 5 PM
  const minutes = Math.floor(Math.random() * 4) * 15; // 0, 15, 30, 45
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

export const initialPatients: Patient[] = Array.from({ length: 28 }, (_, i) => {
  const firstName = getRandomElement(indianFirstNames);
  const lastName = getRandomElement(indianLastNames);
  const city = getRandomElement(indianCities);
  const state = getRandomElement(indianStates);
  
  return {
    id: generateId(),
    name: `${firstName} ${lastName}`,
    age: Math.floor(Math.random() * 60) + 20,
    mobile: generateIndianMobile(),
    address: `${Math.floor(Math.random() * 200) + 1} ${getRandomElement(['Street', 'Road', 'Lane', 'Avenue'])}`,
    city,
    state,
    emergencyContact: generateIndianMobile(),
    createdAt: getRandomDate(-Math.floor(Math.random() * 90))
  };
});

export const initialAppointments: Appointment[] = [
  // Today's appointments (10-12)
  ...Array.from({ length: Math.min(12, initialPatients.length) }, (_, i) => {
    const patient = initialPatients[i];
    if (!patient) return null;
    return {
      id: generateId(),
      patientId: patient.id,
      patientName: patient.name,
      date: getRandomDate(0), // Today
      time: getRandomTime(),
      doctorName: getRandomElement(doctorNames),
      reason: getRandomElement(['General Checkup', 'Fever', 'Cough', 'Headache', 'Follow-up', 'Blood Test', 'Chest Pain', 'Diabetes Check']),
      status: 'scheduled' as const,
      createdAt: getRandomDate(-Math.floor(Math.random() * 7))
    };
  }).filter(Boolean) as Appointment[],
  // Upcoming appointments (15-18)
  ...Array.from({ length: Math.min(18, Math.max(0, initialPatients.length - 12)) }, (_, i) => {
    const patient = initialPatients[i + 12];
    if (!patient) return null;
    return {
      id: generateId(),
      patientId: patient.id,
      patientName: patient.name,
      date: getRandomDate(Math.floor(Math.random() * 30) + 1), // Upcoming
      time: getRandomTime(),
      doctorName: getRandomElement(doctorNames),
      reason: getRandomElement(['General Checkup', 'Fever', 'Cough', 'Headache', 'Follow-up', 'Blood Test', 'Chest Pain', 'Diabetes Check']),
      status: 'scheduled' as const,
      createdAt: getRandomDate(-Math.floor(Math.random() * 7))
    };
  }).filter(Boolean) as Appointment[],
  // Some completed appointments (5-8)
  ...Array.from({ length: Math.min(8, initialPatients.length) }, (_, i) => {
    const patient = initialPatients[i + 20];
    if (!patient) return null;
    return {
      id: generateId(),
      patientId: patient.id,
      patientName: patient.name,
      date: getRandomDate(-Math.floor(Math.random() * 7)), // Past
      time: getRandomTime(),
      doctorName: getRandomElement(doctorNames),
      reason: getRandomElement(['General Checkup', 'Fever', 'Cough', 'Headache', 'Follow-up', 'Blood Test']),
      status: 'completed' as const,
      createdAt: getRandomDate(-Math.floor(Math.random() * 14))
    };
  }).filter(Boolean) as Appointment[],
  // Some cancelled appointments (3-5)
  ...Array.from({ length: Math.min(5, initialPatients.length) }, (_, i) => {
    const patient = initialPatients[i + 24];
    if (!patient) return null;
    return {
      id: generateId(),
      patientId: patient.id,
      patientName: patient.name,
      date: getRandomDate(Math.floor(Math.random() * 7) + 1), // Future
      time: getRandomTime(),
      doctorName: getRandomElement(doctorNames),
      reason: getRandomElement(['General Checkup', 'Fever', 'Cough', 'Headache', 'Follow-up']),
      status: 'cancelled' as const,
      createdAt: getRandomDate(-Math.floor(Math.random() * 7))
    };
  }).filter(Boolean) as Appointment[]
];

export const initialBills: Bill[] = Array.from({ length: Math.min(25, initialPatients.length) }, (_, i) => {
  const patient = initialPatients[i];
  if (!patient) return null;
  const totalAmount = Math.floor(Math.random() * 50000) + 5000;
  const paidAmount = Math.random() > 0.3 ? totalAmount : Math.floor(totalAmount * 0.5);
  const status = paidAmount === totalAmount ? 'paid' : paidAmount > 0 ? 'partial' : 'pending';
  
  return {
    id: generateId(),
    patientId: patient.id,
    patientName: patient.name,
    date: getRandomDate(-Math.floor(Math.random() * 30)),
    items: [
      { description: 'Consultation Fee', quantity: 1, amount: 500 },
      { description: 'Lab Tests', quantity: 1, amount: Math.floor(Math.random() * 5000) + 1000 },
      { description: 'Medicines', quantity: 1, amount: Math.floor(Math.random() * 3000) + 500 }
    ],
    totalAmount,
    paidAmount,
    status,
    createdAt: getRandomDate(-Math.floor(Math.random() * 30))
  };
}).filter(Boolean) as Bill[];

export const initialRooms: Room[] = [
  { id: generateId(), roomNumber: '101', bedNumber: 'A', type: 'general' as const, status: 'occupied' as const, patientId: initialPatients[0]?.id, patientName: initialPatients[0]?.name },
  { id: generateId(), roomNumber: '101', bedNumber: 'B', type: 'general' as const, status: 'available' as const },
  { id: generateId(), roomNumber: '102', bedNumber: 'A', type: 'general' as const, status: 'occupied' as const, patientId: initialPatients[1]?.id, patientName: initialPatients[1]?.name },
  { id: generateId(), roomNumber: '102', bedNumber: 'B', type: 'general' as const, status: 'available' as const },
  { id: generateId(), roomNumber: '201', bedNumber: 'A', type: 'private' as const, status: 'occupied' as const, patientId: initialPatients[2]?.id, patientName: initialPatients[2]?.name },
  { id: generateId(), roomNumber: '201', bedNumber: 'B', type: 'private' as const, status: 'available' as const },
  { id: generateId(), roomNumber: '301', bedNumber: 'A', type: 'icu' as const, status: 'occupied' as const, patientId: initialPatients[3]?.id, patientName: initialPatients[3]?.name },
  { id: generateId(), roomNumber: '301', bedNumber: 'B', type: 'icu' as const, status: 'available' as const },
  { id: generateId(), roomNumber: '302', bedNumber: 'A', type: 'icu' as const, status: 'available' as const },
  { id: generateId(), roomNumber: '302', bedNumber: 'B', type: 'icu' as const, status: 'maintenance' as const }
].filter(room => room.patientId ? initialPatients.some(p => p.id === room.patientId) : true);

