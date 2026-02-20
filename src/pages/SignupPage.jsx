import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Car, Store, ChevronLeft, CheckCircle, Eye, EyeOff, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const LOCATIONS = [
  'Lagos - Lekki',
  'Lagos - Ikeja',
  'Lagos - VI',
  'Lagos - Berger',
  'Lagos - Mainland',
  'Abuja - Wuse',
  'Abuja - Garki',
  'Abuja - Maitama',
  'Port Harcourt',
  'Other',
];

const ROLES = [
  {
    value: 'buyer',
    label: 'Buyer',
    icon: Search,
    description: 'Browse and buy cars from verified dealers and sellers',
  },
  {
    value: 'seller',
    label: 'Private Seller',
    icon: Car,
    description: 'List and sell your personal cars on the marketplace',
  },
  {
    value: 'dealer',
    label: 'Dealer',
    icon: Store,
    description: 'Manage your dealership, inventory, and customer inquiries',
  },
];

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+234 ');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [location, setLocation] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [cacRegNumber, setCacRegNumber] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [bvn, setBvn] = useState('');
  const [nin, setNin] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const totalSteps = (role === 'dealer' || role === 'seller') ? 3 : 2;

  const validateStep2 = () => {
    if (!name.trim()) return 'Full name is required';
    if (!email.trim()) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email';
    if (!phone.trim() || phone.trim() === '+234') return 'Phone number is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    if (password !== confirmPassword) return 'Passwords do not match';
    if (!location) return 'Please select your location';
    return null;
  };

  const validateStep3Dealer = () => {
    if (!businessName.trim()) return 'Business name is required';
    if (!cacRegNumber.trim()) return 'CAC registration number is required';
    if (!businessAddress.trim()) return 'Business address is required';
    return null;
  };

  const validateStep3Seller = () => {
    if (!bvn.trim()) return 'BVN is required';
    if (!/^\d{11}$/.test(bvn.trim())) return 'BVN must be exactly 11 digits';
    if (!nin.trim()) return 'NIN is required';
    if (!/^\d{11}$/.test(nin.trim())) return 'NIN must be exactly 11 digits';
    return null;
  };

  const handleNext = () => {
    setError('');
    if (step === 2) {
      const err = validateStep2();
      if (err) { setError(err); return; }
      if (role === 'buyer') {
        handleSubmit();
        return;
      }
    }
    if (step === 3) {
      const err = role === 'dealer' ? validateStep3Dealer() : validateStep3Seller();
      if (err) { setError(err); return; }
      handleSubmit();
      return;
    }
    setStep(step + 1);
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    const userData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      phone: phone.trim(),
      location,
      role,
      bvn: role === 'seller' ? bvn.trim() : null,
      nin: role === 'seller' ? nin.trim() : null,
      businessName: role === 'dealer' ? businessName.trim() : null,
      cacRegNumber: role === 'dealer' ? cacRegNumber.trim() : null,
      businessAddress: role === 'dealer' ? businessAddress.trim() : null,
      businessDescription: role === 'dealer' ? businessDescription.trim() : null,
    };
    const result = signup(userData);
    if (result.success) {
      navigate('/', { replace: true });
    } else {
      setError(result.error);
      setIsSubmitting(false);
    }
  };

  const stepLabels = role === 'dealer' ? ['Role', 'Info', 'Business'] : role === 'seller' ? ['Role', 'Info', 'Verify'] : ['Role', 'Info'];

  return (
    <div className="bg-white dark:bg-[#0b0b0b] rounded-2xl shadow-sm p-6 sm:p-8">
      {/* Progress indicator */}
      <div className="flex items-center justify-center gap-0 mb-8">
        {stepLabels.map((label, i) => {
          const stepNum = i + 1;
          const isActive = step === stepNum;
          const isCompleted = step > stepNum;
          return (
            <div key={label} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  isCompleted ? 'bg-green-500 text-white' :
                  isActive ? 'bg-blue-600 text-white' :
                  'bg-gray-200 dark:bg-[#473d1e] text-gray-500 dark:text-[#c2ae70]'
                }`}>
                  {isCompleted ? <CheckCircle size={16} /> : stepNum}
                </div>
                <span className={`text-xs mt-1 ${isActive ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-400 dark:text-[#efe9d8]0'}`}>
                  {label}
                </span>
              </div>
              {i < stepLabels.length - 1 && (
                <div className={`w-12 sm:w-16 h-0.5 mx-1 mb-5 ${
                  step > stepNum ? 'bg-green-500' : 'bg-gray-200 dark:bg-[#473d1e]'
                }`} />
              )}
            </div>
          );
        })}
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {/* Step 1: Role Selection */}
      {step === 1 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-[#efe9d8] text-center mb-1">How will you use CarConnect?</h2>
          <p className="text-sm text-gray-500 dark:text-[#c2ae70] text-center mb-6">Select the option that best describes you</p>

          <div className="space-y-3">
            {ROLES.map(({ value, label, icon: Icon, description }) => (
              <button
                key={value}
                onClick={() => { setRole(value); setError(''); }}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                  role === value
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-[#6b5c2e] hover:border-gray-300 dark:hover:border-gray-500'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                  role === value ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-[#262222] text-gray-500 dark:text-[#c2ae70]'
                }`}>
                  <Icon size={22} />
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${role === value ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-[#efe9d8]'}`}>{label}</p>
                  <p className="text-xs text-gray-500 dark:text-[#c2ae70] mt-0.5">{description}</p>
                </div>
                {role === value && (
                  <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                )}
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={!role}
            className="w-full mt-6 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}

      {/* Step 2: Basic Info */}
      {step === 2 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-[#efe9d8] text-center mb-1">Your Information</h2>
          <p className="text-sm text-gray-500 dark:text-[#c2ae70] text-center mb-6">Tell us a bit about yourself</p>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Chidi Okonkwo"
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234 801 234 5678"
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full px-3 pr-10 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-[#efe9d8]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Location</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-[#262222]"
              >
                <option value="">Select your location</option>
                {LOCATIONS.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => { setStep(1); setError(''); }}
              className="flex items-center gap-1 px-4 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm font-medium text-gray-700 dark:text-[#c2ae70] hover:bg-gray-50 dark:hover:bg-[#262222] transition-colors"
            >
              <ChevronLeft size={16} /> Back
            </button>
            <button
              onClick={handleNext}
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating account...' : role === 'buyer' ? 'Create Account' : 'Next'}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Dealer Business Info */}
      {step === 3 && role === 'dealer' && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-[#efe9d8] text-center mb-1">Business Information</h2>
          <p className="text-sm text-gray-500 dark:text-[#c2ae70] text-center mb-6">Tell us about your dealership</p>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Dealership / Business Name</label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Ahmed Motors"
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">CAC Registration Number</label>
              <input
                type="text"
                value={cacRegNumber}
                onChange={(e) => setCacRegNumber(e.target.value)}
                placeholder="e.g. RC-1234567"
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-400 dark:text-[#efe9d8]0 mt-1">Corporate Affairs Commission registration number</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Business Address</label>
              <input
                type="text"
                value={businessAddress}
                onChange={(e) => setBusinessAddress(e.target.value)}
                placeholder="e.g. 45 Admiralty Way, Lekki, Lagos"
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">About Your Business</label>
              <textarea
                value={businessDescription}
                onChange={(e) => setBusinessDescription(e.target.value.slice(0, 200))}
                placeholder="Brief description of your dealership..."
                rows={3}
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-400 dark:text-[#efe9d8]0 mt-1 text-right">{businessDescription.length}/200</p>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => { setStep(2); setError(''); }}
              className="flex items-center gap-1 px-4 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm font-medium text-gray-700 dark:text-[#c2ae70] hover:bg-gray-50 dark:hover:bg-[#262222] transition-colors"
            >
              <ChevronLeft size={16} /> Back
            </button>
            <button
              onClick={handleNext}
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating account...' : 'Create Account'}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Private Seller Verification */}
      {step === 3 && role === 'seller' && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-[#efe9d8] text-center mb-1">Identity Verification</h2>
          <p className="text-sm text-gray-500 dark:text-[#c2ae70] text-center mb-6">We need your BVN and NIN to verify your identity</p>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mb-4 flex items-start gap-2">
            <Shield size={18} className="text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
            <p className="text-xs text-blue-700 dark:text-blue-300">Your BVN and NIN are securely stored and used only for identity verification. This helps protect buyers and build trust on the platform.</p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Bank Verification Number (BVN)</label>
              <input
                type="text"
                inputMode="numeric"
                value={bvn}
                onChange={(e) => setBvn(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))}
                placeholder="Enter your 11-digit BVN"
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-400 dark:text-[#efe9d8]0 mt-1">{bvn.length}/11 digits</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">National Identification Number (NIN)</label>
              <input
                type="text"
                inputMode="numeric"
                value={nin}
                onChange={(e) => setNin(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))}
                placeholder="Enter your 11-digit NIN"
                className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-400 dark:text-[#efe9d8]0 mt-1">{nin.length}/11 digits</p>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => { setStep(2); setError(''); }}
              className="flex items-center gap-1 px-4 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm font-medium text-gray-700 dark:text-[#c2ae70] hover:bg-gray-50 dark:hover:bg-[#262222] transition-colors"
            >
              <ChevronLeft size={16} /> Back
            </button>
            <button
              onClick={handleNext}
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating account...' : 'Create Account'}
            </button>
          </div>
        </div>
      )}

      <p className="text-center text-sm text-gray-500 dark:text-[#c2ae70] mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300">
          Sign In
        </Link>
      </p>
    </div>
  );
}
