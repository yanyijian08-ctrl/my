
import React, { useState, useRef, useEffect } from 'react';
import { User, Message, UserRole } from '../types';

interface InteractionBoardProps {
  user: User;
  messages: Message[];
  onAddMessage: (msg: Message) => void;
}

const InteractionBoard: React.FC<InteractionBoardProps> = ({ user, messages, onAddMessage }) => {
  const [content, setContent] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: user.id,
      senderName: user.name,
      senderRole: user.role,
      content,
      timestamp: Date.now()
    };

    onAddMessage(newMessage);
    setContent('');
  };

  return (
    <div className="flex flex-col h-[70vh] bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
        <h2 className="font-bold text-slate-800">全队交流群</h2>
        <p className="text-xs text-slate-500">所有成员可见，请保持友善交流</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex items-center justify-center text-slate-400 italic">
            发条消息打破沉默吧...
          </div>
        )}
        {messages.map(msg => {
          const isMe = msg.senderId === user.id;
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                <img 
                  src={`https://picsum.photos/seed/${msg.senderName}/100`} 
                  alt={msg.senderName} 
                  className="w-8 h-8 rounded-full shadow-sm shrink-0" 
                />
                <div>
                  <div className={`flex items-center gap-2 mb-1 ${isMe ? 'flex-row-reverse' : ''}`}>
                    <span className="text-xs font-bold text-slate-600">{msg.senderName}</span>
                    <span className={`text-[10px] px-1 rounded ${
                      msg.senderRole === UserRole.COACH ? 'bg-amber-100 text-amber-600' :
                      msg.senderRole === UserRole.ADMIN ? 'bg-indigo-100 text-indigo-600' :
                      'bg-slate-100 text-slate-500'
                    }`}>
                      {msg.senderRole === UserRole.COACH ? '教练' : msg.senderRole === UserRole.ADMIN ? '队长' : '运动员'}
                    </span>
                  </div>
                  <div className={`p-3 rounded-2xl text-sm ${
                    isMe ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                  <p className={`text-[10px] text-slate-400 mt-1 ${isMe ? 'text-right' : 'text-left'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-slate-100 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            placeholder="说点什么吧..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 transition-colors shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-90" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};

export default InteractionBoard;
