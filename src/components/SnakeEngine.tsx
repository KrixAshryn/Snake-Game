import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 110;

type Point = { x: number; y: number };

export default function SnakeEngine({ onScore }: { onScore: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);

  const [score, setScore] = useState(0);

  const resetProcess = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: -1 });
    setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
    setGameOver(false);
    setScore(0);
    onScore(0);
  };

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
    }
    setDirection((prev) => {
      switch (e.key) {
        case 'ArrowUp': return prev.y === 1 ? prev : { x: 0, y: -1 };
        case 'ArrowDown': return prev.y === -1 ? prev : { x: 0, y: 1 };
        case 'ArrowLeft': return prev.x === 1 ? prev : { x: -1, y: 0 };
        case 'ArrowRight': return prev.x === -1 ? prev : { x: 1, y: 0 };
        default: return prev;
      }
    });
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = { x: head.x + direction.x, y: head.y + direction.y };

        // Collision logic
        if (
          newHead.x < 0 || newHead.x >= GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GRID_SIZE ||
          prevSnake.some(s => s.x === newHead.x && s.y === newHead.y)
        ) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const nextScore = s + 10;
            // Schedule the onScore update so it doesn't cause issues during render
            setTimeout(() => onScore(nextScore), 0);
            return nextScore;
          });
          setFood({
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
          });
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, INITIAL_SPEED);

    return () => clearInterval(interval);
  }, [direction, food, gameOver, onScore]);

  return (
    <div id="snake-board-boundary" className="relative w-full aspect-square bg-game-bg border-2 border-neon-cyan rounded-lg shadow-[0_0_30px_rgba(0,243,255,0.15)] flex items-center justify-center overflow-hidden p-1">
      <div 
        id="snake-grid-matrix"
        className="w-full h-full grid game-grid-bg gap-[1px]"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))`
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some(s => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;

          return (
            <div
              id={`grid-cell-${x}-${y}`}
              key={i}
              className={
                isSnake 
                  ? 'bg-neon-lime shadow-[0_0_10px_var(--color-neon-lime)] rounded-sm' 
                  : isFood 
                  ? 'bg-neon-magenta shadow-[0_0_12px_var(--color-neon-magenta)] rounded-full' 
                  : ''
              }
            />
          );
        })}
      </div>

      {gameOver && (
        <motion.div 
          id="game-over-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-bg/80 backdrop-blur-sm z-20"
        >
          <h2 id="game-over-title" className="text-text-main text-2xl font-bold mb-6 tracking-widest uppercase">System Failure</h2>
          <motion.button
            id="btn-restart-game"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetProcess}
            className="px-6 py-2 border border-glass-border rounded-full text-text-main hover:bg-glass-border transition-colors uppercase tracking-widest text-sm cursor-pointer"
          >
            Restart
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
