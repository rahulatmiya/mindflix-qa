import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, Calendar, Clock, Cpu } from 'lucide-react';
import { getBlogPosts } from '../services/dbService';
import './BlogArticle.css';

const TECH_IMAGES = [
  'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb',
  'https://images.unsplash.com/photo-1518770660439-4636190af475',
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5',
  'https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0',
  'https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2',
  'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb',
  'https://images.unsplash.com/photo-1607799279861-4dddf8d79d67'
];

function BlogArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
    
    // Fetch blog post
    const posts = getBlogPosts();
    const foundPost = posts.find(p => p.id === id);
    setBlog(foundPost);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="blog-reader-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="blog-reader-404">
        <h2>Article Not Found</h2>
        <p>The article you are looking for does not exist or has been removed.</p>
        <button className="btn-primary" onClick={() => navigate('/')}>
          Return Home
        </button>
      </div>
    );
  }

  // Calculate read time
  const readTime = blog.readTime || Math.ceil((blog.content?.length || 0) / 1000) + ' min read';
  
  // Deterministic image
  const numMatch = blog.id?.toString().match(/\d+/);
  const imgIndex = numMatch ? parseInt(numMatch[0]) % TECH_IMAGES.length : (blog.id?.length || 0) % TECH_IMAGES.length;
  const imgUrl = `${TECH_IMAGES[imgIndex]}?auto=format&fit=crop&q=80&w=1200`;

  return (
    <div className="blog-reader-page">
      <header className="blog-reader-nav">
        <div className="nav-container">
          <div className="landing-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            <Cpu size={24} color="#f97316" />
            <h2>Mindflix <span className="text-gradient">QA</span></h2>
          </div>
          <button className="btn-outline back-btn" onClick={() => navigate('/')}>
            <ArrowLeft size={16} /> Back to Home
          </button>
        </div>
      </header>

      <main className="blog-reader-main">
        <article className="blog-article">
          <div className="article-header">
            <div className="article-category">{blog.category || 'Engineering'}</div>
            <h1 className="article-title">{blog.title}</h1>
            <p className="article-excerpt">{blog.excerpt}</p>
            
            <div className="article-meta">
              <div className="meta-author">
                <div className="author-avatar">MQ</div>
                <div className="author-info">
                  <strong>Mindflix QA AI</strong>
                  <span>Editorial Team</span>
                </div>
              </div>
              <div className="meta-stats">
                <span className="meta-item"><Calendar size={14} /> {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                <span className="meta-item"><Clock size={14} /> {readTime}</span>
              </div>
            </div>
          </div>

          <div className="article-cover">
            <img src={imgUrl} alt="Article Cover" />
          </div>

          <div className="article-content">
            {blog.content ? (
              <ReactMarkdown>{blog.content}</ReactMarkdown>
            ) : (
              <p>This article does not have full content available yet. Below is the excerpt:</p>
            )}
            {!blog.content && (
              <blockquote style={{marginTop: '2rem'}}>
                {blog.excerpt}
              </blockquote>
            )}
          </div>
          
          <div className="article-footer">
            <div className="article-tags">
              {blog.tags?.map((tag, i) => (
                <span key={i} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        </article>
      </main>
      
      <footer className="blog-reader-footer">
        <p>&copy; {new Date().getFullYear()} Mindflix QA. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default BlogArticle;
