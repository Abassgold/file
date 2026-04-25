import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoan } from '../../contexts/LoanContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Header from '../../components/Header';
import { AlertCircleIcon } from 'lucide-react';
const LoanRepayment: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const {
    getUserActiveLoan,
    repayLoan
  } = useLoan();
  const navigate = useNavigate();
  const activeLoan = getUserActiveLoan();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLoan) {
      return setError('No active loan found');
    }
    const repaymentAmount = parseFloat(amount);
    if (isNaN(repaymentAmount) || repaymentAmount <= 0) {
      return setError('Please enter a valid repayment amount');
    }
    if (repaymentAmount < activeLoan.amount) {
      return setError('Repayment amount must be at least the full loan amount');
    }
    try {
      setIsSubmitting(true);
      await repayLoan(activeLoan.id, repaymentAmount);
      navigate('/user/dashboard');
    } catch (err) {
      setError('Failed to process repayment');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };
  if (!activeLoan || activeLoan.status !== 'active' && activeLoan.status !== 'approved') {
    return <div className="space-y-6">
        <Header title="Loan Repayment" />
        <Card>
          <div className="text-center py-8">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-700">
              <AlertCircleIcon className="h-6 w-6 text-gray-400" />
            </div>
            <h3 className="mt-2 text-lg font-medium text-white">
              No Active Loan
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              You don't have an active loan to repay.
            </p>
            <div className="mt-6">
              <Button onClick={() => navigate('/user/dashboard')}>
                Return to Dashboard
              </Button>
            </div>
          </div>
        </Card>
      </div>;
  }
  return <div className="space-y-6">
      <Header title="Loan Repayment" />
      <Card>
        <form onSubmit={handleSubmit}>
          {error && <div className="mb-4 bg-red-900/50 text-red-300 p-3 rounded-md text-sm">
              {error}
            </div>}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-400">Loan Amount</p>
              <p className="text-lg text-white">
                ${activeLoan.amount.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Due Date</p>
              <p className="text-lg text-white">
                {activeLoan.dueDate ? new Date(activeLoan.dueDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              }) : 'Not set'}
              </p>
            </div>
            <Input label="Repayment Amount ($)" type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter repayment amount" required />
            <div>
              <Button type="submit" variant="success" fullWidth disabled={isSubmitting}>
                {isSubmitting ? 'Processing Payment...' : 'Pay Back Loan'}
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </div>;
};
export default LoanRepayment;