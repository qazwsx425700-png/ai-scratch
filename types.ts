import { ReactNode } from 'react';

export interface Student {
  id: string;
  name: string;
  progress: number;
  adaptivePath: string;
  status: string;
  history?: any[];
  role?: 'student' | 'teacher';
}

export interface Block {
  id: string;
  label: string;
  color: string;
}

export interface Exercise {
  id: string;
  type: 'sequence' | 'loop' | 'conditional' | 'event' | 'game';
  level: 'Novice' | 'Apprentice' | 'Mage' | 'Legend';
  title: string;
  description: string;
  question: string;
  correctBlocks: string[];
  hint: string;
}

export interface Course {
  id: string;
  unlockReq: number;
  week: string;
  icon: ReactNode;
}

export interface StoryScene {
  id: string;
  bg: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
  text: string;
  color: string;
  accent: string;
}

export interface AIAnalysisResult {
  type: 'correct' | 'wrong';
  msg: string;
  stats: {
    logic: number;
    efficiency: number;
    thinking: number;
  };
}