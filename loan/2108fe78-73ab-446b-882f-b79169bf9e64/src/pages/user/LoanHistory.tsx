import React from 'react';
import { useLoan } from '../../contexts/LoanContext';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import Header from '../../components/Header';
import { CheckCircleIcon, XCircleIcon, ClockIcon, AlertCircleIcon } from 'lucide-react';
const LoanHistory: React.FC = () => {
  const {
    userLoans
  } = useLoan();
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  const getLoanStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
      case 'active':
        return <CheckCircleIcon size={16} className="text-green-500" />;
      case 'rejected':
        return <XCircleIcon size={16} className="text-red-500" />;
      case 'pending':
        return <ClockIcon size={16} className="text-yellow-500" />;
      case 'repaid':
        return <CheckCircleIcon size={16} className="text-blue-500" />;
      default:
        return <AlertCircleIcon size={16} className="text-gray-500" />;
    }
  };
  return <div className="space-y-6">
      <Header title="Loan History" />
      <Card title="Your Loan History">
        <Table headers={['Amount', 'Purpose', 'Duration', 'Status', 'Applied Date', 'Due Date']} rows={userLoans.map(loan => [<span>${loan.amount.toFixed(2)}</span>, <span>{loan.purpose}</span>, <span>{loan.duration} months</span>, <div className="flex items-center">
              <span className="mr-1">{getLoanStatusIcon(loan.status)}</span>
              <span className="capitalize">{loan.status}</span>
            </div>, formatDate(loan.appliedAt), loan.dueDate ? formatDate(loan.dueDate) : 'N/A'])} />
      </Card>
    </div>;
};
export default LoanHistory;