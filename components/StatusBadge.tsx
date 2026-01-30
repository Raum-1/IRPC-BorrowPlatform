import React from 'react';
import { LendingStatus } from '../types';

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  let bgClass = 'bg-gray-100 text-gray-800';

  switch (status) {
    case LendingStatus.OnTime:
      bgClass = 'bg-green-100 text-green-700 border border-green-200';
      break;
    case LendingStatus.Late:
      bgClass = 'bg-yellow-100 text-yellow-700 border border-yellow-200';
      break;
    case LendingStatus.NeverReturned:
      bgClass = 'bg-red-100 text-red-700 border border-red-200';
      break;
    default:
      bgClass = 'bg-gray-100 text-gray-800 border border-gray-200';
  }

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${bgClass} inline-flex items-center`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${status === LendingStatus.OnTime ? 'bg-green-500' : status === LendingStatus.Late ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
      {status}
    </span>
  );
};
