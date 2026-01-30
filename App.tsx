import React, { useState, useMemo, useEffect } from 'react';
import { INITIAL_DATA } from './constants';
import { LendingRecord, LendingStatus, Condition } from './types';
import { HistoryTable } from './components/HistoryTable';
import { EditForm } from './components/EditForm';
import { LoginPage } from './components/LoginPage';
import { AvailableEquipment } from './components/AvailableEquipment';
import { BorrowModal } from './components/BorrowModal';

// Helper to generate a unique ID
const generateId = () => Math.random().toString(36).substr(2, 9);

function App() {
  const [userRole, setUserRole] = useState<'admin' | 'employee' | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [employeeView, setEmployeeView] = useState<'history' | 'borrow'>('borrow');

  // Update document title based on state
  useEffect(() => {
    if (!userRole) {
      document.title = 'Login | IT Equipment Borrow';
    } else {
      document.title = `${userRole === 'admin' ? 'Admin' : 'Employee'} Dashboard | IT Equipment Borrow`;
    }
  }, [userRole]);

  // Initialize data with synthetic IDs since JSON lacks primary keys
  const [data, setData] = useState<LendingRecord[]>(() => 
    INITIAL_DATA.map(item => ({ ...item, id: generateId() }))
  );

  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItemForBorrow, setSelectedItemForBorrow] = useState('');

  // Derived state for the currently editing record
  const editingRecord = useMemo(() => 
    data.find(r => r.id === editingId) || null, 
  [data, editingId]);

  const handleLogin = (role: 'admin' | 'employee', userId?: string) => {
    setUserRole(role);
    if (role === 'employee' && userId) {
      setCurrentUserId(userId);
    } else {
      setCurrentUserId('ADMIN');
    }
  };

  const handleEdit = (record: LendingRecord) => {
    setEditingId(record.id);
    // On mobile, scroll to top to see form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSave = (updatedRecord: LendingRecord) => {
    if (updatedRecord.id) {
        // Update existing
        setData(prev => prev.map(item => item.id === updatedRecord.id ? updatedRecord : item));
    } else {
        // Add new
        const newRecord = { ...updatedRecord, id: generateId() };
        setData(prev => [newRecord, ...prev]);
    }
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  // Open the borrow modal
  const handleBorrowRequest = (itemType: string) => {
      setSelectedItemForBorrow(itemType);
      setIsModalOpen(true);
  };

  // Submit the borrow modal form
  const handleConfirmBorrow = (department: string, returnDate: number) => {
      const newRecord: LendingRecord = {
          id: generateId(),
          User_ID: currentUserId,
          Borrow_Date: Date.now(),
          Return_Date: returnDate,
          Department: department,
          Item_Type: selectedItemForBorrow,
          Status: LendingStatus.OnTime,
          Condition: Condition.Good
      };
      
      // Add to local state (simulating database update)
      setData(prev => [newRecord, ...prev]);
      
      setIsModalOpen(false);
      setEmployeeView('history'); // Switch to history so they can see their new item
  };

  // Explicitly rendering LoginPage when no userRole is set ensures it shows first on root URL
  if (!userRole) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const isAdmin = userRole === 'admin';

  return (
    <div className="min-h-screen bg-gray-50 pb-12 relative">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center h-auto sm:h-16 py-3 sm:py-0 gap-3">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-lg ${isAdmin ? 'bg-purple-600' : 'bg-blue-600'}`}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight leading-none">IT Equipment Borrow</h1>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {isAdmin ? 'Administrator Portal' : `Employee View • ${currentUserId}`}
                    </span>
                  </div>
                </div>

                {!isAdmin && (
                  <nav className="hidden md:flex bg-gray-100 p-1 rounded-lg">
                     <button
                        onClick={() => setEmployeeView('borrow')}
                        className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                          employeeView === 'borrow' 
                            ? 'bg-white text-blue-600 shadow-sm' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        Borrow
                      </button>
                      <button
                        onClick={() => setEmployeeView('history')}
                        className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                          employeeView === 'history' 
                            ? 'bg-white text-blue-600 shadow-sm' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        History
                      </button>
                  </nav>
                )}
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
               {/* Mobile Nav for Employee */}
               {!isAdmin && (
                  <div className="flex md:hidden bg-gray-100 p-1 rounded-lg mr-auto">
                     <button
                        onClick={() => setEmployeeView('borrow')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                          employeeView === 'borrow' 
                            ? 'bg-white text-blue-600 shadow-sm' 
                            : 'text-gray-500'
                        }`}
                      >
                        Borrow
                      </button>
                      <button
                        onClick={() => setEmployeeView('history')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                          employeeView === 'history' 
                            ? 'bg-white text-blue-600 shadow-sm' 
                            : 'text-gray-500'
                        }`}
                      >
                        History
                      </button>
                  </div>
                )}

              {isAdmin && (
                <button
                  onClick={() => {
                    setEditingId(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium py-2 px-4 rounded-lg shadow-sm transition-colors whitespace-nowrap"
                >
                  + New Entry
                </button>
              )}
              <button 
                onClick={() => {
                    setUserRole(null);
                    setCurrentUserId('');
                }}
                className="text-gray-500 hover:text-gray-700 text-sm font-medium px-3 py-2 whitespace-nowrap"
              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isAdmin ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <EditForm 
                initialData={editingRecord}
                onSave={handleSave}
                onCancel={handleCancel}
              />
            </div>
            <div className="lg:col-span-2 h-full">
              <HistoryTable 
                data={data} 
                onEdit={handleEdit} 
                selectedId={editingId || undefined}
                readOnly={false}
              />
            </div>
          </div>
        ) : (
          <div className="h-full">
            {employeeView === 'borrow' ? (
               <AvailableEquipment onRequest={handleBorrowRequest} />
            ) : (
               <HistoryTable 
                data={data} 
                onEdit={() => {}} 
                readOnly={true}
                highlightUserId={currentUserId}
              />
            )}
          </div>
        )}
      </main>

      {/* Borrow Modal */}
      <BorrowModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleConfirmBorrow}
        itemType={selectedItemForBorrow}
        userId={currentUserId}
      />
    </div>
  );
}

export default App;