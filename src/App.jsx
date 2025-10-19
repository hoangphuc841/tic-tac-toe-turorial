import React from 'react';
import { useState } from 'react';
import Board from './components/Board.jsx';
import './index.css';

/**
 * The main Game component that manages the game's state, history, and move list.
 */
export default function Game() {
  // History now stores objects with squares array and move location.
  const [history, setHistory] = useState([
    {
      squares: Array(9).fill(null),
      location: null,
    },
  ]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true); // State for sorting
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove].squares;

  /**
   * Handles a play by updating history with the new board state and move location.
   * @param {Array<string|null>} nextSquares The next board state.
   * @param {number} i The index of the square that was clicked.
   */
  function handlePlay(nextSquares, i) {
    const row = Math.floor(i / 3) + 1;
    const col = (i % 3) + 1;
    const nextHistory = [
      ...history.slice(0, currentMove + 1),
      { squares: nextSquares, location: { row, col } },
    ];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  /**
   * Jumps to a specific move in the game's history.
   */
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }
  
  /**
   * Toggles the sort order of the move history.
   */
  function handleSortToggle() {
    setIsAscending(!isAscending);
  }

  // Map over history to create the list of moves.
  let moves = history.map((step, move) => {
    const locationText = step.location ? `(${step.location.row}, ${step.location.col})` : '';
    let description;

    // For the current move, display text instead of a button.
    if (move === currentMove) {
      description = `You are at move #${move} ${locationText}`;
      return (
        <li key={move}>
          <span>{description}</span>
        </li>
      );
    }

    description = move > 0
      ? `Go to move #${move} ${locationText}`
      : 'Go to game start';

    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  // Reverse the moves array if sorting is descending.
  if (!isAscending) {
    moves.reverse();
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <button onClick={handleSortToggle}>
          Sort by: {isAscending ? 'Ascending' : 'Descending'}
        </button>
        <ol>{moves}</ol>
      </div>
    </div>
  );
}