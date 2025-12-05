/**
 * MCP Server for Encart-AI
 * Provides tools for:
 * - Generating dynamic search index
 * - Building topic graph JSON
 * - Exporting articles as retro-printable TXT
 */

const tools = {
  generate_search_index: {
    description: "Generate a dynamic search index from viewed articles",
    parameters: {
      type: "object",
      properties: {
        articles: {
          type: "array",
          description: "Array of article objects to index"
        }
      }
    },
    handler: async (params) => {
      const { articles } = params;
      const index = {};
      
      articles.forEach(article => {
        const words = article.content.toLowerCase().split(/\s+/);
        words.forEach(word => {
          if (word.length > 3) {
            if (!index[word]) index[word] = [];
            if (!index[word].includes(article.title)) {
              index[word].push(article.title);
            }
          }
        });
      });
      
      return { index, totalTerms: Object.keys(index).length };
    }
  },

  build_topic_graph: {
    description: "Build a topic relationship graph from cross-references",
    parameters: {
      type: "object",
      properties: {
        articles: {
          type: "array",
          description: "Array of article objects with seeAlso references"
        }
      }
    },
    handler: async (params) => {
      const { articles } = params;
      const nodes = [];
      const edges = [];
      
      articles.forEach(article => {
        nodes.push({
          id: article.id,
          label: article.title,
          category: article.category
        });
        
        article.seeAlso.forEach(ref => {
          edges.push({
            source: article.title,
            target: ref,
            type: "see_also"
          });
        });
      });
      
      return { nodes, edges };
    }
  },

  export_article: {
    description: "Export an article as retro-printable TXT format",
    parameters: {
      type: "object",
      properties: {
        article: {
          type: "object",
          description: "Article object to export"
        }
      }
    },
    handler: async (params) => {
      const { article } = params;
      const width = 72;
      const border = "=".repeat(width);
      
      let output = `
${border}
  ENCART-AI ENCYCLOPEDIA
  ${article.title.toUpperCase()}
${border}

Category: ${article.category}
Generated: ${new Date(article.generatedAt).toLocaleDateString()}

${"-".repeat(width)}

${article.content}

${article.asciiArt || ""}

${"-".repeat(width)}
SEE ALSO:
${article.seeAlso.map(ref => `  * ${ref}`).join("\n")}

${border}
  (C) 1998-2025 Encart-AI Corporation
${border}
`;
      
      return { txt: output, filename: `${article.title.toLowerCase().replace(/\s+/g, "_")}.txt` };
    }
  }
};

// Simple MCP server implementation
console.log("Encart-AI MCP Server ready");
console.log("Available tools:", Object.keys(tools).join(", "));
