import React from 'react';
import { useWallet } from '../../contexts/WalletContext';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import Header from '../../components/Header';
import { ArrowDownIcon, ArrowUpIcon, DollarSignIcon } from 'lucide-react';
const Wallet: React.FC = () => {
  const {
    wallet,
    getUserTransactions
  } = useWallet();
  const transactions = getUserTransactions();
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  const getTransactionTypeIcon = (type: string) => {
    switch (type) {
      case 'loan_credit':
        return <ArrowDownIcon size={16} className="text-green-500" />;
      case 'withdrawal':
        return <ArrowUpIcon size={16} className="text-red-500" />;
      case 'repayment':
        return <DollarSignIcon size={16} className="text-blue-500" />;
      default:
        return null;
    }
  };
  const getTransactionTypeText = (type: string) => {
    switch (type) {
      case 'loan_credit':
        return 'Loan Credit';
      case 'withdrawal':
        return 'Withdrawal';
      case 'repayment':
        return 'Loan Repayment';
      default:
        return type;
    }
  };
  return <div className="space-y-6">
      <Header title="Wallet" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="USDT Balance">
          <div className="py-6">
            <p className="text-3xl font-semibold text-white">
              ${wallet?.usdtBalance.toFixed(2) || '0.00'}
            </p>
          </div>
        </Card>
        <Card title="Wallet Balance">
          <div className="py-6">
            <p className="text-3xl font-semibold text-white">
              ${wallet?.walletBalance.toFixed(2) || '0.00'}
            </p>
          </div>
        </Card>
      </div>
      <Card title="Transaction History">
        <Table headers={['Type', 'Amount', 'Status', 'Date']} rows={transactions.map(transaction => [<div className="flex items-center">
              <span className="mr-2">
                {getTransactionTypeIcon(transaction.type)}
              </span>
              {getTransactionTypeText(transaction.type)}
            </div>, <span className={transaction.type === 'withdrawal' ? 'text-red-400' : 'text-green-400'}>
              ${transaction.amount.toFixed(2)}
            </span>, <span className={`capitalize ${transaction.status === 'completed' ? 'text-green-400' : transaction.status === 'pending' ? 'text-yellow-400' : 'text-red-400'}`}>
              {transaction.status}
            </span>, formatDate(transaction.createdAt)])} />
      </Card>
    </div>;
};
export default Wallet;