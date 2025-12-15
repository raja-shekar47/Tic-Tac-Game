import React from "react";

const GameOver = ({ winner, draw, onRestart }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      {/* Modal */}
      <div className="bg-white rounded-2xl shadow-xl p-8 w-[90%] max-w-sm text-center animate-scaleIn">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">🎉 Game Over</h2>

        {winner && (
          <p className="text-lg mb-6">
            Winner is{" "}
            <span className="font-semibold text-blue-600 uppercase">
              {winner}
            </span>
          </p>
              )}
              
        {draw && <p className="text-lg mb-6 text-gray-600">It’s a Draw 🤝</p>}

        <button
          onClick={onRestart}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium
                     hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-md"
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOver;
