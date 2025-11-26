'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context/AppContext';
import Logo from '@/components/Logo';

export default function Home() {
  const router = useRouter();
  const { currentUser } = useApp();

  useEffect(() => {
    if (currentUser) {
      router.push('/dashboard');
    } else {
      router.push('/auth/login');
    }
  }, [currentUser, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#8574A2]/10 to-[#B39CCB]/10 flex items-center justify-center">
      <div className="text-center">
        <Logo className="mb-4" />
        <p className="text-gray-600">Loading...</p>
      </div>
    </div>
  );
}
