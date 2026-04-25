import React from 'react';
import { ArrowDownIcon, ArrowUpIcon, DollarSignIcon } from 'lucide-react';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import CopyWallet from './copyWallet/page';
import Header from '@/components/Header';
interface loanType {
  amount: number;
  status: string;
  updatedAt: Date;
}
interface walletResponse {
  activeLoan: loanType[];
}
const Wallet = async () => {
  const token = (await cookies()).get('authToken')
  const res = await fetch(`${process.env.BASE_URL}/api/wallet`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token?.value ?? ""}`,
    },
  });
  if (res.status === 401) return redirect('/signin');
  const data: walletResponse = await res.json();
  const formatDate = (dateString: Date) => {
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
   <div className="">
  <Card title="Account Details">
  <div className="py-6 space-y-6">

    {/* Balance */}
    <p className="text-3xl font-semibold text-white text-center">
      ₦0.00
    </p>

    {/* Account Info */}
    <div className="bg-gray-800 p-5 rounded-2xl shadow-md space-y-4">

      {/* Account Name */}
      <div className="space-y-1">
        <label className="text-sm text-gray-400">Account Name</label>
        <input
          disabled
          value="Azeez Abass"
          className="w-full bg-gray-700 text-white rounded-md px-3 py-2 text-sm"
        />
      </div>

      {/* Account Number */}
      <div className="space-y-1">
        <label className="text-sm text-gray-400">Account Number</label>
        <div className="flex items-center gap-2">
          <input
            disabled
            value="25455444554"
            className="w-full bg-gray-700 text-white rounded-md px-3 py-2 text-sm"
          />
          <CopyWallet text="25455444554" />
        </div>
      </div>

      {/* Bank Name */}
      <div className="space-y-1">
        <label className="text-sm text-gray-400">Bank Name</label>
        <input
          disabled
          value="UBA"
          className="w-full bg-gray-700 text-white rounded-md px-3 py-2 text-sm"
        />
      </div>

    </div>

    {/* Instructions */}
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
      <p className="text-sm text-gray-300">
        Fund this account and your balance will be updated automatically.
      </p>
      <p className="text-xs text-gray-500 mt-1">
        Transfers usually reflect within 1–5 minutes.
      </p>
    </div>

  </div>
</Card>

</div>


    <Card title="Transaction History">
      {
        !data.activeLoan || data.activeLoan.length === 0 ? (
          <p className='text-center'>No transaction history</p>
        ) : (
          <Table headers={['Type', 'Amount', 'Status', 'Date']} rows={data.activeLoan.map((transaction, index)=> [
            <div className="flex items-center" key={index}>
              <span className="mr-2">
                {getTransactionTypeIcon('loan credit')}
              </span>
              {getTransactionTypeText('loan_credit')}
            </div>,
            <span className={transaction.status === 'withdrawal' ? 'text-red-400' : 'text-green-400'} key={index}>
              ${transaction.amount.toFixed(2)}
            </span>,
            <span className={`capitalize ${transaction.status === 'completed' || transaction.status === 'approved' ? 'text-green-400' : transaction.status === 'pending' ? 'text-yellow-400' : 'text-red-400'}`} key={index}>
              {transaction.status}
            </span>, formatDate(transaction.updatedAt)
          ])} />
        )
      }
    </Card>
  </div>;
};
export default Wallet;