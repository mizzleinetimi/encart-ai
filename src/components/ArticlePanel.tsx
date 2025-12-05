import React from 'react';
import { useStore } from '../store/useStore';
import { generateArticle } from '../services/llm';

export const ArticlePanel: React.FC = () => {
  const { 
    currentArticle, 
    mode, 
    isLoading, 
    loadingMessage,
    setCurrentArticle,
    setLoading,
    addToHistory,
    addToAzIndex
  } = useStore();

  const handleSeeAlsoClick = async (topic: string) => {
    // Clean up the topic string
    const cleanTopic = topic.replace(/\[.*?\]/g, '').trim();
    if (!cleanTopic || cleanTopic === 'ENTRY NOT FOUND') return;
    
    setLoading(true, `Loading "${cleanTopic}"...`);
    try {
      const article = await generateArticle(cleanTopic, mode);
      setCurrentArticle(article);
      addToHistory(cleanTopic);
      addToAzIndex(cleanTopic.charAt(0), cleanTopic);
    } catch (error) {
      console.error('Failed to load article:', error);
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="article-panel">
        <div className="article-content" style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'center',
          height: '100%'
        }}>
          <div style={{ fontSize: 24, marginBottom: 16 }}>⏳</div>
          <div style={{ fontFamily: 'Courier New', fontSize: 12 }}>
            {loadingMessage}
          </div>
          <div style={{ 
            marginTop: 16, 
            width: 200, 
            height: 16, 
            background: '#000',
            border: '2px inset #808080'
          }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(90deg, #0000ff, #00ffff)',
              animation: 'loadProgress 2s ease-in-out infinite'
            }} />
          </div>
        </div>
      </div>
    );
  }

  if (!currentArticle) {
    return (
      <div className="article-panel">
        <div className="welcome-screen">
          <div className="welcome-logo">📚 ENCART-AI</div>
          <div className="welcome-subtitle">
            Interactive Multimedia Encyclopedia
          </div>
          <div style={{ 
            background: '#f0f0f0', 
            padding: 20, 
            border: '2px inset #808080',
            maxWidth: 400
          }}>
            <p style={{ marginBottom: 12, fontSize: 13 }}>
              Welcome to Encart-AI, your gateway to infinite knowledge.
            </p>
            <p style={{ fontSize: 12, color: '#666' }}>
              Type any topic in the search bar above to generate a comprehensive 
              encyclopedia article powered by modern AI technology.
            </p>
          </div>
          <div className="welcome-hint" style={{ marginTop: 24 }}>
            Try searching for: "Volcanoes", "Ancient Rome", "Quantum Physics"
          </div>
        </div>
      </div>
    );
  }

  const isKiroween = mode === 'kiroween';

  return (
    <div className="article-panel">
      <div className="article-content">
        <h1 className="article-title">{currentArticle.title}</h1>
        <div className="article-category">
          Category: {currentArticle.category}
        </div>
        
        {currentArticle.asciiArt && (
          <pre className="article-ascii">{currentArticle.asciiArt}</pre>
        )}
        
        <div className="article-body">
          {currentArticle.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
          
          {isKiroween && (
            <div className="haunted-footnote">
              † This entry was last modified at 3:33 AM by [USER UNKNOWN]
            </div>
          )}
        </div>
        
        <div className="article-see-also">
          <h4>See Also:</h4>
          {currentArticle.seeAlso.map((ref, idx) => (
            <span
              key={idx}
              className={`article-see-also-link ${isKiroween ? 'eerie-ref' : ''}`}
              onClick={() => handleSeeAlsoClick(ref)}
            >
              → {ref}
            </span>
          ))}
        </div>
        
        {currentArticle.enhancement && (mode === 'enhanced' || mode === 'kiroween') && (
          <div className="enhancement-panel">
            <div className="enhancement-header">
              <span className="enhancement-badge">
                {isKiroween ? '⚠ RECOVERED DATA' : '2025 EXPANSION'}
              </span>
              <span className="enhancement-title">Modern Augmentation</span>
            </div>
            
            <div className="enhancement-content">
              {currentArticle.enhancement.deeperExplanation.split('\n\n').map((p, idx) => (
                <p key={idx} style={{ marginBottom: 8 }}>{p}</p>
              ))}
              
              {currentArticle.enhancement.timeline && (
                <div className="enhancement-section">
                  <h5>Timeline:</h5>
                  {currentArticle.enhancement.timeline.map((entry, idx) => (
                    <div key={idx} className="timeline-entry">
                      <span className="timeline-year">{entry.year}</span>
                      <span>{entry.event}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {currentArticle.enhancement.examples.length > 0 && (
                <div className="enhancement-section">
                  <h5>Examples:</h5>
                  <ul style={{ marginLeft: 20 }}>
                    {currentArticle.enhancement.examples.map((ex, idx) => (
                      <li key={idx} style={{ marginBottom: 4 }}>{ex}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              {currentArticle.enhancement.analogies.length > 0 && (
                <div className="enhancement-section">
                  <h5>Understanding Through Analogy:</h5>
                  {currentArticle.enhancement.analogies.map((analogy, idx) => (
                    <p key={idx} style={{ fontStyle: 'italic', marginBottom: 4 }}>
                      "{analogy}"
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        
        {isKiroween && (
          <div className="lost-page">
            <p style={{ color: '#ff0066', fontSize: 12 }}>
              [The following section appears to have been deliberately removed. 
              Fragments suggest references to coordinates that do not exist on any known map.]
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
