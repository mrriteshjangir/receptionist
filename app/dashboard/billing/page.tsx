'use client';

import { useState } from 'react';
import { useApp } from '@/lib/context/AppContext';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Input from '@/components/Input';
import type { Bill, BillItem } from '@/lib/mockData';

export default function BillingPage() {
  const { bills, patients, addBill, updateBill, deleteBill } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<'all' | 'pending' | 'paid'>('all');
  const [formData, setFormData] = useState({
    patientId: '',
    items: [{ description: '', quantity: 1, amount: 0 }] as BillItem[]
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paymentForm, setPaymentForm] = useState<{ billId: string; amount: number } | null>(null);

  const pendingBills = bills.filter(b => b.status === 'pending' || b.status === 'partial');
  const paidBills = bills.filter(b => b.status === 'paid');

  const displayedBills = 
    viewMode === 'pending' ? pendingBills :
    viewMode === 'paid' ? paidBills :
    bills;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleItemChange = (index: number, field: keyof BillItem, value: string | number) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { description: '', quantity: 1, amount: 0 }]
    }));
  };

  const removeItem = (index: number) => {
    if (formData.items.length > 1) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index)
      }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.patientId) newErrors.patientId = 'Patient is required';
    if (formData.items.some(item => !item.description.trim())) {
      newErrors.items = 'All items must have a description';
    }
    if (formData.items.some(item => item.amount <= 0)) {
      newErrors.items = 'All items must have a valid amount';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const patient = patients.find(p => p.id === formData.patientId);
    if (!patient) return;

    const totalAmount = formData.items.reduce((sum, item) => sum + (item.quantity * item.amount), 0);

    addBill({
      patientId: formData.patientId,
      patientName: patient.name,
      date: new Date().toISOString().split('T')[0],
      items: formData.items,
      totalAmount,
      paidAmount: 0,
      status: 'pending'
    });

    setFormData({
      patientId: '',
      items: [{ description: '', quantity: 1, amount: 0 }]
    });
    setShowForm(false);
    setErrors({});
  };

  const handlePayment = (bill: Bill) => {
    const remaining = bill.totalAmount - bill.paidAmount;
    setPaymentForm({ billId: bill.id, amount: remaining });
  };

  const submitPayment = () => {
    if (!paymentForm) return;

    const bill = bills.find(b => b.id === paymentForm.billId);
    if (!bill) return;

    const newPaidAmount = bill.paidAmount + paymentForm.amount;
    const status = newPaidAmount >= bill.totalAmount ? 'paid' : newPaidAmount > 0 ? 'partial' : 'pending';

    updateBill(paymentForm.billId, {
      paidAmount: newPaidAmount,
      status
    });

    setPaymentForm(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this bill?')) {
      deleteBill(id);
    }
  };

  const totalAmount = formData.items.reduce((sum, item) => sum + (item.quantity * item.amount), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Billing</h1>
          <p className="text-gray-600 mt-1">Generate bills and manage payments</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Generate Bill'}
        </Button>
      </div>

      <div className="flex gap-2">
        <Button
          variant={viewMode === 'all' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setViewMode('all')}
        >
          All Bills ({bills.length})
        </Button>
        <Button
          variant={viewMode === 'pending' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setViewMode('pending')}
        >
          Pending ({pendingBills.length})
        </Button>
        <Button
          variant={viewMode === 'paid' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setViewMode('paid')}
        >
          Paid ({paidBills.length})
        </Button>
      </div>

      {showForm && (
        <Card>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Generate New Bill</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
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
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">Bill Items *</label>
                <Button type="button" size="sm" onClick={addItem}>
                  + Add Item
                </Button>
              </div>
              {errors.items && (
                <p className="text-sm text-red-500 mb-2">{errors.items}</p>
              )}
              <div className="space-y-2">
                {formData.items.map((item, index) => (
                  <div key={index} className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-5">
                      <Input
                        placeholder="Description"
                        value={item.description}
                        onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                      />
                    </div>
                    <div className="col-span-2">
                      <Input
                        type="number"
                        placeholder="Qty"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value) || 1)}
                        min="1"
                      />
                    </div>
                    <div className="col-span-3">
                      <Input
                        type="number"
                        placeholder="Amount"
                        value={item.amount}
                        onChange={(e) => handleItemChange(index, 'amount', parseFloat(e.target.value) || 0)}
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <div className="col-span-1">
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => removeItem(index)}
                        disabled={formData.items.length === 1}
                      >
                        ×
                      </Button>
                    </div>
                    <div className="col-span-1 text-right text-sm font-medium">
                      ₹{(item.quantity * item.amount).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total Amount:</span>
                  <span className="text-2xl font-bold text-[#8574A2]">₹{totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full md:w-auto">
              Generate Bill
            </Button>
          </form>
        </Card>
      )}

      {paymentForm && (
        <Card className="bg-yellow-50 border-yellow-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Add Payment</h3>
          <div className="space-y-4">
            <Input
              label="Payment Amount"
              type="number"
              value={paymentForm.amount}
              onChange={(e) => setPaymentForm({ ...paymentForm, amount: parseFloat(e.target.value) || 0 })}
              min="0"
              step="0.01"
            />
            <div className="flex gap-2">
              <Button onClick={submitPayment}>Add Payment</Button>
              <Button variant="outline" onClick={() => setPaymentForm(null)}>Cancel</Button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4">
        {displayedBills.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500 py-8">No bills found</p>
          </Card>
        ) : (
          displayedBills.map((bill) => {
            const remaining = bill.totalAmount - bill.paidAmount;
            return (
              <Card key={bill.id}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">{bill.patientName}</h3>
                      <span className={`text-xs px-2 py-1 rounded ${
                        bill.status === 'paid' ? 'bg-green-100 text-green-800' :
                        bill.status === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {bill.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mb-3">
                      <span className="font-medium">Date:</span> {new Date(bill.date).toLocaleDateString('en-IN')}
                    </div>
                    <div className="space-y-1 mb-4">
                      {bill.items.map((item, index) => (
                        <div key={index} className="text-sm text-gray-600 flex justify-between">
                          <span>{item.description} (Qty: {item.quantity})</span>
                          <span>₹{(item.quantity * item.amount).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t pt-3 space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-gray-700">Total Amount:</span>
                        <span className="font-semibold">₹{bill.totalAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-gray-700">Paid Amount:</span>
                        <span className="text-green-600">₹{bill.paidAmount.toLocaleString()}</span>
                      </div>
                      {remaining > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-gray-700">Pending:</span>
                          <span className="text-red-600 font-semibold">₹{remaining.toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 ml-4">
                    {bill.status !== 'paid' && (
                      <Button
                        size="sm"
                        onClick={() => handlePayment(bill)}
                      >
                        Add Payment
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(bill.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}

