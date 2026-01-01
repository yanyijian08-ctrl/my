
import React from 'react';
import { User, UserRole } from '../types';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN: return '队长/管理';
      case UserRole.COACH: return '教练员';
      case UserRole.ATHLETE: return '运动员';
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 text-white p-2 rounded-lg font-black text-xl leading-none">T</div>
          <span className="font-bold text-slate-800 hidden sm:block">TrackMaster</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">{user.name}</p>
            <p className="text-xs text-slate-500">{getRoleLabel(user.role)}</p>
          </div>
          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border-2 border-indigo-100 shadow-sm" />
          <button 
            onClick={onLogout}
            className="text-slate-400 hover:text-red-500 transition-colors"
            title="退出登录"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
