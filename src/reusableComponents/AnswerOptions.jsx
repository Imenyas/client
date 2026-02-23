import React from "react";
import "./answerOptions.css";

export default function AnswerOptions({ options, onPick, onClose }) {
  return (
    <div className="ao-backdrop">
      <div className="ao-card">
        <div className="ao-header">
          <h3>Pick the correct image</h3>
          <button className="ao-close" onClick={onClose}>✕</button>
        </div>

        <div className="ao-grid">
          {options.map((opt) => (
            <button
              key={opt.id}
              className="ao-tile"
              onClick={() => onPick(opt.id)}
            >
              <img className="ao-img" src={opt.imageSrc} alt="option" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}