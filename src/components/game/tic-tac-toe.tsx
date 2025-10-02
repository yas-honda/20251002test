"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Square } from "./square";
import { cn } from "@/lib/utils";
import { RefreshCw } from "lucide-react";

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

export function TicTacToeGame() {
  const [board, setBoard] = useState<( "X" | "O" | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winnerInfo, setWinnerInfo] = useState<{ winner: string; line: number[] } | null>(null);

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
  };
  
  useEffect(() => {
    const winnerResult = calculateWinner(board);
    if (winnerResult) {
      setWinnerInfo(winnerResult);
    } else if (board.every(sq => sq !== null)) {
      setWinnerInfo(null); // Not a winner, but check for draw
    }
  }, [board]);


  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "It's a Draw!";
  } else {
    status = `Next player: ${isXNext ? "X" : "O"}`;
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
          {winner || isDraw ? "New Game" : "Reset Board"}
        </Button>
      </CardContent>
    </Card>
  );
}
