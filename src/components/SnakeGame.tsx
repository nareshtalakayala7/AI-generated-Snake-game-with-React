import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };

const INITIAL_SNAKE: Point[] = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };

function generateFood(snake: Point[]): Point {
  let newFood: Point;
  while (true) {
    newFood = { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) };
    if (!snake.some((s) => s.x === newFood.x && s.y === newFood.y)) break;
  }
  return newFood;
}

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(true);
    setIsPaused(false);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameOver) {
      if (e.key === 'Enter') resetGame();
      return;
    }
    if (e.key === ' ' || e.key === 'Escape') {
      e.preventDefault();
      setIsPaused((p) => !p);
      if (!hasStarted) setHasStarted(true);
      return;
    }
    if (isPaused || !hasStarted) {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
        setHasStarted(true);
        setIsPaused(false);
      } else return;
    }

    const currentDir = directionRef.current;
    switch (e.key) {
      case 'ArrowUp': case 'w': if (currentDir.y !== 1) setDirection({ x: 0, y: -1 }); break;
      case 'ArrowDown': case 's': if (currentDir.y !== -1) setDirection({ x: 0, y: 1 }); break;
      case 'ArrowLeft': case 'a': if (currentDir.x !== 1) setDirection({ x: -1, y: 0 }); break;
      case 'ArrowRight': case 'd': if (currentDir.x !== -1) setDirection({ x: 1, y: 0 }); break;
    }
  }, [gameOver, isPaused, hasStarted]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (gameOver || isPaused || !hasStarted) return;
    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = { x: head.x + directionRef.current.x, y: head.y + directionRef.current.y };

        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE || prevSnake.some((s) => s.x === newHead.x && s.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }
        return newSnake;
      });
    };
    const speed = Math.max(40, INITIAL_SPEED - Math.floor(score / 50) * 8);
    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [food, gameOver, isPaused, hasStarted, score]);

  useEffect(() => { setFood(generateFood(INITIAL_SNAKE)); }, []);

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="flex justify-between items-end w-full mb-2 px-1">
        <div 
          className="text-[#00FFFF] font-pixel text-xl md:text-2xl glitch-text"
          data-text={`PTS:${score.toString().padStart(4, '0')}`}
        >
          PTS:{score.toString().padStart(4, '0')}
        </div>
        <div className="text-[#FF00FF] font-pixel text-[10px] uppercase animate-pulse">
          {isPaused && !gameOver && hasStarted ? 'ERR: PAUSED' : 'OP: ACTIVE'}
        </div>
      </div>

      <div className="relative bg-black border-4 border-[#FF00FF] p-1 w-full aspect-square max-w-[500px]">
        <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#00FFFF]" />
        <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-[#00FFFF]" />
        
        <div 
          className="grid gap-[1px] bg-[#FF00FF]/20 w-full h-full"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some((s) => s.x === x && s.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`
                  w-full h-full
                  ${isHead ? 'bg-[#00FFFF]' : ''}
                  ${isSnake && !isHead ? 'bg-[#00FFFF]/70 border border-[#00FFFF]' : ''}
                  ${isFood ? 'bg-[#FF00FF] animate-ping' : ''}
                  ${!isSnake && !isFood ? 'bg-black' : ''}
                `}
              />
            );
          })}
        </div>

        {(!hasStarted || gameOver) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 border-4 border-[#00FFFF] m-4">
            {gameOver ? (
              <>
                <h2 className="text-[#FF00FF] font-pixel text-2xl md:text-3xl mb-4 glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                <p className="text-[#00FFFF] font-terminal text-2xl mb-8">DATA_RECOVERED: {score}</p>
                <button
                  onClick={resetGame}
                  className="px-4 py-2 bg-black border-2 border-[#00FFFF] text-[#00FFFF] font-pixel text-xs hover:bg-[#00FFFF] hover:text-black transition-none"
                >
                  [ REBOOT_SEQUENCE ]
                </button>
              </>
            ) : (
              <>
                <h2 className="text-[#00FFFF] font-pixel text-2xl md:text-3xl mb-8 glitch-text text-center leading-loose" data-text="INIT_SNAKE.EXE">INIT_SNAKE.EXE</h2>
                <button
                  onClick={() => setHasStarted(true)}
                  className="px-4 py-2 bg-black border-2 border-[#FF00FF] text-[#FF00FF] font-pixel text-xs hover:bg-[#FF00FF] hover:text-black transition-none"
                >
                  [ EXECUTE ]
                </button>
                <p className="text-[#00FFFF] font-terminal text-lg mt-8 text-center px-4 opacity-70">
                  INPUT: WASD / ARROWS<br/>INTERRUPT: SPACE
                </p>
              </>
            )}
          </div>
        )}
      </div>
      
      {/* Mobile Controls */}
      <div className="grid grid-cols-3 gap-2 mt-6 md:hidden w-48 font-pixel text-xs">
        <div />
        <button 
          className="bg-black border-2 border-[#00FFFF] text-[#00FFFF] p-3 active:bg-[#00FFFF] active:text-black flex justify-center"
          onClick={() => { if(directionRef.current.y !== 1) setDirection({x: 0, y: -1}); setHasStarted(true); setIsPaused(false); }}
        >W</button>
        <div />
        <button 
          className="bg-black border-2 border-[#00FFFF] text-[#00FFFF] p-3 active:bg-[#00FFFF] active:text-black flex justify-center"
          onClick={() => { if(directionRef.current.x !== 1) setDirection({x: -1, y: 0}); setHasStarted(true); setIsPaused(false); }}
        >A</button>
        <button 
          className="bg-black border-2 border-[#00FFFF] text-[#00FFFF] p-3 active:bg-[#00FFFF] active:text-black flex justify-center"
          onClick={() => { if(directionRef.current.y !== -1) setDirection({x: 0, y: 1}); setHasStarted(true); setIsPaused(false); }}
        >S</button>
        <button 
          className="bg-black border-2 border-[#00FFFF] text-[#00FFFF] p-3 active:bg-[#00FFFF] active:text-black flex justify-center"
          onClick={() => { if(directionRef.current.x !== -1) setDirection({x: 1, y: 0}); setHasStarted(true); setIsPaused(false); }}
        >D</button>
      </div>
    </div>
  );
}
