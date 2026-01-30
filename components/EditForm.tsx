import React, { useEffect, useState } from 'react';
import { LendingRecord, LendingStatus, Condition } from '../types';
import { DEPARTMENTS, ITEM_TYPES } from '../constants';

interface EditFormProps {
  initialData: LendingRecord | null;
  onSave: (data: LendingRecord) => void;
  onCancel: () => void;
}

export const EditForm: React.FC<EditFormProps> = ({ initialData, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<LendingRecord>>({
    User_ID: '',
    Department: DEPARTMENTS[0],
    Item_Type: ITEM_TYPES[0],
    Borrow_Date: Date.now(),
    Status: LendingStatus.OnTime,
    Condition: Condition.Good,
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
       setFormData({
        User_ID: '',
        Department: DEPARTMENTS[0],
        Item_Type: ITEM_TYPES[0],
        Borrow_Date: Date.now(),
        Status: LendingStatus.OnTime,
        Condition: Condition.Good,
      });
    }
  }, [initialData]);

  const handleChange = (field: keyof LendingRecord, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = new Date(e.target.value);
    handleChange('Borrow_Date', date.getTime());
  };

  const formatDateForInput = (timestamp?: number) => {
    if (!timestamp) return new Date().toISOString().split('T')[0];
    return new Date(timestamp).toISOString().split('T')[0];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.User_ID) {
      onSave(formData as LendingRecord);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-6">
      <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
        <h2 className="text-lg font-bold text-purple-700">
          {initialData ? 'Edit Entry' : 'New Entry'}
        </h2>
        <p className="text-xs text-gray-500 mt-1">Update equipment loan details</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        
        {/* User ID */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">User ID</label>
          <input
            type="text"
            required
            value={formData.User_ID || ''}
            onChange={(e) => handleChange('User_ID', e.target.value)}
            className="w-full px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            placeholder="e.g. U005"
          />
        </div>

        {/* Department */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Department</label>
          <div className="relative">
            <select
              value={formData.Department}
              onChange={(e) => handleChange('Department', e.target.value)}
              className="w-full px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent cursor-pointer"
            >
              {DEPARTMENTS.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        {/* Item Type */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Item Category</label>
          <div className="relative">
            <select
              value={formData.Item_Type}
              onChange={(e) => handleChange('Item_Type', e.target.value)}
              className="w-full px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent cursor-pointer"
            >
              {ITEM_TYPES.map(item => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        {/* Borrow Date */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Borrow Date</label>
          <input
            type="date"
            value={formatDateForInput(formData.Borrow_Date)}
            onChange={handleDateChange}
            className="w-full px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Return Status */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Return Status</label>
          <div className="relative">
            <select
              value={formData.Status}
              onChange={(e) => handleChange('Status', e.target.value)}
              className="w-full px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent cursor-pointer"
            >
              {Object.values(LendingStatus).map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        {/* Condition */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Condition</label>
           <div className="relative">
            <select
              value={formData.Condition}
              onChange={(e) => handleChange('Condition', e.target.value)}
              className="w-full px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent cursor-pointer"
            >
              {Object.values(Condition).map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        <div className="pt-4 flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium py-2 px-4 rounded-lg shadow-sm transition-colors focus:ring-2 focus:ring-offset-1 focus:ring-purple-600"
          >
            Save
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 text-sm font-medium py-2 px-4 rounded-lg shadow-sm transition-colors"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
};