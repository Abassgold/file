import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LoanProvider } from './contexts/LoanContext';
import { WalletProvider } from './contexts/WalletContext';
import { KycProvider } from './contexts/KycContext';
// Landing Page
import LandingPage from './pages/LandingPage';
// User Pages
import SignUp from './pages/user/SignUp';
import SignIn from './pages/user/SignIn';
import UserDashboard from './pages/user/Dashboard';
import KycVerification from './pages/user/KycVerification';
import LoanApplication from './pages/user/LoanApplication';
import LoanWithdrawal from './pages/user/LoanWithdrawal';
import Wallet from './pages/user/Wallet';
import LoanRepayment from './pages/user/LoanRepayment';
import LoanHistory from './pages/user/LoanHistory';
// Admin Pages
import AdminSignIn from './pages/admin/SignIn';
import AdminDashboard from './pages/admin/Dashboard';
import UserManagement from './pages/admin/UserManagement';
import KycApproval from './pages/admin/KycApproval';
import LoanApproval from './pages/admin/LoanApproval';
import RepaymentTracking from './pages/admin/RepaymentTracking';
// Layouts
import UserLayout from './layouts/UserLayout';
import AdminLayout from './layouts/AdminLayout';
// Route Guards
const UserRoute = ({
  children
}) => {
  const isAuthenticated = localStorage.getItem('user');
  return isAuthenticated ? children : <Navigate to="/signin" />;
};
const AdminRoute = ({
  children
}) => {
  const isAdmin = localStorage.getItem('admin');
  return isAdmin ? children : <Navigate to="/admin/signin" />;
};
export function App() {
  return <AuthProvider>
      <LoanProvider>
        <WalletProvider>
          <KycProvider>
            <BrowserRouter>
              <Routes>
                {/* Landing Page */}
                <Route path="/" element={<LandingPage />} />
                {/* Public Routes */}
                <Route path="/signup" element={<SignUp />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/admin/signin" element={<AdminSignIn />} />
                {/* User Protected Routes */}
                <Route path="/user" element={<UserRoute>
                      <UserLayout />
                    </UserRoute>}>
                  <Route path="dashboard" element={<UserDashboard />} />
                  <Route path="kyc" element={<KycVerification />} />
                  <Route path="loan/apply" element={<LoanApplication />} />
                  <Route path="loan/withdraw" element={<LoanWithdrawal />} />
                  <Route path="wallet" element={<Wallet />} />
                  <Route path="loan/repay" element={<LoanRepayment />} />
                  <Route path="loan/history" element={<LoanHistory />} />
                </Route>
                {/* Admin Protected Routes */}
                <Route path="/admin" element={<AdminRoute>
                      <AdminLayout />
                    </AdminRoute>}>
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="users" element={<UserManagement />} />
                  <Route path="kyc/approval" element={<KycApproval />} />
                  <Route path="loan/approval" element={<LoanApproval />} />
                  <Route path="repayments" element={<RepaymentTracking />} />
                </Route>
                {/* Redirects */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </BrowserRouter>
          </KycProvider>
        </WalletProvider>
      </LoanProvider>
    </AuthProvider>;
}