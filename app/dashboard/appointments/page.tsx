'use client';

import { useState } from 'react';
import { useApp } from '@/lib/context/AppContext';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Input from '@/components/Input';
import type { Appointment } from '@/lib/mockData';

const doctorNames = [
  'Dr. Rajesh Kumar', 'Dr. Priya Sharma', 'Dr. Amit Patel', 'Dr. Kavita Singh',
  'Dr. Ravi Verma', 'Dr. Sunita Gupta', 'Dr. Vikram Reddy', 'Dr. Anjali Mehta'
];

export default function AppointmentsPage() {
  const { appointments, patients, addAppointment, updateAppointment, deleteAppointment } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<'today' | 'upcoming' | 'all'>('today');
  const [formData, setFormData] = useState({
    patientId: '',
    date: '',
    time: '',
    doctorName: '',
    reason: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);

  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(apt => apt.date === today && apt.status === 'scheduled');
  const upcomingAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.date);
    const todayDate = new Date(today);
    return aptDate > todayDate && apt.status === 'scheduled';
  });

  const displayedAppointments = 
    viewMode === 'today' ? todayAppointments :
    viewMode === 'upcoming' ? upcomingAppointments :
    appointments.filter(apt => apt.status === 'scheduled');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.patientId) newErrors.patientId = 'Patient is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (!formData.doctorName) newErrors.doctorName = 'Doctor is required';
    if (!formData.reason) newErrors.reason = 'Reason is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const patient = patients.find(p => p.id === formData.patientId);
    if (!patient) return;

    if (editingId) {
      updateAppointment(editingId, {
        patientId: formData.patientId,
        patientName: patient.name,
        date: formData.date,
        time: formData.time,
        doctorName: formData.doctorName,
        reason: formData.reason
      });
      setEditingId(null);
    } else {
      addAppointment({
        patientId: formData.patientId,
        patientName: patient.name,
        date: formData.date,
        time: formData.time,
        doctorName: formData.doctorName,
        reason: formData.reason,
        status: 'scheduled'
      });
    }

    setFormData({
      patientId: '',
      date: '',
      time: '',
      doctorName: '',
      reason: ''
    });
    setShowForm(false);
    setErrors({});
  };

  const handleEdit = (appointment: Appointment) => {
    setFormData({
      patientId: appointment.patientId,
      date: appointment.date,
      time: appointment.time,
      doctorName: appointment.doctorName,
      reason: appointment.reason
    });
    setEditingId(appointment.id);
    setShowForm(true);
  };

  const handleCancel = (id: string) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      updateAppointment(id, { status: 'cancelled' });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this appointment?')) {
      deleteAppointment(id);
    }
  };

  const resetForm = () => {
    setFormData({
      patientId: '',
      date: '',
      time: '',
      doctorName: '',
      reason: ''
    });
    setEditingId(null);
    setShowForm(false);
    setErrors({});
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Appointments</h1>
          <p className="text-gray-600 mt-1">Manage patient appointments</p>
        </div>
        <Button onClick={() => {
          resetForm();
          setShowForm(!showForm);
        }}>
          {showForm ? 'Cancel' : '+ Book Appointment'}
        </Button>
      </div>

      <div className="flex gap-2">
        <Button
          variant={viewMode === 'today' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setViewMode('today')}
        >
          Today&apos;s Schedule ({todayAppointments.length})
        </Button>
        <Button
          variant={viewMode === 'upcoming' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setViewMode('upcoming')}
        >
          Upcoming ({upcomingAppointments.length})
        </Button>
        <Button
          variant={viewMode === 'all' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setViewMode('all')}
        >
          All Appointments
        </Button>
      </div>

      {showForm && (
        <Card>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            {editingId ? 'Reschedule Appointment' : 'Book New Appointment'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Patient *
                </label>
                <select
                  name="patientId"
                  value={formData.patientId}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8574A2] ${
                    errors.patientId ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Patient</option>
                  {patients.map(patient => (
                    <option key={patient.id} value={patient.id}>
                      {patient.name} ({patient.mobile})
                    </option>
                  ))}
                </select>
                {errors.patientId && (
                  <p className="mt-1 text-sm text-red-500">{errors.patientId}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Doctor *
                </label>
                <select
                  name="doctorName"
                  value={formData.doctorName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8574A2] ${
                    errors.doctorName ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Doctor</option>
                  {doctorNames.map(doctor => (
                    <option key={doctor} value={doctor}>{doctor}</option>
                  ))}
                </select>
                {errors.doctorName && (
                  <p className="mt-1 text-sm text-red-500">{errors.doctorName}</p>
                )}
              </div>

              <Input
                label="Date *"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                error={errors.date}
                min={today}
              />

              <Input
                label="Time *"
                name="time"
                type="time"
                value={formData.time}
                onChange={handleChange}
                error={errors.time}
              />

              <div className="md:col-span-2">
                <Input
                  label="Reason for Visit *"
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  error={errors.reason}
                  placeholder="e.g., General Checkup, Fever, Follow-up"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit">
                {editingId ? 'Update Appointment' : 'Book Appointment'}
              </Button>
              <Button type="button" variant="outline" onClick={resetForm}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4">
        {displayedAppointments.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500 py-8">No appointments found</p>
          </Card>
        ) : (
          displayedAppointments.map((appointment) => (
            <Card key={appointment.id}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">{appointment.patientName}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${
                      appointment.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                      appointment.status === 'completed' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Date:</span> {new Date(appointment.date).toLocaleDateString('en-IN')}
                    </div>
                    <div>
                      <span className="font-medium">Time:</span> {appointment.time}
                    </div>
                    <div>
                      <span className="font-medium">Doctor:</span> {appointment.doctorName}
                    </div>
                    <div>
                      <span className="font-medium">Reason:</span> {appointment.reason}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  {appointment.status === 'scheduled' && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(appointment)}
                      >
                        Reschedule
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleCancel(appointment.id)}
                      >
                        Cancel
                      </Button>
                    </>
                  )}
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(appointment.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

