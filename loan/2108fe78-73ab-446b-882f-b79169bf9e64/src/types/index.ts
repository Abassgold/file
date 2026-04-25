// User Types
export interface User {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  isKycVerified: boolean;
  kycDocuments?: KycDocument;
  createdAt: string;
}
export interface KycDocument {
  idType: 'national_id' | 'passport' | 'drivers_license';
  idImageUrl: string;
  selfieImageUrl?: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  reviewedAt?: string;
}
// Loan Types
export interface Loan {
  id: string;
  userId: string;
  amount: number;
  purpose: string;
  duration: number; // in months
  status: 'pending' | 'approved' | 'rejected' | 'active' | 'repaid';
  appliedAt: string;
  approvedAt?: string;
  dueDate?: string;
}
// Wallet Types
export interface Wallet {
  id: string;
  userId: string;
  usdtBalance: number;
  walletBalance: number;
}
export interface Transaction {
  id: string;
  userId: string;
  type: 'loan_credit' | 'withdrawal' | 'repayment';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
  details?: {
    bankName?: string;
    accountNumber?: string;
    usdtWalletAddress?: string;
  };
}
// Admin Types
export interface Admin {
  id: string;
  email: string;
}