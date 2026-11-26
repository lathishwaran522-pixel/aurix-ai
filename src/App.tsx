import React, { useState, useEffect } from 'react';
import { SakuraCanvas } from './components/animations/SakuraCanvas';
import { MoonlitLandscape } from './components/animations/MoonlitLandscape';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { Sidebar } from './components/layout/Sidebar';
import { TopNavbar } from './components/layout/TopNavbar';
import { RightIntelligencePanel } from './components/layout/RightIntelligencePanel';
import { ChatInterface } from './components/assistant/ChatInterface';
import { VoiceAssistantModal } from './components/voice/VoiceAssistantModal';

// Workspaces
import { StudentWorkspace } from './components/workspaces/StudentWorkspace';
import { AccountancyWorkspace } from './components/workspaces/AccountancyWorkspace';
import { EconomicsWorkspace } from './components/workspaces/EconomicsWorkspace';
import { ProfessionalFinanceWorkspace } from './components/workspaces/ProfessionalFinanceWorkspace';
import { MarketWorkspace } from './components/workspaces/MarketWorkspace';
import { DocumentWorkspace } from './components/workspaces/DocumentWorkspace';
import { JarvisWorkspace } from './components/workspaces/JarvisWorkspace';
import { TrainingLabWorkspace } from './components/workspaces/TrainingLabWorkspace';
import { AdminWorkspace } from './components/workspaces/AdminWorkspace';
import { SettingsWorkspace } from './components/workspaces/SettingsWorkspace';

import { UserProfile, AIMode, AgentType, ChatMessage } from './types';
import { AgentSupervisor } from './services/agentSupervisor';
import { AuthService, AuthSession } from './services/authService';
import { LoginPage } from './components/auth/LoginPage';

