import { TicTacToeGame } from "@/components/game/tic-tac-toe";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen p-4">
      <TicTacToeGame />
    </main>
  );
}
