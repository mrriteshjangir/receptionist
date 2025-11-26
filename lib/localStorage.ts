const STORAGE_KEYS = {
  PATIENTS: 'prime_hospital_patients',
  APPOINTMENTS: 'prime_hospital_appointments',
  BILLS: 'prime_hospital_bills',
  ROOMS: 'prime_hospital_rooms',
  USERS: 'prime_hospital_users',
  CURRENT_USER: 'prime_hospital_current_user'
} as const;

export function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage for key ${key}:`, error);
    return defaultValue;
  }
}

export function setToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage for key ${key}:`, error);
  }
}

export function removeFromStorage(key: string): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(key);
}

export const storage = {
  getPatients: () => getFromStorage(STORAGE_KEYS.PATIENTS, []),
  setPatients: (patients: any[]) => setToStorage(STORAGE_KEYS.PATIENTS, patients),
  
  getAppointments: () => getFromStorage(STORAGE_KEYS.APPOINTMENTS, []),
  setAppointments: (appointments: any[]) => setToStorage(STORAGE_KEYS.APPOINTMENTS, appointments),
  
  getBills: () => getFromStorage(STORAGE_KEYS.BILLS, []),
  setBills: (bills: any[]) => setToStorage(STORAGE_KEYS.BILLS, bills),
  
  getRooms: () => getFromStorage(STORAGE_KEYS.ROOMS, []),
  setRooms: (rooms: any[]) => setToStorage(STORAGE_KEYS.ROOMS, rooms),
  
  getUsers: () => getFromStorage(STORAGE_KEYS.USERS, []),
  setUsers: (users: any[]) => setToStorage(STORAGE_KEYS.USERS, users),
  
  getCurrentUser: () => getFromStorage(STORAGE_KEYS.CURRENT_USER, null),
  setCurrentUser: (user: any) => setToStorage(STORAGE_KEYS.CURRENT_USER, user),
  clearCurrentUser: () => removeFromStorage(STORAGE_KEYS.CURRENT_USER)
};

