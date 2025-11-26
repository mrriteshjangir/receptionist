'use client';

import { useState } from 'react';
import { useApp } from '@/lib/context/AppContext';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Input from '@/components/Input';
import type { Patient, Room } from '@/lib/mockData';

export default function PatientsPage() {
  const { patients, rooms, addPatient, updatePatient, deletePatient, updateRoom } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState<'list' | 'rooms'>('list');
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    emergencyContact: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.age.trim()) newErrors.age = 'Age is required';
    if (!formData.mobile.trim()) newErrors.mobile = 'Mobile is required';
    else if (!/^[6-9]\d{9}$/.test(formData.mobile)) newErrors.mobile = 'Invalid mobile number';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    addPatient({
      name: formData.name,
      age: parseInt(formData.age),
      mobile: formData.mobile,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      emergencyContact: formData.emergencyContact || undefined
    });

    setFormData({
      name: '',
      age: '',
      mobile: '',
      address: '',
      city: '',
      state: '',
      emergencyContact: ''
    });
    setShowForm(false);
    setErrors({});
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.mobile.includes(searchTerm) ||
    patient.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const availableRooms = rooms.filter(r => r.status === 'available');
  const occupiedRooms = rooms.filter(r => r.status === 'occupied');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Patient Registration</h1>
          <p className="text-gray-600 mt-1">Manage patient records and room availability</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={selectedSection === 'list' ? 'primary' : 'outline'}
            onClick={() => setSelectedSection('list')}
          >
            Patient List
          </Button>
          <Button
            variant={selectedSection === 'rooms' ? 'primary' : 'outline'}
            onClick={() => setSelectedSection('rooms')}
          >
            Room/Bed Availability
          </Button>
        </div>
      </div>

      {selectedSection === 'list' && (
        <>
          <div className="flex gap-4 items-center">
            <Input
              placeholder="Search by name, mobile, or city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button onClick={() => setShowForm(!showForm)}>
              {showForm ? 'Cancel' : '+ Add New Patient'}
            </Button>
          </div>

          {showForm && (
            <Card>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Patient</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name *"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                  />
                  <Input
                    label="Age *"
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleChange}
                    error={errors.age}
                  />
                  <Input
                    label="Mobile Number *"
                    name="mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => {
                      const numericValue = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setFormData(prev => ({ ...prev, mobile: numericValue }));
                      if (errors.mobile) {
                        setErrors(prev => ({ ...prev, mobile: '' }));
                      }
                    }}
                    error={errors.mobile}
                    maxLength={10}
                    placeholder="9876543210"
                  />
                  <Input
                    label="Address *"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    error={errors.address}
                  />
                  <Input
                    label="City *"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    error={errors.city}
                  />
                  <Input
                    label="State *"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    error={errors.state}
                  />
                  <Input
                    label="Emergency Contact"
                    name="emergencyContact"
                    type="tel"
                    value={formData.emergencyContact}
                    onChange={handleChange}
                    maxLength={10}
                  />
                </div>
                <Button type="submit" className="w-full md:w-auto">
                  Register Patient
                </Button>
              </form>
            </Card>
          )}

          <div className="grid grid-cols-1 gap-4">
            {filteredPatients.length === 0 ? (
              <Card>
                <p className="text-center text-gray-500 py-8">No patients found</p>
              </Card>
            ) : (
              filteredPatients.map((patient) => (
                <Card key={patient.id}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800">{patient.name}</h3>
                      <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Age:</span> {patient.age} years
                        </div>
                        <div>
                          <span className="font-medium">Mobile:</span> {patient.mobile}
                        </div>
                        <div>
                          <span className="font-medium">City:</span> {patient.city}
                        </div>
                        <div>
                          <span className="font-medium">State:</span> {patient.state}
                        </div>
                      </div>
                      {patient.emergencyContact && (
                        <div className="mt-2 text-sm text-gray-600">
                          <span className="font-medium">Emergency Contact:</span> {patient.emergencyContact}
                        </div>
                      )}
                      <div className="mt-2 text-sm text-gray-500">
                        <span className="font-medium">Address:</span> {patient.address}, {patient.city}, {patient.state}
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </>
      )}

      {selectedSection === 'rooms' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Room & Bed Availability</h2>
            <p className="text-sm text-gray-600 mb-4">
              Manage room and bed assignments for emergency cases
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">
                  Available Rooms ({availableRooms.length})
                </h3>
                <div className="space-y-2">
                  {availableRooms.length === 0 ? (
                    <p className="text-gray-500 text-sm">No available rooms</p>
                  ) : (
                    availableRooms.map((room) => (
                      <div
                        key={room.id}
                        className="p-3 bg-green-50 border border-green-200 rounded-lg"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-medium">Room {room.roomNumber} - Bed {room.bedNumber}</span>
                            <span className="ml-2 text-xs text-gray-600 capitalize">({room.type})</span>
                          </div>
                          <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">Available</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">
                  Occupied Rooms ({occupiedRooms.length})
                </h3>
                <div className="space-y-2">
                  {occupiedRooms.length === 0 ? (
                    <p className="text-gray-500 text-sm">No occupied rooms</p>
                  ) : (
                    occupiedRooms.map((room) => (
                      <div
                        key={room.id}
                        className="p-3 bg-red-50 border border-red-200 rounded-lg"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div>
                            <span className="font-medium">Room {room.roomNumber} - Bed {room.bedNumber}</span>
                            <span className="ml-2 text-xs text-gray-600 capitalize">({room.type})</span>
                          </div>
                          <span className="text-xs bg-red-500 text-white px-2 py-1 rounded">Occupied</span>
                        </div>
                        {room.patientName && (
                          <div className="text-sm text-gray-600">
                            Patient: {room.patientName}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

