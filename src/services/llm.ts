import { Article, EncyclopediaMode, ArticleEnhancement } from '../types';

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

const RETRO_SYSTEM_PROMPT = `You are a 1990s encyclopedia article writer for a CD-ROM encyclopedia like Encarta 1998. Write in a neutral, academic tone. Be concise, factual, and educational. Avoid modern slang or references post-1998. Use formal language without contractions.`;

const KIROWEEN_SYSTEM_PROMPT = `You are writing for a haunted encyclopedia from an alternate dimension. Include eerie undertones, mysterious references to "lost pages," unsettling footnotes, and subtle VHS-era horror aesthetics. Topics should feel slightly wrong, as if reality is glitching. Reference impossible dates, unknown researchers who disappeared, and classified information.`;

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

async function callOpenAI(messages: Array<{role: string, content: string}>): Promise<string> {
  if (!OPENAI_API_KEY || OPENAI_API_KEY === 'your_api_key_here') {
    throw new Error('OpenAI API key not configured');
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.7,
      max_tokens: 2000
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'OpenAI API error');
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function generateArticle(
  topic: string,
  mode: EncyclopediaMode
): Promise<Article> {
  const isKiroween = mode === 'kiroween';
  const systemPrompt = isKiroween ? KIROWEEN_SYSTEM_PROMPT : RETRO_SYSTEM_PROMPT;
  
  const articlePrompt = `Write an encyclopedia article about "${topic}".

Format your response EXACTLY as follows (include the headers):

CATEGORY: [One of: Science & Technology, History & Geography, Arts & Culture, Nature & Environment, Society & People]

ARTICLE:
[Write 3-5 paragraphs in neutral, academic 1990s encyclopedia style. ${isKiroween ? 'Include eerie undertones, [REDACTED] sections, and references to mysterious events.' : ''}]

ASCII_ART:
[Create a simple ASCII art diagram related to the topic, max 8 lines]

SEE_ALSO:
[List 4 related topics, one per line${isKiroween ? '. Include mysterious references like "The Vanishing" or "[ENTRY NOT FOUND]"' : ''}]`;

  try {
    const articleResponse = await callOpenAI([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: articlePrompt }
    ]);

    const article = parseArticleResponse(articleResponse, topic, isKiroween);

    if (mode === 'enhanced' || mode === 'kiroween') {
      article.enhancement = await generateEnhancement(topic, isKiroween);
    }

    return article;
  } catch (error) {
    console.error('LLM Error:', error);
    return generateFallbackArticle(topic, mode);
  }
}

function parseArticleResponse(response: string, topic: string, isKiroween: boolean): Article {
  const categoryMatch = response.match(/CATEGORY:\s*(.+)/i);
  const articleMatch = response.match(/ARTICLE:\s*([\s\S]*?)(?=ASCII_ART:|$)/i);
  const asciiMatch = response.match(/ASCII_ART:\s*([\s\S]*?)(?=SEE_ALSO:|$)/i);
  const seeAlsoMatch = response.match(/SEE_ALSO:\s*([\s\S]*?)$/i);

  const category = categoryMatch?.[1]?.trim() || 'Society & People';
  const content = articleMatch?.[1]?.trim() || response;
  const asciiArt = asciiMatch?.[1]?.trim() || generateDefaultAscii(topic);
  const seeAlsoRaw = seeAlsoMatch?.[1]?.trim() || '';
  const seeAlso = seeAlsoRaw.split('\n').map(s => s.replace(/^[-•*]\s*/, '').trim()).filter(Boolean).slice(0, 5);

  if (seeAlso.length === 0) {
    seeAlso.push(...generateDefaultSeeAlso(topic, isKiroween));
  }

  return {
    id: generateId(),
    title: topic.charAt(0).toUpperCase() + topic.slice(1),
    content,
    asciiArt,
    seeAlso,
    category,
    generatedAt: new Date(),
  };
}

async function generateEnhancement(topic: string, isKiroween: boolean): Promise<ArticleEnhancement> {
  const enhancementPrompt = isKiroween
    ? `Provide a "RECOVERED DATA" expansion for "${topic}" with:
1. DEEPER_EXPLANATION: 2 paragraphs about declassified information, impossible timestamps, pattern analysis
2. EXAMPLES: 3 mysterious incidents or events (e.g., "The Millbrook Incident (1987)")
3. TIMELINE: 5 entries mixing normal dates with "????" and "[REDACTED]" events
4. ANALOGIES: 2 unsettling comparisons`
    : `Provide a "2025 Expansion" for "${topic}" with:
1. DEEPER_EXPLANATION: 2 paragraphs about modern developments since 1998
2. EXAMPLES: 3 real-world modern applications
3. TIMELINE: 5 key historical dates from ancient times to 2020s
4. ANALOGIES: 2 relatable modern comparisons`;

  try {
    const response = await callOpenAI([
      { role: 'system', content: 'You provide educational expansions for encyclopedia articles. Be concise.' },
      { role: 'user', content: enhancementPrompt }
    ]);

    return parseEnhancementResponse(response, topic, isKiroween);
  } catch {
    return generateFallbackEnhancement(topic, isKiroween);
  }
}

