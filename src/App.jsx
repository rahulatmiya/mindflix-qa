import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import RequirementAnalyzer from './pages/dashboard/RequirementAnalyzer';
import TestCaseGenerator from './pages/dashboard/TestCaseGenerator';
import AutomationStudio from './pages/dashboard/AutomationStudio';
import BugReporter from './pages/dashboard/BugReporter';
import ReleaseReadiness from './pages/dashboard/ReleaseReadiness';
import CopilotChat from './pages/dashboard/CopilotChat';
import BlogGenerator from './pages/dashboard/BlogGenerator';
import ComingSoon from './pages/dashboard/ComingSoon';
import LandingPage from './pages/LandingPage';
import BlogArticle from './pages/BlogArticle';
import HomePage from './pages/dashboard/HomePage';
import PremiumOverlay from './components/PremiumOverlay';
import Documentation from './pages/public/Documentation';
import ReleaseNotes from './pages/public/ReleaseNotes';
import Status from './pages/public/Status';
import Support from './pages/public/Support';
import FeaturePage from './pages/public/FeaturePage';
import LegalPage from './pages/public/LegalPage';
import { AIProvider } from './context/AIContext';
import './Dashboard.css';

const ProtectedRoute = ({ user, featureId, children }) => {
  if (!user) return <Navigate to="/login" replace />;
  
  if (!user.features.includes(featureId)) {
    return (
      <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
        <PremiumOverlay featureName="This" onClose={() => window.history.back()} />
      </div>
    );
  }
  
  return children;
};

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <AIProvider>
      <Router>
        <Routes>
        <Route path="/" element={user ? <Navigate to="/home" replace /> : <LandingPage />} />
        <Route path="/docs" element={<Documentation />} />
        <Route path="/release-notes" element={<ReleaseNotes />} />
        <Route path="/status" element={<Status />} />
        <Route path="/support" element={<Support />} />
        <Route path="/features/:id" element={<FeaturePage />} />
        <Route path="/legal/:documentType" element={<LegalPage />} />
        <Route path="/blog/:id" element={<BlogArticle />} />
        <Route 
          path="/login" 
          element={user ? <Navigate to="/home" replace /> : <Login onLogin={setUser} />} 
        />
        
        <Route path="/*" element={
          user ? (
            <div className="dashboard-layout">
              <Sidebar user={user} onLogout={handleLogout} />
              <main className="dashboard-content">
                <Routes>
                  <Route path="/" element={<Navigate to="/home" replace />} />
                  <Route path="/home" element={<HomePage user={user} />} />
                  
                  <Route path="/requirement-analyzer" element={
                    <ProtectedRoute user={user} featureId="requirement-analyzer">
                      <RequirementAnalyzer />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/test-case-generator" element={
                    <ProtectedRoute user={user} featureId="test-case-generator">
                      <TestCaseGenerator />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/bug-intelligence" element={
                    <ProtectedRoute user={user} featureId="bug-intelligence">
                      <BugReporter />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/release-readiness" element={
                    <ProtectedRoute user={user} featureId="release-readiness">
                      <ReleaseReadiness />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/api-studio" element={
                    <ProtectedRoute user={user} featureId="api-studio">
                      <ComingSoon title="API Testing Studio" />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/automation-studio" element={
                    <ProtectedRoute user={user} featureId="automation-studio">
                      <AutomationStudio />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/test-data" element={
                    <ProtectedRoute user={user} featureId="test-data">
                      <ComingSoon title="Test Data Generator" />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/copilot-chat" element={
                    <ProtectedRoute user={user} featureId="copilot-chat">
                      <CopilotChat />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/blog-studio" element={
                    <ProtectedRoute user={user} featureId="blog-studio">
                      <BlogGenerator />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/risk-analyzer" element={
                    <ProtectedRoute user={user} featureId="risk-analyzer">
                      <ComingSoon title="Risk Analyzer" />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/reporting-hub" element={
                    <ProtectedRoute user={user} featureId="reporting-hub">
                      <ComingSoon title="Reporting Hub" />
                    </ProtectedRoute>
                  } />
                </Routes>
              </main>
            </div>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
      </Routes>
      </Router>
    </AIProvider>
  );
}

export default App;
