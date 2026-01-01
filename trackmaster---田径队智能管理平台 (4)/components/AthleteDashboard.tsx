
import React, { useState } from 'react';
import { User, CheckIn } from '../types';
import { analyzeTraining } from '../services/geminiService';

interface AthleteDashboardProps {
  user: User;
  checkIns: CheckIn[];
  onAddCheckIn: (ci: CheckIn) => void;
}

const AthleteDashboard: React.FC<AthleteDashboardProps> = ({ user, checkIns, onAddCheckIn }) => {
  const [content, setContent] = useState('');
  const [feeling, setFeeling] = useState('一般');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const myCheckIns = checkIns.filter(c => c.userId === user.id);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    
    // Call AI for automatic analysis
    const aiInsight = await analyzeTraining(content, feeling);

    const newCheckIn: CheckIn = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      userName: user.name,
      timestamp: Date.now(),
      content,
      feeling,
      aiAnalysis: aiInsight
    };

    onAddCheckIn(newCheckIn);
    setContent('');
    setFeeling('一般');
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-6">
      {/* Check-in Form */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4">今日训练打卡</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">训练内容总结</label>
            <textarea
              required
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="今天练习了什么？（例如：100米反复跑 5组，深蹲 100kg 3组）"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">身体状态</label>
            <select
              value={feeling}
              onChange={(e) => setFeeling(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            >
              <option>极佳 (状态爆表)</option>
              <option>良好 (能够完成训练)</option>
              <option>一般 (有些疲劳)</option>
              <option>疲惫 (强撑着训练)</option>
              <option>不适/伤痛 (需要注意)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full font-bold py-3 rounded-xl shadow-lg transition-all ${
              isSubmitting ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {isSubmitting ? 'AI 正在分析...' : '提交打卡'}
          </button>
        </form>
      </div>

      {/* History */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-800">打卡记录 ({myCheckIns.length})</h2>
        {myCheckIns.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-slate-300">
            <p className="text-slate-400">还没有打卡记录，开始你的第一次训练吧！</p>
          </div>
        ) : (
          myCheckIns.map(ci => (
            <div key={ci.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-xs font-medium px-2 py-1 bg-indigo-50 text-indigo-600 rounded">
                  {new Date(ci.timestamp).toLocaleString()}
                </span>
                <span className={`text-xs font-bold ${ci.feeling.includes('不适') ? 'text-red-500' : 'text-slate-500'}`}>
                  状态: {ci.feeling}
                </span>
              </div>
              <p className="text-slate-800">{ci.content}</p>
              
              {ci.aiAnalysis && (
                <div className="bg-blue-50 p-3 rounded-lg text-sm border-l-4 border-blue-400">
                  <span className="font-bold text-blue-700 block mb-1">✨ AI 助教建议</span>
                  <p className="text-blue-600 italic">"{ci.aiAnalysis}"</p>
                </div>
              )}

              {ci.coachComment ? (
                <div className="bg-amber-50 p-3 rounded-lg text-sm border-l-4 border-amber-400">
                  <span className="font-bold text-amber-700 block mb-1">👨‍🏫 教练评价</span>
                  <p className="text-amber-700">{ci.coachComment}</p>
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">教练尚未评价...</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AthleteDashboard;
