import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
export const RevenueChart: React.FC = () => {
  const data = [{
    name: 'Jan',
    revenue: 25000,
    expenses: 15000
  }, {
    name: 'Feb',
    revenue: 35000,
    expenses: 18000
  }, {
    name: 'Mar',
    revenue: 28000,
    expenses: 16000
  }, {
    name: 'Apr',
    revenue: 45000,
    expenses: 20000
  }, {
    name: 'May',
    revenue: 52000,
    expenses: 22000
  }, {
    name: 'Jun',
    revenue: 48000,
    expenses: 21000
  }, {
    name: 'Jul',
    revenue: 60000,
    expenses: 25000
  }, {
    name: 'Aug',
    revenue: 68000,
    expenses: 28000
  }, {
    name: 'Sep',
    revenue: 72000,
    expenses: 30000
  }, {
    name: 'Oct',
    revenue: 76000,
    expenses: 32000
  }, {
    name: 'Nov',
    revenue: 82000,
    expenses: 35000
  }, {
    name: 'Dec',
    revenue: 90000,
    expenses: 38000
  }];
  const CustomTooltip = ({
    active,
    payload,
    label
  }: any) => {
    if (active && payload && payload.length) {
      return <div className="bg-white dark:bg-secondary-800 p-3 border border-secondary-200 dark:border-secondary-700 rounded-md shadow-md">
          <p className="text-sm font-medium text-secondary-900 dark:text-white">
            {label}
          </p>
          <p className="text-sm text-primary-700 dark:text-primary-400">
            Revenue: ₦{payload[0].value.toLocaleString()}
          </p>
          <p className="text-sm text-red-600 dark:text-red-400">
            Expenses: ₦{payload[1].value.toLocaleString()}
          </p>
        </div>;
    }
    return null;
  };
  return <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{
          fontSize: 12,
          fill: '#64748b'
        }} tickLine={{
          stroke: '#e2e8f0'
        }} axisLine={{
          stroke: '#e2e8f0'
        }} />
          <YAxis tick={{
          fontSize: 12,
          fill: '#64748b'
        }} tickLine={{
          stroke: '#e2e8f0'
        }} axisLine={{
          stroke: '#e2e8f0'
        }} tickFormatter={value => `₦${value / 1000}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="revenue" stroke="#007569" strokeWidth={2} dot={{
          r: 4,
          fill: '#007569'
        }} activeDot={{
          r: 6,
          fill: '#007569'
        }} />
          <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} dot={{
          r: 4,
          fill: '#ef4444'
        }} activeDot={{
          r: 6,
          fill: '#ef4444'
        }} />
        </LineChart>
      </ResponsiveContainer>
    </div>;
};