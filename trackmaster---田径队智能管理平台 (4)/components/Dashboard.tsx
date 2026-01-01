
import React, { useState } from 'react';
import { User, UserRole, CheckIn, Message } from '../types';
import AthleteDashboard from './AthleteDashboard';
import CoachDashboard from './CoachDashboard';
import AdminDashboard from './AdminDashboard';
import InteractionBoard from './InteractionBoard';

interface DashboardProps {
  user: User;
  checkIns: CheckIn[];
  messages: Message[];
  onAddCheckIn: (ci: CheckIn) => void;
  onUpdateCheckIn: (ci: CheckIn) => void;
  onAddMessage: (msg: Message) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  checkIns, 
  messages, 
  onAddCheckIn, 
  onUpdateCheckIn,
  onAddMessage 
}) => {
  const [activeTab, setActiveTab] = useState<'home' | 'messages'>('home');

  const renderHome = () => {
    switch (user.role) {
      case UserRole.ATHLETE:
        return <AthleteDashboard user={user} checkIns={checkIns} onAddCheckIn={onAddCheckIn} />;
      case UserRole.COACH:
        return <CoachDashboard user={user} checkIns={checkIns} onUpdateCheckIn={onUpdateCheckIn} />;
      case UserRole.ADMIN:
        return <AdminDashboard user={user} checkIns={checkIns} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex-1 py-4 text-sm font-semibold transition-colors ${
            activeTab === 'home' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          {user.role === UserRole.ATHLETE ? '训练打卡' : '管理面板'}
        </button>
        <button
          onClick={() => setActiveTab('messages')}
          className={`flex-1 py-4 text-sm font-semibold transition-colors ${
            activeTab === 'messages' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          交流互动
        </button>
      </div>

      <div className="pb-8">
        {activeTab === 'home' ? renderHome() : (
          <InteractionBoard user={user} messages={messages} onAddMessage={onAddMessage} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
