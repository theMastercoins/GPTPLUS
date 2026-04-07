// ============================================================
//  ChatArea.jsx — Message list, thinking indicator, scroll btn
// ============================================================
import { useRef, useEffect, useState } from 'react';
import { Icons } from './Icons';
import { MsgText } from '../utils/markdown';

// ---- Individual message ----
function Message({ msg, isStreaming, streamingMsgId, onRegenerate }) {
  const [copied, setCopied]     = useState(false);
  const [liked, setLiked]       = useState(null); // 'up' | 'down' | null
  const [isRegenerating, setIsRegenerating] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(msg.content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    await onRegenerate();
    setIsRegenerating(false);
  };

  const isCurrentlyStreaming = streamingMsgId === msg.id && isStreaming;

  if (msg.role === 'user') {
    return (
      <div className="msg-row user">
        <div className="msg-bubble-user">{msg.content}</div>
        <div
          className="user-avatar"
          style={{ width: 28, height: 28, fontSize: 11, marginTop: 3, flexShrink: 0 }}
        >
          MN
        </div>
      </div>
    );
  }

  return (
    <div className="msg-row">
      <div className="msg-avatar">
        <Icons.ChatGPTLogo size={14} />
      </div>
      <div className="msg-content-wrap">
        <MsgText text={msg.content} streaming={isCurrentlyStreaming} />

        {/* Action bar — only show for assistant messages */}
        {!isCurrentlyStreaming && (
          <div className="msg-actions">
            <button
              className={`msg-action ${copied ? 'copied' : ''}`}
              title={copied ? 'Copied!' : 'Copy'}
              onClick={handleCopy}
            >
              {copied ? <Icons.Check /> : <Icons.Copy />}
            </button>
            <button
              className={`msg-action ${liked === 'up' ? 'liked' : ''}`}
              title="Good response"
              onClick={() => setLiked(l => (l === 'up' ? null : 'up'))}
            >
              <Icons.ThumbUp />
            </button>
            <button
              className={`msg-action ${liked === 'down' ? 'disliked' : ''}`}
              title="Bad response"
              onClick={() => setLiked(l => (l === 'down' ? null : 'down'))}
            >
              <Icons.ThumbDown />
            </button>
            <button
              className={`msg-action ${isRegenerating ? 'spinning' : ''}`}
              title="Regenerate"
              onClick={handleRegenerate}
              disabled={isStreaming}
            >
              <Icons.Regenerate />
            </button>
            <button className="msg-action" title="Share">
              <Icons.Share />
            </button>
            <button className="msg-action" title="More">
              <Icons.More />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ---- Thinking dots ----
function ThinkingIndicator() {
  return (
    <div className="thinking-wrap">
      <div className="msg-avatar">
        <Icons.ChatGPTLogo size={14} />
      </div>
      <div className="thinking-dots">
        <div className="dot" />
        <div className="dot" />
        <div className="dot" />
      </div>
    </div>
  );
}

// ---- Welcome / empty state ----
function WelcomeScreen({ onSuggestion }) {
  const suggestions = [
    'Explain quantum computing in simple terms',
    'Write a Python script to rename files in a folder',
    'Give me 5 ideas for a side project',
    'How do I optimize a slow SQL query?',
  ];

  return (
    <div className="welcome">
      <div className="welcome-logo">
        <Icons.ChatGPTLogo size={28} />
      </div>
      <div className="welcome-title">What can I help with?</div>
      <div className="welcome-subtitle">
        Powered by free OpenRouter models — start a conversation or pick a suggestion below.
      </div>
      <div className="welcome-suggestions">
        {suggestions.map((s, i) => (
          <div key={i} className="suggestion-card" onClick={() => onSuggestion(s)}>
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- Main ChatArea ----
export function ChatArea({
  messages,
  isStreaming,
  isThinking,
  streamingMsgId,
  hasActiveConv,
  onSuggestion,
  onRegenerate,
}) {
  const chatRef     = useRef(null);
  const [showScroll, setShowScroll] = useState(false);

  // Auto-scroll during streaming
  useEffect(() => {
    if (chatRef.current && isStreaming) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  const handleScroll = () => {
    if (!chatRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatRef.current;
    setShowScroll(scrollHeight - scrollTop - clientHeight > 200);
  };

  const scrollToBottom = () => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' });
  };

  if (!hasActiveConv) {
    return <WelcomeScreen onSuggestion={onSuggestion} />;
  }

  return (
    <div style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div
        className="chat-area"
        ref={chatRef}
        onScroll={handleScroll}
      >
        {messages.map(msg => (
          <Message
            key={msg.id}
            msg={msg}
            isStreaming={isStreaming}
            streamingMsgId={streamingMsgId}
            onRegenerate={onRegenerate}
          />
        ))}

        {isThinking && <ThinkingIndicator />}
      </div>

      {showScroll && (
        <button className="scroll-btn" onClick={scrollToBottom} title="Scroll to bottom">
          <Icons.ArrowDown />
        </button>
      )}
    </div>
  );
}

export default ChatArea;
