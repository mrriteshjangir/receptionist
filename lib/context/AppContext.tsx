'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { storage } from '../localStorage';
import { initialPatients, initialAppointments, initialBills, initialRooms } from '../mockData';
import type { Patient, Appointment, Bill, Room, User } from '../mockData';

interface AppContextType {
  patients: Patient[];
  appointments: Appointment[];
  bills: Bill[];
  rooms: Room[];
  currentUser: User | null;
  addPatient: (patient: Omit<Patient, 'id' | 'createdAt'>) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt'>) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  deleteAppointment: (id: string) => void;
  addBill: (bill: Omit<Bill, 'id' | 'createdAt'>) => void;
  updateBill: (id: string, updates: Partial<Bill>) => void;
  deleteBill: (id: string) => void;
  updateRoom: (id: string, updates: Partial<Room>) => void;
  registerUser: (user: Omit<User, 'id' | 'createdAt'>) => User;
  loginUser: (mobile: string, password: string) => User | null;
  logoutUser: () => void;
  setCurrentUser: (user: User | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [currentUser, setCurrentUserState] = useState<User | null>(null);
  const [initialized, setInitialized] = useState(false);

  // Initialize data from localStorage or use mock data
  useEffect(() => {
    if (initialized) return;

    const storedPatients = storage.getPatients();
    const storedAppointments = storage.getAppointments();
    const storedBills = storage.getBills();
    const storedRooms = storage.getRooms();
    const storedUser = storage.getCurrentUser();

    // If no data exists, initialize with mock data
    if (storedPatients.length === 0) {
      storage.setPatients(initialPatients);
      setPatients(initialPatients);
    } else {
      setPatients(storedPatients);
    }

    if (storedAppointments.length === 0) {
      storage.setAppointments(initialAppointments);
      setAppointments(initialAppointments);
    } else {
      setAppointments(storedAppointments);
    }

    if (storedBills.length === 0) {
      storage.setBills(initialBills);
      setBills(initialBills);
    } else {
      setBills(storedBills);
    }

    if (storedRooms.length === 0) {
      storage.setRooms(initialRooms);
      setRooms(initialRooms);
    } else {
      setRooms(storedRooms);
    }

    if (storedUser) {
      setCurrentUserState(storedUser);
    }

    setInitialized(true);
  }, [initialized]);

  // Sync state with localStorage
  useEffect(() => {
    if (initialized) {
      storage.setPatients(patients);
    }
  }, [patients, initialized]);

  useEffect(() => {
    if (initialized) {
      storage.setAppointments(appointments);
    }
  }, [appointments, initialized]);

  useEffect(() => {
    if (initialized) {
      storage.setBills(bills);
    }
  }, [bills, initialized]);

  useEffect(() => {
    if (initialized) {
      storage.setRooms(rooms);
    }
  }, [rooms, initialized]);

  useEffect(() => {
    if (currentUser) {
      storage.setCurrentUser(currentUser);
    } else {
      storage.clearCurrentUser();
    }
  }, [currentUser]);

  const addPatient = (patientData: Omit<Patient, 'id' | 'createdAt'>) => {
    const newPatient: Patient = {
      ...patientData,
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      createdAt: new Date().toISOString()
    };
    setPatients([...patients, newPatient]);
  };

  const updatePatient = (id: string, updates: Partial<Patient>) => {
    setPatients(patients.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deletePatient = (id: string) => {
    setPatients(patients.filter(p => p.id !== id));
  };

  const addAppointment = (appointmentData: Omit<Appointment, 'id' | 'createdAt'>) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      createdAt: new Date().toISOString()
    };
    setAppointments([...appointments, newAppointment]);
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, ...updates } : a));
  };

  const deleteAppointment = (id: string) => {
    setAppointments(appointments.filter(a => a.id !== id));
  };

  const addBill = (billData: Omit<Bill, 'id' | 'createdAt'>) => {
    const newBill: Bill = {
      ...billData,
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      createdAt: new Date().toISOString()
    };
    setBills([...bills, newBill]);
  };

  const updateBill = (id: string, updates: Partial<Bill>) => {
    setBills(bills.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const deleteBill = (id: string) => {
    setBills(bills.filter(b => b.id !== id));
  };

  const updateRoom = (id: string, updates: Partial<Room>) => {
    setRooms(rooms.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const registerUser = (userData: Omit<User, 'id' | 'createdAt'>): User => {
    const users = storage.getUsers();
    const newUser: User = {
      ...userData,
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      createdAt: new Date().toISOString()
    };
    storage.setUsers([...users, newUser]);
    return newUser;
  };

  const loginUser = (mobile: string, password: string): User | null => {
    const users = storage.getUsers();
    const user = users.find((u: User) => u.mobile === mobile && u.password === password);
    // In a real app, we'd verify password hash. For demo, we store plain text.
    if (user) {
      setCurrentUserState(user);
      return user;
    }
    return null;
  };

  const logoutUser = () => {
    setCurrentUserState(null);
  };

  const setCurrentUser = (user: User | null) => {
    setCurrentUserState(user);
  };

  return (
    <AppContext.Provider
      value={{
        patients,
        appointments,
        bills,
        rooms,
        currentUser,
        addPatient,
        updatePatient,
        deletePatient,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        addBill,
        updateBill,
        deleteBill,
        updateRoom,
        registerUser,
        loginUser,
        logoutUser,
        setCurrentUser
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

