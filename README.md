# Noughts and Crosses

This is a simple Tic-Tac-Toe game built with Next.js and Firebase. The game allows two players to play against each other or one player to play against the CPU.

## Getting Started

To get started with the development server, follow these steps:

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open the application**:
   Open [http://localhost:3000](http://localhost:3000) in your browser to see the running application.

## Project Structure

- **`src/app`**: Contains the main application pages, including the entry point (`page.tsx`) and global styles (`globals.css`).
- **`src/components`**: Includes all the React components used in the application, organized into subdirectories (`game`, `icons`, `ui`).
- **`src/lib`**: Contains utility functions, such as the `cn` function for merging Tailwind CSS classes.

## How to Play

1. **Choose a game mode**:
   - **Player vs Player**: Two players can play against each other on the same device.
   - **Player vs CPU**: A single player can play against the computer.

2. **Take turns**:
   - Players take turns clicking on the empty squares to place their mark ("X" or "O").
   - The first player to get three of their marks in a row (horizontally, vertically, or diagonally) wins the game.

3. **Reset the game**:
   - Click the **"New Game"** button to start a new game at any time.

## Contributing

Contributions are welcome! If you have any ideas, suggestions, or bug reports, please open an issue or submit a pull request.
