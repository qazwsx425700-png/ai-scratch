import React from 'react';
import { 
  Code, Compass, RotateCcw, Layout, GitMerge, Zap, Gamepad2, 
  Scroll, Sparkles, Crown 
} from 'lucide-react';
import { Student, Exercise, Course, StoryScene, Block } from './types';

export const INITIAL_STUDENT_DATA: Student[] = [
  { id: "S001", name: "廖騎士 (實驗組)", progress: 0, adaptivePath: "等待天賦覺醒", status: "線上", history: [] },
  { id: "S002", name: "陳法師", progress: 40, adaptivePath: "補救試煉", status: "離線", history: [] },
  { id: "S003", name: "王遊俠", progress: 85, adaptivePath: "傳奇挑戰", status: "做題中", history: [] },
];

export const EXERCISE_DB: Record<string, Exercise> = {
  seq_01: {
    id: "seq_01",
    type: "sequence",
    level: "Novice",
    title: "第一章：召喚術入門",
    description: "學習程式執行的起點與順序",
    question: "請建立一個程式：當「綠旗」被點擊時，魔法貓「移動 50 步」，然後說出「你好！」持續 2 秒。",
    correctBlocks: ["when_flag", "move_50", "say_hello_2s"],
    hint: "記得程式都需要一個「事件（帽子積木）」作為開頭喔！"
  },
  seq_02: { 
    id: "seq_02",
    type: "sequence",
    level: "Novice",
    title: "第一章(進階)：直角轉彎",
    description: "精確控制角色轉向角度",
    question: "魔法貓需要繞過障礙物。請依序拼出：「移動 50 步」 -> 「右轉 90 度」 -> 「移動 50 步」。",
    correctBlocks: ["move_50", "turn_right_90", "move_50"],
    hint: "注意轉彎的方向和角度，90 度剛好是一個直角轉彎。"
  },
  loop_01: {
    id: "loop_01",
    type: "loop",
    level: "Apprentice",
    title: "第二章：行走動畫",
    description: "結合迴圈與外觀切換",
    question: "讓魔法貓看起來像在走路。請使用「重複 10 次」包住：「移動 10 步」與「換下一個造型」。",
    correctBlocks: ["repeat_10", "move_10", "next_costume"],
    hint: "如果沒有「換造型」，貓咪看起來就像是在滑冰，不是走路喔！"
  },
  loop_02: { 
    id: "loop_02",
    type: "loop",
    level: "Apprentice",
    title: "第二章(進階)：幾何結界",
    description: "利用迴圈繪製正方形",
    question: "我們要施展正方形結界術。請使用「重複 4 次」積木，裡面放入「移動 100 步」與「右轉 90 度」。",
    correctBlocks: ["repeat_4", "move_100", "turn_right_90"],
    hint: "正方形有 4 個邊和 4 個 90 度的角，這就是重複的規律！"
  },
  cond_01: { 
    id: "cond_01",
    type: "conditional",
    level: "Mage",
    title: "第三章：巡邏守衛",
    description: "結合無限迴圈與邊緣偵測",
    question: "讓魔法貓「重複無限次」地「移動 10 步」，並且「如果碰到邊緣就反彈」。",
    correctBlocks: ["forever", "move_10", "if_edge"],
    hint: "如果不加「碰到邊緣就反彈」，貓咪就會一頭撞出世界喔！"
  },
  event_01: { 
    id: "event_01",
    type: "event",
    level: "Mage",
    title: "第三章(進階)：飛行咒語",
    description: "鍵盤事件互動控制",
    question: "製作互動遊戲控制：當「按下空白鍵」時，貓咪「Y 改變 10 (向上飛)」，然後「等待 0.5 秒」。",
    correctBlocks: ["when_space", "change_y_10", "wait_05"],
    hint: "這是製作跳躍動作的基礎邏輯！"
  },
  game_final: {
    id: "game_final",
    type: "game",
    level: "Legend",
    title: "最終章：星辰大戰",
    description: "綜合應用專題實作",
    question: "這是你的出師試煉！請操控魔法貓，在限定時間內收集所有「星之碎片」。",
    correctBlocks: [], 
    hint: "使用方向鍵操控飛行，小心避開黑暗炸彈！"
  }
};

export const COURSE_ORDER: Course[] = [
  { id: 'seq_01', unlockReq: 0, week: 'Week 1', icon: <Code size={24}/> },
  { id: 'seq_02', unlockReq: 15, week: 'Week 2', icon: <Compass size={24}/> },
  { id: 'loop_01', unlockReq: 30, week: 'Week 3', icon: <RotateCcw size={24}/> },
  { id: 'loop_02', unlockReq: 45, week: 'Week 4', icon: <Layout size={24}/> },
  { id: 'cond_01', unlockReq: 60, week: 'Week 5', icon: <GitMerge size={24}/> },
  { id: 'event_01', unlockReq: 75, week: 'Week 6', icon: <Zap size={24}/> },
  { id: 'game_final', unlockReq: 90, week: 'Week 7', icon: <Gamepad2 size={24}/> },
];

