// import React from 'react';
// import { CheckCircleIcon, AlertCircleIcon } from 'lucide-react';
// import { useLoan } from '@/contexts/LoanContext';
// import Header from '@/components/Header';
// import Card from '@/components/ui/Card';
// import Table from '@/components/ui/Table';
// const RepaymentTracking: React.FC = () => {
//   const {
//     loans
//   } = useLoan();
//   const activeLoans = loans.filter(loan => loan.status === 'active' || loan.status === 'approved');
//   const repaidLoans = loans.filter(loan => loan.status === 'repaid');
//   // Mock user data
//   const users = {
//     '1': {
//       fullName: 'John Doe',
//       email: 'user@example.com'
//     },
//     '2': {
//       fullName: 'Jane Smith',
//       email: 'jane@example.com'
//     },
//     '3': {
//       fullName: 'Robert Johnson',
//       email: 'robert@example.com'
//     }
//   };
//   const formatDate = (dateString: string | undefined) => {
//     if (!dateString) return 'N/A';
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };
//   const getDaysRemaining = (dueDateString: string | undefined) => {
//     if (!dueDateString) return 'N/A';
//     const dueDate = new Date(dueDateString);
//     const today = new Date();
//     const diffTime = dueDate.getTime() - today.getTime();
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
//     return diffDays;
//   };
//   return <div className="space-y-6">
//       <Header title="Repayment Tracking" />
//       <Card title="Active Loans">
//         <Table headers={['User', 'Loan Amount', 'Due Date', 'Days Remaining', 'Status']} rows={activeLoans.map(loan => {
//         const user = users[loan.userId as keyof typeof users];
//         const daysRemaining = getDaysRemaining(loan.dueDate);
//         return [user?.fullName || 'Unknown User', `$${loan.amount.toFixed(2)}`, formatDate(loan.dueDate), <span className={`
//                 ${typeof daysRemaining === 'number' ? daysRemaining < 7 ? 'text-red-400' : daysRemaining < 30 ? 'text-yellow-400' : 'text-green-400' : 'text-gray-400'}
//               `}>
//                 {typeof daysRemaining === 'number' ? `${daysRemaining} days` : daysRemaining}
//               </span>, <span className="flex items-center">
//                 <AlertCircleIcon size={16} className="text-yellow-500 mr-1" />
//                 <span>Outstanding</span>
//               </span>];
//       })} />
//       </Card>
//       <Card title="Repaid Loans">
//         <Table headers={['User', 'Loan Amount', 'Repaid Date', 'Status']} rows={repaidLoans.map(loan => {
//         const user = users[loan.userId as keyof typeof users];
//         return [user?.fullName || 'Unknown User', `$${loan.amount.toFixed(2)}`, formatDate(loan.dueDate), <span className="flex items-center">
//                 <CheckCircleIcon size={16} className="text-green-500 mr-1" />
//                 <span>Repaid</span>
//               </span>];
//       })} />
//       </Card>
//     </div>;
// };
// export default RepaymentTracking;
import Header from '@/components/Header';
import React from 'react'

const RepaymentTracking = () => {
  return (
    <div className='space-y-6'>
      <Header title="Repayment Tracking" />
      RepaymentTracking
      </div>
  )
}

export default RepaymentTracking;