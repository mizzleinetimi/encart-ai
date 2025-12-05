import { Article } from '../types';

/**
 * Export article as retro-printable TXT format
 */
export function exportArticleAsTxt(article: Article): string {
  const width = 72;
  const border = '='.repeat(width);
  const divider = '-'.repeat(width);
  
  const wrapText = (text: string, maxWidth: number): string => {
    const words = text.split(' ');
    const lines: string[] = [];
    let currentLine = '';
    
    words.forEach(word => {
      if ((currentLine + ' ' + word).trim().length <= maxWidth) {
        currentLine = (currentLine + ' ' + word).trim();
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    });
    if (currentLine) lines.push(currentLine);
    
    return lines.join('\n');
  };

  return `
${border}
  ENCART-AI ENCYCLOPEDIA
  ${article.title.toUpperCase()}
${border}

Category: ${article.category}
Generated: ${article.generatedAt.toLocaleDateString()}

${divider}

${wrapText(article.content, width)}

${article.asciiArt || ''}

${divider}
SEE ALSO:
${article.seeAlso.map(ref => `  * ${ref}`).join('\n')}

${border}
  (C) 1998-2025 Encart-AI Corporation
${border}
`.trim();
}

/**
 * Generate search index from articles
 */
export function generateSearchIndex(articles: Article[]): Record<string, string[]> {
  const index: Record<string, string[]> = {};
  
  articles.forEach(article => {
    const words = article.content.toLowerCase().split(/\s+/);
    words.forEach(word => {
      const cleanWord = word.replace(/[^a-z]/g, '');
      if (cleanWord.length > 3) {
        if (!index[cleanWord]) index[cleanWord] = [];
        if (!index[cleanWord].includes(article.title)) {
          index[cleanWord].push(article.title);
        }
      }
    });
  });
  
  return index;
}

/**
 * Build topic relationship graph
 */
export function buildTopicGraph(articles: Article[]): {
  nodes: Array<{ id: string; label: string; category: string }>;
  edges: Array<{ source: string; target: string }>;
} {
  const nodes = articles.map(a => ({
    id: a.id,
    label: a.title,
    category: a.category
  }));
  
  const edges: Array<{ source: string; target: string }> = [];
  articles.forEach(article => {
    article.seeAlso.forEach(ref => {
      edges.push({
        source: article.title,
        target: ref
      });
    });
  });
  
  return { nodes, edges };
}
