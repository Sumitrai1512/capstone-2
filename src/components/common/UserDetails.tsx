import React from 'react';
import Image from 'next/image';
import { useAppSelector } from '@/store/hooks';

const UserDetails: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth);

  // Fallback user data if no user in store
  const displayUser = user || {
    name: "Demo User",
    email: "demo@example.com",
    id: "demo123"
  };

  return (
    <div className="max-w-sm mx-auto mt-10 p-8 rounded-2xl shadow-2xl bg-white font-sans transition-all hover:scale-105 hover:shadow-blue-200">
      <div className="flex items-center mb-6">
        <Image
          src="https://randomuser.me/api/portraits/men/75.jpg"
          alt="User Avatar"
          width={80}
          height={80}
          className="w-20 h-20 rounded-full object-cover mr-6 border-4 border-blue-600 shadow-lg"
        />
        <div>
          <h2 className="m-0 text-2xl font-bold text-blue-700 tracking-wide">{displayUser.name}</h2>
          <p className="mt-1 text-gray-600 text-base font-medium">User ID: {displayUser.id}</p>
        </div>
      </div>
      <div className="border-t border-gray-200 pt-6">
        <p className="mb-3 text-gray-800 flex items-center">
          <span className="inline-block mr-2 text-blue-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M16 12a4 4 0 01-8 0m8 0a4 4 0 01-8 0m8 0V8a4 4 0 00-8 0v4m8 0v4a4 4 0 01-8 0v-4" />
            </svg>
          </span>
          <strong className="mr-1">Email:</strong> {displayUser.email}
        </p>
      </div>
    </div>
  );
};

export default UserDetails;
