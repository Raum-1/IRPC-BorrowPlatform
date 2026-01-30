import React, { useState } from 'react';
import { DEPARTMENTS } from '../constants';

interface BorrowModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (department: string, returnDate: number) => void;
  itemType: string;
  userId: string;
}

export const BorrowModal: React.FC<BorrowModalProps> = ({ isOpen, onClose, onSubmit, itemType, userId }) => {
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [returnDate, setReturnDate] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!returnDate) {
        alert("Please select a return date");
        return;
    }
    const timestamp = new Date(returnDate).getTime();
    onSubmit(department, timestamp);
    // Reset fields
    setReturnDate('');
    setDepartment(DEPARTMENTS[0]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm transition-opacity">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn">
        <div className="bg-blue-600 px-6 py-4 flex justify-between items-center">
          <h3 className="text-lg font-bold text-white">Request Equipment</h3>
          <button onClick={onClose} className="text-blue-100 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
             <div className="flex justify-between mb-1">
                <span className="text-xs font-semibold text-blue-600 uppercase">Item Requested</span>
                <span className="text-xs font-semibold text-blue-600 uppercase">User ID</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">{itemType}</span>
                <span className="font-mono text-gray-600 bg-white px-2 py-0.5 rounded border border-blue-100">{userId}</span>
             </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <div className="relative">
                <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                {DEPARTMENTS.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Expected Return Date</label>
            <input
              type="date"
              required
              min={new Date().toISOString().split('T')[0]}
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="w-full px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-md shadow-blue-200"
            >
              Confirm Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};