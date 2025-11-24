import React, { useState, useEffect } from 'react';

// Prompt Data
const promptsData = [
  {
    id: 1,
    title: "Creative Story Writer",
    category: "creative",
    model: "ChatGPT",
    prompt: "You are a master storyteller. Write a captivating short story about [topic] with vivid descriptions, compelling characters, and an unexpected twist ending. Use sensory details to immerse the reader.",
    tags: ["writing", "creative", "storytelling"]
  },
  {
    id: 2,
    title: "Code Reviewer Pro",
    category: "coding",
    model: "Claude",
    prompt: "Act as a senior software engineer. Review this code for: 1) Bugs and potential errors 2) Performance optimizations 3) Security vulnerabilities 4) Code readability 5) Best practices. Provide specific suggestions with examples.",
    tags: ["code", "review", "development"]
  },
  {
    id: 3,
    title: "Business Email Composer",
    category: "business",
    model: "ChatGPT",
    prompt: "Write a professional business email about [subject]. The tone should be [formal/friendly/persuasive]. Include a clear subject line, greeting, main message with key points, call to action, and professional closing.",
    tags: ["email", "business", "communication"]
  },
  {
    id: 4,
    title: "Data Analysis Expert",
    category: "coding",
    model: "Claude",
    prompt: "Analyze this dataset and provide: 1) Key statistical insights 2) Trends and patterns 3) Anomalies or outliers 4) Actionable recommendations 5) Visualization suggestions. Present findings in a clear, executive-summary format.",
    tags: ["data", "analysis", "statistics"]
  },
  {
    id: 5,
    title: "Marketing Copy Generator",
    category: "business",
    model: "ChatGPT",
    prompt: "Create compelling marketing copy for [product/service]. Include: attention-grabbing headline, emotional hook, key benefits (not features), social proof elements, and a strong call-to-action. Target audience: [describe audience].",
    tags: ["marketing", "copywriting", "ads"]
  },
  {
    id: 6,
    title: "Learning Tutor",
    category: "education",
    model: "Claude",
    prompt: "Explain [concept] as if teaching a [beginner/intermediate/advanced] student. Use analogies, real-world examples, and break complex ideas into digestible parts. Include practice questions to test understanding.",
    tags: ["education", "learning", "teaching"]
  },
  {
    id: 7,
    title: "Debug Detective",
    category: "coding",
    model: "Claude",
    prompt: "Help me debug this error: [error message]. 1) Explain what the error means 2) Identify possible causes 3) Provide step-by-step debugging approach 4) Show the corrected code with explanation 5) Suggest how to prevent this in future.",
    tags: ["debugging", "code", "troubleshooting"]
  },
  {
    id: 8,
    title: "Research Summarizer",
    category: "education",
    model: "ChatGPT",
    prompt: "Summarize this research paper/article: 1) Main thesis and objectives 2) Methodology used 3) Key findings and results 4) Limitations mentioned 5) Implications and conclusions. Keep it concise but comprehensive.",
    tags: ["research", "summary", "academic"]
  },
  {
    id: 9,
    title: "Product Description Writer",
    category: "business",
    model: "ChatGPT",
    prompt: "Write an engaging product description for [product]. Include: compelling headline, sensory-rich description, key features as benefits, target use cases, and urgency element. Optimize for both conversion and SEO.",
    tags: ["ecommerce", "product", "sales"]
  },
  {
    id: 10,
    title: "Poem Generator",
    category: "creative",
    model: "Claude",
    prompt: "Write a [style: haiku/sonnet/free verse/limerick] poem about [topic]. Incorporate: vivid imagery, emotional depth, rhythm and flow, metaphors or symbolism. The poem should evoke [emotion] in the reader.",
    tags: ["poetry", "creative", "art"]
  },
  {
    id: 11,
    title: "API Documentation Writer",
    category: "coding",
    model: "Claude",
    prompt: "Create comprehensive API documentation for this endpoint. Include: endpoint URL, HTTP method, request parameters, request body schema, response format, error codes, authentication requirements, and usage examples in multiple languages.",
    tags: ["api", "documentation", "technical"]
  },
  {
    id: 12,
    title: "Interview Prep Coach",
    category: "business",
    model: "ChatGPT",
    prompt: "Act as an interview coach for a [job title] position at [company type]. 1) Generate 10 likely interview questions 2) Provide STAR-format answer frameworks 3) Suggest questions to ask the interviewer 4) Give tips for this specific role.",
    tags: ["interview", "career", "coaching"]
  }
];

