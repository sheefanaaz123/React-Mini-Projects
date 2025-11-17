import { useState } from 'react';

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  // Returns 'X', 'O' or null
  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // columns
      [0, 4, 8],
      [2, 4, 6], // diagonals
    ];
    for (let [a, b, c] of lines) {
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  const handleClick = (index) => {
    // Guard: ignore click if cell filled or game finished
    if (board[index] || winner) return;

    // Work on a copy (immutability) and update
    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  // Status shown to the player
  let status;
  if (winner) status = `🎉 Winner: ${winner}`;
  else if (isDraw) status = "It's a draw!";
  else status = `Turn: ${isXNext ? 'X' : 'O'}`;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontFamily: 'sans-serif',
      }}
    >
      <h1>Tic-Tac-Toe</h1>
      <h2>{status}</h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '100px 100px 100px',
          gap: '8px',
        }}
      >
        {board.map((value, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            style={{
              width: '100px',
              height: '100px',
              fontSize: '28px',
              fontWeight: 'bold',
              cursor: 'pointer',
              background: '#f0f0f0',
              border: '2px solid #333',
            }}
          >
            {value}
          </button>
        ))}
      </div>

      <button
        onClick={handleReset}
        style={{
          marginTop: '16px',
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
        }}
      >
        Reset Game
      </button>
    </div>
  );
}
