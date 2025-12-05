import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { generateArticle } from '../services/llm';

type SidebarTab = 'contents' | 'index' | 'search';

function getSuggestedTopics(category: string): string[] {
  const suggestions: Record<string, string[]> = {
    'Science & Technology': ['Quantum Physics', 'Computer Science', 'DNA', 'Electricity'],
    'History & Geography': ['Ancient Rome', 'World War II', 'Egypt', 'Renaissance'],
    'Arts & Culture': ['Leonardo da Vinci', 'Jazz Music', 'Shakespeare', 'Impressionism'],
    'Nature & Environment': ['Volcanoes', 'Rainforests', 'Ocean Currents', 'Photosynthesis'],
    'Society & People': ['Democracy', 'Economics', 'Philosophy', 'Psychology']
  };
  return suggestions[category] || [];
}

export const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SidebarTab>('contents');
  const { 
    categories, 
    azIndex, 
    sidebarExpanded, 
    toggleSidebarNode,
    mode,
    setCurrentArticle,
    setLoading,
    addToHistory,
    addToAzIndex
  } = useStore();

  const handleTopicClick = async (topic: string) => {
    setLoading(true, `Loading "${topic}"...`);
    try {
      const article = await generateArticle(topic, mode);
      setCurrentArticle(article);
      addToHistory(topic);
      addToAzIndex(topic.charAt(0), topic);
    } catch (error) {
      console.error('Failed to load topic:', error);
    } finally {
      setLoading(false);
    }
  };

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <div className="sidebar">
      <div className="sidebar-tabs">
        <button 
          className={`sidebar-tab ${activeTab === 'contents' ? 'active' : ''}`}
          onClick={() => setActiveTab('contents')}
        >
          Contents
        </button>
        <button 
          className={`sidebar-tab ${activeTab === 'index' ? 'active' : ''}`}
          onClick={() => setActiveTab('index')}
        >
          A-Z
        </button>
        <button 
          className={`sidebar-tab ${activeTab === 'search' ? 'active' : ''}`}
          onClick={() => setActiveTab('search')}
        >
          Find
        </button>
      </div>
      
      <div className="sidebar-content">
        {activeTab === 'contents' && (
          <div className="tree-view">
            {categories.map((category) => (
              <div key={category.name} className="tree-node">
                <div 
                  className="tree-node-header"
                  onClick={() => toggleSidebarNode(category.name)}
                >
                  <span className="tree-icon">
                    {sidebarExpanded[category.name] ? '📂' : '📁'}
                  </span>
                  <span className="tree-label">{category.name}</span>
                </div>
                {sidebarExpanded[category.name] && (
                  <div className="tree-children">
                    {category.articles.length > 0 ? (
                      category.articles.map((article) => (
                        <div 
                          key={article} 
                          className="tree-node-header"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTopicClick(article);
                          }}
                        >
                          <span className="tree-icon">📄</span>
                          <span className="tree-label">{article}</span>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="tree-node-header" style={{ opacity: 0.6, fontStyle: 'italic' }}>
                          <span className="tree-icon">💡</span>
                          <span className="tree-label">Try searching:</span>
                        </div>
                        {getSuggestedTopics(category.name).map((topic) => (
                          <div 
                            key={topic}
                            className="tree-node-header"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleTopicClick(topic);
                            }}
                            style={{ paddingLeft: 24 }}
                          >
                            <span className="tree-icon">→</span>
                            <span className="tree-label">{topic}</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        
        {activeTab === 'index' && (
          <div className="az-index">
            {alphabet.map((letter) => (
              <div 
                key={letter}
                className={`az-letter ${azIndex[letter]?.length ? 'has-entries' : ''}`}
                onClick={() => {
                  if (azIndex[letter]?.length) {
                    handleTopicClick(azIndex[letter][0]);
                  }
                }}
                title={azIndex[letter]?.join(', ') || 'No entries'}
              >
                {letter}
              </div>
            ))}
          </div>
        )}
        
        {activeTab === 'search' && (
          <div style={{ padding: 8, fontSize: 11 }}>
            <p>Use the search bar above to find articles.</p>
            <p style={{ marginTop: 8, color: '#666' }}>
              All content is generated dynamically by AI.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
