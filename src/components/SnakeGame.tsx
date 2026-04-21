import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Database, Activity } from 'lucide-react';

const GRID_SIZE = 25;
const INITIAL_SNAKE = [{ x: 12, y: 12 }, { x: 12, y: 13 }, { x: 12, y: 14 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);
  const [glitchIntensity, setGlitchIntensity] = useState(0);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = { ...prevSnake[0] };
      head.x += direction.x;
      head.y += direction.y;

      // Bound check (looping for retro feel or wall for difficulty)
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        return prevSnake;
      }

      // Bit-rot (self collision)
      if (prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Cache hit (food)
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => s + 10);
        setGlitchIntensity(prev => Math.min(prev + 5, 20));
        generateFood(newSnake);
        setTimeout(() => setGlitchIntensity(0), 100);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused]);

  const generateFood = (currentSnake: { x: number; y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some((s) => s.x === newFood!.x && s.y === newFood!.y)) break;
    }
    setFood(newFood);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, Math.max(50, 120 - score / 10));
    return () => clearInterval(interval);
  }, [moveSnake, score]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Reset frame
    ctx.fillStyle = '#0a0a0c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid data trace
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0); ctx.lineTo(i * cellSize, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cellSize); ctx.lineTo(canvas.width, i * cellSize);
        ctx.stroke();
    }

    // Render Fragment (Food)
    const flicker = Math.random() > 0.9 ? 10 : 0;
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 10 + flicker;
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(
        food.x * cellSize + 4 + (Math.random() - 0.5) * glitchIntensity, 
        food.y * cellSize + 4, 
        cellSize - 8, 
        cellSize - 8
    );

    // Render Sequence (Snake)
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#00ffff' : 'rgba(0, 255, 255, 0.6)';
      ctx.shadowBlur = isHead ? 15 : 0;
      ctx.shadowColor = '#00ffff';
      
      const glitchX = (Math.random() - 0.5) * glitchIntensity * (isHead ? 2 : 1);
      
      ctx.fillRect(
        segment.x * cellSize + 1 + glitchX,
        segment.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      );

      // Binary artifacts
      if (Math.random() > 0.99) {
          ctx.font = '8px monospace';
          ctx.fillStyle = '#ff00ff';
          ctx.fillText(Math.random() > 0.5 ? '1' : '0', segment.x * cellSize, segment.y * cellSize);
      }
    });

    ctx.shadowBlur = 0;
  }, [snake, food, glitchIntensity]);

  const resetNode = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-4 p-4 border-2 border-glitch-cyan relative bg-terminal-bg crt-flicker group">
      {/* Scanline Overlay */}
      <div className="absolute inset-0 scanlines pointer-events-none opacity-30" />
      <div className="absolute inset-0 noise pointer-events-none" />

      {/* Header Info */}
      <div className="w-full flex justify-between font-pixel text-xl p-2 border-b-2 border-glitch-cyan/30 bg-glitch-cyan/5">
        <div className="flex items-center gap-2">
            <Activity size={16} className="animate-pulse" />
            <span data-text={`PACKETS: ${score}`} className="glitch-text">PACKETS: {score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex items-center gap-2 text-glitch-magenta">
            <Database size={16} />
            <span data-text={`PEAK: ${highScore}`} className="glitch-text">PEAK: {highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative border-4 border-glitch-cyan/50 overflow-hidden shadow-[0_0_20px_rgba(0,255,255,0.2)]">
        <canvas
          ref={canvasRef}
          width={450}
          height={450}
          className="block"
        />
        
        <AnimatePresence>
          {(isPaused || gameOver) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-terminal-bg/90 backdrop-blur-md z-10"
            >
              <h2 
                data-text={gameOver ? 'KERNEL_PANIC' : 'NEURAL_LINK_STBY'} 
                className={`text-5xl font-pixel mb-8 glitch-text ${gameOver ? 'text-glitch-magenta' : 'text-glitch-cyan'}`}
              >
                {gameOver ? 'KERNEL_PANIC' : 'NEURAL_LINK_STBY'}
              </h2>
              
              <button
                onClick={gameOver ? resetNode : () => setIsPaused(false)}
                className={`px-12 py-4 border-4 font-pixel text-2xl transition-all relative overflow-hidden group
                  ${gameOver ? 'border-glitch-magenta text-glitch-magenta hover:bg-glitch-magenta hover:text-black' : 'border-glitch-cyan text-glitch-cyan hover:bg-glitch-cyan hover:text-black'}
                `}
              >
                <span className="relative z-10">{gameOver ? 'REBOOT_CORE' : 'RESUME_SYNC'}</span>
                <div className="absolute inset-0 w-full h-full bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform skew-x-12" />
              </button>

              {gameOver && (
                <div className="mt-8 font-mono text-[10px] text-glitch-magenta opacity-60 flex flex-col items-center">
                    <span>ERR_CODE: OVERFLOW_TRAP</span>
                    <span>LOG_SESSION: {new Date().toLocaleTimeString()}</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cryptic Controls */}
      <div className="w-full flex justify-between items-center px-4 font-mono text-[10px] opacity-40">
          <div className="flex gap-4">
              <span>W/A/S/D :: VECTOR_CTRL</span>
              <span>P :: INTERRUPT</span>
          </div>
          <span>NODE_ID: {Math.random().toString(36).substring(7).toUpperCase()}</span>
      </div>
      
      {/* Visual Glitch Elements */}
      <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-glitch-cyan" />
      <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-glitch-cyan" />
      <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-glitch-cyan" />
      <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-glitch-cyan" />
    </div>
  );
}
