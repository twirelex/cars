import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function PasswordResetPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { resetPassword } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const result = resetPassword(email);
    if (result.success) {
      setSent(true);
    } else {
      setError(result.error);
    }
    setIsSubmitting(false);
  };

  if (sent) {
    return (
      <div className="bg-white dark:bg-[#0b0b0b] rounded-2xl shadow-sm p-6 sm:p-8 text-center">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-green-500" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-[#efe9d8] mb-2">Check Your Email</h2>
        <p className="text-sm text-gray-500 dark:text-[#c2ae70] mb-6">
          We've sent a password reset link to <span className="font-medium text-gray-700 dark:text-[#c2ae70]">{email}</span>. Please check your inbox.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300"
        >
          <ArrowLeft size={16} /> Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#0b0b0b] rounded-2xl shadow-sm p-6 sm:p-8">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-[#efe9d8]">Reset Your Password</h2>
        <p className="text-sm text-gray-500 dark:text-[#c2ae70] mt-1">Enter your email and we'll send you a reset link</p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Email</label>
          <div className="relative">
            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-[#efe9d8]0" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!email || isSubmitting}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>

      <div className="text-center mt-6">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300"
        >
          <ArrowLeft size={16} /> Back to Sign In
        </Link>
      </div>
    </div>
  );
}
