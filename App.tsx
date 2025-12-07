import React, { useState } from 'react';
import { Crown, LogOut } from 'lucide-react';
import { Student } from './types';
import { INITIAL_STUDENT_DATA } from './constants';
import StoryIntro from './components/StoryIntro';
import LoginPage from './components/LoginPage';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';

const App: React.FC = () => {
  const [view, setView] = useState<'story' | 'login' | 'dashboard'>('story'); 
  const [user, setUser] = useState<Student | null>(null);
  const [allStudents, setAllStudents] = useState<Student[]>(INITIAL_STUDENT_DATA);

  const handleStoryComplete = () => { setView('login'); };
  const handleLogin = (userData: Student) => { 
    setUser(userData); 
    
    // For student login, verify they exist in our "DB", if not, add them (simulated)
    if (userData.role === 'student') {
        const exists = allStudents.find(s => s.id === userData.id);
        if (!exists) {
            setAllStudents(prev => [...prev, userData]);
        }
    }
    
    setView('dashboard'); 
  };
  
  const handleLogout = () => { setUser(null); setView('login'); };

  const updateStudentProgress = (addedProgress: number) => {
    if (!user) return;
    
    const newStudents = allStudents.map(s => {
      if (s.id === user.id) {
        const newProg = Math.min(100, s.progress + addedProgress);
        let newPath = "標準試煉";
        if (newProg > 80) newPath = "傳奇挑戰";
        else if (newProg < 30) newPath = "補救試煉";
        else newPath = "進階試煉";
        return { ...s, progress: newProg, adaptivePath: newPath };
      }
      return s;
    });
    setAllStudents(newStudents);
  };

  const currentStudentData = user?.role === 'student' ? allStudents.find(s => s.id === user.id) : undefined;

  return (
    <div className="font-serif text-gray-900 bg-[#F8FAFC] min-h-screen">
      {view === 'story' && <StoryIntro onComplete={handleStoryComplete} />}
      {view === 'login' && <LoginPage onLogin={handleLogin} />}
      {view === 'dashboard' && user && (
        <>
          <nav className="bg-[#3E2723] border-b-4 border-[#5D4037] sticky top-0 z-40 shadow-lg bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex items-center gap-4">
                  <span className="font-black text-amber-100 text-lg flex items-center gap-2"><Crown size={20} className="text-yellow-400"/> AI 自適應魔法學院</span>
                  <span className="text-[10px] text-amber-200/50 uppercase tracking-wider hidden sm:block border-l border-amber-200/20 pl-4">
                    國立臺中教育大學 魔法分部
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <div className="text-sm font-bold text-amber-100">{user.name}</div>
                    <div className="text-xs text-amber-200/60">{user.role === 'student' ? '初級魔法師' : '皇家大賢者'}</div>
                  </div>
                  <button onClick={handleLogout} className="p-2 text-amber-200/50 hover:text-red-400 transition-colors">
                    <LogOut size={20} />
                  </button>
                </div>
              </div>
            </div>
          </nav>
          
          <main>
            {user.role === 'student' ? (
              <StudentDashboard user={user} userData={currentStudentData} onLogout={handleLogout} updateProgress={updateStudentProgress} />
            ) : (
              <TeacherDashboard user={user} allStudentData={allStudents} />
            )}
          </main>
        </>
      )}
    </div>
  );
};

export default App;