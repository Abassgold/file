import React from 'react';
import { useLoan } from '../../contexts/LoanContext';
import { useWallet } from '../../contexts/WalletContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Header from '../../components/Header';
const LoanApproval: React.FC = () => {
  const {
    loans,
    approveLoan,
    rejectLoan
  } = useLoan();
  const {
    depositToWallet
  } = useWallet();
  const pendingLoans = loans.filter(loan => loan.status === 'pending');
  // Mock user data
  const users = {
    '1': {
      fullName: 'John Doe',
      email: 'user@example.com'
    },
    '2': {
      fullName: 'Jane Smith',
      email: 'jane@example.com'
    },
    '3': {
      fullName: 'Robert Johnson',
      email: 'robert@example.com'
    }
  };
  const handleApproveLoan = async (loanId: string, amount: number, userId: string) => {
    await approveLoan(loanId);
    await depositToWallet(amount);
  };
  if (pendingLoans.length === 0) {
    return <div className="space-y-6">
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
      </div>;
  }
  return <div className="space-y-6">
      <Header title="Loan Approval" />
      {pendingLoans.map(loan => {
      const user = users[loan.userId as keyof typeof users];
      return <Card key={loan.id} title={`Loan Application - ${user?.fullName || 'Unknown User'}`}>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-400">User Details</p>
                  <div className="mt-2 space-y-2">
                    <div>
                      <span className="text-gray-400">Name: </span>
                      <span className="text-white">
                        {user?.fullName || 'Unknown'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">Email: </span>
                      <span className="text-white">
                        {user?.email || 'Unknown'}
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Loan Details</p>
                  <div className="mt-2 space-y-2">
                    <div>
                      <span className="text-gray-400">Amount: </span>
                      <span className="text-white">
                        ${loan.amount.toFixed(2)}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">Duration: </span>
                      <span className="text-white">{loan.duration} months</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Applied: </span>
                      <span className="text-white">
                        {new Date(loan.appliedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400">Purpose</p>
                <p className="mt-1 text-white">{loan.purpose}</p>
              </div>
              <div className="flex space-x-4">
                <Button variant="success" onClick={() => handleApproveLoan(loan.id, loan.amount, loan.userId)}>
                  Approve
                </Button>
                <Button variant="danger" onClick={() => rejectLoan(loan.id)}>
                  Reject
                </Button>
              </div>
            </div>
          </Card>;
    })}
    </div>;
};
export default LoanApproval;