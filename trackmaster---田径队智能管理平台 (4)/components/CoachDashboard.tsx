
import React, { useState } from 'react';
import { User, CheckIn } from '../types';

interface CoachDashboardProps {
  user: User;
  checkIns: CheckIn[];
  onUpdateCheckIn: (ci: CheckIn) => void;
}

const CoachDashboard: React.FC<CoachDashboardProps> = ({ user, checkIns, onUpdateCheckIn }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [comment, setComment] = useState('');

  const handlePostComment = (ci: CheckIn) => {
    onUpdateCheckIn({
      ...ci,
      coachComment: comment
    });
    setEditingId(null);
    setComment('');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">运动员训练动态</h2>
        <div className="text-sm text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
          共 {checkIns.length} 条记录
        </div>
      </div>

      {checkIns.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-slate-300">
          <p className="text-slate-400">暂无任何打卡信息</p>
        </div>
      ) : (
        <div className="space-y-4">
          {checkIns.map(ci => (
            <div key={ci.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={`https://picsum.photos/seed/${ci.userName}/100`} 
                  alt={ci.userName} 
                  className="w-12 h-12 rounded-full ring-2 ring-indigo-50" 
                />
                <div>
                  <h3 className="font-bold text-slate-800">{ci.userName}</h3>
                  <p className="text-xs text-slate-400">{new Date(ci.timestamp).toLocaleString()}</p>
                </div>
                <div className={`ml-auto text-xs font-bold px-2 py-1 rounded ${
                  ci.feeling.includes('极佳') ? 'bg-green-100 text-green-700' :
                  ci.feeling.includes('不适') ? 'bg-red-100 text-red-700' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  状态: {ci.feeling}
                </div>
              </div>

              <div className="mb-4 text-slate-700 leading-relaxed">
                {ci.content}
              </div>

              {ci.aiAnalysis && (
                <div className="bg-indigo-50 p-3 rounded-lg text-xs text-indigo-600 mb-4 flex gap-2 items-start">
                  <span className="shrink-0 font-bold">AI预览:</span>
                  <p className="italic">{ci.aiAnalysis}</p>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100">
                {editingId === ci.id ? (
                  <div className="space-y-3">
                    <textarea
                      autoFocus
                      className="w-full p-3 rounded-lg border border-indigo-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                      placeholder="写下你的专业指导建议..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => handlePostComment(ci)}
                        className="bg-indigo-600 text-white text-sm font-bold px-4 py-2 rounded-lg"
                      >
                        提交点评
                      </button>
                      <button
                        onClick={() => { setEditingId(null); setComment(''); }}
                        className="bg-slate-100 text-slate-600 text-sm font-bold px-4 py-2 rounded-lg"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    {ci.coachComment ? (
                      <div className="text-sm text-slate-600 italic">
                        <span className="font-bold text-slate-800 not-italic">我的评价：</span>
                        {ci.coachComment}
                      </div>
                    ) : (
                      <span className="text-sm text-slate-400 italic">尚未评价</span>
                    )}
                    <button
                      onClick={() => { setEditingId(ci.id); setComment(ci.coachComment || ''); }}
                      className="text-indigo-600 font-bold text-sm hover:underline"
                    >
                      {ci.coachComment ? '修改点评' : '点评指导'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CoachDashboard;
