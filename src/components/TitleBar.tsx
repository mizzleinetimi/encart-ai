import React from 'react';

export const TitleBar: React.FC = () => {
  return (
    <div className="title-bar">
      <div className="title-bar-text">
        <span>📚</span>
        <span>Encart-AI Encyclopedia 1998</span>
      </div>
      <div className="title-bar-buttons">
        <button className="title-btn">_</button>
        <button className="title-btn">□</button>
        <button className="title-btn">×</button>
      </div>
    </div>
  );
};
