import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { generateArticle } from '../services/llm';
import { EncyclopediaMode } from '../types';

export const Toolbar: React.FC = () => {
  const { 
    mode, 
    setMode, 
    setCurrentArticle, 
    setLoading, 
    addToHistory,
    addToAzIndex,
    history,
    historyIndex,
    goBack,
    goForward,
    currentArticle
  } = useStore();
  
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = async () => {
    if (!searchValue.trim()) return;
    
    setLoading(true, `Searching for "${searchValue}"...`);
    
    try {
      const article = await generateArticle(searchValue, mode);
      setCurrentArticle(article);
      addToHistory(searchValue);
      addToAzIndex(searchValue.charAt(0), searchValue);
    } catch (error) {
      console.error('Failed to generate article:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleModeChange = (newMode: EncyclopediaMode) => {
    setMode(newMode);
  };

  const handleHome = () => {
    setCurrentArticle(null);
    setSearchValue('');
  };

  const handlePrint = () => {
    if (currentArticle) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
          <head>
            <title>${currentArticle.title} - Encart-AI Encyclopedia</title>
            <style>
              body { font-family: 'Times New Roman', serif; max-width: 600px; margin: 40px auto; }
              h1 { color: #000080; border-bottom: 2px solid #000080; }
              pre { font-family: 'Courier New', monospace; background: #f0f0f0; padding: 10px; }
              .category { font-style: italic; color: #666; }
              .see-also { margin-top: 20px; border-top: 1px solid #ccc; padding-top: 10px; }
            </style>
          </head>
          <body>
            <h1>${currentArticle.title}</h1>
            <p class="category">Category: ${currentArticle.category}</p>
            <pre>${currentArticle.asciiArt || ''}</pre>
            ${currentArticle.content.split('\n\n').map(p => `<p>${p}</p>`).join('')}
            <div class="see-also">
              <strong>See Also:</strong>
              <ul>${currentArticle.seeAlso.map(ref => `<li>${ref}</li>`).join('')}</ul>
            </div>
            <hr>
            <p style="font-size: 10px; color: #888;">Printed from Encart-AI Encyclopedia © 1998-2025</p>
          </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  const handleCopy = async () => {
    if (currentArticle) {
      const text = `${currentArticle.title}\n${'='.repeat(currentArticle.title.length)}\n\nCategory: ${currentArticle.category}\n\n${currentArticle.content}\n\nSee Also:\n${currentArticle.seeAlso.map(ref => `- ${ref}`).join('\n')}`;
      try {
        await navigator.clipboard.writeText(text);
        alert('Article copied to clipboard!');
      } catch {
        console.error('Failed to copy');
      }
    }
  };

  const handleBack = async () => {
    if (historyIndex > 0) {
      const prevTopic = history[historyIndex - 1];
      goBack();
      setLoading(true, `Loading "${prevTopic}"...`);
      try {
        const article = await generateArticle(prevTopic, mode);
        setCurrentArticle(article);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleForward = async () => {
    if (historyIndex < history.length - 1) {
      const nextTopic = history[historyIndex + 1];
      goForward();
      setLoading(true, `Loading "${nextTopic}"...`);
      try {
        const article = await generateArticle(nextTopic, mode);
        setCurrentArticle(article);
      } finally {
        setLoading(false);
      }
    }
  };

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  return (
    <div className="toolbar">
      <button 
        className="toolbar-btn" 
        title="Back"
        disabled={!canGoBack}
        onClick={handleBack}
      >
        ◀
      </button>
      <button 
        className="toolbar-btn" 
        title="Forward"
        disabled={!canGoForward}
        onClick={handleForward}
      >
        ▶
      </button>
      <button 
        className="toolbar-btn" 
        title="Home"
        onClick={handleHome}
      >
        🏠
      </button>
      <div className="toolbar-separator" />
      <button 
        className="toolbar-btn" 
        title="Print"
        onClick={handlePrint}
        disabled={!currentArticle}
      >
        🖨
      </button>
      <button 
        className="toolbar-btn" 
        title="Copy"
        onClick={handleCopy}
        disabled={!currentArticle}
      >
        📋
      </button>
      <div className="toolbar-separator" />
      
      <input
        type="text"
        className="toolbar-search"
        placeholder="Search encyclopedia..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button 
        className="toolbar-btn toolbar-search-btn bevel-button"
        onClick={handleSearch}
      >
        🔍
      </button>
      
      <div className="mode-selector">
        <button 
          className={`mode-btn ${mode === '1998' ? 'active' : ''}`}
          onClick={() => handleModeChange('1998')}
          title="Classic 1998 Mode"
        >
          1998
        </button>
        <button 
          className={`mode-btn ${mode === 'enhanced' ? 'active' : ''}`}
          onClick={() => handleModeChange('enhanced')}
          title="Enhanced Mode with 2025 Expansions"
        >
          2025+
        </button>
        <button 
          className={`mode-btn kiroween ${mode === 'kiroween' ? 'active' : ''}`}
          onClick={() => handleModeChange('kiroween')}
          title="Spooky Kiroween Mode"
        >
          👻
        </button>
      </div>
    </div>
  );
};
