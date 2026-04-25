import React, { useState, createContext, useContext } from 'react';
import { Wallet, Transaction } from '../types';
import { useAuth } from './AuthContext';
interface WalletContextType {
  wallet: Wallet | null;
  transactions: Transaction[];
  depositToWallet: (amount: number) => Promise<void>;
  withdrawFromWallet: (amount: number, details: {
    bankName?: string;
    accountNumber?: string;
    usdtWalletAddress?: string;
  }) => Promise<void>;
  getUserTransactions: () => Transaction[];
}
const WalletContext = createContext<WalletContextType | undefined>(undefined);
// Mock wallet data
const mockWallets: Wallet[] = [{
  id: '1',
  userId: '1',
  usdtBalance: 2500,
  walletBalance: 3000
}];
// Mock transaction data
const mockTransactions: Transaction[] = [{
  id: '1',
  userId: '1',
  type: 'loan_credit',
  amount: 5000,
  status: 'completed',
  createdAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString()
}, {
  id: '2',
  userId: '1',
  type: 'withdrawal',
  amount: 2000,
  status: 'completed',
  createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  details: {
    bankName: 'ABC Bank',
    accountNumber: '1234567890'
  }
}];
export const WalletProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [wallets, setWallets] = useState<Wallet[]>(mockWallets);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const {
    currentUser
  } = useAuth();
  const wallet = wallets.find(w => w.userId === currentUser?.id) || null;
  const depositToWallet = async (amount: number) => {
    if (!currentUser || !wallet) throw new Error('User not authenticated or wallet not found');
    // Update wallet balance
    setWallets(wallets.map(w => {
      if (w.id === wallet.id) {
        return {
          ...w,
          walletBalance: w.walletBalance + amount
        };
      }
      return w;
    }));
    // Create transaction record
    const newTransaction: Transaction = {
      id: (transactions.length + 1).toString(),
      userId: currentUser.id,
      type: 'loan_credit',
      amount,
      status: 'completed',
      createdAt: new Date().toISOString()
    };
    setTransactions([...transactions, newTransaction]);
  };
  const withdrawFromWallet = async (amount: number, details: {
    bankName?: string;
    accountNumber?: string;
    usdtWalletAddress?: string;
  }) => {
    if (!currentUser || !wallet) throw new Error('User not authenticated or wallet not found');
    if (wallet.walletBalance < amount) {
      throw new Error('Insufficient balance');
    }
    // Update wallet balance
    setWallets(wallets.map(w => {
      if (w.id === wallet.id) {
        return {
          ...w,
          walletBalance: w.walletBalance - amount,
          // If withdrawing to USDT, update USDT balance
          usdtBalance: details.usdtWalletAddress ? w.usdtBalance + amount : w.usdtBalance
        };
      }
      return w;
    }));
    // Create transaction record
    const newTransaction: Transaction = {
      id: (transactions.length + 1).toString(),
      userId: currentUser.id,
      type: 'withdrawal',
      amount,
      status: 'completed',
      createdAt: new Date().toISOString(),
      details
    };
    setTransactions([...transactions, newTransaction]);
  };
  const getUserTransactions = () => {
    if (!currentUser) return [];
    return transactions.filter(t => t.userId === currentUser.id);
  };
  return <WalletContext.Provider value={{
    wallet,
    transactions,
    depositToWallet,
    withdrawFromWallet,
    getUserTransactions
  }}>
      {children}
    </WalletContext.Provider>;
};
export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};