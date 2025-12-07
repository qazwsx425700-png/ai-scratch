import React, { useState } from 'react';
import { Sword, Scroll, Fingerprint, Scan, Sparkles } from 'lucide-react';
import { Student } from '../types';

interface LoginPageProps {
  onLogin: (userData: Student) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [scanning, setScanning] = useState<'student' | 'teacher' | null>(null);

  const handleRoleSelect = (role: 'student' | 'teacher') => {
    setScanning(role);
    setTimeout(() => {
      const userData: Student = {
        name: role === 'student' ? "廖騎士 (實驗組)" : "廖賢者",
        role: role,
        id: role === 'student' ? "S001" : "T001",
        progress: role === 'student' ? 0 : 0, // Placeholder, updated by parent state normally
        adaptivePath: "等待天賦覺醒",
        status: "線上"
      };
      onLogin(userData);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#FDF6E3] flex flex-col items-center justify-center p-4 relative overflow-hidden font-serif bg-[url('https://www.transparenttextures.com/patterns/parchment.png')]">
      <div className="absolute top-0 left-0 w-full h-4 bg-amber-800/20"></div>
      <div className="absolute bottom-0 left-0 w-full h-4 bg-amber-800/20"></div>
      <div className="absolute top-0 left-0 w-4 h-full bg-amber-800/20"></div>
      <div className="absolute top-0 right-0 w-4 h-full bg-amber-800/20"></div>

      <div className="absolute top-0 left-0 w-full py-6 px-10 flex justify-between items-center z-20">
        <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-900 rounded-full flex items-center justify-center text-amber-100 font-serif font-bold text-2xl border-4 border-amber-600 shadow-lg">N</div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 tracking-wide">國立臺中教育大學</h3>
              <p className="text-sm text-amber-800/70 font-medium">數位內容科技學系碩士班</p>
            </div>
        </div>
      </div>

      <div className="text-center mb-12 mt-20 z-10 max-w-4xl px-4 animate-fade-in-up">
        <div className="inline-block px-6 py-2 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-sm font-bold mb-6 tracking-wider shadow-sm">
          🧙‍♂️ 碩士論文實驗系統 v14.0 (Expanded Exercises)
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-amber-900 leading-tight mb-6 drop-shadow-md">
          AI 自適應魔法學院<br/>
          <span className="text-amber-700 text-3xl md:text-4xl mt-2 block font-medium">Scratch 程式設計試煉</span>
        </h1>
        <p className="text-amber-800/80 text-xl max-w-2xl mx-auto italic font-medium">
          「選擇你的命運，開啟專屬於你的魔法學習之旅。」
        </p>
      </div>

      {scanning === null ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-4xl z-10 animate-fade-in-up delay-100">
          <button onClick={() => handleRoleSelect('student')} className="group relative bg-[#FFFBEB] hover:bg-white p-10 rounded-[2rem] shadow-[8px_8px_0px_rgba(146,64,14,0.2)] border-4 border-amber-900 transition-all hover:-translate-y-2 hover:shadow-[12px_12px_0px_rgba(146,64,14,0.3)]">
            <div className="flex flex-col items-center gap-6">
              <div className="w-28 h-28 bg-amber-200 rounded-full flex items-center justify-center text-amber-800 group-hover:scale-110 transition-transform shadow-inner border-4 border-amber-100"><Sword size={56} /></div>
              <div className="text-center"><h3 className="text-3xl font-black text-amber-900 mb-2">我是冒險者</h3><p className="text-amber-700/80 font-bold">進入試煉 (Student)</p></div>
              <div className="mt-4 px-8 py-3 bg-amber-600 text-white text-lg font-bold rounded-full group-hover:bg-amber-700 transition-colors flex items-center gap-2 border-2 border-amber-400 shadow-md"><Fingerprint size={20} /> 驗證血統</div>
            </div>
          </button>
          <button onClick={() => handleRoleSelect('teacher')} className="group relative bg-[#FFFBEB] hover:bg-white p-10 rounded-[2rem] shadow-[8px_8px_0px_rgba(76,29,149,0.2)] border-4 border-indigo-900 transition-all hover:-translate-y-2 hover:shadow-[12px_12px_0px_rgba(76,29,149,0.3)]">
            <div className="flex flex-col items-center gap-6">
              <div className="w-28 h-28 bg-indigo-200 rounded-full flex items-center justify-center text-indigo-900 group-hover:scale-110 transition-transform shadow-inner border-4 border-indigo-100"><Scroll size={56} /></div>
              <div className="text-center"><h3 className="text-3xl font-black text-indigo-900 mb-2">我是大賢者</h3><p className="text-indigo-800/80 font-bold">查看預言 (Teacher)</p></div>
              <div className="mt-4 px-8 py-3 bg-indigo-700 text-white text-lg font-bold rounded-full group-hover:bg-indigo-800 transition-colors flex items-center gap-2 border-2 border-indigo-400 shadow-md"><Scan size={20} /> 開啟法典</div>
            </div>
          </button>
        </div>
      ) : (
        <div className="bg-[#FFFBEB] p-12 rounded-[2rem] shadow-2xl flex flex-col items-center justify-center z-20 animate-fade-in max-w-md w-full border-4 border-amber-900 text-center">
           <div className="relative mb-8">
             <div className={`w-36 h-36 rounded-full flex items-center justify-center border-4 ${scanning === 'student' ? 'bg-amber-100 text-amber-800 border-amber-800' : 'bg-indigo-100 text-indigo-800 border-indigo-900'}`}>
               {scanning === 'student' ? <Sword size={72} /> : <Scroll size={72} />}
             </div>
             <div className="absolute -inset-4 border-4 border-dashed border-amber-500 rounded-full animate-[spin_4s_linear_infinite]"></div>
             <div className="absolute -inset-8 border-4 border-dotted border-amber-300 rounded-full animate-[spin_8s_linear_infinite_reverse]"></div>
           </div>
           <h3 className="text-2xl font-black text-amber-900 mb-2">正在感應魔法迴路...</h3>
           <p className="text-amber-700 font-bold mb-6">請稍候，水晶球正在讀取您的命運...</p>
           <div className="w-full bg-amber-200 h-4 rounded-full overflow-hidden border border-amber-900/20">
             <div className={`h-full ${scanning === 'student' ? 'bg-amber-600' : 'bg-indigo-600'} w-full animate-[loading_2s_ease-out]`}></div>
           </div>
           <div className="mt-6 flex items-center justify-center gap-2 text-emerald-700 font-black text-lg animate-pulse"><Sparkles size={24} /> 傳送門已開啟！</div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;