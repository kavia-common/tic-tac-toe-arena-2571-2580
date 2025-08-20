'use client'

import { useCallback, useEffect, useMemo, useState } from 'react';

/**
 * PUBLIC_INTERFACE
 * Home page component rendering the Tic-Tac-Toe game UI and logic.
 * Client component by design for interactive gameplay.
 */
type Player = 'X' | 'O';
type Cell = Player | null;
type Mode = 'AI' | '2P';

const WIN_LINES = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function calculateWinner(cells: Cell[]): { winner: Player; line: number[] } | null {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      return { winner: cells[a], line };
    }
  }
  return null;
}

function isBoardFull(cells: Cell[]): boolean {
  return cells.every((c) => c !== null);
}

function aiMove(cells: Cell[], ai: Player, human: Player): number {
  // Try to win
  for (let i = 0; i < 9; i++) {
    if (!cells[i]) {
      const copy = [...cells];
      copy[i] = ai;
      if (calculateWinner(copy)) return i;
    }
  }
  // Block human
  for (let i = 0; i < 9; i++) {
    if (!cells[i]) {
      const copy = [...cells];
      copy[i] = human;
      if (calculateWinner(copy)) return i;
    }
  }
  // Center
  if (!cells[4]) return 4;
  // Corners
  const corners = [0, 2, 6, 8].filter((i) => !cells[i]);
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
  // Sides
  const sides = [1, 3, 5, 7].filter((i) => !cells[i]);
  return sides[Math.floor(Math.random() * sides.length)];
}

export default function Home() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);
  const [mode, setMode] = useState<Mode>('AI');
  const [human, setHuman] = useState<Player>('X');
  const ai: Player = human === 'X' ? 'O' : 'X';
  const [scores, setScores] = useState<{ X: number; O: number; ties: number }>({ X: 0, O: 0, ties: 0 });

  const result = useMemo(() => calculateWinner(board), [board]);
  const gameOver = !!result || isBoardFull(board);
  const winningLine = result?.line ?? [];
  const currentPlayer: Player = xIsNext ? 'X' : 'O';

  // Make handleMove stable for use in effects
  const handleMove = useCallback((index: number) => {
    setBoard((prev) => {
      if (prev[index] || (!!result || isBoardFull(prev))) return prev;
      const next = [...prev];
      next[index] = currentPlayer;
      return next;
    });
    setXIsNext((prev) => !prev);
  }, [currentPlayer, result]);

  // Trigger AI move when applicable
  useEffect(() => {
    if (mode === 'AI' && !gameOver && currentPlayer === ai) {
      const timer = setTimeout(() => {
        const move = aiMove(board, ai, human);
        handleMove(move);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [board, mode, ai, human, gameOver, currentPlayer, handleMove]);

  function startNewGame() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }

  function resetMatch() {
    startNewGame();
    setScores({ X: 0, O: 0, ties: 0 });
  }

  useEffect(() => {
    if (!gameOver) return;
    if (result?.winner) {
      setScores((s) => ({ ...s, [result.winner]: s[result.winner] + 1 }));
    } else {
      setScores((s) => ({ ...s, ties: s.ties + 1 }));
    }
  }, [gameOver, result]);

  const statusText = (() => {
    if (result?.winner) return `Winner: ${result.winner} 🎉`;
    if (gameOver) return 'It’s a tie!';
    return `Turn: ${currentPlayer}`;
  })();

  return (
    <div className="ttt-app">
      <header className="header">
        <h1 className="title">Tic-Tac-Toe</h1>
        <p className="subtitle">Play against a friend or challenge a simple AI</p>
      </header>

      <main className="main">
        <section className="panel">
          <div className="controls">
            <div className="group" role="group" aria-label="Mode select">
              <button
                className={`btn ${mode === 'AI' ? 'active' : ''}`}
                onClick={() => {
                  setMode('AI');
                  startNewGame();
                }}
                aria-pressed={mode === 'AI'}
              >
                Vs AI
              </button>
              <button
                className={`btn ${mode === '2P' ? 'active' : ''}`}
                onClick={() => {
                  setMode('2P');
                  startNewGame();
                }}
                aria-pressed={mode === '2P'}
              >
                2 Players
              </button>
            </div>

            <div className="group" role="group" aria-label="Marker select">
              <button
                className={`btn ${human === 'X' ? 'active' : ''}`}
                onClick={() => {
                  setHuman('X');
                  startNewGame();
                }}
                aria-pressed={human === 'X'}
              >
                Play as X
              </button>
              <button
                className={`btn ${human === 'O' ? 'active' : ''}`}
                onClick={() => {
                  setHuman('O');
                  startNewGame();
                }}
                aria-pressed={human === 'O'}
              >
                Play as O
              </button>
            </div>

            <button className="btn primary" onClick={startNewGame}>
              Start New Game
            </button>
            <button className="btn accent" onClick={resetMatch}>
              Reset Score
            </button>
          </div>

          <div className="scoreboard" aria-live="polite" aria-atomic="true">
            <div className="score">
              <strong>X</strong>: {scores.X}
            </div>
            <div className="score">
              <strong>O</strong>: {scores.O}
            </div>
            <div className="score">
              <strong>Ties</strong>: {scores.ties}
            </div>
          </div>

          <div className="status">{statusText}</div>

          <div className="board" role="grid" aria-label="Tic tac toe board">
            {board.map((cell, idx) => {
              const isWinCell = winningLine.includes(idx);
              const isDisabled = !!cell || gameOver || (mode === 'AI' && currentPlayer !== human);
              return (
                <button
                  key={idx}
                  role="gridcell"
                  aria-label={`Cell ${idx + 1}, ${cell ?? 'empty'}`}
                  className={`cell ${isWinCell ? 'win' : ''}`}
                  onClick={() => {
                    if (mode === 'AI' && currentPlayer !== human) return;
                    handleMove(idx);
                  }}
                  disabled={isDisabled}
                >
                  {cell}
                </button>
              );
            })}
          </div>

          <div className="controls" style={{ marginTop: 8 }}>
            <button className="btn outline" onClick={startNewGame}>
              Restart Board
            </button>
          </div>
        </section>

        <footer className="footer">
          Primary: #1976d2 • Accent: #ff7043 • Secondary: #424242
        </footer>
      </main>
    </div>
  );
}
