import React, { useEffect } from 'react';
import { useStore } from '../store/useStore';
import '../styles/components.css';

const loadingMessages = [
  'Loading Knowledge Base...',
  'Initializing Encyclopedia Modules...',
  'Mounting CD-ROM Drive D:...',
  'Loading Multimedia Assets...',
  'Preparing Article Database...',
  'Ready.',
];

export const SplashScreen: React.FC = () => {
  const { hideSplash, mode } = useStore();
  const [messageIndex, setMessageIndex] = React.useState(0);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => {
        if (prev < loadingMessages.length - 1) return prev + 1;
        return prev;
      });
    }, 500);

    const hideTimeout = setTimeout(() => {
      hideSplash();
    }, 3500);

    return () => {
      clearInterval(messageInterval);
      clearTimeout(hideTimeout);
    };
  }, [hideSplash]);

  const isKiroween = mode === 'kiroween';

  return (
    <div className={`splash-screen ${isKiroween ? 'kiroween-splash' : ''}`}>
      <div className="splash-logo">
        {isKiroween ? '👁 ENCART-AI 👁' : '📚 ENCART-AI'}
      </div>
      <div className="splash-subtitle">
        {isKiroween 
          ? 'Interactive Multimedia Encyclopedia [RECOVERED VERSION]'
          : 'Interactive Multimedia Encyclopedia 1998 Edition'
        }
      </div>
      <div className="splash-loading">
        {isKiroween && messageIndex === loadingMessages.length - 1
          ? 'Something is watching...'
          : loadingMessages[messageIndex]
        }
      </div>
      <div className="splash-progress">
        <div className="splash-progress-bar" />
      </div>
      <div style={{ marginTop: 40, color: '#808080', fontSize: 10 }}>
        © 1998-2025 Encart-AI Corporation. All Rights Reserved.
      </div>
    </div>
  );
};
