import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { callGeminiAPI } from '../services/geminiService';

const MagicTutorChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'ai'|'user', text: string}[]>([
    { role: 'ai', text: '你好！我是智慧貓頭鷹導師。在程式魔法的修練上有遇到什麼困難嗎？你可以問我關於「迴圈」、「條件」或是如何使用積木的問題喔！' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isOpen]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue('');
    setIsThinking(true);

    const prompt = `
      Character: You are a wise, friendly, and magical Owl Tutor in a Scratch programming academy.
      Tone: Encouraging, mystical, yet educational.
      Language: Traditional Chinese (繁體中文).
      User Question: "${userMsg}"
      
      Task: Answer the student's question about Scratch programming concepts. Keep it concise (under 100 words). Use analogies related to magic if possible.
    `;

    const aiResponse = await callGeminiAPI(prompt);
    
    setIsThinking(false);
    setMessages(prev => [...prev, { 
      role: 'ai', 
      text: aiResponse || "咕咕... 魔力連結似乎中斷了，請再試一次。（請檢查 API Key）" 
    }]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-serif">
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 md:w-96 bg-[#FFF9E5] rounded-2xl shadow-2xl border-4 border-amber-900 overflow-hidden animate-fade-in-up flex flex-col h-[400px]">
          <div className="bg-amber-900 p-3 flex justify-between items-center text-amber-100">
            <div className="flex items-center gap-2 font-bold">
              <Bot size={20} /> 智慧貓頭鷹導師
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:text-white"><X size={18} /></button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/parchment.png')]">
            {messages.map((msg, idx) => (
              <div key={idx} className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : 'bg-white text-amber-900 border border-amber-200 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex justify-start mb-4">
                <div className="bg-white p-3 rounded-xl rounded-bl-none border border-amber-200 flex gap-1">
                  <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div className="p-3 bg-white border-t border-amber-200 flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="詢問魔法問題..."
              className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
            />
            <button 
              onClick={handleSendMessage}
              disabled={isThinking}
              className="p-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:opacity-50 transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-amber-900 text-amber-400 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center hover:scale-110 transition-transform border-4 border-amber-400"
      >
        {isOpen ? <X size={32} /> : <Bot size={32} />}
      </button>
    </div>
  );
};

export default MagicTutorChat;