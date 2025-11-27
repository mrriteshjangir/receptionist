'use client';

import { useApp } from '@/lib/context/AppContext';
import Card from '@/components/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function DashboardPage() {
  const { patients, appointments, bills, currentUser } = useApp();

  const totalAppointments = appointments.length;
  const availableBeds = 980; // Mock data for beds

  const stats = [
    {
      title: 'Total Patients',
      value: patients.length.toLocaleString('en-IN'),
      icon: '👥',
      color: 'bg-[#8574A2]'
    },
    {
      title: 'Total Appointments',
      value: totalAppointments.toLocaleString('en-IN'),
      icon: '📅',
      color: 'bg-[#B39CCB]'
    },
    {
      title: 'Patients Beds',
      value: availableBeds.toLocaleString('en-IN'),
      icon: '🛏️',
      color: 'bg-[#0297A7]'
    }
  ];

  // Get current date info
  const today = new Date();
  const currentMonth = today.toLocaleString('en-IN', { month: 'long', year: 'numeric' });
  const currentDay = today.toLocaleString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

  // Patient Overview Data (Last 8 days) - By Age Stage
  const last8Days = Array.from({ length: 8 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (7 - i));
    const dateStr = date.toISOString().split('T')[0];
    
    // Generate realistic data
    const childCount = Math.floor(Math.random() * 30) + 5;
    const adultCount = Math.floor(Math.random() * 80) + 20;
    const elderCount = Math.floor(Math.random() * 25) + 5;
    
    return {
      date: date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      Child: childCount,
      Adult: adultCount,
      Elder: elderCount
    };
  });

  // Revenue Data (12 months of 2025)
  const revenueData = Array.from({ length: 12 }, (_, i) => {
    const month = new Date(2025, i, 1).toLocaleDateString('default', { month: 'short' });
    const income = Math.floor(Math.random() * 500000) + 200000;
    const expenses = Math.floor(Math.random() * 300000) + 100000;
    return {
      month,
      Income: income,
      Expenses: expenses
    };
  });

  // Appointment status counts
  const confirmedAppointments = appointments.filter(a => a.status === 'scheduled').length;
  const pendingAppointments = appointments.filter(a => a.status === 'scheduled').length;
  const cancelledAppointments = appointments.filter(a => a.status === 'cancelled').length;
  const totalThisWeek = appointments.filter(a => {
    const aptDate = new Date(a.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return aptDate >= weekAgo;
  }).length;

  const todaysAppointments = appointments.filter(a => a.date === today.toISOString().split('T')[0]).length;
  const pendingBills = bills.filter(b => b.status !== 'paid').length;

  // Appointment Overview Data for Pie Chart
  const appointmentData = [
    { name: 'Confirmed', value: confirmedAppointments, color: '#8574A2' },
    { name: 'Pending', value: pendingAppointments, color: '#B39CCB' },
    { name: 'Cancelled', value: cancelledAppointments, color: '#F472B6' }
  ];

  // Calendar data
  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const daysInMonth = getDaysInMonth(today);
  const firstDay = getFirstDayOfMonth(today);
  const calendarDays = Array.from({ length: 42 }, (_, i) => {
    const day = i - firstDay + 1;
    return day > 0 && day <= daysInMonth ? day : null;
  });

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-[#8574A2] via-[#9C88B7] to-[#B39CCB] text-white border-0 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-wide text-white/70">Front Desk Snapshot</p>
            <h1 className="text-2xl font-semibold mt-1">
              Namaste, {currentUser?.name ?? 'Front Desk Officer'}
            </h1>
            <p className="text-sm text-white/80 mt-1">Reception · Mumbai Central OPD · Employee ID PH-REC-01</p>
            <p className="text-sm text-white/80">Contact: +91 {currentUser?.mobile ?? '98234 56780'}</p>
          </div>
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-xs uppercase tracking-wide text-white/70">Today's Appointments</p>
              <p className="text-3xl font-bold">{todaysAppointments.toLocaleString('en-IN')}</p>
              <p className="text-xs text-white/80">{currentDay}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-white/70">Pending Bills</p>
              <p className="text-3xl font-bold">{pendingBills.toLocaleString('en-IN')}</p>
              <p className="text-xs text-white/80">Awaiting cashier confirmation</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-white/70">This Week Follow-ups</p>
              <p className="text-3xl font-bold">{totalThisWeek.toLocaleString('en-IN')}</p>
              <p className="text-xs text-white/80">Includes tele-consult reminders</p>
            </div>
          </div>
        </div>
      </Card>
     {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Grid - Perfect Bottom Alignment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" style={{ gridTemplateRows: 'auto 1fr' }}>
        {/* Left Column - 2/3 width */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          {/* Patient Overview Chart - Row 1 */}
          <Card className="bg-white flex-shrink-0">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Patient Overview</h3>
                <p className="text-sm text-gray-500">By Age Stage</p>
              </div>
              <button className="px-4 py-2 bg-[#8574A2] text-white rounded-lg text-sm font-medium hover:bg-[#756394]">
                Last 8 Day's &gt;
              </button>
            </div>
            
            {/* Age Stage Filters */}
            <div className="flex gap-2 mb-4">
              <button className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                Child
              </button>
              <button className="px-4 py-2 bg-[#8574A2] text-white rounded-full text-sm font-medium">
                Adult
              </button>
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                Elder
              </button>
            </div>

            {/* Bar Chart */}
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={last8Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Bar dataKey="Child" fill="#60A5FA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Adult" fill="#8574A2" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Elder" fill="#9CA3AF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Revenue Chart - Row 2, fills remaining space */}
          <Card className="bg-white flex-1 flex flex-col min-h-0 overflow-hidden">
            <div className="flex items-center justify-between mb-4 flex-shrink-0">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Revenue</h3>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#8574A2]"></div>
                  <span className="text-sm text-gray-600">Income</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#B39CCB]"></div>
                  <span className="text-sm text-gray-600">Expenses</span>
                </div>
                <button className="px-4 py-2 bg-[#8574A2] text-white rounded-lg text-sm font-medium hover:bg-[#756394]">
                  2025 &gt;
                </button>
              </div>
            </div>

            {/* Line Chart - Takes remaining space */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                    tickFormatter={(value) => {
                      if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                      if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
                      return value.toString();
                    }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="Income" 
                    stroke="#8574A2" 
                    strokeWidth={2}
                    dot={{ fill: '#8574A2', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="Expenses" 
                    stroke="#B39CCB" 
                    strokeWidth={2}
                    dot={{ fill: '#B39CCB', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Right Column - 1/3 width */}
        <div className="space-y-6 flex flex-col">
          {/* Calendar - Row 1 */}
          <Card className="bg-white flex-shrink-0">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{currentMonth}</h3>
              <div className="flex gap-2">
                <button className="p-1 hover:bg-gray-100 rounded">&lt;</button>
                <button className="p-1 hover:bg-gray-100 rounded">&gt;</button>
              </div>
            </div>
            
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-xs font-medium text-gray-600 py-1">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, i) => {
                const isToday = day === today.getDate();
                return (
                  <div
                    key={i}
                    className={`text-center text-sm py-2 rounded ${
                      day
                        ? isToday
                          ? 'bg-[#8574A2] text-white font-semibold'
                          : 'text-gray-700 hover:bg-gray-100'
                        : 'text-gray-300'
                    }`}
                  >
                    {day || ''}
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Daily Schedule - Row 2 */}
          <Card className="bg-white flex-shrink-0">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{currentDay}</h3>
              <button className="w-8 h-8 bg-[#8574A2] text-white rounded-lg flex items-center justify-center hover:bg-[#756394]">
                +
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="text-sm font-medium text-gray-800">Morning Staff Meeting</p>
                <p className="text-xs text-gray-500">8:00AM - 9:00AM</p>
              </div>
              <div className="p-3 bg-green-50 border-l-4 border-green-500 rounded">
                <p className="text-sm font-medium text-gray-800">Admit Patients Round</p>
                <p className="text-xs text-gray-500">10:00AM - 12:00PM</p>
              </div>
              <div className="p-3 bg-purple-50 border-l-4 border-[#8574A2] rounded">
                <p className="text-sm font-medium text-gray-800">Training Session</p>
                <p className="text-xs text-gray-500">1:30PM - 3:00PM</p>
              </div>
            </div>
          </Card>

          {/* Appointment Overview - Row 3, fills remaining space to match Revenue */}
          <Card className="bg-white flex-1 flex flex-col min-h-0 overflow-hidden">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex-shrink-0">Appointment Overview</h3>
            
            {/* Donut Chart - Fixed size to prevent overflow */}
            <div className="flex items-center justify-center mb-4 flex-shrink-0" style={{ height: '200px' }}>
              <div className="relative w-full h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={appointmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {appointmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-800">Overall</p>
                    <p className="text-2xl font-semibold text-gray-600">{totalThisWeek}</p>
                    <p className="text-xs text-gray-500">This week</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-2 flex-shrink-0 mt-auto">
              {appointmentData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
