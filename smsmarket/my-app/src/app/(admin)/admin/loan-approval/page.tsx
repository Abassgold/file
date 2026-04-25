'use client'
import Header from '@/components/Header';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
interface pendingLoans {
  _id: string;
  amount: number;
  duration: number;
  purpose: string;
  updatedAt: string;
   user: {
      _id: string;
      fullName: string;
      email: string;
    },
}
interface Loan {
pendingLoans: pendingLoans[]
}

const LoanApproval = () => {
  const [pendingLoans, setPendingLoans] = useState<pendingLoans[]>([]);
  console.log('the pending loan', pendingLoans)
  const fetchLoans = async () => {
    try {
      const res = await axios.get<Loan>('/api/admin/loan-approval');
      setPendingLoans(res.data.pendingLoans || []);
    } catch (error) {
      console.error(error);
    }
  };
  const updateLoan = async (id: string, status: 'approved' | 'rejected') => {
    try {
      await axios.post('/api/admin/loan-approval',
        {
          id,
          status
        }
      )
      fetchLoans();
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    fetchLoans();
  }, []);

  if (pendingLoans.length === 0) {
    return (
      <div className="space-y-6">
        <Header title="Loan Approval" />
        <Card>
          <div className="text-center py-8">
            <h3 className="text-lg font-medium text-white">
              No Pending Loan Applications
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              There are no pending loan applications to review at this time.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Header title="Loan Approval" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pendingLoans.map((loan) => (
          <Card key={loan._id} title={`Loan - ${loan.user.fullName || 'Unknown User'}`} className="p-4" >
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <div>
                  <p className="text-gray-400 font-medium">User Details</p>
                  <div className="mt-1 space-y-1">
                    <p><span className="text-gray-400">Name: </span><span className="text-white">{loan.user.fullName}</span></p>
                    <p><span className="text-gray-400">Email: </span><span className="text-white">{loan?.user.email}</span></p>
                  </div>
                </div>
                <div>
                  <p className="text-gray-400 font-medium">Loan Details</p>
                  <div className="mt-1 space-y-1">
                    <p><span className="text-gray-400">Amount: </span><span className="text-white">${loan.amount.toFixed(2)}</span></p>
                    <p><span className="text-gray-400">Duration: </span><span className="text-white">{loan.duration} months</span></p>
                    <p><span className="text-gray-400">Updated: </span><span className="text-white">{new Date(loan.updatedAt).toLocaleDateString()}</span></p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-gray-400 font-medium">Purpose</p>
                <p className="mt-1 text-white text-sm leading-relaxed">{loan.purpose}</p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="success" onClick={() => updateLoan(loan._id, 'approved')}>Approve</Button>
                <Button variant="danger" onClick={() => updateLoan(loan._id, 'rejected')}>Reject</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LoanApproval;
