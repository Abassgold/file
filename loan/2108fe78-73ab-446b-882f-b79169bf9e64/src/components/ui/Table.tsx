import React from 'react';
interface TableProps {
  headers: string[];
  rows: React.ReactNode[][];
  className?: string;
}
const Table: React.FC<TableProps> = ({
  headers,
  rows,
  className = ''
}) => {
  return <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-gray-700">
        <thead className="bg-gray-800">
          <tr>
            {headers.map((header, index) => <th key={index} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                {header}
              </th>)}
          </tr>
        </thead>
        <tbody className="bg-gray-900 divide-y divide-gray-700">
          {rows.map((row, rowIndex) => <tr key={rowIndex}>
              {row.map((cell, cellIndex) => <td key={cellIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {cell}
                </td>)}
            </tr>)}
          {rows.length === 0 && <tr>
              <td colSpan={headers.length} className="px-6 py-4 whitespace-nowrap text-sm text-gray-400 text-center">
                No data available
              </td>
            </tr>}
        </tbody>
      </table>
    </div>;
};
export default Table;