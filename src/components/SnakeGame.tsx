import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Point, GameStatus, Direction } from '../types';
import { GRID_SIZE, CANVAS_SIZE, INITIAL_SPEED } from '../constants';
import { Cpu, RotateCcw, Power } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
        y: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const moveSnake = useCallback(() => {
    if (status !== GameStatus.PLAYING) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (
        newHead.x < 0 || 
        newHead.x >= CANVAS_SIZE / GRID_SIZE || 
        newHead.y < 0 || 
        newHead.y >= CANVAS_SIZE / GRID_SIZE
      ) {
        setStatus(GameStatus.GAMEOVER);
        return prevSnake;
      }

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setStatus(GameStatus.GAMEOVER);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, generateFood, highScore, status]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  const gameLoop = (time: number) => {
    if (status === GameStatus.PLAYING) {
      const delta = time - lastUpdateRef.current;
      const speed = Math.max(40, INITIAL_SPEED - Math.floor(score / 50) * 8);
      
      if (delta > speed) {
        moveSnake();
        lastUpdateRef.current = time;
      }
    }
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  };

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [status, moveSnake, score]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw Background Grid
    ctx.strokeStyle = 'rgba(0, 242, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= CANVAS_SIZE; i += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, CANVAS_SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(CANVAS_SIZE, i);
      ctx.stroke();
    }

    // Draw Snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#ff00ff' : '#00f2ff';
      ctx.shadowBlur = isHead ? 20 : 5;
      ctx.shadowColor = isHead ? '#ff00ff' : '#00f2ff';
      
      const x = segment.x * GRID_SIZE;
      const y = segment.y * GRID_SIZE;
      
      ctx.fillRect(x + 1, y + 1, GRID_SIZE - 2, GRID_SIZE - 2);
      
      // Glitch details
      if (isHead && Math.random() > 0.8) {
        ctx.fillStyle = '#fff';
        ctx.fillRect(x, y, GRID_SIZE, 2);
      }
    });

    // Draw Food
    ctx.fillStyle = '#fff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#fff';
    ctx.fillRect(
      food.x * GRID_SIZE + 4,
      food.y * GRID_SIZE + 4,
      GRID_SIZE - 8,
      GRID_SIZE - 8
    );

    ctx.shadowBlur = 0;
  }, [snake, food]);

  const startGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection('RIGHT');
    setScore(0);
    setStatus(GameStatus.PLAYING);
    setFood(generateFood([{ x: 10, y: 10 }]));
  };

  return (
    <div className="flex flex-col items-center gap-4 bg-black p-6 relative overflow-hidden">
      {/* HUD Header */}
      <div className="flex justify-between w-full font-pixel text-[8px] tracking-tight mb-2">
        <div className="flex flex-col gap-1">
          <span className="text-[#00f2ff] opacity-50 uppercase">Synapse_Output</span>
          <span className="text-xl text-[#00f2ff] font-bold glitch-text">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[#ff00ff] opacity-50 uppercase">Core_Limit</span>
          <span className="text-xl text-[#ff00ff] font-bold">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative border-4 border-[#00f2ff]/20">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="block bg-[#050505]"
          id="snake-canvas"
        />

        <AnimatePresence>
          {status !== GameStatus.PLAYING && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm"
            >
              <div className="mb-8 flex flex-col items-center">
                <motion.div 
                  animate={{ opacity: [1, 0.4, 1] }} 
                  transition={{ duration: 0.1, repeat: Infinity }}
                  className="text-2xl font-pixel text-[#ff00ff] mb-2"
                >
                  {status === GameStatus.GAMEOVER ? 'FATAL_ERROR' : 'READY_TO_CONNECT'}
                </motion.div>
                <div className="h-0.5 w-full bg-[#ff00ff] animate-pulse" />
              </div>
              
              <button
                onClick={startGame}
                className="group relative px-6 py-3 border-2 border-[#00f2ff] text-[#00f2ff] font-pixel text-xs hover:bg-[#00f2ff] hover:text-black transition-all flex items-center gap-3"
              >
                <span className="absolute inset-0 border border-white/20 -m-1 group-hover:m-0 transition-all pointer-events-none" />
                {status === GameStatus.GAMEOVER ? <RotateCcw className="w-4 h-4" /> : <Power className="w-4 h-4" />}
                {status === GameStatus.GAMEOVER ? 'REBOOT_CORE' : 'INIT_PROCESS'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full flex justify-between items-center opacity-40 font-pixel text-[6px]">
          <span>&gt; NAVIGATION: ARROW_KEYS</span>
          <span>&gt; STATUS: {status}</span>
      </div>
    </div>
  );
};

export default SnakeGame;
