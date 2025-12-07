import React, { useState } from 'react';
import { BrainCircuit, Compass, Map, Lock } from 'lucide-react';
import { Student } from '../types';
import { COURSE_ORDER, EXERCISE_DB } from '../constants';
import ScratchExercise from './ScratchExercise';
import MagicTutorChat from './MagicTutorChat';

interface StudentDashboardProps {
  user: Student;
  userData: Student | undefined;
  onLogout: () => void;
  updateProgress: (addedProgress: number) => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, userData, onLogout, updateProgress }) => {
  const [activeExercise, setActiveExercise] = useState<string | null>(null);

  const handleStartExercise = (exerciseId: string) => {
    setActiveExercise(exerciseId);
  };

  const handleExerciseComplete = (isSuccess: boolean) => {
    if (isSuccess) {
      updateProgress(15); 
    }
    setActiveExercise(null);
  };

  // Safe fallback if userData is missing, though App should provide it
  const currentData = userData || user;

  if (activeExercise) {
    return <ScratchExercise exerciseId={activeExercise} onComplete={handleExerciseComplete} onExit={() => setActiveExercise(null)} />;
  }

  return (
    <div className="relative min-h-screen font-serif overflow-hidden bg-[#FFF9E5] bg-[url('https://www.transparenttextures.com/patterns/parchment.png')]">
      
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-6xl mx-auto p-6 md:p-10 space-y-8">
        
        <div className="bg-[#FFF8E7] rounded-[2rem] p-8 shadow-[8px_8px_0_rgba(120,53,15,0.1)] border-4 border-amber-900/10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300"></div>
          
          <div className="flex-1 z-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 border border-indigo-200">
                <BrainCircuit size={12} /> AI 導師：艾美
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-amber-900 mb-2">
              日安，{user.name} <span className="inline-block animate-bounce">🏰</span>
            </h1>
            <p className="text-amber-800/70 font-bold">
              今日的 <span className="text-indigo-700 underline decoration-wavy">魔法修練路徑</span> 已為您開啟。
            </p>
          </div>

          <div className="flex items-center gap-8 z-10">
             <div className="text-center">
                <div className="relative w-24 h-24 flex items-center justify-center bg-white rounded-full shadow-inner border-4 border-amber-100">
                  <div className="text-2xl font-black text-amber-600">{currentData.progress}%</div>
                  <div className="absolute bottom-[-10px] text-[10px] font-bold bg-amber-600 text-white px-2 py-0.5 rounded-full">LV. {Math.floor(currentData.progress/15) + 1}</div>
                </div>
                <div className="text-xs font-bold text-amber-800/50 mt-3 uppercase tracking-wide">魔力等級</div>
             </div>
             
             <div className="hidden md:block w-px h-16 bg-amber-900/20"></div>

             <div className="text-center">
                <div className="w-24 h-24 bg-indigo-50 rounded-2xl flex flex-col items-center justify-center border-2 border-indigo-100 shadow-sm rotate-3 hover:rotate-0 transition-transform">
                   <Compass className="w-8 h-8 text-indigo-500 mb-1" />
                   <span className="text-xs font-bold text-indigo-900 px-1 text-center leading-tight">{currentData.adaptivePath}</span>
                </div>
                <div className="text-xs font-bold text-amber-800/50 mt-2 uppercase tracking-wide">命運指引</div>
             </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-black text-amber-900 flex items-center gap-2 mb-6 ml-2 border-b-4 border-amber-200 inline-block pb-1">
            <Map className="text-amber-600" fill="currentColor" /> 冒險篇章 (Chapters)
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSE_ORDER.map((course) => {
              const exercise = EXERCISE_DB[course.id];
              const isLocked = currentData.progress < course.unlockReq;
              
              let bgColor = 'bg-white';
              let accentColor = 'bg-gray-100';
              let textColor = 'text-gray-600';
              let borderColor = 'border-gray-200';
              let buttonColor = 'bg-gray-300';

              if (exercise.level === 'Novice') {
                 bgColor = 'bg-[#FEFCE8]';
                 accentColor = 'bg-blue-100';
                 textColor = 'text-blue-600';
                 borderColor = 'border-blue-200';
                 buttonColor = 'bg-amber-900 hover:bg-amber-800';
              } else if (exercise.level === 'Apprentice') {
                 bgColor = 'bg-[#F0FDF4]';
                 accentColor = 'bg-emerald-100';
                 textColor = 'text-emerald-600';
                 borderColor = 'border-emerald-200';
                 buttonColor = 'bg-emerald-700 hover:bg-emerald-600';
              } else if (exercise.level === 'Mage') {
                 bgColor = 'bg-[#FFF7ED]';
                 accentColor = 'bg-orange-100';
                 textColor = 'text-orange-600';
                 borderColor = 'border-orange-200';
                 buttonColor = 'bg-orange-700 hover:bg-orange-600';
              } else if (exercise.level === 'Legend') {
                 bgColor = 'bg-[#FAF5FF]';
                 accentColor = 'bg-purple-100';
                 textColor = 'text-purple-600';
                 borderColor = 'border-purple-200';
                 buttonColor = 'bg-purple-700 hover:bg-purple-600';
              }

              if (isLocked) {
                 bgColor = 'bg-gray-100';
              }

              return (
                <div key={course.id} className={`group bg-white rounded-xl p-1 shadow-lg transition-all duration-300 border-2 border-amber-900/5 ${!isLocked ? 'hover:-translate-y-2 hover:shadow-xl' : 'opacity-60 grayscale'}`}>
                    <div className={`${bgColor} p-5 rounded-lg h-full flex flex-col items-start relative overflow-hidden`}>
                        <div className={`absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-50 ${accentColor}`}></div>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded mb-3 inline-block z-10 border ${accentColor} ${textColor} ${borderColor}`}>{exercise.level}</span>
                        <h3 className="font-bold text-lg text-amber-900 mb-1 z-10">{exercise.title}</h3>
                        <p className="text-xs text-amber-700/70 mb-6 font-sans z-10">{exercise.description}</p>
                        <div className="mt-auto w-full z-10">
                            <button 
                              onClick={() => handleStartExercise(course.id)} 
                              disabled={isLocked} 
                              className={`w-full py-2 rounded-lg text-xs font-bold border-b-4 active:border-b-0 active:translate-y-1 transition-all ${!isLocked ? `${buttonColor} text-white border-black/20` : 'bg-gray-300 text-gray-500 border-gray-400 cursor-not-allowed'}`}
                            >
                               {isLocked ? <Lock size={12} className="mx-auto"/> : '開啟卷軸'}
                            </button>
                        </div>
                    </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <MagicTutorChat />
      </div>
    </div>
  );
};

export default StudentDashboard;