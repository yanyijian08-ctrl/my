
import React from 'react';
import { User, CheckIn } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AdminDashboardProps {
  user: User;
  checkIns: CheckIn[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, checkIns }) => {
  // Aggregate stats
  const uniqueAthletes = Array.from(new Set(checkIns.map(ci => ci.userId))).length;
  
  // Last 7 days chart data
  const getLast7Days = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const count = checkIns.filter(ci => new Date(ci.timestamp).toISOString().split('T')[0] === dateStr).length;
      data.push({ date: dateStr.split('-').slice(1).join('/'), count });
    }
    return data;
  };

  const chartData = getLast7Days();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm">累计打卡</p>
          <p className="text-3xl font-black text-indigo-600">{checkIns.length}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm">活跃人数</p>
          <p className="text-3xl font-black text-emerald-600">{uniqueAthletes}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-bold text-slate-800 mb-6">近7日签到趋势</h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                cursor={{fill: '#f8fafc'}}
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === chartData.length - 1 ? '#4f46e5' : '#818cf8'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-bold text-slate-800 mb-4">最新管理动态</h2>
        <div className="divide-y divide-slate-100">
          {checkIns.slice(0, 5).map(ci => (
            <div key={ci.id} className="py-3 flex justify-between items-center text-sm">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{ci.userName}</span>
                <span className="text-slate-400">完成了训练</span>
              </div>
              <span className="text-slate-400 text-xs">
                {new Date(ci.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </span>
            </div>
          ))}
          {checkIns.length === 0 && <p className="text-slate-400 text-center py-4">暂无数据</p>}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
