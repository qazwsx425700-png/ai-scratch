import React, { useState, useEffect, useRef } from 'react';
import { Trophy, Bomb } from 'lucide-react';

interface PlayableGameProps {
  onWin: () => void;
  onLose: () => void;
}

const PlayableGame: React.FC<PlayableGameProps> = ({ onWin, onLose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');
  const [score, setScore] = useState(0);
  const catPos = useRef({ x: 50, y: 200 });
  const stars = useRef([{ x: 200, y: 100, collected: false }, { x: 300, y: 250, collected: false }, { x: 150, y: 50, collected: false }]);
  const bombs = useRef([{ x: 250, y: 150 }, { x: 100, y: 250 }]);
  const frameId = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const speed = 15;
      if (e.key === 'ArrowUp') catPos.current.y -= speed;
      if (e.key === 'ArrowDown') catPos.current.y += speed;
      if (e.key === 'ArrowLeft') catPos.current.x -= speed;
      if (e.key === 'ArrowRight') catPos.current.x += speed;
    };
    window.addEventListener('keydown', handleKeyDown);

    const gameLoop = () => {
      if (gameState !== 'playing') return;
      ctx.fillStyle = '#E0F2FE';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw Cat
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.arc(catPos.current.x, catPos.current.y, 15, 0, Math.PI * 2);
      ctx.fill();
      // Cat ears
      ctx.beginPath();
      ctx.moveTo(catPos.current.x - 10, catPos.current.y - 10);
      ctx.lineTo(catPos.current.x - 15, catPos.current.y - 25);
      ctx.lineTo(catPos.current.x, catPos.current.y - 15);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(catPos.current.x + 10, catPos.current.y - 10);
      ctx.lineTo(catPos.current.x + 15, catPos.current.y - 25);
      ctx.lineTo(catPos.current.x, catPos.current.y - 15);
      ctx.fill();

      // Draw Stars
      stars.current.forEach(star => {
        if (!star.collected) {
          ctx.fillStyle = '#EAB308';
          ctx.beginPath();
          ctx.arc(star.x, star.y, 8, 0, Math.PI * 2);
          ctx.fill();
          // Collision
          const dx = catPos.current.x - star.x;
          const dy = catPos.current.y - star.y;
          if (Math.sqrt(dx*dx + dy*dy) < 25) {
            star.collected = true;
            setScore(prev => prev + 100);
          }
        }
      });

      // Draw Bombs
      bombs.current.forEach(bomb => {
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(bomb.x, bomb.y, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'black';
        ctx.font = "12px Arial";
        ctx.fillText("!", bomb.x-2, bomb.y+4);
        
        // Collision
        const dx = catPos.current.x - bomb.x;
        const dy = catPos.current.y - bomb.y;
        if (Math.sqrt(dx*dx + dy*dy) < 25) {
          setGameState('lost');
          onLose();
        }
      });

      // Win Condition
      if (stars.current.every(s => s.collected)) {
        setGameState('won');
        onWin();
      }

      // Boundaries
      if (catPos.current.x < 0) catPos.current.x = 0;
      if (catPos.current.y < 0) catPos.current.y = 0;
      if (catPos.current.x > canvas.width) catPos.current.x = canvas.width;
      if (catPos.current.y > canvas.height) catPos.current.y = canvas.height;

      frameId.current = requestAnimationFrame(gameLoop);
    };

    gameLoop();
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      cancelAnimationFrame(frameId.current);
    };
  }, [gameState, onWin, onLose]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div className="absolute top-2 left-2 bg-white/80 px-3 py-1 rounded-full font-bold text-blue-600 z-10">
        Score: {score}
      </div>
      <canvas ref={canvasRef} width={400} height={300} className="bg-white rounded-xl shadow-inner cursor-crosshair border-2 border-gray-200" />
      <div className="absolute bottom-4 right-4 grid grid-cols-3 gap-1 opacity-50 hover:opacity-100">
        <div></div><button className="bg-gray-800 text-white p-2 rounded" onClick={() => catPos.current.y -= 20}>↑</button><div></div>
        <button className="bg-gray-800 text-white p-2 rounded" onClick={() => catPos.current.x -= 20}>←</button>
        <button className="bg-gray-800 text-white p-2 rounded" onClick={() => catPos.current.y += 20}>↓</button>
        <button className="bg-gray-800 text-white p-2 rounded" onClick={() => catPos.current.x += 20}>→</button>
      </div>
      {gameState !== 'playing' && (
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center rounded-xl backdrop-blur-sm">
          {gameState === 'won' ? (
             <div className="text-center animate-bounce">
               <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-2" />
               <h3 className="text-2xl font-black text-white">任務完成！</h3>
               <p className="text-yellow-200">得分: {score}</p>
             </div>
          ) : (
             <div className="text-center animate-pulse">
               <Bomb className="w-16 h-16 text-red-500 mx-auto mb-2" />
               <h3 className="text-2xl font-black text-white">失敗了...</h3>
               <p className="text-red-200">碰到炸彈了，請再試一次！</p>
             </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PlayableGame;