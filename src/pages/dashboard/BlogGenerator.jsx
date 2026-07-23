import { useState } from 'react';
import { PenTool, Copy, CheckCircle2, Sparkles, LayoutTemplate, Calendar, Clock } from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { generateAIResponse } from '../../services/aiService';
import { saveBlogPost } from '../../services/dbService';

const BlogGenerator = () => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('Thought Leadership');
  const [format, setFormat] = useState('LinkedIn Update');
  const [generating, setGenerating] = useState(false);
  const [generatedBlog, setGeneratedBlog] = useState(null);
  const [previewImage, setPreviewImage] = useState('');
  const [copied, setCopied] = useState(false);
  const { activeModel } = useAI();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic) return;
    setGenerating(true);
    setGeneratedBlog(null);
    
    const aiPrompt = `You are an elite Developer Advocate and Technical Writer. 
Write a highly engaging piece of content about the following topic/release notes:
"${topic}"

Format: ${format}
Tone: ${tone}

Return ONLY a raw JSON object with EXACTLY these keys:
{
  "title": "A catchy, bold title",
  "excerpt": "A 2-3 sentence summary or hook",
  "category": "A 1-2 word category (e.g. 'Automation', 'AI', 'Security')",
  "readTime": "X min read",
  "tags": ["Tag1", "Tag2", "Tag3"],
  "content": "The full formatted content (use markdown headers, bullet points, and emojis if appropriate)"
}`;

    try {
      // Pass isJson=true to the AI service
      const contentData = await generateAIResponse(aiPrompt, activeModel, true);
      
      // Select a random image for the preview
      const techImages = [
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
        'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb',
        'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5',
        'https://images.unsplash.com/photo-1518770660439-4636190af475',
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d'
      ];
      const randomImg = techImages[Math.floor(Math.random() * techImages.length)];
      setPreviewImage(randomImg);
      
      setGeneratedBlog(contentData);
      saveBlogPost(contentData); // Save to JSON Database
    } catch (error) {
      console.error(error);
      alert("Error generating content: " + error.message);
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!generatedBlog) return;
    navigator.clipboard.writeText(generatedBlog.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Tech Blog Studio</h1>
        <p>Turn raw engineering achievements and release notes into viral, shareable content instantly.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <h3>Content Brief</h3>
          <form onSubmit={handleGenerate}>
            
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', marginTop: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Platform / Format</label>
                <select 
                  className="form-control" 
                  value={format} 
                  onChange={(e) => setFormat(e.target.value)}
                  style={{ width: '100%' }}
                >
                  <option value="LinkedIn Update">LinkedIn Post</option>
                  <option value="Medium Blog Post">Full Tech Blog (Medium)</option>
                  <option value="Twitter Thread">Twitter/X Thread</option>
                  <option value="Internal Slack Announcement">Slack Announcement</option>
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Tone of Voice</label>
                <select 
                  className="form-control" 
                  value={tone} 
                  onChange={(e) => setTone(e.target.value)}
                  style={{ width: '100%' }}
                >
                  <option value="Thought Leadership">Thought Leadership (Visionary)</option>
                  <option value="Deep Dive Technical">Deep Tech (Geeky & Detailed)</option>
                  <option value="Casual and Fun">Casual & Fun (Lots of Emojis)</option>
                  <option value="Professional Corporate">Professional Corporate</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Topic or Release Notes</label>
              <textarea 
                className="form-control" 
                rows="8" 
                placeholder="e.g. We just migrated our test suite from Selenium to Playwright. Test execution time went from 45 mins to 8 mins. Flakiness dropped by 90%."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              ></textarea>
            </div>

            <button type="submit" className="btn-primary" disabled={generating || !topic} style={{ width: '100%', justifyContent: 'center' }}>
              <Sparkles size={18} />
              {generating ? 'Drafting Content...' : 'Generate Content'}
            </button>
          </form>
        </div>

        <div className="card" style={{ marginBottom: 0, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ backgroundColor: '#f8fafc', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569' }}>
              <PenTool size={18} />
              <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>Generated Draft</span>
            </div>
            <button 
              onClick={handleCopy}
              disabled={!generatedBlog}
              style={{ 
                background: 'none', border: 'none', color: copied ? '#10b981' : '#f97316', 
                cursor: generatedBlog ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: '0.5rem',
                fontSize: '0.75rem', fontWeight: 600, opacity: generatedBlog ? 1 : 0.5
              }}
            >
              {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
              {copied ? 'Copied Content!' : 'Copy to Share'}
            </button>
          </div>
          
          <div style={{ backgroundColor: '#f1f5f9', flex: 1, padding: '2rem', overflowY: 'auto' }}>
            {generatedBlog ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Rich Preview Card */}
                <div style={{ 
                  backgroundColor: '#fff', borderRadius: '1rem', border: '1px solid #e2e8f0', 
                  overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', maxWidth: '500px', margin: '0 auto' 
                }}>
                  {/* Card Image */}
                  <div style={{ 
                    height: '200px', width: '100%', 
                    position: 'relative'
                  }}>
                    <img 
                      src={`${previewImage}?auto=format&fit=crop&q=80&w=800`} 
                      alt="Blog Cover" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                    <div style={{ 
                      position: 'absolute', top: '1rem', left: '1rem', 
                      backgroundColor: 'rgba(255,255,255,0.9)', padding: '0.25rem 0.75rem', 
                      borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 600, color: '#0f172a'
                    }}>
                      {generatedBlog.category || 'Mindflix QA'}
                    </div>
                  </div>
                  
                  <div style={{ padding: '1.5rem' }}>
                    {/* Meta Data */}
                    <div style={{ display: 'flex', gap: '1rem', color: '#64748b', fontSize: '0.75rem', fontWeight: 500, marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Calendar size={14} />
                        {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Clock size={14} />
                        {generatedBlog.readTime}
                      </div>
                    </div>

                    {/* Title */}
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.75rem', lineHeight: '1.3' }}>
                      {generatedBlog.title}
                    </h2>

                    {/* Excerpt */}
                    <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                      {generatedBlog.excerpt}
                    </p>

                    {/* Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {generatedBlog.tags?.map((tag, i) => (
                        <span key={i} style={{ 
                          backgroundColor: '#e0f2fe', color: '#0284c7', 
                          padding: '0.25rem 0.75rem', borderRadius: '1rem', 
                          fontSize: '0.75rem', fontWeight: 600 
                        }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Raw Markdown Content */}
                <div>
                  <h3 style={{ fontSize: '1rem', color: '#64748b', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Full Content</h3>
                  <div style={{ color: '#334155', fontSize: '0.95rem', lineHeight: '1.7', whiteSpace: 'pre-wrap', fontFamily: 'system-ui, sans-serif' }}>
                    {generatedBlog.content}
                  </div>
                </div>

              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8' }}>
                <LayoutTemplate size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p style={{ textAlign: 'center', maxWidth: '300px' }}>Fill out the brief on the left to write your next viral post.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogGenerator;
