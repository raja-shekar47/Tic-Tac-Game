
const GameBoard = ({ handleSquareSelect, board }) => {
  return (
    <div className="grid grid-cols-3 gap-2 w-64 p-4 bg-gray-100 rounded-lg">
      {board.map((row, rowIndex) =>
        row.map((playerSymbol, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            className="flex items-center justify-center bg-white h-20 w-20 border text-xl font-bold rounded-md shadow-sm"
          >
            <li key={colIndex}>
              <button
                className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-sm "
                onClick={() => handleSquareSelect(rowIndex, colIndex)}
                disabled={playerSymbol !== null}
              >
                {playerSymbol}
              </button>
            </li>
          </div>
        ))
      )}
    </div>
  );
};

export default GameBoard;
