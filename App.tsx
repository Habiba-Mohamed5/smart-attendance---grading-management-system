
import React, { useState, useEffect } from 'react';
import { UserRole, User } from './types';
import { MOCK_DATA } from './constants';
import DoctorDashboard from './components/DoctorDashboard';
import StudentPortal from './components/StudentPortal';
import ArchitectureDocs from './components/ArchitectureDocs';
import { Layout, GraduationCap, Users, BookOpen, FileText, LogOut, Info } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'docs'>('dashboard');

  // Simple login simulation
  const loginAsDoctor = () => setCurrentUser(MOCK_DATA.CURRENT_USER_DOCTOR as any);
  const loginAsStudent = () => setCurrentUser(MOCK_DATA.CURRENT_USER_STUDENT as any);
  const logout = () => setCurrentUser(null);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-indigo-600 p-8 text-center">
            <GraduationCap className="w-16 h-16 text-white mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white">Smart Attendance System</h1>
            <p className="text-indigo-100">Official University Management Portal</p>
          </div>
          <div className="p-8 space-y-4">
            <button 
              onClick={loginAsDoctor}
              className="w-full flex items-center justify-center gap-3 bg-white border-2 border-slate-200 hover:border-indigo-600 hover:text-indigo-600 p-4 rounded-xl font-semibold transition-all"
            >
              <Users className="w-5 h-5" />
              Login as Doctor (Staff)
            </button>
            <button 
              onClick={loginAsStudent}
              className="w-full flex items-center justify-center gap-3 bg-white border-2 border-slate-200 hover:border-indigo-600 hover:text-indigo-600 p-4 rounded-xl font-semibold transition-all"
            >
              <GraduationCap className="w-5 h-5" />
              Login as Student
            </button>
          </div>
          <div className="px-8 pb-8 text-center text-sm text-slate-500">
            Secure multi-factor authentication for university operations.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="font-bold tracking-tight">UnivSmart</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <Layout className="w-5 h-5" />
            {currentUser.role === UserRole.DOCTOR ? 'Doctor Dashboard' : 'Student Portal'}
          </button>
          <button 
            onClick={() => setActiveTab('docs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'docs' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <Info className="w-5 h-5" />
            System Architecture
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="mb-4 px-4 py-2 bg-slate-800 rounded-lg">
            <p className="text-xs text-slate-400 uppercase font-semibold">User Profile</p>
            <p className="text-sm font-medium truncate">{currentUser.name}</p>
            <p className="text-[10px] text-slate-500 truncate">{currentUser.email}</p>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <h2 className="text-lg font-semibold text-slate-800">
            {activeTab === 'dashboard' ? 'Home Console' : 'Technical Specifications'}
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-medium">
              Academic Session 2024/25
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === 'dashboard' ? (
            currentUser.role === UserRole.DOCTOR ? <DoctorDashboard user={currentUser} /> : <StudentPortal user={currentUser} />
          ) : (
            <ArchitectureDocs />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
