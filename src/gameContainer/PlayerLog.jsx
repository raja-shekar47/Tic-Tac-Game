import React from "react";

const PlayerLog = ({turns}) => {
  return (
    <div>
      {turns.map((turn) => (
        <li key={`${turn.square.row} ${turn.square.col}`}>
              {turn.player} selected {turn.square.row}, {turn.square.col}
        </li>
      ))}
    </div>
  );
};

export default PlayerLog;
