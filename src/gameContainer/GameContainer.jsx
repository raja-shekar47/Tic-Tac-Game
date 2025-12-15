import React, { useState } from "react";
import PlayerPanel from "./PlayerPanel";
import GameBoard from "./GameBoard";
import PlayerLog from "./PlayerLog";
import { WINNING_COMBINATIONS } from "./WINNING-COMBINATION.JSX";
import GameOver from "./GameOver";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const GameContainer = () => {
  const [playerName1, SetPlayerName1] = useState("Player 1");
  const [playerName2, SetPlayerName2] = useState("Player 2");

  const [gameTurn, setGameTurn] = useState([]);

  let gameBoard = [...initialGameBoard.map(innerArray => [...innerArray])];
  for (const turn of gameTurn) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }

  let winner;
  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].col];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].col];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].col];

    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = firstSquareSymbol;
      }
  }

  const draw = gameTurn.length === 9 && !winner;

  const deriveCurrentPlayer = (gameTurn) => {
    const currentPlayer =
      gameTurn.length === 0 ? "x" : gameTurn[0].player === "x" ? "o" : "x";
    return currentPlayer;
  };

  const activePlayer = deriveCurrentPlayer(gameTurn);

  const handleSquareSelect = (rowIndex, colIndex) => {
    setGameTurn((prevTurn) => {
      const currentPlayer = deriveCurrentPlayer(prevTurn);

      const updatedTurn = [
        {
          square: { row: rowIndex, col: colIndex },
          player: currentPlayer,
        },
        ...prevTurn,
      ];

      return updatedTurn;
    });
  };
   
  const onRestart = () => {
    setGameTurn([])
  }

  return (
    <div>
      <div className="flex items-center gap-5">
        <PlayerPanel
          name={playerName1}
          setName={SetPlayerName1}
          isActive={activePlayer === "x"}
        />
        <PlayerPanel
          name={playerName2}
          setName={SetPlayerName2}
          isActive={activePlayer === "o"}
        />
      </div>
      {(winner || draw) && (
        <GameOver winner={winner} draw={draw} onRestart={onRestart} />
      )}
      <GameBoard handleSquareSelect={handleSquareSelect} board={gameBoard} />
      <PlayerLog turns={gameTurn} />
    </div>
  );
};

export default GameContainer;
