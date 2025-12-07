import React from 'react';
import { Sparkles, BookOpen, Users } from 'lucide-react';
import { Student } from '../types';

interface TeacherDashboardProps {
  user: Student;
  allStudentData: Student[];
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ user, allStudentData }) => {
  return (
    <div className="space-y-8 animate-fade-in max-w-6xl mx-auto p-8 font-serif bg-[#F5F5DC] min-h-screen bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]">
      
      <div className="bg-[#3E2723] rounded-xl p-8 text-amber-100 shadow-[0_10px_30px_rgba(0,0,0,0.3)] border-4 border-[#5D4037] relative overflow-hidden">
        <div className="relative z-10 flex justify-between items-end">
          <div>
            <h2 className="text-xs font-bold text-amber-400 uppercase tracking-[0.3em] mb-2">Grand Archmage's Archive</h2>
            <h1 className="text-4xl font-black text-white drop-shadow-md">皇家魔法檔案館</h1>
            <p className="text-amber-200/80 mt-2 font-sans">監控學徒們的魔力波動與修練路徑。</p>
          </div>
          <button className="bg-white/10 backdrop-blur hover:bg-white/20 px-6 py-3 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors border border-white/20">
            <Sparkles size={16} className="text-yellow-400" /> 詠唱預言術 (Refresh)
          </button>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 rotate-12 translate-y-10 translate-x-10"><BookOpen size={250} /></div>
      </div>

      <div className="bg-[#FFF8E1] rounded-xl shadow-lg border-2 border-amber-900/20 overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/parchment.png')]">
        <div className="p-6 border-b-2 border-amber-900/10 bg-amber-500/10">
          <h3 className="font-bold text-amber-900 flex items-center gap-2 text-xl"><Users className="text-amber-700" /> 學徒名冊 (Apprentice Registry)</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-amber-900/5 text-amber-900/50 text-xs uppercase font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">學徒編號</th>
              <th className="px-6 py-4">姓名</th>
              <th className="px-6 py-4">魔力進度</th>
              <th className="px-6 py-4">命運指引 (AI)</th>
              <th className="px-6 py-4">狀態</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-amber-900/10 font-sans">
            {allStudentData.map((student) => (
              <tr key={student.id} className="hover:bg-amber-900/5 transition-colors">
                <td className="px-6 py-4 font-mono text-sm text-amber-800/60">{student.id}</td>
                <td className="px-6 py-4 font-bold text-amber-900">{student.name}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-3 bg-amber-200 rounded-full overflow-hidden border border-amber-900/10">
                      <div className={`h-full ${student.progress > 80 ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{width: `${student.progress}%`}}></div>
                    </div>
                    <span className="text-xs font-bold text-amber-900">{student.progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-3 py-1 rounded-full font-bold border ${
                    student.adaptivePath.includes('挑戰') ? 'bg-purple-100 text-purple-800 border-purple-200' :
                    student.adaptivePath.includes('補救') ? 'bg-orange-100 text-orange-800 border-orange-200' :
                    student.adaptivePath.includes('等待') ? 'bg-gray-100 text-gray-500 border-gray-200' :
                    'bg-blue-100 text-blue-800 border-blue-200'
                  }`}>
                    {student.adaptivePath}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-amber-800/70">{student.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeacherDashboard;