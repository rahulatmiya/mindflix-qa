import { useNavigate } from 'react-router-dom';
import { 
  FileText, ListChecks, Bug, Activity, Network, Code2, 
  Database, MessageSquare, AlertTriangle, PieChart, PenTool, ArrowRight 
} from 'lucide-react';

const HomePage = ({ user }) => {
  const navigate = useNavigate();

  // Mapping feature IDs to their respective details
  const allModules = [
    { id: 'requirement-analyzer', path: '/requirement-analyzer', icon: <FileText size={24} color="#3b82f6" />, title: 'Requirement Analyzer', description: 'AI-driven PRD analysis to uncover testing gaps.' },
    { id: 'test-case-generator', path: '/test-case-generator', icon: <ListChecks size={24} color="#10b981" />, title: 'Test Case Generator', description: 'Automatically draft comprehensive test scenarios.' },
    { id: 'bug-intelligence', path: '/bug-intelligence', icon: <Bug size={24} color="#ef4444" />, title: 'Bug Intelligence', description: 'Vision AI that transforms screenshots into Jira tickets.' },
    { id: 'release-readiness', path: '/release-readiness', icon: <Activity size={24} color="#f59e0b" />, title: 'Release Readiness', description: 'Calculate go/no-go risk scores for deployments.' },
    { id: 'api-studio', path: '/api-studio', icon: <Network size={24} color="#6366f1" />, title: 'API Testing Studio', description: 'Design and validate complex API test workflows.' },
    { id: 'automation-studio', path: '/automation-studio', icon: <Code2 size={24} color="#8b5cf6" />, title: 'Automation Studio', description: 'Generate Playwright & Cypress scripts instantly.' },
    { id: 'test-data', path: '/test-data', icon: <Database size={24} color="#ec4899" />, title: 'Test Data Generator', description: 'Synthesize GDPR-compliant test data sets.' },
    { id: 'copilot-chat', path: '/copilot-chat', icon: <MessageSquare size={24} color="#06b6d4" />, title: 'QA Copilot Chat', description: 'Elite AI assistant for debugging and QA strategy.' },
    { id: 'blog-studio', path: '/blog-studio', icon: <PenTool size={24} color="#f97316" />, title: 'Tech Blog Studio', description: 'Draft viral engineering posts and release notes.' },
    { id: 'risk-analyzer', path: '/risk-analyzer', icon: <AlertTriangle size={24} color="#eab308" />, title: 'Risk Analyzer', description: 'Identify code churn and fragile test paths.' },
    { id: 'reporting-hub', path: '/reporting-hub', icon: <PieChart size={24} color="#14b8a6" />, title: 'Reporting Hub', description: 'Executive-level QA metrics and charting.' },
  ];

  const accessibleModules = allModules.filter(mod => user?.features.includes(mod.id));
  const lockedModules = allModules.filter(mod => !user?.features.includes(mod.id));

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back, {user?.name}. Explore the testing modules available in your {user?.role}.</p>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b', marginBottom: '1.5rem' }}>Your Modules</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {accessibleModules.map(mod => (
            <div 
              key={mod.id} 
              className="card" 
              style={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', marginBottom: 0, display: 'flex', flexDirection: 'column' }}
              onClick={() => navigate(mod.path)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ padding: '0.75rem', backgroundColor: '#f1f5f9', borderRadius: '0.75rem' }}>
                  {mod.icon}
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>{mod.title}</h3>
              </div>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.5', flex: 1 }}>{mod.description}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f97316', fontSize: '0.875rem', fontWeight: 600, marginTop: '1.5rem' }}>
                Launch Module <ArrowRight size={16} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {lockedModules.length > 0 && (
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#94a3b8', marginBottom: '1.5rem' }}>Locked Modules (Requires Upgrade)</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', opacity: 0.6 }}>
            {lockedModules.map(mod => (
              <div key={mod.id} className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ padding: '0.75rem', backgroundColor: '#f1f5f9', borderRadius: '0.75rem', filter: 'grayscale(100%)' }}>
                    {mod.icon}
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#64748b' }}>{mod.title}</h3>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.5' }}>{mod.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
