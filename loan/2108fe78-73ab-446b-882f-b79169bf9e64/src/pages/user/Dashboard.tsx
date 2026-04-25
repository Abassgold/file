import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useLoan } from '../../contexts/LoanContext';
import { useWallet } from '../../contexts/WalletContext';
import { useKyc } from '../../contexts/KycContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Header from '../../components/Header';
import { BadgeCheckIcon, AlertCircleIcon, ClockIcon } from 'lucide-react';
const Dashboard: React.FC = () => {
  const {
    currentUser
  } = useAuth();
  const {
    getUserActiveLoan
  } = useLoan();
  const {
    wallet
  } = useWallet();
  const {
    getUserKycStatus
  } = useKyc();
  const activeLoan = getUserActiveLoan();
  const kycStatus = getUserKycStatus();
  const getLoanStatusComponent = () => {
    if (!activeLoan) {
      return <div className="flex items-center text-gray-400">
          <span className="mr-2">No Active Loan</span>
        </div>;
    }
    if (activeLoan.status === 'pending') {
      return <div className="flex items-center text-yellow-500">
          <ClockIcon size={18} className="mr-1" />
          <span>Pending</span>
        </div>;
    }
    if (activeLoan.status === 'approved' || activeLoan.status === 'active') {
      return <div className="flex items-center text-green-500">
          <BadgeCheckIcon size={18} className="mr-1" />
          <span>Approved</span>
        </div>;
    }
    return <div className="flex items-center text-red-500">
        <AlertCircleIcon size={18} className="mr-1" />
        <span>Rejected</span>
      </div>;
  };
  const getKycStatusComponent = () => {
    switch (kycStatus) {
      case 'approved':
        return <div className="flex items-center text-green-500">
            <BadgeCheckIcon size={18} className="mr-1" />
            <span>Verified</span>
          </div>;
      case 'pending':
        return <div className="flex items-center text-yellow-500">
            <ClockIcon size={18} className="mr-1" />
            <span>Pending Verification</span>
          </div>;
      case 'rejected':
        return <div className="flex items-center text-red-500">
            <AlertCircleIcon size={18} className="mr-1" />
            <span>Verification Rejected</span>
          </div>;
      default:
        return <div className="flex items-center text-gray-400">
            <span>Not Verified</span>
          </div>;
    }
  };
  return <div className="space-y-6">
      <Header title="Dashboard" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="User Information">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-400">Full Name</p>
              <p className="text-lg text-white">{currentUser?.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Email</p>
              <p className="text-lg text-white">{currentUser?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Phone Number</p>
              <p className="text-lg text-white">{currentUser?.phoneNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">KYC Status</p>
              {getKycStatusComponent()}
            </div>
          </div>
        </Card>
        <Card title="Loan & Wallet">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-400">Loan Status</p>
              {getLoanStatusComponent()}
            </div>
            {activeLoan && <div>
                <p className="text-sm text-gray-400">Loan Amount</p>
                <p className="text-lg text-white">
                  ${activeLoan.amount.toFixed(2)}
                </p>
              </div>}
            <div>
              <p className="text-sm text-gray-400">USDT Balance</p>
              <p className="text-lg text-white">
                ${wallet?.usdtBalance.toFixed(2) || '0.00'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Wallet Balance</p>
              <p className="text-lg text-white">
                ${wallet?.walletBalance.toFixed(2) || '0.00'}
              </p>
            </div>
          </div>
        </Card>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/user/loan/apply">
          <Button variant="primary" fullWidth>
            Apply for Loan
          </Button>
        </Link>
        <Link to="/user/kyc">
          <Button variant="secondary" fullWidth>
            Verify Identity (KYC)
          </Button>
        </Link>
        <Link to="/user/loan/repay">
          <Button variant="success" fullWidth>
            Repay Loan
          </Button>
        </Link>
      </div>
    </div>;
};
export default Dashboard;