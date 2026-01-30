import React from 'react';
import { LendingRecord } from '../types';
import { StatusBadge } from './StatusBadge';

interface HistoryTableProps {
  data: LendingRecord[];
  onEdit: (record: LendingRecord) => void;
  selectedId?: string;
  readOnly?: boolean;
  highlightUserId?: string;
}

export const HistoryTable: React.FC<HistoryTableProps> = ({ 
  data, 
  onEdit, 
  selectedId, 
  readOnly = false,
  highlightUserId 
}) => {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-CA'); // YYYY-MM-DD
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h2 className="text-lg font-bold text-gray-800">History Log</h2>
        <span className="bg-white border border-gray-200 px-3 py-1 rounded-md text-xs text-gray-500 font-medium">
          {data.length} records
        </span>
      </div>
      
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider bg-white sticky top-0 z-10">
              <th className="px-6 py-4 font-semibold">User</th>
              <th className="px-6 py-4 font-semibold">Item</th>
              <th className="px-6 py-4 font-semibold">Date</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              {!readOnly && <th className="px-6 py-4 font-semibold text-right">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.map((record) => {
              const isCurrentUser = highlightUserId && record.User_ID.toLowerCase() === highlightUserId.toLowerCase();
              const isSelected = selectedId === record.id;
              
              return (
                <tr 
                  key={record.id} 
                  className={`transition-colors group 
                    ${isSelected ? 'bg-purple-50' : ''} 
                    ${isCurrentUser && !isSelected ? 'bg-blue-50/60' : ''}
                    ${!isSelected && !isCurrentUser ? 'hover:bg-gray-50' : ''}
                  `}
                >
                  <td className="px-6 py-4 relative">
                    {isCurrentUser && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-r"></div>
                    )}
                    <div className="flex flex-col">
                      <span className={`text-sm font-bold ${isCurrentUser ? 'text-blue-700' : 'text-gray-900'}`}>
                        {record.User_ID} {isCurrentUser && '(You)'}
                      </span>
                      <span className="text-xs text-gray-500">{record.Department}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                       <span className="text-sm text-gray-700">{record.Item_Type}</span>
                       <span className="text-xs text-gray-400">Cond: {record.Condition}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600 font-mono">{formatDate(record.Borrow_Date)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={record.Status} />
                  </td>
                  {!readOnly && (
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => onEdit(record)}
                        className="text-sm font-medium text-purple-600 hover:text-purple-800 hover:underline focus:outline-none"
                      >
                        Edit
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
            {data.length === 0 && (
              <tr>
                <td colSpan={readOnly ? 4 : 5} className="px-6 py-12 text-center text-gray-400 text-sm">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};