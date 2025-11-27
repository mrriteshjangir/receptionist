'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/lib/context/AppContext';

export default function Header() {
  const { currentUser } = useApp();
  const greeting = currentUser ? `Namaste, ${currentUser.name.split(' ')[0]}!` : 'Namaste!';
  const subText = 'Prime Multispeciality Hospital · Mumbai, Maharashtra';
  const shiftLabel = 'Front Desk · Morning Shift (8:00 AM - 5:00 PM)';
  const [hospitalTime, setHospitalTime] = useState('');

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata'
    };
    const updateTime = () => {
      setHospitalTime(new Intl.DateTimeFormat('en-IN', options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const formatMobile = (mobile?: string) => {
    if (!mobile) return 'Duty Desk';
    return `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`;
  };

  return (
    <header className="bg-gray-100 border-b border-gray-200 px-6 fixed top-0 right-0 left-64 z-10 h-16 flex items-center">
      <div className="flex flex-wrap items-center gap-4 w-full">
        <div className="flex flex-1 min-w-[320px] items-center gap-6">
          <div className="min-w-[220px] flex-1">
            <h2 className="text-lg font-semibold text-gray-800 whitespace-nowrap">{greeting}</h2>
            <p className="text-xs text-gray-500">{subText}</p>
          </div>
          
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8574A2] focus:border-transparent bg-white"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                🔍
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 ml-auto shrink-0">
          <div className="text-xs text-gray-500 text-right hidden md:block">
            <p className="font-semibold text-gray-700">Hospital Time</p>
            <p>{hospitalTime || '--:--'}</p>
          </div>
          <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors" aria-label="Notifications">
            <span className="text-xl">🔔</span>
          </button>
          <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors" aria-label="Settings">
            <span className="text-xl">⚙️</span>
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-gray-300">
            <div className="w-10 h-10 bg-[#8574A2] rounded-full flex items-center justify-center text-white font-semibold">
              {(currentUser?.name || 'Desk').charAt(0).toUpperCase()}
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-800">{currentUser?.name ?? 'Front Desk Officer'}</p>
              <p className="text-xs text-gray-500 capitalize">{shiftLabel}</p>
              <p className="text-xs text-gray-500">{formatMobile(currentUser?.mobile)}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
