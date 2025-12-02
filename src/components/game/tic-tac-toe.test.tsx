import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { TicTacToeGame } from './tic-tac-toe';

describe('TicTacToeGame', () => {
  it('should not reset the game mode when a game is over', () => {
    render(<TicTacToeGame />);

    // Select "Player vs Player" mode
    fireEvent.click(screen.getByText('Player vs Player'));

    // Simulate a game
    fireEvent.click(screen.getAllByRole('button')[0]); // X
    fireEvent.click(screen.getAllByRole('button')[3]); // O
    fireEvent.click(screen.getAllByRole('button')[1]); // X
    fireEvent.click(screen.getAllByRole('button')[4]); // O
    fireEvent.click(screen.getAllByRole('button')[2]); // X wins

    // Click "New Game"
    fireEvent.click(screen.getByText('New Game'));

    // The game board should be visible, not the game mode selection
    expect(screen.getByText('Next player: X')).toBeInTheDocument();
  });
});
