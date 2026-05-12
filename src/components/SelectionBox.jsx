import React from "react";

export default function SelectionBox({ label, image, active, onClick }) {
  return (
    <div
      className={`box selection-box ${active ? "active" : ""}`}
      onClick={onClick}
    >
      {image ? <img src={image} alt={label} /> : ""}
    </div>
  );
}
