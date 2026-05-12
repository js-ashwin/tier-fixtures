import React from "react";

export default function MatchupStage({ left, right, onSelect, active }) {
  return (
    <div className="matchup-stage">
      <div
        className={`candidate ${active ? "active" : ""}`}
        onClick={() => onSelect(left)}
      >
        <img src={left} alt="left option" />
      </div>

      <div
        className={`candidate ${active ? "active" : ""}`}
        onClick={() => onSelect(right)}
      >
        <img src={right} alt="right option" />
      </div>
    </div>
  );
}
