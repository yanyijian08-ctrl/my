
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

  // Initialize mock data
  useEffect(() => {
    const savedUser = localStorage.getItem('track_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));

    const savedCheckIns = localStorage.getItem('track_checkins');
    if (savedCheckIns) setCheckIns(JSON.parse(savedCheckIns));

    const savedMessages = localStorage.getItem('track_messages');
    if (savedMessages) setMessages(JSON.parse(savedMessages));
  }, []);

  // Persist data
  useEffect(() => {
    localStorage.setItem('track_checkins', JSON.stringify(checkIns));
  }, [checkIns]);

  useEffect(() => {
    localStorage.setItem('track_messages', JSON.stringify(messages));
  }, [messages]);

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
    showNotification("签到成功！", "success");
  };

  const updateCheckIn = (updated: CheckIn) => {
    setCheckIns(prev => prev.map(c => c.id === updated.id ? updated : c));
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
      <main className="max-w-4xl mx-auto px-4 pt-6">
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
