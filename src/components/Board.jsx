import React from 'react';
import Square from './Square.jsx';
import { calculateWinner } from '../utils/gameLogic.js';

/**
 * A component that renders the 3x3 Tic-Tac-Toe board.
 * @param {object} props - The component's props.
 * @param {boolean} props.xIsNext - A boolean indicating if 'X' is the next player.
 * @param {Array<string|null>} props.squares - An array of 9 strings representing the board's state.
 * @param {function} props.onPlay - The function to call when a move is made.
 * @returns {JSX.Element} The game board.
 */
export default function Board({ xIsNext, squares, onPlay }) {
  /**
   * Handles a click on a square.
   * @param {number} i - The index of the clicked square.
   */
  function handleClick(i) {
    if (winner || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares, i);
  }

  // Determine the game's status message and winning line.
  const winInfo = calculateWinner(squares);
  const winner = winInfo ? winInfo.winner : null;
  const winLine = winInfo ? winInfo.line : null;

  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else if (squares.every(square => square !== null)) {
    status = 'Draw! Game Over';
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  // Render the board using loops.
  const boardRows = [];
  for (let row = 0; row < 3; row++) {
    const squares_row = [];
    for (let col = 0; col < 3; col++) {
      const squareIndex = row * 3 + col;
      squares_row.push(
        <Square
          key={squareIndex}
          value={squares[squareIndex]}
          onSquareClick={() => handleClick(squareIndex)}
          isWinning={winLine && winLine.includes(squareIndex)}
        />
      );
    }
    boardRows.push(
      <div key={row} className="board-row">
        {squares_row}
      </div>
    );
  }

  return (
    <>
      <div className="status">{status}</div>
      {boardRows}
    </>
  );
}
