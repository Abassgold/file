import React from 'react';
import { CheckCircleIcon, XCircleIcon, ClockIcon, AlertCircleIcon } from 'lucide-react';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Header from '@/components/Header';

type loanStatus = 'pending' | 'approved' | 'rejected' | 'repaid' | 'not-applied';

interface ActiveLoanResponse {
  activeLoan: {
    user: string;
    amount: number;
    purpose: string;
    duration: string;
    status: loanStatus;
    updatedAt: string | Date;
  }[];
}

const LoanHistory = async () => {
   const token = (await cookies()).get('authToken')
    const res = await fetch(`${process.env.BASE_URL}/api/loan-history`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token?.value ?? ""}`,
      },
    });
    if (res.status === 401) return redirect('/signin');
  const data: ActiveLoanResponse = await res.json();

  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const addMonths = (dateString: string | Date, months: number) => {
    const date = new Date(dateString);
    date.setMonth(date.getMonth() + months);
    return date;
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

  return (
    <div className="space-y-6">
      <Header title="Sms History" />
      <Card title="Your Loan History">
        <Table
          headers={['Amount', 'Purpose', 'Duration', 'Status', 'Applied Date', 'Due Date']}
          rows={data.activeLoan.map((loan, index) => {
            const appliedDate = loan.updatedAt;
            const dueDate = addMonths(appliedDate, Number(loan.duration)); 

            return [
              <span key={index}>${loan.amount.toFixed(2)}</span>,
              <span key={index}>{loan.purpose}</span>,
              <span key={index}>{loan.duration} months</span>,
              <div className="flex items-center" key={index}>
                <span className="mr-1">{getLoanStatusIcon(loan.status)}</span>
                <span className="capitalize">{loan.status}</span>
              </div>,
              formatDate(appliedDate),
              formatDate(dueDate),
            ];
          })}
        />
      </Card>
    </div>
  );
};

export default LoanHistory;
