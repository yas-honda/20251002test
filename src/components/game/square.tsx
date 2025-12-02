"use client";

import { IconO } from "@/components/icons/icon-o";
import { IconX } from "@/components/icons/icon-x";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SquareProps = {
  value: "X" | "O" | null;
  onSquareClick: () => void;
  isWinning: boolean;
};

/**
 * Renders a single square in the Tic-Tac-Toe board.
 *
 * @param {object} props - The component props.
 * @param {"X" | "O" | null} props.value - The value of the square ("X", "O", or null).
 * @param {() => void} props.onSquareClick - The function to call when the square is clicked.
 * @param {boolean} props.isWinning - Whether this square is part of a winning line.
 * @returns {JSX.Element} The rendered square component.
 */
export function Square({ value, onSquareClick, isWinning }: SquareProps) {
  return (
    <Button
      variant="outline"
      onClick={onSquareClick}
      className={cn(
        "h-24 w-24 md:h-32 md:w-32 rounded-lg border-2 flex items-center justify-center p-0 transition-all duration-300",
        isWinning ? "bg-primary/20" : "bg-card hover:bg-secondary",
        value ? "cursor-not-allowed" : "cursor-pointer"
      )}
      disabled={!!value}
      aria-label={`Square ${value ? `with value ${value}` : 'empty'}`}
    >
      {value && (
        <div className="animate-in fade-in zoom-in-50 duration-500">
          {value === "X" ? (
            <IconX className="h-12 w-12 md:h-16 md:w-16 text-primary" />
          ) : (
            <IconO className="h-12 w-12 md:h-16 md:w-16 text-accent" />
          )}
        </div>
      )}
    </Button>
  );
}
