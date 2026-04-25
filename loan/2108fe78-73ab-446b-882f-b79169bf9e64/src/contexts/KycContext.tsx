import React, { useState, createContext, useContext } from 'react';
import { KycDocument, User } from '../types';
import { useAuth } from './AuthContext';
interface KycContextType {
  submitKyc: (idType: KycDocument['idType'], idImageUrl: string, selfieImageUrl?: string) => Promise<void>;
  approveKyc: (userId: string) => Promise<void>;
  rejectKyc: (userId: string) => Promise<void>;
  getPendingKycUsers: () => User[];
  getUserKycStatus: () => 'not_submitted' | 'pending' | 'approved' | 'rejected';
}
const KycContext = createContext<KycContextType | undefined>(undefined);
export const KycProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const {
    currentUser
  } = useAuth();
  // This would normally be in the auth context, but for simplicity we'll handle it here
  const [users, setUsers] = useState<User[]>([{
    id: '1',
    fullName: 'John Doe',
    email: 'user@example.com',
    phoneNumber: '+1234567890',
    isKycVerified: false,
    createdAt: new Date().toISOString()
  }, {
    id: '2',
    fullName: 'Jane Smith',
    email: 'jane@example.com',
    phoneNumber: '+0987654321',
    isKycVerified: false,
    kycDocuments: {
      idType: 'passport',
      idImageUrl: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?ixlib=rb-4.0.3',
      selfieImageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3',
      status: 'pending',
      submittedAt: new Date().toISOString()
    },
    createdAt: new Date().toISOString()
  }]);
  const submitKyc = async (idType: KycDocument['idType'], idImageUrl: string, selfieImageUrl?: string) => {
    if (!currentUser) throw new Error('User not authenticated');
    const kycDocument: KycDocument = {
      idType,
      idImageUrl,
      selfieImageUrl,
      status: 'pending',
      submittedAt: new Date().toISOString()
    };
    setUsers(users.map(user => {
      if (user.id === currentUser.id) {
        return {
          ...user,
          kycDocuments: kycDocument
        };
      }
      return user;
    }));
  };
  const approveKyc = async (userId: string) => {
    setUsers(users.map(user => {
      if (user.id === userId && user.kycDocuments) {
        return {
          ...user,
          isKycVerified: true,
          kycDocuments: {
            ...user.kycDocuments,
            status: 'approved',
            reviewedAt: new Date().toISOString()
          }
        };
      }
      return user;
    }));
  };
  const rejectKyc = async (userId: string) => {
    setUsers(users.map(user => {
      if (user.id === userId && user.kycDocuments) {
        return {
          ...user,
          isKycVerified: false,
          kycDocuments: {
            ...user.kycDocuments,
            status: 'rejected',
            reviewedAt: new Date().toISOString()
          }
        };
      }
      return user;
    }));
  };
  const getPendingKycUsers = () => {
    return users.filter(user => user.kycDocuments?.status === 'pending');
  };
  const getUserKycStatus = () => {
    if (!currentUser) return 'not_submitted';
    const user = users.find(u => u.id === currentUser.id);
    if (!user?.kycDocuments) return 'not_submitted';
    return user.kycDocuments.status;
  };
  return <KycContext.Provider value={{
    submitKyc,
    approveKyc,
    rejectKyc,
    getPendingKycUsers,
    getUserKycStatus
  }}>
      {children}
    </KycContext.Provider>;
};
export const useKyc = () => {
  const context = useContext(KycContext);
  if (context === undefined) {
    throw new Error('useKyc must be used within a KycProvider');
  }
  return context;
};