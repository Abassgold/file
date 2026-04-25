import React from 'react';
import { useLoan } from '../../contexts/LoanContext';
import { useKyc } from '../../contexts/KycContext';
import Card from '../../components/ui/Card';
import Header from '../../components/Header';
const AdminDashboard: React.FC = () => {
  const {
    loans
  } = useLoan();
  const {
    getPendingKycUsers
  } = useKyc();
  const pendingLoans = loans.filter(loan => loan.status === 'pending');
  const activeLoans = loans.filter(loan => loan.status === 'active' || loan.status === 'approved');
  const repaidLoans = loans.filter(loan => loan.status === 'repaid');
  const pendingKycUsers = getPendingKycUsers();
  const totalLoanAmount = activeLoans.reduce((sum, loan) => sum + loan.amount, 0);
  const totalRepaidAmount = repaidLoans.reduce((sum, loan) => sum + loan.amount, 0);
  const StatCard: React.FC<{
    title: string;
    value: string | number;
    footer?: string;
  }> = ({
    title,
    value,
    footer
  }) => <Card>
      <div className="p-4">
        <h3 className="text-lg font-medium text-gray-400">{title}</h3>
        <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
        {footer && <p className="mt-1 text-sm text-gray-400">{footer}</p>}
      </div>
    </Card>;
  return <div className="space-y-6">
      <Header title="Admin Dashboard" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Pending Loans" value={pendingLoans.length} footer="Awaiting approval" />
        <StatCard title="Active Loans" value={activeLoans.length} footer="Currently outstanding" />
        <StatCard title="Total Loan Amount" value={`$${totalLoanAmount.toFixed(2)}`} footer="Outstanding balance" />
        <StatCard title="Total Repaid" value={`$${totalRepaidAmount.toFixed(2)}`} footer="Successfully repaid" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Pending KYC Verifications">
          <div className="p-4">
            <p className="text-3xl font-semibold text-white">
              {pendingKycUsers.length}
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Users awaiting verification
            </p>
          </div>
        </Card>
        <Card title="System Status">
          <div className="p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">System</span>
              <span className="text-green-500">Online</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Database</span>
              <span className="text-green-500">Connected</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">API</span>
              <span className="text-green-500">Operational</span>
            </div>
          </div>
        </Card>
      </div>
    </div>;
};
export default AdminDashboard;