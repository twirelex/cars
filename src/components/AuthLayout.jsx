import { Navigate } from 'react-router-dom';
import { Car } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function AuthLayout({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return null;

  // If already logged in, redirect to main app
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0b0b0b] flex flex-col items-center justify-center p-4">
      <div className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
          <Car className="text-white" size={24} />
        </div>
        <div>
          <h1 className="font-bold text-xl dark:text-[#efe9d8]">CarConnect</h1>
          <p className="text-xs text-gray-500 dark:text-[#c2ae70]">Nigeria</p>
        </div>
      </div>
      <div className="w-full max-w-md">
        {children}
      </div>
    </div>
  );
}