const categories = [
  { id: "all", name: "All Prompts", icon: "✦" },
  { id: "coding", name: "Coding", icon: "⟨/⟩" },
  { id: "creative", name: "Creative", icon: "◈" },
  { id: "business", name: "Business", icon: "◆" },
  { id: "education", name: "Education", icon: "◇" }
];

// Toast Component
const Toast = ({ message, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 2500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <div className={`toast ${isVisible ? 'toast-visible' : ''}`}>
      <span className="toast-icon">✓</span>
      {message}
    </div>
  );
};

// Prompt Card Component
const PromptCard = ({ prompt, onCopy, index }) => {
  return (
    <div 
      className="prompt-card"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="card-header">
        <span className="card-model">{prompt.model}</span>
        <span className="card-category">{prompt.category}</span>
      </div>
      
      <h3 className="card-title">{prompt.title}</h3>
      
      <p className="card-prompt">{prompt.prompt}</p>
      
      <div className="card-tags">
        {prompt.tags.map((tag, i) => (
          <span key={i} className="tag">#{tag}</span>
        ))}
      </div>
      
      <button 
        className="copy-btn"
        onClick={() => onCopy(prompt.prompt, prompt.title)}
      >
        <span className="copy-icon">⧉</span>
        Copy Prompt
      </button>
    </div>
  );
};

// Main App Component
export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [toast, setToast] = useState({ visible: false, message: '' });
  const [filteredPrompts, setFilteredPrompts] = useState(promptsData);

  useEffect(() => {
    let results = promptsData;
    
    if (activeCategory !== 'all') {
      results = results.filter(p => p.category === activeCategory);
    }
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(p => 
        p.title.toLowerCase().includes(query) ||
        p.prompt.toLowerCase().includes(query) ||
        p.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    setFilteredPrompts(results);
  }, [searchQuery, activeCategory]);

  const handleCopy = async (text, title) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast({ visible: true, message: `"${title}" copied!` });
    } catch (err) {
      setToast({ visible: true, message: 'Failed to copy' });
    }
  };

  return (
    <div className="app">
      {/* Background Effects */}
      <div className="bg-grid"></div>
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>
      
      {/* Header */}
      <header className="header">
        <div className="logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">AI Prompt Gallery</span>
        </div>
        <p className="header-subtitle">Curated prompts for creative minds</p>
      </header>

      {/* Search Bar */}
      <div className="search-container">
        <div className="search-box">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search prompts, tags, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              className="search-clear"
              onClick={() => setSearchQuery('')}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category Filters */}
      <div className="filters">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span className="filter-icon">{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div className="results-info">
        <span className="results-count">{filteredPrompts.length}</span> prompts found
      </div>

      {/* Prompts Grid */}
      <div className="prompts-grid">
        {filteredPrompts.map((prompt, index) => (
          <PromptCard 
            key={prompt.id} 
            prompt={prompt} 
            onCopy={handleCopy}
            index={index}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredPrompts.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">◇</span>
          <p>No prompts found</p>
          <span className="empty-hint">Try a different search or category</span>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>Built with ◈ by <a href="https://github.com/poune-mehdipour" target="_blank" rel="noopener noreferrer">Poune Mehdipour</a></p>
      </footer>

      {/* Toast Notification */}
      <Toast 
        message={toast.message}
        isVisible={toast.visible}
        onClose={() => setToast({ ...toast, visible: false })}
      />
    </div>
  );
}
