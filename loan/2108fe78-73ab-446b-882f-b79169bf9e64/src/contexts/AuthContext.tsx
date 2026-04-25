import React, { useEffect, useState, createContext, useContext } from 'react';
import { User, Admin } from '../types';
interface AuthContextType {
  currentUser: User | null;
  currentAdmin: Admin | null;
  isLoading: boolean;
  userSignUp: (fullName: string, email: string, phoneNumber: string, password: string) => Promise<void>;
  userSignIn: (email: string, password: string) => Promise<void>;
  adminSignIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
  isAdmin: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
// Mock user data
const mockUsers: User[] = [{
  id: '1',
  fullName: 'John Doe',
  email: 'user@example.com',
  phoneNumber: '+1234567890',
  isKycVerified: false,
  createdAt: new Date().toISOString()
}];
// Mock admin data
const mockAdmins: Admin[] = [{
  id: '1',
  email: 'admin@example.com'
}];
export const AuthProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentAdmin, setCurrentAdmin] = useState<Admin | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    const storedAdmin = localStorage.getItem('admin');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    if (storedAdmin) {
      setCurrentAdmin(JSON.parse(storedAdmin));
    }
    setIsLoading(false);
  }, []);
  const userSignUp = async (fullName: string, email: string, phoneNumber: string, password: string) => {
    // Mock signup logic
    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      fullName,
      email,
      phoneNumber,
      isKycVerified: false,
      createdAt: new Date().toISOString()
    };
    mockUsers.push(newUser);
    setCurrentUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };
  const userSignIn = async (email: string, password: string) => {
    // Mock signin logic
    const user = mockUsers.find(u => u.email === email);
    if (!user) {
      throw new Error('Invalid email or password');
    }
    setCurrentUser(user);
    localStorage.setItem('user', JSON.stringify(user));
  };
  const adminSignIn = async (email: string, password: string) => {
    // Mock admin signin logic
    const admin = mockAdmins.find(a => a.email === email);
    if (!admin) {
      throw new Error('Invalid admin credentials');
    }
    setCurrentAdmin(admin);
    localStorage.setItem('admin', JSON.stringify(admin));
  };
  const signOut = () => {
    setCurrentUser(null);
    setCurrentAdmin(null);
    localStorage.removeItem('user');
    localStorage.removeItem('admin');
  };
  return <AuthContext.Provider value={{
    currentUser,
    currentAdmin,
    isLoading,
    userSignUp,
    userSignIn,
    adminSignIn,
    signOut,
    isAdmin: !!currentAdmin
  }}>
      {children}
    </AuthContext.Provider>;
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};