function parseEnhancementResponse(response: string, topic: string, isKiroween: boolean): ArticleEnhancement {
  const deeperMatch = response.match(/DEEPER_EXPLANATION:\s*([\s\S]*?)(?=EXAMPLES:|$)/i);
  const examplesMatch = response.match(/EXAMPLES:\s*([\s\S]*?)(?=TIMELINE:|$)/i);
  const timelineMatch = response.match(/TIMELINE:\s*([\s\S]*?)(?=ANALOGIES:|$)/i);
  const analogiesMatch = response.match(/ANALOGIES:\s*([\s\S]*?)$/i);

  const deeperExplanation = deeperMatch?.[1]?.trim() || `Modern research has expanded our understanding of ${topic}.`;
  const examplesRaw = examplesMatch?.[1]?.trim() || '';
  const examples = examplesRaw.split('\n').map(s => s.replace(/^[-•*\d.]\s*/, '').trim()).filter(Boolean).slice(0, 5);
  
  const timelineRaw = timelineMatch?.[1]?.trim() || '';
  const timeline = timelineRaw.split('\n')
    .map(line => {
      const match = line.match(/^[-•*]?\s*(\d{4}s?|Ancient|\?\?\?\?|\[REDACTED\])[:\s-]+(.+)/i);
      if (match) return { year: match[1], event: match[2].trim() };
      return null;
    })
    .filter(Boolean) as Array<{year: string, event: string}>;

  const analogiesRaw = analogiesMatch?.[1]?.trim() || '';
  const analogies = analogiesRaw.split('\n').map(s => s.replace(/^[-•*\d.]\s*/, '').trim()).filter(Boolean).slice(0, 3);

  return {
    deeperExplanation: `[${isKiroween ? 'RECOVERED DATA' : '2025 EXPANSION'}]\n\n${deeperExplanation}`,
    examples: examples.length ? examples : ['Modern application example'],
    timeline: timeline.length ? timeline : undefined,
    analogies: analogies.length ? analogies : [`Understanding ${topic} through modern context`]
  };
}

function generateDefaultAscii(topic: string): string {
  return `
    ╔══════════════════╗
    ║   ${topic.substring(0, 14).padEnd(14)}   ║
    ║    ┌──────┐      ║
    ║    │ ◊◊◊◊ │      ║
    ║    └──────┘      ║
    ╚══════════════════╝`;
}

function generateDefaultSeeAlso(topic: string, isKiroween: boolean): string[] {
  if (isKiroween) {
    return ['The Vanishing', 'Threshold Events', '[ENTRY NOT FOUND]', 'Temporal Anomalies'];
  }
  return [`${topic} - History`, `${topic} - Applications`, `${topic} - Research`, 'Related Concepts'];
}

function generateFallbackArticle(topic: string, mode: EncyclopediaMode): Article {
  const isKiroween = mode === 'kiroween';
  const title = topic.charAt(0).toUpperCase() + topic.slice(1);
  
  return {
    id: generateId(),
    title,
    content: isKiroween
      ? `${title} is a subject shrouded in mystery. Records indicate early research began in [REDACTED], though certain documents suggest earlier, impossible dates.\n\nDr. Helena Voss conducted extensive studies before her unexplained disappearance. Her notes reference phenomena that contemporary science cannot explain.\n\nModern understanding remains incomplete. The 1987 Millbrook Experiment produced results that were subsequently classified.`
      : `${title} represents a significant area of study. The systematic investigation began during the Renaissance period when natural philosophers applied empirical methods.\n\nThe fundamental principles were established through careful observation and experimentation. Key figures contributed groundwork for contemporary understanding.\n\nModern research continues to expand knowledge in this field. Applications range from theoretical frameworks to practical implementations.`,
    asciiArt: generateDefaultAscii(topic),
    seeAlso: generateDefaultSeeAlso(topic, isKiroween),
    category: 'Society & People',
    generatedAt: new Date(),
    enhancement: (mode === 'enhanced' || mode === 'kiroween') ? generateFallbackEnhancement(topic, isKiroween) : undefined
  };
}

function generateFallbackEnhancement(topic: string, isKiroween: boolean): ArticleEnhancement {
  if (isKiroween) {
    return {
      deeperExplanation: `[RECOVERED DATA]\n\nRecent declassification efforts revealed additional information about ${topic}. Certain files remain inaccessible, with timestamps indicating modification at dates that haven't occurred yet.`,
      examples: ['The Millbrook Incident (1987)', 'Station 7 Recordings', 'The Recursive Dream Study'],
      timeline: [
        { year: '1847', event: 'First documented occurrence' },
        { year: '1923', event: 'The Blackwood Incident' },
        { year: '????', event: 'Projected convergence' }
      ],
      analogies: ['Like a radio tuned between stations', 'Similar to memories of events that never happened']
    };
  }
  return {
    deeperExplanation: `[2025 EXPANSION]\n\nContemporary research has significantly advanced understanding of ${topic}. Modern computational methods have revealed new insights unavailable to earlier researchers.`,
    examples: ['Modern industry applications', 'Educational implementations', 'Recent research breakthroughs'],
    timeline: [
      { year: 'Ancient', event: 'Early observations' },
      { year: '1900s', event: 'Modern framework established' },
      { year: '2020s', event: 'AI and computational advances' }
    ],
    analogies: [`Think of ${topic} like a complex interconnected system`, 'Similar to how networks process information']
  };
}

export async function generateSearchSuggestions(query: string): Promise<string[]> {
  return [query, `${query} (History)`, `${query} (Science)`, `${query} - Overview`];
}