export const App: React.FC = () => {
  // Check if intro has been viewed
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    return localStorage.getItem('aurix_intro_viewed') !== 'true';
  });

  // Current navigation tab
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState<boolean>(false);

  // Auth Session State
  const [authSession, setAuthSession] = useState<AuthSession | null>(() => AuthService.getSession());

  // User Profile
  const [user, setUser] = useState<UserProfile>(() => {
    const existing = AuthService.getSession();
    return {
      id: existing?.user.id || 'usr-owner-001',
      name: existing?.user.name || 'Lathishwaran',
      email: existing?.user.email || 'lathishwaran522@gmail.com',
      role: existing?.user.role || 'owner',
      preferences: {
        language: 'en-US',
        curriculum: 'CBSE',
        educationLevel: 'intermediate',
        voiceEnabled: true,
        voiceId: 'aurix-jarvis-default',
        wakeWord: true,
        animationQuality: 'standard',
        reducedMotion: false,
        soundEffects: true
      }
    };
  });

  const handleAuthenticated = (session: AuthSession) => {
    setAuthSession(session);
    setUser((prev) => ({
      ...prev,
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      role: session.user.role,
    }));
  };

  const handleLogout = () => {
    AuthService.logout();
    setAuthSession(null);
    setMessages([]);
    setCurrentTab('dashboard');
  };

  // AI State
  const [mode, setMode] = useState<AIMode>('student');
  const [selectedModel, setSelectedModel] = useState<string>('claude-3-5-sonnet');
  const [activeAgent, setActiveAgent] = useState<AgentType>('supervisor');
  const [isStreaming, setIsStreaming] = useState<boolean>(false);

  // Chat conversation
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const handleCompleteIntro = () => {
    localStorage.setItem('aurix_intro_viewed', 'true');
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
  };

  const handleUpdatePreferences = (prefs: Partial<UserProfile['preferences']>) => {
    setUser((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...prefs }
    }));
  };

  const handleSendMessage = async (content: string, attachments?: any[]) => {
    const priorMessages = [...messages];
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode,
      attachments
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsStreaming(true);

    const classified = AgentSupervisor.classifyIntent(content, mode);
    setActiveAgent(classified.agent);

    try {
      const response = await AgentSupervisor.processQuery(content, mode, selectedModel, priorMessages);
      if (response.agent) setActiveAgent(response.agent);
      setMessages((prev) => [...prev, response]);
    } finally {
      setIsStreaming(false);
    }
  };

  const handleVoiceInput = (text: string) => {
    setVoiceModalOpen(false);
    handleSendMessage(text);
  };

  const handleSpeakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#$`]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.05;
    utterance.pitch = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden flex bg-aurix-bg text-aurix-white font-sans select-none">
      {/* 1. Realistic Cherry Blossom Particle Canvas */}
      <SakuraCanvas
        quality={user.preferences.animationQuality}
        reducedMotion={user.preferences.reducedMotion}
      />

      {/* 2. Moonlit Japanese Midnight Landscape Background */}
      <MoonlitLandscape />

      {/* 3. Prologue Introduction Sequence */}
      {showIntro && <CinematicIntro onComplete={handleCompleteIntro} />}

      {/* 3.5 Authentication Gate */}
      {!showIntro && !authSession ? (
        <LoginPage onAuthenticated={handleAuthenticated} />
      ) : (
        <>
          {/* 4. Left Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        userRole={user.role}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* 5. Main Center & Right Work Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
        {/* Top Navigation Bar */}
        <TopNavbar
          currentMode={mode}
          onChangeMode={(newMode) => {
            setMode(newMode);
            if (newMode === 'student') setCurrentTab('student');
            else if (newMode === 'professional') setCurrentTab('professional');
            else if (newMode === 'jarvis') setCurrentTab('jarvis');
          }}
          user={user}
          onOpenVoice={() => setVoiceModalOpen(true)}
          onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
          selectedModel={selectedModel}
          onSelectModel={setSelectedModel}
          onLogout={handleLogout}
        />

        {/* Central Workspace Router */}
        <div className="flex-1 flex overflow-hidden">
          {currentTab === 'dashboard' && (
            <ChatInterface
              messages={messages}
              onSendMessage={handleSendMessage}
              isStreaming={isStreaming}
              mode={mode}
              activeAgent={activeAgent}
              onOpenVoice={() => setVoiceModalOpen(true)}
              onClearChat={() => setMessages([])}
              onSpeakText={handleSpeakText}
            />
          )}

          {currentTab === 'student' && <StudentWorkspace />}
          {currentTab === 'accountancy' && <AccountancyWorkspace />}
          {currentTab === 'economics' && <EconomicsWorkspace />}
          {currentTab === 'professional' && <ProfessionalFinanceWorkspace />}
          {currentTab === 'market' && <MarketWorkspace />}
          {currentTab === 'documents' && <DocumentWorkspace />}
          {currentTab === 'jarvis' && (
            <JarvisWorkspace
              onOpenVoice={() => setVoiceModalOpen(true)}
              onSendToChat={(prompt) => {
                setCurrentTab('dashboard');
                handleSendMessage(prompt);
              }}
            />
          )}
          {currentTab === 'training' && <TrainingLabWorkspace />}
          {currentTab === 'admin' && <AdminWorkspace />}
          {currentTab === 'settings' && (
            <SettingsWorkspace
              user={user}
              onUpdatePreferences={handleUpdatePreferences}
              onReplayIntro={handleReplayIntro}
            />
          )}

          {/* Right Intelligence & Telemetry Panel */}
          <RightIntelligencePanel
            activeAgent={activeAgent}
            selectedModel={selectedModel}
            mode={mode}
          />
        </div>
      </div>

      {/* Voice Assistant Modal (Speech-to-Text & Text-to-Speech) */}
      <VoiceAssistantModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        onVoiceInput={handleVoiceInput}
        isProcessing={isStreaming}
      />
        </>
      )}
    </div>
  );
};

export default App;
