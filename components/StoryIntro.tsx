import React, { useState, useEffect } from 'react';
import { ArrowRight, Feather, Sparkles } from 'lucide-react';
import { STORY_SCRIPT } from '../constants';

interface StoryIntroProps {
  onComplete: () => void;
}

const StoryIntro: React.FC<StoryIntroProps> = ({ onComplete }) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const currentScene = STORY_SCRIPT[sceneIndex];

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let currentIndex = 0;
    const fullText = currentScene.text;
    setIsTyping(true);
    setDisplayedText("");
    
    const typeChar = () => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.substring(0, currentIndex + 1));
        currentIndex++;
        timeout = setTimeout(typeChar, 50);
      } else {
        setIsTyping(false);
      }
    };
    timeout = setTimeout(typeChar, 800); 
    return () => clearTimeout(timeout);
  }, [sceneIndex, currentScene.text]);

  const handleNext = () => {
    if (sceneIndex < STORY_SCRIPT.length - 1) {
      setSceneIndex(sceneIndex + 1);
    } else {
      onComplete();
    }
  };

  const skipTyping = () => {
    setDisplayedText(currentScene.text);
    setIsTyping(false);
  };

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-colors duration-1000 ease-in-out bg-black overflow-hidden font-serif`}>
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10 box-border border-[20px] border-double border-amber-900/50"></div>
        {/* Fallback to background if video fails */}
        <div className="w-full h-full bg-slate-900 absolute top-0 left-0"></div>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-60 sepia-[0.5] relative z-0"
        >
          <source src="生成_Scratch_世界的影片.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="max-w-4xl w-full px-8 z-10 flex flex-col items-center h-full justify-center">
        <div className="relative mb-8 transition-all duration-700 transform hover:scale-105">
           <div className={`absolute inset-0 blur-3xl opacity-60 rounded-full ${currentScene.id === 'awakening' ? 'bg-cyan-500' : 'bg-amber-500'}`}></div>
           <div className={`relative p-8 rounded-full shadow-2xl backdrop-blur-md border-4 border-amber-300/50 bg-black/40`}>
             {currentScene.icon}
           </div>
        </div>
        <div className="text-center mb-8 space-y-2 animate-fade-in-up">
          <h2 className={`text-lg font-bold tracking-[0.3em] uppercase opacity-90 text-amber-200 font-serif`}>
            {currentScene.subtitle}
          </h2>
          <h1 className={`text-4xl md:text-6xl font-black tracking-tight text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] font-serif`}>
            {currentScene.title}
          </h1>
        </div>
        <div 
          className="w-full max-w-3xl min-h-[200px] bg-amber-50/90 rounded-xl border-4 border-amber-800/50 p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative cursor-pointer group transition-all hover:scale-[1.01] bg-[url('https://www.transparenttextures.com/patterns/parchment.png')]"
          onClick={isTyping ? skipTyping : handleNext}
        >
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-900"></div>
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-900"></div>
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-900"></div>
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-900"></div>

          <p className="text-xl md:text-2xl text-amber-900 font-bold leading-relaxed tracking-wide font-serif">
            {displayedText}
            {isTyping && <span className="inline-block w-2 h-6 bg-amber-900 ml-1 animate-pulse align-middle"></span>}
          </p>
          <div className="absolute bottom-4 right-6 flex items-center gap-2 text-sm text-amber-800/60 uppercase font-bold tracking-widest group-hover:text-amber-900 transition-colors">
            {isTyping ? (<><Feather size={14} /> 點擊跳過</>) : (<>點擊繼續 <ArrowRight size={14} className="animate-bounce-x" /></>)}
          </div>
        </div>
        <div className="mt-12 w-full max-w-md flex flex-col items-center gap-6">
          {!isTyping && (
             <button 
               onClick={handleNext}
               className={`group relative px-10 py-4 rounded-full font-bold text-xl transition-all flex items-center gap-3 shadow-[0_10px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.6)] hover:-translate-y-1 active:translate-y-0 border-2 border-amber-200 ${
                 sceneIndex === STORY_SCRIPT.length - 1 
                   ? "bg-gradient-to-r from-emerald-600 to-teal-700 text-white" 
                   : "bg-gradient-to-r from-amber-700 to-orange-800 text-white"
               }`}
             >
               {sceneIndex === STORY_SCRIPT.length - 1 ? (<>開啟魔法書 (Start) <Sparkles className="w-5 h-5" /></>) : (<>下一頁 (Next) <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>)}
             </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoryIntro;