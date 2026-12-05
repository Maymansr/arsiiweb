import { createContext, useContext, useEffect, useState } from 'react';

const AppContext = createContext(null);

const defaultAppointments = [
  { id: 'rdv-1', title: 'Entretien climatisation', professional: 'Nour Bouzid', service: 'Climatisation', date: '2026-11-30', time: '09:30', address: 'Les Jardins, Tunis', estimatedPrice: 100, estimatedDuration: '2 h', status: 'Confirmé', recurring: true },
  { id: 'rdv-2', title: 'Nettoyage du salon', professional: 'Amira Trabelsi', service: 'Nettoyage', date: '2026-12-03', time: '14:00', address: 'La Marsa, Tunis', estimatedPrice: 60, estimatedDuration: '2 h', status: 'Confirmé', recurring: false },
  { id: 'rdv-3', title: 'Réparation plomberie', professional: 'Karim Ben Salem', service: 'Plomberie', date: '2026-12-07', time: '10:00', address: 'Les Berges du Lac, Tunis', estimatedPrice: 80, estimatedDuration: '1 h', status: 'À confirmer', recurring: false },
];

const defaultAvailability = {
  '2026-11-30': [{ id: 'a1', start: '08:00', end: '12:00', type: 'Disponible' }, { id: 'a2', start: '12:00', end: '13:00', type: 'Pause' }, { id: 'a3', start: '13:00', end: '17:00', type: 'Réservé' }],
  '2026-12-01': [{ id: 'a4', start: '09:00', end: '12:00', type: 'Disponible' }, { id: 'a5', start: '14:00', end: '18:00', type: 'Réservé' }],
  '2026-12-02': [{ id: 'a6', start: '08:30', end: '16:30', type: 'Disponible' }],
  '2026-12-03': [{ id: 'a7', start: '09:00', end: '12:00', type: 'Pause' }, { id: 'a8', start: '13:00', end: '17:00', type: 'Disponible' }],
  '2026-12-04': [{ id: 'a9', start: '08:00', end: '15:00', type: 'Indisponible' }],
};

const defaultRequests = [
  { id: 'REQ-1048', customer: 'Meriem K.', service: 'Plomberie', city: 'Tunis', date: '2026-11-30', time: '11:00', status: 'En attente', assignedTo: null },
  { id: 'REQ-1049', customer: 'Sofien A.', service: 'Électricité', city: 'La Marsa', date: '2026-12-01', time: '15:30', status: 'En attente', assignedTo: null },
  { id: 'REQ-1050', customer: 'Leila B.', service: 'Nettoyage', city: 'Sousse', date: '2026-12-02', time: '09:00', status: 'Assignée', assignedTo: 'Amira Trabelsi' },
];

export function AppProvider({ children }) {
  const [appointments, setAppointments] = useState(() => JSON.parse(localStorage.getItem('serbiny-appointments')) || defaultAppointments);
  const [availability, setAvailability] = useState(() => JSON.parse(localStorage.getItem('serbiny-availability')) || defaultAvailability);
  const [availabilityEnabled, setAvailabilityEnabled] = useState(() => localStorage.getItem('serbiny-availability-enabled') !== 'false');
  const [requests, setRequests] = useState(() => JSON.parse(localStorage.getItem('serbiny-requests')) || defaultRequests);
  const [professionals, setProfessionals] = useState(() => JSON.parse(localStorage.getItem('serbiny-professional-status')) || [
    { name: 'Karim Ben Salem', status: 'Disponible', jobs: 86 },
    { name: 'Amira Trabelsi', status: 'Disponible', jobs: 64 },
    { name: 'Youssef Gharsalli', status: 'Occupé', jobs: 52 },
  ]);

  useEffect(() => localStorage.setItem('serbiny-appointments', JSON.stringify(appointments)), [appointments]);
  useEffect(() => localStorage.setItem('serbiny-availability', JSON.stringify(availability)), [availability]);
  useEffect(() => localStorage.setItem('serbiny-availability-enabled', String(availabilityEnabled)), [availabilityEnabled]);
  useEffect(() => localStorage.setItem('serbiny-requests', JSON.stringify(requests)), [requests]);
  useEffect(() => localStorage.setItem('serbiny-professional-status', JSON.stringify(professionals)), [professionals]);

  function createAppointment(service, professional, date, time, details = {}) {
    setAppointments((current) => [...current, {
      id: `rdv-${Date.now()}`, title: `Intervention ${service}`, professional: professional?.name || 'À confirmer',
      service, date, time, address: details.address || 'Tunis', estimatedPrice: details.estimatedPrice,
      estimatedDuration: details.estimatedDuration, status: 'Confirmé', recurring: false,
    }]);
  }

  function updateAppointment(id, changes) {
    setAppointments((current) => current.map((item) => item.id === id ? { ...item, ...changes } : item));
  }

  function cancelAppointment(id) {
    setAppointments((current) => current.filter((item) => item.id !== id));
  }

  function assignRequest(requestId, professionalName) {
    setRequests((current) => current.map((item) => item.id === requestId
      ? { ...item, assignedTo: professionalName, status: 'Assignée' }
      : item));
  }

  return (
    <AppContext.Provider value={{
      appointments, createAppointment, updateAppointment, cancelAppointment,
      availability, setAvailability, availabilityEnabled, setAvailabilityEnabled,
      requests, assignRequest, professionals, setProfessionals,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
