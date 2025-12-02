import { TicTacToeGame } from "@/components/game/tic-tac-toe";

/**
 * The main entry point of the application.
 * This component renders the `TicTacToeGame` component in the center of the screen.
 *
 * @returns {JSX.Element} The rendered Home page.
 */
export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen p-4">
      <TicTacToeGame />
    </main>
  );
}
