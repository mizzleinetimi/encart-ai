import React from 'react';
import { useStore } from './store/useStore';
import { SplashScreen } from './components/SplashScreen';
import { TitleBar } from './components/TitleBar';
import { MenuBar } from './components/MenuBar';
import { Toolbar } from './components/Toolbar';
import { Sidebar } from './components/Sidebar';
import { ArticlePanel } from './components/ArticlePanel';
import { StatusBar } from './components/StatusBar';
import './styles/global.css';
import './styles/components.css';
import './styles/layout.css';
import './styles/kiroween.css';

const App: React.FC = () => {
  const { showSplash, mode } = useStore();

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div className={`main-window ${mode === 'kiroween' ? 'kiroween-mode' : ''}`}>
      <TitleBar />
      <MenuBar />
      <Toolbar />
      <div className="content-area">
        <Sidebar />
        <ArticlePanel />
      </div>
      <StatusBar />
    </div>
  );
};

export default App;
