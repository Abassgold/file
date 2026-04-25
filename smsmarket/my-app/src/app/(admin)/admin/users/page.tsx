// import React, { useState } from 'react';
// import { CheckCircleIcon, XCircleIcon, SearchIcon } from 'lucide-react';
// import { useLoan } from '@/contexts/LoanContext';
// import Header from '@/components/Header';
// import Card from '@/components/ui/Card';
// import Table from '@/components/ui/Table';
// const UserManagement: React.FC = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   // In a real app, we would get this from the auth context or an API
//   // For this mock, we'll create some dummy data
//   const users = [{
//     id: '1',
//     fullName: 'John Doe',
//     email: 'user@example.com',
//     phoneNumber: '+1234567890',
//     isKycVerified: false,
//     createdAt: new Date().toISOString()
//   }, {
//     id: '2',
//     fullName: 'Jane Smith',
//     email: 'jane@example.com',
//     phoneNumber: '+0987654321',
//     isKycVerified: true,
//     createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
//   }, {
//     id: '3',
//     fullName: 'Robert Johnson',
//     email: 'robert@example.com',
//     phoneNumber: '+1122334455',
//     isKycVerified: true,
//     createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
//   }];
//   const {
//     loans
//   } = useLoan();
//   const filteredUsers = users.filter(user => user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase()) || user.phoneNumber.includes(searchTerm));
//   const getUserLoanStatus = (userId: string) => {
//     const userLoans = loans.filter(loan => loan.userId === userId);
//     if (userLoans.length === 0) return 'No Loans';
//     const activeLoan = userLoans.find(loan => loan.status === 'active' || loan.status === 'approved');
//     if (activeLoan) return `Active: $${activeLoan.amount.toFixed(2)}`;
//     const pendingLoan = userLoans.find(loan => loan.status === 'pending');
//     if (pendingLoan) return `Pending: $${pendingLoan.amount.toFixed(2)}`;
//     return 'Repaid';
//   };
//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };
//   return <div className="space-y-6">
//       <Header title="User Management" />
//       <div className="flex">
//         <div className="relative flex-grow">
//           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//             <SearchIcon className="h-5 w-5 text-gray-400" />
//           </div>
//           <input type="text" className="bg-gray-700 text-white block w-full pl-10 pr-3 py-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Search users..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
//         </div>
//       </div>
//       <Card title={`Users (${filteredUsers.length})`}>
//         <Table headers={['Name', 'Email', 'Phone', 'KYC Status', 'Loan Status', 'Registered']} rows={filteredUsers.map(user => [user.fullName, user.email, user.phoneNumber, <div className="flex items-center">
//               {user.isKycVerified ? <>
//                   <CheckCircleIcon size={16} className="text-green-500 mr-1" />
//                   <span>Verified</span>
//                 </> : <>
//                   <XCircleIcon size={16} className="text-red-500 mr-1" />
//                   <span>Not Verified</span>
//                 </>}
//             </div>, getUserLoanStatus(user.id), formatDate(user.createdAt)])} />
//       </Card>
//     </div>;
// };
// export default UserManagement;
import Header from '@/components/Header';
import React from 'react'

const Users = () => {
  return (
    <div className='space-y-6'>
      <Header title="User Management" />
      Users
      </div>
  )
}

export default Users;