export const STORY_SCRIPT: StoryScene[] = [
  {
    id: "dilemma",
    bg: "bg-slate-900",
    icon: <Scroll className="w-32 h-32 text-amber-200 animate-pulse" />,
    title: "失落的魔法教室",
    subtitle: "The Lost Classroom",
    text: "很久以前，在程式王國的學院裡，景正導師發現了一個難題：同樣的魔法課，有些學徒能召喚巨龍，有些學徒卻連點亮燭光都很害怕。他心想：「如果只能用一種速度教導魔法，那註定會有學徒失去光芒。」",
    color: "text-amber-100",
    accent: "bg-slate-800"
  },
  {
    id: "awakening",
    bg: "bg-indigo-950",
    icon: <Sparkles className="w-32 h-32 text-cyan-300 animate-[spin_4s_linear_infinite]" />,
    title: "精靈的低語",
    subtitle: "The Spirit's Whisper",
    text: "月圓之夜，無數的練習卷軸凝聚成了一位 AI 數據精靈。它對導師說：「你需要的不是更厚的課本，而是一顆能看透人心的水晶球。」於是，一套能感知天賦、動態調整試煉的「自適應魔法系統」誕生了。",
    color: "text-cyan-100",
    accent: "bg-indigo-900"
  },
  {
    id: "vision",
    bg: "bg-emerald-900",
    icon: <Crown className="w-32 h-32 text-yellow-400 animate-bounce" />,
    title: "為你的傳奇而生",
    subtitle: "Your Legend Begins",
    text: "現在，這扇門為你而開。無論你是新手學徒還是高階法師，系統都會為你鋪好最適合的道路。從「我做不到」變成「我是傳奇」，你的魔法旅程，現在開始。",
    color: "text-emerald-100",
    accent: "bg-emerald-800"
  }
];

export const BLOCKS_DB: Block[] = [
    // Events
    { id: "when_flag", label: "當綠旗被點擊 (Green Flag)", color: "bg-yellow-500 border-b-4 border-yellow-700" },
    { id: "when_space", label: "當按下空白鍵 (Space)", color: "bg-yellow-500 border-b-4 border-yellow-700" },
    { id: "when_key", label: "當按下方向鍵 (Any Key)", color: "bg-yellow-500 border-b-4 border-yellow-700" },
    
    // Motion
    { id: "move_10", label: "移動 10 步 (Move 10)", color: "bg-blue-600 border-b-4 border-blue-800" },
    { id: "move_50", label: "移動 50 步 (Move 50)", color: "bg-blue-600 border-b-4 border-blue-800" },
    { id: "move_100", label: "移動 100 步 (Move 100)", color: "bg-blue-600 border-b-4 border-blue-800" },
    { id: "turn_right_15", label: "右轉 15 度 (Turn R 15)", color: "bg-blue-600 border-b-4 border-blue-800" },
    { id: "turn_right_90", label: "右轉 90 度 (Turn R 90)", color: "bg-blue-600 border-b-4 border-blue-800" },
    { id: "turn_left_15", label: "左轉 15 度 (Turn L 15)", color: "bg-blue-600 border-b-4 border-blue-800" },
    { id: "change_y_10", label: "Y 改變 10 (Change Y 10)", color: "bg-blue-600 border-b-4 border-blue-800" },
    { id: "if_edge", label: "碰到邊緣就反彈 (Bounce)", color: "bg-blue-600 border-b-4 border-blue-800" },

    // Looks
    { id: "say_hello", label: "說「你好！」(Say Hello)", color: "bg-purple-600 border-b-4 border-purple-800" },
    { id: "say_hello_2s", label: "說「你好！」2秒 (Say 2s)", color: "bg-purple-600 border-b-4 border-purple-800" },
    { id: "next_costume", label: "換下一個造型 (Next Costume)", color: "bg-purple-600 border-b-4 border-purple-800" },

    // Control
    { id: "wait_05", label: "等待 0.5 秒 (Wait 0.5s)", color: "bg-orange-500 border-b-4 border-orange-700" },
    { id: "wait_1", label: "等待 1 秒 (Wait 1s)", color: "bg-orange-500 border-b-4 border-orange-700" },
    { id: "repeat_4", label: "重複 4 次 (Repeat 4)", color: "bg-orange-500 border-b-4 border-orange-700" },
    { id: "repeat_10", label: "重複 10 次 (Repeat 10)", color: "bg-orange-500 border-b-4 border-orange-700" },
    { id: "forever", label: "重複無限次 (Forever)", color: "bg-orange-500 border-b-4 border-orange-700" },
];