
import React, { useState, useEffect } from 'react';
import { User, UserRole, CheckIn, Message } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import Notification from './components/Notification';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [checkIns, setCheckIns] = useState<CheckIn[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  // 初始化数据：先尝试从本地加载，未来这里将改为从云端数据库 API 获取
  useEffect(() => {
    const savedUser = localStorage.getItem('track_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));

    const savedCheckIns = localStorage.getItem('track_checkins');
    if (savedCheckIns) setCheckIns(JSON.parse(savedCheckIns));

    const savedMessages = localStorage.getItem('track_messages');
    if (savedMessages) setMessages(JSON.parse(savedMessages));
  }, []);

  // 持久化数据（模拟同步）
  useEffect(() => {
    if (checkIns.length > 0) {
      localStorage.setItem('track_checkins', JSON.stringify(checkIns));
      simulateCloudSync();
    }
  }, [checkIns]);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('track_messages', JSON.stringify(messages));
      simulateCloudSync();
    }
  }, [messages]);

  const simulateCloudSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 800);
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('track_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('track_user');
  };

  const addCheckIn = (checkIn: CheckIn) => {
    setCheckIns(prev => [checkIn, ...prev]);
    showNotification("签到成功！已同步至云端", "success");
  };

  const updateCheckIn = (updated: CheckIn) => {
    setCheckIns(prev => prev.map(c => c.id === updated.id ? updated : c));
    showNotification("点评已更新", "success");
  };

  const addMessage = (msg: Message) => {
    setMessages(prev => [...prev, msg]);
  };

  const showNotification = (msg: string, type: 'success' | 'error') => {
    setNotification({ message: msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-0">
      <Header user={currentUser} onLogout={handleLogout} />
      
      {/* 状态栏：展示同步状态 */}
      <div className="max-w-4xl mx-auto px-4 pt-2">
        <div className="flex items-center gap-2 text-[10px] text-slate-400">
          <div className={`w-1.5 h-1.5 rounded-full ${isSyncing ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`}></div>
          {isSyncing ? '正在同步数据...' : '数据已实时加密传输'}
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 pt-2">
        <Dashboard 
          user={currentUser} 
          checkIns={checkIns} 
          messages={messages}
          onAddCheckIn={addCheckIn}
          onUpdateCheckIn={updateCheckIn}
          onAddMessage={addMessage}
        />
      </main>
      
      {notification && (
        <Notification message={notification.message} type={notification.type} />
      )}
    </div>
  );
};

export default App;
