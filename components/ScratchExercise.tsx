import React, { useState } from 'react';
import { 
  BookOpen, LogOut, Map, Crown, Lightbulb, Puzzle, Scroll, Undo2, Trash2, Feather, 
  X, Play, Zap, Sword, BrainCircuit, Trophy, AlertTriangle, Cat 
} from 'lucide-react';
import { EXERCISE_DB, BLOCKS_DB } from '../constants';
import { Block, AIAnalysisResult } from '../types';
import { callGeminiAPI } from '../services/geminiService';
import PlayableGame from './PlayableGame';
import MagicTutorChat from './MagicTutorChat';

interface ScratchExerciseProps {
  exerciseId: string;
  onComplete: (isSuccess: boolean) => void;
  onExit: () => void;
}

const ScratchExercise: React.FC<ScratchExerciseProps> = ({ exerciseId, onComplete, onExit }) => {
  const [workspace, setWorkspace] = useState<Block[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null); 
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [showGame, setShowGame] = useState(false);

  const problem = EXERCISE_DB[exerciseId];
  const isGameMode = problem.type === 'game';

  const addToWorkspace = (block: Block) => setWorkspace([...workspace, block]);
  const removeLast = () => setWorkspace(workspace.slice(0, -1));
  const removeBlock = (index: number) => {
    const newWorkspace = [...workspace];
    newWorkspace.splice(index, 1);
    setWorkspace(newWorkspace);
  };
  const clearWorkspace = () => setWorkspace([]);

  const runCode = async () => {
    if (isGameMode) { setShowGame(true); return; }
    setIsRunning(true);
    setAnalysisResult(null);
    
    // Simulate runtime delay
    await new Promise(r => setTimeout(r, 1000));
    
    setIsRunning(false);
    setAiAnalyzing(true);

    const userBlocksLabel = workspace.map(b => b.label);
    
    const prompt = `
      Role: You are a wise and encouraging magic tutor teaching Scratch programming to students in a fantasy academy.
      Task: Analyze the student's block code against the problem requirements.
      
      Problem Title: ${problem.title}
      Problem Question: ${problem.question}
      Correct Solution Blocks (Reference): ${JSON.stringify(problem.correctBlocks)}
      Student's Current Blocks: ${JSON.stringify(userBlocksLabel)}
      
      Output Requirement: 
      Return ONLY a raw JSON object (no markdown formatting) with the following structure:
      {
        "type": "correct" | "wrong",
        "msg": "A short, encouraging feedback message in Traditional Chinese (繁體中文). Use fantasy/magic terminology (e.g., spell, mana, runes). If wrong, give a specific hint.",
        "stats": {
          "logic": number (0-100),
          "efficiency": number (0-100),
          "thinking": number (0-100)
        }
      }
    `;

    const apiResponse = await callGeminiAPI(prompt, true);
    
    let result: AIAnalysisResult | null = null;
    try {
        if (apiResponse) {
            const cleanJson = apiResponse.replace(/```json/g, '').replace(/```/g, '').trim();
            result = JSON.parse(cleanJson);
        }
    } catch (e) {
        console.error("Failed to parse Gemini response", e);
    }

    // Fallback logic
    if (!result) {
        const userBlocks = workspace.map(b => b.id);
        const correct = problem.correctBlocks;
        let stats = { logic: 0, efficiency: 0, thinking: 0 };
        let feedbackMsg = "";
        let resultType: 'correct' | 'wrong' = "wrong";

        if (JSON.stringify(userBlocks) === JSON.stringify(correct)) {
            resultType = 'correct';
            feedbackMsg = "完美的魔法陣！你的思緒如水晶般透徹。(模擬模式)";
            stats = { logic: 100, efficiency: 95, thinking: 98 };
        } else {
            const userSet = new Set(userBlocks);
            const missing = correct.filter(b => !userSet.has(b));
            if (missing.length > 0) {
                feedbackMsg = "法陣能量不足，似乎缺少了關鍵的符文。(模擬模式)";
                stats = { logic: 45, efficiency: 60, thinking: 50 };
            } else {
                feedbackMsg = "魔力流動混亂，請重新檢視符文的排列順序。(模擬模式)";
                stats = { logic: 60, efficiency: 40, thinking: 55 };
            }
        }
        result = { type: resultType, msg: feedbackMsg, stats };
    }

    setAiAnalyzing(false);
    setAnalysisResult(result);
  };

  const handleGameWin = () => {
    setTimeout(() => {
      setAnalysisResult({
        type: 'correct',
        msg: "你成功駕馭了飛行魔法，通過了傳奇試煉！✨",
        stats: { logic: 100, efficiency: 100, thinking: 100 }
      });
      setShowGame(false);
    }, 1500);
  };

  const handleGameLose = () => { setTimeout(() => { setShowGame(false); }, 1500); };

  return (
    <div className="fixed inset-0 bg-stone-900 z-50 flex flex-col font-serif">
      {/* Navbar */}
      <div className="bg-[#5D4037] border-b-4 border-[#3E2723] px-6 py-4 flex justify-between items-center shadow-lg relative bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]">
        <h2 className="text-xl font-black flex items-center gap-3 text-amber-100 tracking-wide">
          <BookOpen className="text-amber-400" /> {problem.title}
        </h2>
        <button onClick={onExit} className="text-amber-200/80 hover:text-red-300 font-bold text-sm flex items-center gap-1">
          <LogOut size={16}/> 暫離冒險
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Task Scroll */}
        <div className="w-1/3 bg-[#F5F5DC] border-r-4 border-[#8D6E63] flex flex-col bg-[url('https://www.transparenttextures.com/patterns/parchment.png')]">
          <div className={`p-6 border-b-2 border-amber-900/20 ${isGameMode ? 'bg-purple-100/50' : 'bg-amber-100/50'}`}>
            <h3 className={`font-black mb-3 text-lg flex items-center gap-2 ${isGameMode ? 'text-purple-900' : 'text-amber-900'}`}>
              {isGameMode ? <Crown size={20}/> : <Map size={20}/>}
              {isGameMode ? '傳奇試煉目標' : '任務卷軸'}
            </h3>
            <p className="text-amber-900 font-medium leading-relaxed">{problem.question}</p>
            <div className="mt-4 text-sm text-amber-800 bg-white/60 p-3 rounded-lg border-2 border-amber-900/10 flex gap-2">
              <Lightbulb size={16} className="flex-shrink-0 mt-0.5 text-yellow-600"/> {problem.hint}
            </div>
          </div>
          <div className="flex-1 p-4 overflow-y-auto">
            <h4 className="text-xs font-black text-amber-800/50 uppercase mb-4 tracking-widest text-center">— 符文石板 (Available Runes) —</h4>
            <div className="space-y-3">
              {BLOCKS_DB.map(block => (
                <button 
                  key={block.id} 
                  onClick={() => addToWorkspace(block)}
                  className={`${block.color} text-white px-4 py-3 rounded-lg font-bold w-full text-left shadow-md hover:brightness-110 active:translate-y-1 active:border-b-0 transition-all flex items-center gap-3 font-sans`}
                >
                  <div className="bg-black/20 p-1 rounded"><Puzzle size={14} /></div> {block.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Workspace */}
        <div className="flex-1 bg-[#E8E8E8] p-6 relative bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
          <div className="flex justify-between items-center mb-4">
             <h3 className="font-bold text-gray-500 flex items-center gap-2"><Scroll size={18}/> 咒語編寫區</h3>
             <div className="flex gap-2">
               <button onClick={removeLast} className="px-3 py-1 bg-stone-200 text-stone-600 hover:bg-stone-300 rounded border-b-2 border-stone-400 font-bold flex items-center gap-1 text-xs" disabled={workspace.length===0}><Undo2 size={12}/> 撤銷</button>
               <button onClick={clearWorkspace} className="px-3 py-1 bg-red-100 text-red-600 hover:bg-red-200 rounded border-b-2 border-red-300 font-bold flex items-center gap-1 text-xs" disabled={workspace.length===0}><Trash2 size={12}/> 銷毀</button>
             </div>
          </div>
          <div className="min-h-[400px] bg-white border-4 border-dashed border-stone-300 rounded-2xl p-6 shadow-inner relative">
            {workspace.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-stone-400 gap-2">
                <Feather size={32} />
                <span className="font-bold">點擊左側符文，在此刻寫魔法...</span>
              </div>
            ) : (
              <div className="space-y-1 relative z-10">
                {workspace.map((block, idx) => (
                  <div key={idx} className={`${block.color} text-white px-4 py-3 rounded-lg font-bold shadow-md w-max relative group cursor-pointer font-sans transform hover:scale-[1.02] transition-transform`} onClick={() => removeBlock(idx)}>
                    {block.label}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 rounded-lg flex items-center justify-center"><X size={16} /></div>
                    {idx < workspace.length - 1 && <div className="absolute left-4 -bottom-2 w-1 h-3 bg-stone-400/50 z-[-1]"></div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Preview & Feedback */}
        <div className="w-1/3 bg-[#3E2723] p-6 flex flex-col border-l-4 border-[#2D1B18] relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-wood.png')] opacity-50"></div>
          
          <div className="relative z-10 bg-black rounded-2xl shadow-[0_0_15px_rgba(0,0,0,0.8)] aspect-[4/3] mb-4 flex items-center justify-center overflow-hidden border-4 border-amber-600">
            {showGame ? (
              <PlayableGame onWin={handleGameWin} onLose={handleGameLose} />
            ) : (
              <div className={`transition-all duration-1000 ${isRunning && !isGameMode ? 'translate-x-10' : ''}`}>
                 <Cat size={64} className="text-orange-500 drop-shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                 {isGameMode && <div className="absolute inset-0 flex items-center justify-center text-amber-200/50 font-bold text-sm">點擊按鈕開啟試煉</div>}
              </div>
            )}
            {isRunning && !isGameMode && <div className="absolute top-2 right-2 text-xs bg-green-600 text-white px-2 py-1 rounded animate-pulse shadow-lg">詠唱中...</div>}
          </div>

          <button 
            onClick={runCode}
            disabled={isRunning || (workspace.length === 0 && !isGameMode)}
            className={`relative z-10 w-full py-4 rounded-xl font-black text-lg shadow-lg flex items-center justify-center gap-2 transition-all mb-4 border-b-4 active:border-b-0 active:translate-y-1 ${
              isRunning ? 'bg-stone-600 border-stone-800 text-stone-400 cursor-wait' : isGameMode ? 'bg-purple-600 border-purple-900 hover:bg-purple-500 text-white' : 'bg-emerald-600 border-emerald-900 hover:bg-emerald-500 text-white'
            }`}
          >
            {isGameMode ? <Sword fill="currentColor" /> : <Zap fill="currentColor" />}
            {isRunning ? '魔力流動中...' : isGameMode ? '拔劍戰鬥 (Start Game)' : '✨ 施展咒語 (Cast Spell)'}
          </button>

          {/* AI Feedback Area */}
          <div className="relative z-10 flex-1 bg-[#FFF8E1] rounded-xl shadow-inner border-2 border-amber-900/30 p-4 overflow-hidden">
            {!aiAnalyzing && !analysisResult && (
              <div className="h-full flex flex-col items-center justify-center text-amber-900/30 gap-2">
                <BrainCircuit size={48} />
                <span className="text-xs font-bold">水晶球等待你的召喚...</span>
              </div>
            )}

            {aiAnalyzing && (
              <div className="h-full flex flex-col items-center justify-center text-purple-800 gap-4 animate-pulse">
                <div className="relative">
                   <div className="absolute inset-0 bg-purple-400 blur-xl opacity-50 animate-pulse"></div>
                   <BrainCircuit size={48} className="relative z-10 animate-spin" />
                </div>
                <div className="text-center">
                  <h4 className="font-bold text-lg font-serif">Gemini 大賢者正在解讀...</h4>
                  <p className="text-xs text-purple-600 mt-1">分析魔力迴路與邏輯結構...</p>
                </div>
              </div>
            )}

            {analysisResult && (
              <div className="h-full flex flex-col animate-fade-in-up">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-amber-900/10">
                  <Scroll className="text-amber-700" size={18} />
                  <span className="font-black text-amber-900 text-sm">賢者預言書 ✨</span>
                </div>

                <div className={`text-center p-3 rounded-lg mb-4 border-2 ${analysisResult.type === 'correct' ? 'bg-emerald-100 border-emerald-200 text-emerald-800' : 'bg-red-100 border-red-200 text-red-800'}`}>
                  <div className="flex items-center justify-center gap-2 font-bold mb-1">
                    {analysisResult.type === 'correct' ? <Trophy size={18} /> : <AlertTriangle size={18} />}
                    {analysisResult.type === 'correct' ? '施法成功！' : '魔力逆流！'}
                  </div>
                  <p className="text-xs font-bold">{analysisResult.msg}</p>
                </div>

                <div className="space-y-3 font-sans">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-amber-900/60 mb-1">
                      <span>法術精準度</span>
                      <span>{analysisResult.stats.logic}%</span>
                    </div>
                    <div className="h-2 bg-amber-900/10 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full transition-all duration-1000" style={{width: `${analysisResult.stats.logic}%`}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-amber-900/60 mb-1">
                      <span>魔力消耗率</span>
                      <span>{analysisResult.stats.efficiency}%</span>
                    </div>
                    <div className="h-2 bg-amber-900/10 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full transition-all duration-1000 delay-100" style={{width: `${analysisResult.stats.efficiency}%`}}></div>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-2">
                  <button 
                    onClick={() => onComplete(analysisResult?.type === 'correct')}
                    className={`w-full py-2 rounded-lg text-xs font-bold border-2 ${analysisResult.type === 'correct' ? 'bg-amber-800 text-white border-amber-900 hover:bg-amber-900' : 'bg-white text-amber-800 border-amber-800 hover:bg-amber-50'}`}
                  >
                    {analysisResult.type === 'correct' ? '收錄至魔法書 (Return)' : '重新繪製法陣 (Retry)'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Magic Tutor Chat */}
      <MagicTutorChat />
    </div>
  );
};

export default ScratchExercise;