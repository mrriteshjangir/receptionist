'use client';

import React, { createContext, useContext, useState, useEffect, useSyncExternalStore, ReactNode } from 'react';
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
  setCurrentUser: (user: User | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const defaultUser: User = {
  id: 'front-desk-sakshi',
  name: 'Sakshi Rao',
  role: 'receptionist',
  mobile: '9823456780',
  password: 'namaste@123',
  createdAt: '2024-10-01T09:00:00+05:30'
};

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function AppProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(subscribeToHydration, getClientSnapshot, getServerSnapshot);
  return hydrated ? <HydratedAppProvider>{children}</HydratedAppProvider> : null;
}

function HydratedAppProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(() => {
    const stored = storage.getPatients();
    return stored.length ? stored : initialPatients;
  });
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const stored = storage.getAppointments();
    return stored.length ? stored : initialAppointments;
  });
  const [bills, setBills] = useState<Bill[]>(() => {
    const stored = storage.getBills();
    return stored.length ? stored : initialBills;
  });
  const [rooms, setRooms] = useState<Room[]>(() => {
    const stored = storage.getRooms();
    return stored.length ? stored : initialRooms;
  });
  const [currentUser, setCurrentUserState] = useState<User | null>(() => storage.getCurrentUser() || defaultUser);
  const initialized = true;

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

