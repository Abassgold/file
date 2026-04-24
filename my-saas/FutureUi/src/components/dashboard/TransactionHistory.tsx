import React from 'react';
import { PhoneIcon, WifiIcon, TvIcon, ZapIcon, RefreshCcwIcon, MessageSquareIcon } from 'lucide-react';
import { Badge } from '../ui/Badge';
export const TransactionHistory: React.FC = () => {
  const transactions = [{
    id: 1,
    type: 'Airtime',
    recipient: '+234 812 345 6789',
    amount: '₦2,000',
    status: 'successful',
    date: '2 mins ago',
    icon: <PhoneIcon size={16} />,
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-700 dark:text-blue-400'
  }, {
    id: 2,
    type: 'Data Bundle',
    recipient: '+234 812 345 6789',
    amount: '₦5,000',
    status: 'successful',
    date: '1 hour ago',
    icon: <WifiIcon size={16} />,
    iconBg: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-700 dark:text-green-400'
  }, {
    id: 3,
    type: 'Cable TV',
    recipient: 'DSTV - Premium',
    amount: '₦24,500',
    status: 'pending',
    date: '3 hours ago',
    icon: <TvIcon size={16} />,
    iconBg: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-700 dark:text-purple-400'
  }, {
    id: 4,
    type: 'Electricity',
    recipient: 'Ikeja Electric - 0123456789',
    amount: '₦10,000',
    status: 'successful',
    date: 'Yesterday',
    icon: <ZapIcon size={16} />,
    iconBg: 'bg-yellow-100 dark:bg-yellow-900/30',
    iconColor: 'text-yellow-700 dark:text-yellow-400'
  }, {
    id: 5,
    type: 'Airtime to Cash',
    recipient: 'Bank Transfer',
    amount: '₦8,500',
    status: 'failed',
    date: 'Yesterday',
    icon: <RefreshCcwIcon size={16} />,
    iconBg: 'bg-orange-100 dark:bg-orange-900/30',
    iconColor: 'text-orange-700 dark:text-orange-400'
  }];
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'successful':
        return <Badge variant="success">Successful</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'failed':
        return <Badge variant="danger">Failed</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };
  return <div className="divide-y divide-secondary-200 dark:divide-secondary-800">
      {transactions.map(transaction => <div key={transaction.id} className="p-4 hover:bg-secondary-50 dark:hover:bg-secondary-800/50 transition-colors">
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full ${transaction.iconBg} flex items-center justify-center ${transaction.iconColor} mr-3`}>
              {transaction.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-secondary-900 dark:text-white truncate">
                {transaction.type}
              </p>
              <p className="text-xs text-secondary-500 truncate">
                {transaction.recipient}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-secondary-900 dark:text-white">
                {transaction.amount}
              </p>
              <p className="text-xs text-secondary-500">{transaction.date}</p>
            </div>
          </div>
          <div className="mt-2 flex justify-between items-center">
            <div className="text-xs">{getStatusBadge(transaction.status)}</div>
            <button className="text-xs text-primary-700 hover:text-primary-800 dark:text-primary-500 dark:hover:text-primary-400 font-medium">
              View Details
            </button>
          </div>
        </div>)}
    </div>;
};