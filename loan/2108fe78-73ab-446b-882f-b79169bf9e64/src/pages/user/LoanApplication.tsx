import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoan } from '../../contexts/LoanContext';
import { useAuth } from '../../contexts/AuthContext';
import { useKyc } from '../../contexts/KycContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Header from '../../components/Header';
import { AlertCircleIcon } from 'lucide-react';
const LoanApplication: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');
  const [duration, setDuration] = useState('3');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const {
    applyForLoan,
    getUserActiveLoan
  } = useLoan();
  const {
    currentUser
  } = useAuth();
  const {
    getUserKycStatus
  } = useKyc();
  const navigate = useNavigate();
  const kycStatus = getUserKycStatus();
  const activeLoan = getUserActiveLoan();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      return setError('You must be logged in to apply for a loan');
    }
    if (kycStatus !== 'approved') {
      return setError('You must complete KYC verification before applying for a loan');
    }
    if (activeLoan) {
      return setError('You already have an active loan');
    }
    if (isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      return setError('Please enter a valid loan amount');
    }
    try {
      setIsSubmitting(true);
      await applyForLoan(parseFloat(amount), purpose, parseInt(duration));
      navigate('/user/dashboard');
    } catch (err) {
      setError('Failed to submit loan application');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };
  if (kycStatus !== 'approved') {
    return <div className="space-y-6">
        <Header title="Loan Application" />
        <Card>
          <div className="text-center py-8">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-900">
              <AlertCircleIcon className="h-6 w-6 text-red-500" />
            </div>
            <h3 className="mt-2 text-lg font-medium text-white">
              KYC Verification Required
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              You need to complete your KYC verification before applying for a
              loan.
            </p>
            <div className="mt-6">
              <Button onClick={() => navigate('/user/kyc')}>
                Go to KYC Verification
              </Button>
            </div>
          </div>
        </Card>
      </div>;
  }
  if (activeLoan) {
    return <div className="space-y-6">
        <Header title="Loan Application" />
        <Card>
          <div className="text-center py-8">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-900">
              <AlertCircleIcon className="h-6 w-6 text-yellow-500" />
            </div>
            <h3 className="mt-2 text-lg font-medium text-white">
              Active Loan Detected
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              You already have an active loan. You can apply for a new loan
              after repaying your current loan.
            </p>
            <div className="mt-6">
              <Button onClick={() => navigate('/user/loan/repay')}>
                Go to Loan Repayment
              </Button>
            </div>
          </div>
        </Card>
      </div>;
  }
  return <div className="space-y-6">
      <Header title="Loan Application" />
      <Card>
        <form onSubmit={handleSubmit}>
          {error && <div className="mb-4 bg-red-900/50 text-red-300 p-3 rounded-md text-sm">
              {error}
            </div>}
          <div className="space-y-6">
            <Input label="Loan Amount ($)" type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter loan amount" required />
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Purpose
              </label>
              <textarea value={purpose} onChange={e => setPurpose(e.target.value)} placeholder="Briefly describe the purpose of the loan" className="bg-gray-700 text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5" rows={3} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Duration (Months)
              </label>
              <select value={duration} onChange={e => setDuration(e.target.value)} className="bg-gray-700 text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5">
                <option value="3">3 Months</option>
                <option value="6">6 Months</option>
                <option value="12">12 Months</option>
                <option value="24">24 Months</option>
              </select>
            </div>
            <div>
              <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? 'Submitting Application...' : 'Apply for Loan'}
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </div>;
};
export default LoanApplication;