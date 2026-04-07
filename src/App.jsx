// ============================================================
//  App.jsx — Root component, wires all parts together
// ============================================================
import { useState, useCallback } from 'react';

// Styles
import './styles/globals.css';

// Hooks
import { useChat }     from './hooks/useChat';
import { useSettings } from './hooks/useSettings';

// Components
import { Sidebar }       from './components/Sidebar';
import { ModelSwitcher } from './components/ModelSwitcher';
import { ChatArea }      from './components/ChatArea';
import { InputArea }     from './components/InputArea';
import { SettingsModal } from './components/SettingsModal';
import { UserMenu }      from './components/UserMenu';
import { Icons }         from './components/Icons';

export default function App() {
  // UI state
  const [sidebarOpen,   setSidebarOpen]   = useState(true);
  const [showSettings,  setShowSettings]  = useState(false);
  const [showUserMenu,  setShowUserMenu]  = useState(false);

  // Chat state + actions
  const {
    conversations,
    activeId,
    activeConv,
    messages,
    isStreaming,
    isThinking,
    streamingMsgId,
    selectedModel,
    setActiveId,
    setSelectedModel,
    newConversation,
    deleteConversation,
    clearAllConversations,
    renameConversation,
    sendMessage,
    regenerateLastMessage,
    stopStreaming,
  } = useChat();

  // Settings
  const { settings, updateSetting } = useSettings();

  // When user clicks a welcome suggestion, send it immediately
  const handleSuggestion = useCallback((text) => {
    sendMessage(text);
  }, [sendMessage]);

  // Clear all + close settings
  const handleClearAllChats = useCallback(() => {
    clearAllConversations();
    setShowSettings(false);
  }, [clearAllConversations]);

  return (
    <div className="app">
      {/* ===== SIDEBAR ===== */}
      <Sidebar
        isOpen={sidebarOpen}
        conversations={conversations}
        activeId={activeId}
        onNewChat={newConversation}
        onSelectConv={setActiveId}
        onDeleteConv={deleteConversation}
        onRenameConv={renameConversation}
        onOpenSettings={() => setShowSettings(true)}
        onToggleSidebar={() => setSidebarOpen(v => !v)}
      />

      {/* ===== MAIN PANEL ===== */}
      <div className="main">
        {/* TOPBAR */}
        <div className="topbar">
          <div className="topbar-left">
            {/* Sidebar toggle */}
            {!sidebarOpen && (
              <button
                className="icon-btn"
                onClick={() => setSidebarOpen(true)}
                title="Open sidebar"
              >
                <Icons.Sidebar />
              </button>
            )}

            {/* Model switcher */}
            <ModelSwitcher
              selectedModel={selectedModel}
              onSelect={setSelectedModel}
            />
          </div>

          <div className="topbar-right">
            {activeConv ? (
              <>
                <button className="share-btn">
                  <Icons.Share /> Share
                </button>
                <button className="icon-btn" title="More options">
                  <Icons.More />
                </button>
              </>
            ) : (
              <button className="plus-btn" onClick={() => setShowSettings(true)}>
                ✦ Get Plus
              </button>
            )}
          </div>
        </div>

        {/* CHAT / WELCOME */}
        <ChatArea
          messages={messages}
          isStreaming={isStreaming}
          isThinking={isThinking}
          streamingMsgId={streamingMsgId}
          hasActiveConv={!!activeConv}
          onSuggestion={handleSuggestion}
          onRegenerate={regenerateLastMessage}
        />

        {/* INPUT */}
        <InputArea
          onSend={sendMessage}
          isStreaming={isStreaming}
          onStop={stopStreaming}
          hasActiveConv={!!activeConv}
        />
      </div>

      {/* ===== USER MENU ===== */}
      {showUserMenu && (
        <UserMenu
          onClose={() => setShowUserMenu(false)}
          onOpenSettings={() => setShowSettings(true)}
        />
      )}

      {/* ===== SETTINGS MODAL ===== */}
      {showSettings && (
        <SettingsModal
          settings={settings}
          onUpdate={updateSetting}
          onClose={() => setShowSettings(false)}
          onClearAllChats={handleClearAllChats}
        />
      )}
    </div>
  );
}
