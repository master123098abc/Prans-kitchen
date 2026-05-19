import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Trophy, Clock, Target } from 'lucide-react';

export function Play() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'start' | 'playing' | 'ended'>('start');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  // Game internal state
  const gameRef = useRef({
    bucket: { x: 50, y: 0, width: 60, height: 60 },
    pickles: [] as { x: number; y: number; speed: number; type: 'normal' | 'golden' | 'spicy'; size: number }[],
    lastTime: 0,
    spawnTimer: 0,
    animationId: 0,
    score: 0,
    time: 30,
    isDragging: false
  });

  const updateAndDraw = useCallback((time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!gameRef.current.lastTime) gameRef.current.lastTime = time;
    const dt = time - gameRef.current.lastTime;
    gameRef.current.lastTime = time;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update bucket posY based on canvas relative sizing
    gameRef.current.bucket.y = canvas.height - 80;

    // Spawn pickles
    gameRef.current.spawnTimer -= dt;
    if (gameRef.current.spawnTimer <= 0) {
      // Spawn new item
      const rand = Math.random();
      let type: 'normal' | 'golden' | 'spicy' = 'normal';
      if (rand > 0.85) type = 'golden';
      else if (rand > 0.70) type = 'spicy';

      gameRef.current.pickles.push({
        x: Math.random() * (canvas.width - 40) + 20,
        y: -40,
        speed: (Math.random() * 0.15 + 0.1) * (1 + (30 - gameRef.current.time) * 0.05), // Speeds up over time
        type,
        size: 30
      });
      gameRef.current.spawnTimer = Math.random() * 600 + 400; // Spawn every 0.4s to 1s
    }

    // Update and draw pickles
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = gameRef.current.pickles.length - 1; i >= 0; i--) {
      const p = gameRef.current.pickles[i];
      p.y += p.speed * dt;

      // Draw
      const emoji = p.type === 'normal' ? '🥒' : p.type === 'golden' ? '⭐' : '🌶️';
      ctx.fillText(emoji, p.x, p.y);

      // Collision detection Check
      const bx = gameRef.current.bucket.x;
      const by = gameRef.current.bucket.y;
      const bw = gameRef.current.bucket.width;
      const bh = gameRef.current.bucket.height;

      if (
        p.x > bx - bw / 2 && p.x < bx + bw / 2 &&
        p.y > by - 20 && p.y < by + bh / 2
      ) {
        // Caught
        if (p.type === 'normal') gameRef.current.score += 10;
        if (p.type === 'golden') gameRef.current.score += 50;
        if (p.type === 'spicy') gameRef.current.score -= 20; // Oh no it's hot!
        
        setScore(gameRef.current.score);
        gameRef.current.pickles.splice(i, 1);
        continue;
      }

      // Out of bounds
      if (p.y > canvas.height + 50) {
        gameRef.current.pickles.splice(i, 1);
      }
    }

    // Draw bucket
    ctx.font = '50px Arial';
    ctx.fillText('🧺', gameRef.current.bucket.x, gameRef.current.bucket.y + 20);

    gameRef.current.animationId = requestAnimationFrame(updateAndDraw);
  }, []);

  useEffect(() => {
    if (gameState === 'playing') {
      gameRef.current.lastTime = performance.now();
      gameRef.current.score = 0;
      gameRef.current.time = 30;
      gameRef.current.pickles = [];
      setScore(0);
      setTimeLeft(30);

      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setGameState('ended');
            return 0;
          }
          gameRef.current.time = prev - 1;
          return prev - 1;
        });
      }, 1000);

      gameRef.current.animationId = requestAnimationFrame(updateAndDraw);

      return () => {
        clearInterval(timer);
        cancelAnimationFrame(gameRef.current.animationId);
      };
    }
  }, [gameState, updateAndDraw]);

  // Handle Input
  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (gameState !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Allow dragging only or follow cursor if in focus on desktop
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    // Bound bucket
    gameRef.current.bucket.x = Math.max(30, Math.min(canvas.width - 30, x));
  };
  
  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (gameState !== 'playing') return;
    e.preventDefault(); // Prevent scrolling
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    gameRef.current.bucket.x = Math.max(30, Math.min(canvas.width - 30, x));
  }

  // Handle Resize setup
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current && canvasRef.current.parentElement) {
        const parent = canvasRef.current.parentElement;
        canvasRef.current.width = parent.clientWidth;
        canvasRef.current.height = Math.min(600, window.innerHeight - 250);
        gameRef.current.bucket.x = canvasRef.current.width / 2;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center relative z-20">
      <div className="w-full max-w-4xl">
        <Link to="/" className="inline-flex items-center text-[#c8a84b] hover:text-white mb-8 transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to Home
        </Link>
        
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl md:text-5xl text-[#c8a84b] mb-4">Jungle Harvest Challenge</h1>
          <p className="text-jungle-cream/80 max-w-2xl mx-auto">
            Catch the falling ingredients to win exclusive discounts! 
            Avoid the spicy red peppers, grab the golden stars for bonus points. 
            Score over 300 to claim your code.
          </p>
        </div>

        <div className="bg-[#1a2e1a]/80 backdrop-blur-md border border-[#c8a84b]/30 rounded-2xl p-4 md:p-8 shadow-2xl relative overflow-hidden">
          
          {/* Top HUD */}
          <div className="flex justify-between items-center mb-6 bg-black/40 p-4 rounded-xl border border-[#c8a84b]/20">
            <div className="flex items-center gap-3">
              <Trophy className="text-[#c8a84b] w-6 h-6" />
              <span className="font-mono text-2xl text-white font-bold">{score}</span>
            </div>
            
            <div className={`flex items-center gap-2 font-mono text-2xl font-bold ${timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
              <Clock className="w-6 h-6" />
              0:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
            </div>
          </div>

          {/* Game Canvas Container */}
          <div className="relative w-full rounded-xl overflow-hidden bg-black/40 border border-[#c8a84b]/10 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] touch-none">
            <canvas
              ref={canvasRef}
              onPointerMove={handlePointerMove}
              onTouchMove={handleTouchMove}
              style={{ touchAction: 'none' }}
              className="w-full block bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIj48ZmlsdGVyIGlkPSJuIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC4wMSIgbnVtT2N0YXZlcz0iMyIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSJ3aGl0ZSIgZmlsdGVyPSJ1cmwoI24pIiBvcGFjaXR5PSIwLjA1Ii8+PC9zdmc+')] cursor-crosshair"
            />

            {/* Overlays */}
            {gameState === 'start' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm z-10 p-6 text-center">
                <Target className="w-16 h-16 text-[#c8a84b] mb-4" />
                <h3 className="font-serif text-3xl text-white mb-2">Ready to Harvest?</h3>
                <div className="flex gap-4 my-6 text-sm">
                  <div className="bg-white/10 px-4 py-2 rounded-lg">🥒 = +10</div>
                  <div className="bg-white/10 px-4 py-2 rounded-lg">⭐ = +50</div>
                  <div className="bg-white/10 px-4 py-2 rounded-lg">🌶️ = -20</div>
                </div>
                <button
                  onClick={() => setGameState('playing')}
                  className="px-8 py-3 bg-[#c8a84b] text-[#1a2e1a] font-bold tracking-widest uppercase hover:bg-white hover:scale-105 transition-all text-lg rounded-sm"
                >
                  Start Game
                </button>
              </div>
            )}

            {gameState === 'ended' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm z-10 p-6 text-center">
                <h3 className="font-serif text-4xl text-[#c8a84b] mb-2">Time's Up!</h3>
                <p className="text-xl text-white mb-6">You harvested <strong className="text-[#c8a84b]">{score}</strong> points!</p>
                
                {score >= 300 ? (
                  <div className="bg-green-900/50 border border-green-500/50 p-6 rounded-xl max-w-sm w-full mb-8">
                    <p className="text-green-300 font-bold mb-2">🎉 You won a 10% Discount!</p>
                    <p className="text-sm text-green-100/70 mb-4">Use this code at checkout:</p>
                    <div className="bg-black/50 font-mono text-2xl text-white p-3 rounded border border-green-500/30 tracking-widest">
                      HARVEST10
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-900/30 border border-red-500/30 p-6 rounded-xl max-w-sm w-full mb-8">
                    <p className="text-red-300 font-bold mb-2">Not quite enough!</p>
                    <p className="text-sm text-red-100/70">You need 300 points to unlock the discount. Give it another try!</p>
                  </div>
                )}

                <button
                  onClick={() => setGameState('playing')}
                  className="px-8 py-3 bg-white text-[#1a2e1a] font-bold tracking-widest uppercase hover:bg-[#c8a84b] transition-colors rounded-sm"
                >
                  Play Again
                </button>
              </div>
            )}
            
          </div>
          <div className="mt-4 text-center text-sm text-white/40 hidden md:block">
            Drag the basket with your mouse or touch to move.
          </div>
        </div>
      </div>
    </div>
  );
}
