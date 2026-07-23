import { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { generateAIResponse } from '../../services/aiService';

const CopilotChat = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hello! I am MindFlix QA Copilot. I'm an expert in test automation, bug debugging, and QA strategies. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const { activeModel } = useAI();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    // Provide context to the AI about its persona
    const systemPrompt = `You are MindFlix QA Copilot, an elite software testing and QA automation expert. 
Answer the following user query intelligently, concisely, and with a focus on best practices in QA.
User Query: "${userMessage}"`;

    try {
      const response = await generateAIResponse(systemPrompt, activeModel, false);
      setMessages(prev => [...prev, { role: 'ai', content: response }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', content: `Error: Could not fetch response. ${error.message}` }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="dashboard-page" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="page-header" style={{ flexShrink: 0 }}>
        <h1>QA Copilot Chat</h1>
        <p>Your elite AI assistant for debugging tests, writing strategies, and solving QA challenges.</p>
      </div>

      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', marginBottom: 0, padding: 0, overflow: 'hidden' }}>
        
        {/* Chat History Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: '#f8fafc' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '1rem', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
              
              <div style={{ 
                width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                backgroundColor: msg.role === 'user' ? '#f97316' : '#8b5cf6', color: '#fff' 
              }}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '75%', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', marginBottom: '0.25rem', padding: '0 0.25rem' }}>
                  {msg.role === 'user' ? 'You' : 'Mindflix Copilot'}
                </span>
                <div style={{
                  padding: '1rem', borderRadius: '1rem',
                  backgroundColor: msg.role === 'user' ? '#fff' : '#e2e8f0',
                  border: msg.role === 'user' ? '1px solid #e2e8f0' : 'none',
                  color: '#334155', fontSize: '0.95rem', lineHeight: '1.5',
                  boxShadow: msg.role === 'user' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none'
                }}>
                  <span style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</span>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div style={{ display: 'flex', gap: '1rem', flexDirection: 'row' }}>
              <div style={{ 
                width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                backgroundColor: '#8b5cf6', color: '#fff' 
              }}>
                <Bot size={20} />
              </div>
              <div style={{
                padding: '1rem', borderRadius: '1rem', backgroundColor: '#e2e8f0', color: '#64748b', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem'
              }}>
                <Sparkles size={16} className="spin-animation" />
                Copilot is thinking...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div style={{ padding: '1.5rem', backgroundColor: '#fff', borderTop: '1px solid #e2e8f0' }}>
          <form onSubmit={handleSend} style={{ display: 'flex', gap: '1rem' }}>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Ask Copilot a testing question..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{ flex: 1 }}
              disabled={isTyping}
            />
            <button type="submit" className="btn-primary" disabled={!input.trim() || isTyping}>
              <Send size={18} />
              Send
            </button>
          </form>
        </div>
        
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .spin-animation {
          animation: spin 2s linear infinite;
        }
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}} />
    </div>
  );
};

export default CopilotChat;
