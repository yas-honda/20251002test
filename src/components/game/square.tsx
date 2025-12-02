"use client";

import { IconO } from "@/components/icons/icon-o";
import { IconX } from "@/components/icons/icon-x";
import React from 'react';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SquareProps = {
  value: "X" | "O" | null;
  onSquareClick: () => void;
  isWinning: boolean;
};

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
