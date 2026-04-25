import React, { useEffect, useState, createContext, useContext } from 'react';
import { Loan } from '../types';
import { useAuth } from './AuthContext';
interface LoanContextType {
  loans: Loan[];
  userLoans: Loan[];
  applyForLoan: (amount: number, purpose: string, duration: number) => Promise<void>;
  approveLoan: (loanId: string) => Promise<void>;
  rejectLoan: (loanId: string) => Promise<void>;
  repayLoan: (loanId: string, amount: number) => Promise<void>;
  getPendingLoans: () => Loan[];
  getUserActiveLoan: () => Loan | undefined;
  getUserLoanHistory: () => Loan[];
}
const LoanContext = createContext<LoanContextType | undefined>(undefined);
// Mock loan data
const mockLoans: Loan[] = [{
  id: '1',
  userId: '1',
  amount: 5000,
  purpose: 'Home Renovation',
  duration: 12,
  status: 'active',
  appliedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  approvedAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
  dueDate: new Date(Date.now() + 11 * 30 * 24 * 60 * 60 * 1000).toISOString()
}];
export const LoanProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [loans, setLoans] = useState<Loan[]>(mockLoans);
  const {
    currentUser
  } = useAuth();
  const userLoans = loans.filter(loan => loan.userId === currentUser?.id);
  const applyForLoan = async (amount: number, purpose: string, duration: number) => {
    if (!currentUser) throw new Error('User not authenticated');
    const newLoan: Loan = {
      id: (loans.length + 1).toString(),
      userId: currentUser.id,
      amount,
      purpose,
      duration,
      status: 'pending',
      appliedAt: new Date().toISOString()
    };
    setLoans([...loans, newLoan]);
  };
  const approveLoan = async (loanId: string) => {
    setLoans(loans.map(loan => {
      if (loan.id === loanId) {
        return {
          ...loan,
          status: 'approved',
          approvedAt: new Date().toISOString(),
          dueDate: new Date(Date.now() + loan.duration * 30 * 24 * 60 * 60 * 1000).toISOString()
        };
      }
      return loan;
    }));
  };
  const rejectLoan = async (loanId: string) => {
    setLoans(loans.map(loan => {
      if (loan.id === loanId) {
        return {
          ...loan,
          status: 'rejected'
        };
      }
      return loan;
    }));
  };
  const repayLoan = async (loanId: string, amount: number) => {
    // In a real app, you would handle partial repayments
    // For simplicity, we'll just mark the loan as repaid
    setLoans(loans.map(loan => {
      if (loan.id === loanId) {
        return {
          ...loan,
          status: 'repaid'
        };
      }
      return loan;
    }));
  };
  const getPendingLoans = () => {
    return loans.filter(loan => loan.status === 'pending');
  };
  const getUserActiveLoan = () => {
    return userLoans.find(loan => loan.status === 'active' || loan.status === 'approved');
  };
  const getUserLoanHistory = () => {
    return userLoans.filter(loan => loan.status === 'repaid' || loan.status === 'rejected');
  };
  return <LoanContext.Provider value={{
    loans,
    userLoans,
    applyForLoan,
    approveLoan,
    rejectLoan,
    repayLoan,
    getPendingLoans,
    getUserActiveLoan,
    getUserLoanHistory
  }}>
      {children}
    </LoanContext.Provider>;
};
export const useLoan = () => {
  const context = useContext(LoanContext);
  if (context === undefined) {
    throw new Error('useLoan must be used within a LoanProvider');
  }
  return context;
};