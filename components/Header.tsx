'use client';

import { useApp } from '@/lib/context/AppContext';

export default function Header() {
  const { currentUser } = useApp();

  return (
    <header className="bg-gray-100 border-b border-gray-200 px-6 fixed top-0 right-0 left-64 z-10 h-16 flex items-center">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1 flex items-center gap-6">
          <h2 className="text-lg font-semibold text-gray-800 whitespace-nowrap">Welcome Back!</h2>
          
          <div className="flex-1 max-w-md">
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

        <div className="flex items-center gap-4">
          {currentUser && (
            <>
              <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                <span className="text-xl">🔔</span>
              </button>
              <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                <span className="text-xl">⚙️</span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-300">
                <div className="w-10 h-10 bg-[#8574A2] rounded-full flex items-center justify-center text-white font-semibold">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-800">{currentUser.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{currentUser.role}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
