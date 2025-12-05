import React from 'react';
import { useStore } from '../store/useStore';

export const StatusBar: React.FC = () => {
  const { mode, currentArticle, history } = useStore();

  const getModeLabel = () => {
    switch (mode) {
      case '1998': return 'Classic Mode';
      case 'enhanced': return 'Enhanced Mode';
      case 'kiroween': return '👻 Kiroween Mode';
    }
  };

  return (
    <div className="status-bar">
      <div className="status-section">
        {currentArticle ? `Article: ${currentArticle.title}` : 'Ready'}
      </div>
      <div className="status-section">
        {getModeLabel()}
      </div>
      <div className="status-section">
        Articles viewed: {history.length}
      </div>
      <div className="status-section">
        © 1998-2025 Encart-AI
      </div>
    </div>
  );
};
