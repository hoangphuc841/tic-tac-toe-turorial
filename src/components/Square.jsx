import React from 'react';
/**
 * A component that renders a single square in the Tic-Tac-Toe board.
 * @param {object} props - The component's props.
 * @param {string} props.value - The value to display in the square ('X', 'O', or null).
 * @param {function} props.onSquareClick - The function to call when the square is clicked.
 * @param {boolean} props.isWinning - Whether the square is part of the winning combination.
 * @returns {JSX.Element} A button element representing a square.
 */
export default function Square({ value, onSquareClick, isWinning }) {
  return (
    <button 
      className={`square ${isWinning ? 'winning' : ''}`} 
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}
