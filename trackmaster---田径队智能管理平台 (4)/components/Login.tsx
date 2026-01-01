
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.ATHLETE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      role,
      avatar: `https://picsum.photos/seed/${name}/200`,
      specialty: role === UserRole.ATHLETE ? "短跑运动员" : undefined
    };
    onLogin(newUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-blue-500 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">TrackMaster</h1>
          <p className="text-slate-500 mt-2">校园田径队智能协作系统</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">队员/教练姓名</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-lg"
              placeholder="请输入真实姓名"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">身份识别</label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.values(UserRole) as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-3 rounded-xl text-sm font-bold transition-all border-2 ${
                    role === r 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200' 
                    : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                  }`}
                >
                  {r === UserRole.ATHLETE ? '运动员' : r === UserRole.COACH ? '教练' : '队长'}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-black text-white font-bold py-4 rounded-xl shadow-xl transform active:scale-[0.98] transition-all text-lg"
          >
            开始使用
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-50 text-center">
          <p className="text-xs text-slate-400 leading-relaxed">
            💡 提示：点击浏览器分享按钮并选择<br/>
            <span className="font-bold text-slate-600">“添加到主屏幕”</span>，使用体验更佳。
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
