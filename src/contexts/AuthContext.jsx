import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Default user matching the previously hardcoded currentUser
const DEFAULT_USERS = [
  {
    id: 'user-001',
    name: 'Emeka Okafor',
    email: 'emeka@email.com',
    password: 'password123',
    phone: '+234 801 234 5678',
    location: 'Lekki, Lagos',
    role: 'buyer',
    avatar: 'EO',
    username: '@emeka_cars',
    memberSince: 'March 2024',
    verified: true,
    bio: 'Car enthusiast and buyer. Looking for reliable foreign used vehicles in Lagos.',
    businessName: null,
    cacRegNumber: null,
    businessAddress: null,
    businessDescription: null,
    stats: { savedCars: 12, messagesCount: 34, vinRequests: 8, viewedCars: 156 }
  },
  {
    id: 'user-admin',
    name: 'Admin_CarConnect',
    email: 'admin@carconnect.ng',
    password: 'admin2026',
    phone: '+234 800 000 0001',
    location: 'Lagos',
    role: 'admin',
    avatar: 'AC',
    username: '@admin_carconnect',
    memberSince: 'January 2024',
    verified: true,
    bio: 'CarConnect platform administrator and community moderator.',
    businessName: null,
    cacRegNumber: null,
    businessAddress: null,
    businessDescription: null,
    stats: { savedCars: 0, messagesCount: 0, vinRequests: 0, viewedCars: 0 }
  }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Seed default users if none exist
    if (!localStorage.getItem('carconnect_users')) {
      localStorage.setItem('carconnect_users', JSON.stringify(DEFAULT_USERS));
    }
    // Read persisted session
    const stored = localStorage.getItem('carconnect_auth');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('carconnect_auth');
      }
    }
    setIsLoading(false);
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('carconnect_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { success: false, error: 'Invalid email or password' };
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem('carconnect_auth', JSON.stringify(safeUser));
    return { success: true };
  };

  const loginWithGoogle = () => {
    // Mock Google sign-in — creates/logs in a demo Google user
    const users = JSON.parse(localStorage.getItem('carconnect_users') || '[]');
    let googleUser = users.find(u => u.email === 'demo.google@gmail.com');
    if (!googleUser) {
      googleUser = {
        id: `user-google-${Date.now()}`,
        name: 'Google User',
        email: 'demo.google@gmail.com',
        password: '__google_oauth__',
        phone: '+234 800 000 0000',
        location: 'Lagos',
        role: 'buyer',
        avatar: 'GU',
        username: '@google_user',
        memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        verified: true,
        bio: '',
        businessName: null,
        cacRegNumber: null,
        businessAddress: null,
        businessDescription: null,
        stats: { savedCars: 0, messagesCount: 0, vinRequests: 0, viewedCars: 0 }
      };
      users.push(googleUser);
      localStorage.setItem('carconnect_users', JSON.stringify(users));
    }
    const { password: _, ...safeUser } = googleUser;
    setUser(safeUser);
    localStorage.setItem('carconnect_auth', JSON.stringify(safeUser));
    return { success: true };
  };

  const signup = (userData) => {
    const users = JSON.parse(localStorage.getItem('carconnect_users') || '[]');
    if (users.some(u => u.email === userData.email)) {
      return { success: false, error: 'An account with this email already exists' };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone,
      location: userData.location,
      role: userData.role,
      avatar: userData.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
      username: `@${userData.name.toLowerCase().replace(/\s+/g, '_')}`,
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      verified: false,
      bio: '',
      bvn: userData.bvn || null,
      nin: userData.nin || null,
      businessName: userData.businessName || null,
      cacRegNumber: userData.cacRegNumber || null,
      businessAddress: userData.businessAddress || null,
      businessDescription: userData.businessDescription || null,
      stats: { savedCars: 0, messagesCount: 0, vinRequests: 0, viewedCars: 0 }
    };
    users.push(newUser);
    localStorage.setItem('carconnect_users', JSON.stringify(users));
    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    localStorage.setItem('carconnect_auth', JSON.stringify(safeUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('carconnect_auth');
  };

  const resetPassword = (email) => {
    const users = JSON.parse(localStorage.getItem('carconnect_users') || '[]');
    const exists = users.some(u => u.email === email);
    if (!exists) return { success: false, error: 'No account found with this email' };
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, loginWithGoogle, signup, logout, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
