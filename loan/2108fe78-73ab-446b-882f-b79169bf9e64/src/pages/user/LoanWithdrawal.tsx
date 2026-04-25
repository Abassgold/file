import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWallet } from '../../contexts/WalletContext';
import { useLoan } from '../../contexts/LoanContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Header from '../../components/Header';
import { AlertCircleIcon } from 'lucide-react';
const LoanWithdrawal: React.FC = () => {
  const [withdrawalMethod, setWithdrawalMethod] = useState<'bank' | 'usdt'>('bank');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [usdtWalletAddress, setUsdtWalletAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const {
    wallet,
    withdrawFromWallet
  } = useWallet();
  const {
    getUserActiveLoan
  } = useLoan();
  const navigate = useNavigate();
  const activeLoan = getUserActiveLoan();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wallet) {
      return setError('Wallet not found');
    }
    const withdrawalAmount = parseFloat(amount);
    if (isNaN(withdrawalAmount) || withdrawalAmount <= 0) {
      return setError('Please enter a valid withdrawal amount');
    }
    if (withdrawalAmount > wallet.walletBalance) {
      return setError('Insufficient wallet balance');
    }
    try {
      setIsSubmitting(true);
      const details = withdrawalMethod === 'bank' ? {
        bankName,
        accountNumber
      } : {
        usdtWalletAddress
      };
      await withdrawFromWallet(withdrawalAmount, details);
      navigate('/user/wallet');
    } catch (err) {
      setError('Failed to process withdrawal');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };
  if (!activeLoan || activeLoan.status !== 'approved') {
    return <div className="space-y-6">
        <Header title="Loan Withdrawal" />
        <Card>
          <div className="text-center py-8">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-900">
              <AlertCircleIcon className="h-6 w-6 text-red-500" />
            </div>
            <h3 className="mt-2 text-lg font-medium text-white">
              No Approved Loan
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              You don't have an approved loan to withdraw. Please apply for a
              loan first.
            </p>
            <div className="mt-6">
              <Button onClick={() => navigate('/user/loan/apply')}>
                Apply for Loan
              </Button>
            </div>
          </div>
        </Card>
      </div>;
  }
  if (!wallet || wallet.walletBalance <= 0) {
    return <div className="space-y-6">
        <Header title="Loan Withdrawal" />
        <Card>
          <div className="text-center py-8">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-900">
              <AlertCircleIcon className="h-6 w-6 text-red-500" />
            </div>
            <h3 className="mt-2 text-lg font-medium text-white">
              No Funds Available
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Your wallet doesn't have any funds to withdraw.
            </p>
            <div className="mt-6">
              <Button onClick={() => navigate('/user/wallet')}>
                Go to Wallet
              </Button>
            </div>
          </div>
        </Card>
      </div>;
  }
  return <div className="space-y-6">
      <Header title="Loan Withdrawal" />
      <Card>
        <form onSubmit={handleSubmit}>
          {error && <div className="mb-4 bg-red-900/50 text-red-300 p-3 rounded-md text-sm">
              {error}
            </div>}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-400">Available Balance</p>
              <p className="text-lg text-white">
                ${wallet.walletBalance.toFixed(2)}
              </p>
            </div>
            <Input label="Withdrawal Amount ($)" type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter amount to withdraw" required />
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Withdrawal Method
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input type="radio" name="withdrawalMethod" value="bank" checked={withdrawalMethod === 'bank'} onChange={() => setWithdrawalMethod('bank')} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-600 bg-gray-700" />
                  <span className="ml-2 text-gray-300">Bank Transfer</span>
                </label>
                <label className="flex items-center">
                  <input type="radio" name="withdrawalMethod" value="usdt" checked={withdrawalMethod === 'usdt'} onChange={() => setWithdrawalMethod('usdt')} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-600 bg-gray-700" />
                  <span className="ml-2 text-gray-300">USDT Wallet</span>
                </label>
              </div>
            </div>
            {withdrawalMethod === 'bank' ? <>
                <Input label="Bank Name" type="text" value={bankName} onChange={e => setBankName(e.target.value)} placeholder="Enter bank name" required />
                <Input label="Account Number" type="text" value={accountNumber} onChange={e => setAccountNumber(e.target.value)} placeholder="Enter account number" required />
              </> : <Input label="USDT Wallet Address" type="text" value={usdtWalletAddress} onChange={e => setUsdtWalletAddress(e.target.value)} placeholder="Enter USDT wallet address" required />}
            <div>
              <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? 'Processing Withdrawal...' : 'Confirm Withdrawal'}
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </div>;
};
export default LoanWithdrawal;