"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Square } from "./square";
import { cn } from "@/lib/utils";
import { RefreshCw, User, Bot } from "lucide-react";

/**
 * Calculates the winner of the Tic-Tac-Toe game.
 *
 * @param {Array<"X" | "O" | null>} squares - The current state of the board.
 * @returns {{winner: string, line: number[]} | null} An object containing the winner and the winning line, or null if there is no winner.
 */
function calculateWinner(squares: Array<"X" | "O" | null>) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
}

/**
 * Renders the main Tic-Tac-Toe game component.
 * This component manages the game state, including the board, the current player, and the game mode.
 *
 * @returns {JSX.Element} The rendered Tic-Tac-Toe game.
 */
export function TicTacToeGame() {
  const [board, setBoard] = useState<( "X" | "O" | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winnerInfo, setWinnerInfo] = useState<{ winner: string; line: number[] } | null>(null);
  const [gameMode, setGameMode] = useState<"player-vs-cpu" | "player-vs-player" | null>(null);

  const winner = winnerInfo ? winnerInfo.winner : null;
  const isDraw = !winner && board.every((square) => square !== null);

  const handleClick = (i: number) => {
    if (winner || board[i]) {
      return;
    }
    const newBoard = board.slice();
    newBoard[i] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinnerInfo(null);
    if(gameMode !== null) {
      setGameMode(null);
    }
  };
  
  useEffect(() => {
    const winnerResult = calculateWinner(board);
    if (winnerResult) {
      setWinnerInfo(winnerResult);
    } else if (board.every(sq => sq !== null)) {
      setWinnerInfo(null);
    }
  }, [board]);
  
  useEffect(() => {
    if (gameMode === "player-vs-cpu" && !isXNext && !winner && !isDraw) {
      const emptySquares = board.map((sq, i) => sq === null ? i : -1).filter(i => i !== -1);
      if (emptySquares.length > 0) {
        const randomIndex = Math.floor(Math.random() * emptySquares.length);
        const computerMove = emptySquares[randomIndex];
        setTimeout(() => handleClick(computerMove), 500);
      }
    }
  }, [board, isXNext, gameMode, winner, isDraw]);

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "It's a Draw!";
  } else {
    status = `Next player: ${isXNext ? "X" : "O"}`;
  }

  if (!gameMode) {
    return (
      <Card className="max-w-md mx-auto mt-10 shadow-2xl bg-card/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-primary">Choose Game Mode</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center space-y-4 p-6">
          <Button onClick={() => setGameMode("player-vs-player")} size="lg" className="w-full">
            <User className="mr-2 h-5 w-5" />
            Player vs Player
          </Button>
          <Button onClick={() => setGameMode("player-vs-cpu")} size="lg" className="w-full">
            <Bot className="mr-2 h-5 w-5" />
            Player vs CPU
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-md mx-auto mt-10 shadow-2xl bg-card/80 backdrop-blur-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-headline text-primary">Noughts and Crosses</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-6">
        <div
          className={cn(
            "text-2xl font-semibold font-headline transition-all duration-300",
            winner ? "text-primary scale-110" : "text-foreground",
            isDraw ? "text-accent" : ""
          )}
        >
          {status}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {board.map((value, i) => (
            <Square
              key={i}
              value={value}
              onSquareClick={() => handleClick(i)}
              isWinning={winnerInfo?.line.includes(i) ?? false}
            />
          ))}
        </div>
        <Button onClick={handleReset} variant="default" size="lg">
          <RefreshCw className="mr-2 h-5 w-5" />
          {winner || isDraw ? "New Game" : "Change Mode"}
        </Button>
      </CardContent>
    </Card>
  );
}
