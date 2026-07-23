import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  FileText, 
  ListChecks,
  Bug, 
  Activity, 
  Network, 
  Code2, 
  Database,
  MessageSquare,
  AlertTriangle,
  PieChart,
  Cpu,
  Lock,
  ToggleLeft,
  ToggleRight,
  PenTool
} from 'lucide-react';
import PremiumOverlay from './PremiumOverlay';
import { useAI } from '../context/AIContext';

const Sidebar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [showUpgradeModal, setShowUpgradeModal] = useState(null);
  const { activeModel, setActiveModel } = useAI();

  const menuItems = [
    { id: 'requirement-analyzer', path: '/requirement-analyzer', icon: <FileText size={20} />, label: 'Requirement Analyzer' },
    { id: 'test-case-generator', path: '/test-case-generator', icon: <ListChecks size={20} />, label: 'Test Case Generator' },
    { id: 'bug-intelligence', path: '/bug-intelligence', icon: <Bug size={20} />, label: 'Bug Intelligence' },
    { id: 'release-readiness', path: '/release-readiness', icon: <Activity size={20} />, label: 'Release Readiness' },
    { id: 'api-studio', path: '/api-studio', icon: <Network size={20} />, label: 'API Testing Studio' },
    { id: 'automation-studio', path: '/automation-studio', icon: <Code2 size={20} />, label: 'Automation Studio' },
    { id: 'test-data', path: '/test-data', icon: <Database size={20} />, label: 'Test Data Generator' },
    { id: 'copilot-chat', path: '/copilot-chat', icon: <MessageSquare size={20} />, label: 'QA Copilot Chat' },
    { id: 'blog-studio', path: '/blog-studio', icon: <PenTool size={20} />, label: 'Tech Blog Studio' },
    { id: 'risk-analyzer', path: '/risk-analyzer', icon: <AlertTriangle size={20} />, label: 'Risk Analyzer' },
    { id: 'reporting-hub', path: '/reporting-hub', icon: <PieChart size={20} />, label: 'Reporting Hub' },
  ];

  const handleNavClick = (e, item) => {
    const isLocked = !user?.features.includes(item.id);
    if (isLocked) {
      e.preventDefault();
      setShowUpgradeModal(item.label);
    }
  };

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-header">
          <Cpu className="brand-icon" size={28} />
          <h2>Mindflix <span className="text-gradient">QA</span></h2>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const isLocked = !user?.features.includes(item.id);
            
            return (
              <NavLink 
                key={item.id} 
                to={item.path} 
                onClick={(e) => handleNavClick(e, item)}
                className={({ isActive }) => `nav-item ${isActive && !isLocked ? 'active' : ''} ${isLocked ? 'locked' : ''}`}
                style={isLocked ? { opacity: 0.6 } : {}}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {isLocked && <Lock size={16} color="#94a3b8" />}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">


          <div className="user-profile" style={{ justifyContent: 'space-between', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div className="avatar">{user?.name.charAt(0)}</div>
              <div className="user-info">
                <p className="user-name">{user?.name}</p>
                <p className="user-role">{user?.role}</p>
              </div>
            </div>
            <button onClick={onLogout} style={{ background: 'none', border: 'none', color: '#f97316', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>Log Out</button>
          </div>
        </div>
      </aside>

      {showUpgradeModal && (
        <PremiumOverlay 
          featureName={showUpgradeModal} 
          onClose={() => setShowUpgradeModal(null)} 
        />
      )}
    </>
  );
};

export default Sidebar;
