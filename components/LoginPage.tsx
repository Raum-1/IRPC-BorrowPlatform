import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (role: 'admin' | 'employee', userId?: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [showEmployeeInput, setShowEmployeeInput] = useState(false);
  const [userId, setUserId] = useState('');
  const [error, setError] = useState('');

  const handleEmployeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim()) {
      setError('Please enter your User ID');
      return;
    }
    onLogin('employee', userId);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-purple-600 text-white mb-6 shadow-xl shadow-purple-200">
           <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
           </svg>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">IT Equipment Borrow</h1>
        <p className="text-lg text-gray-500">Manage equipment lending and tracking</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl w-full transition-all">
        {/* Employee Card */}
        {!showEmployeeInput ? (
          <button
            onClick={() => setShowEmployeeInput(true)}
            className="group relative bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-purple-200 hover:-translate-y-1 transition-all duration-200 text-left h-full"
          >
            <div className="absolute top-6 right-6 p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Employee</h3>
            <p className="text-gray-500">Log in to view available equipment and check your current borrowing status.</p>
          </button>
        ) : (
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col h-full animate-fadeIn ring-1 ring-black/5">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Employee Login</h3>
            <form onSubmit={handleEmployeeSubmit} className="flex-1 flex flex-col">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">User ID</label>
                <input 
                  type="text" 
                  value={userId}
                  onChange={(e) => {
                    setUserId(e.target.value);
                    setError('');
                  }}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="e.g. U025"
                  autoFocus
                />
                {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
              </div>
              <div className="mt-auto flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowEmployeeInput(false)}
                  className="px-4 py-2 text-sm text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Back
                </button>
                <button 
                  type="submit" 
                  className="flex-1 px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-md shadow-blue-200"
                >
                  Enter
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Admin Card */}
        <button
          onClick={() => onLogin('admin')}
          className={`group relative bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-purple-200 hover:-translate-y-1 transition-all duration-200 text-left ${showEmployeeInput ? 'opacity-50 hover:opacity-100' : ''}`}
        >
           <div className="absolute top-6 right-6 p-2 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Administrator</h3>
          <p className="text-gray-500">Access full dashboard to manage inventory, edit records, and generate reports.</p>
        </button>
      </div>
      
      <div className="mt-12 text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Company Internal Tool
      </div>
    </div>
  );
};