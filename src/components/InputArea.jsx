// ============================================================
//  InputArea.jsx — Message input box with controls
// ============================================================
import { useRef, useState } from 'react';
import { Icons } from './Icons';

export function InputArea({ onSend, isStreaming, onStop, hasActiveConv }) {
  const [input, setInput] = useState('');
  const textareaRef       = useRef(null);

  const handleSend = () => {
    const text = input.trim();
    if (!text || isStreaming) return;
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    onSend(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChange = (e) => {
    setInput(e.target.value);
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  };

  // Expose focus method for parent
  const focusInput = () => textareaRef.current?.focus();

  return (
    <div className="input-area">
      <div className="input-wrap">
        {/* Attach button */}
        <button className="attach-btn" title="Attach file">
          <Icons.Plus />
        </button>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          className="input-field"
          placeholder="Ask anything"
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          rows={1}
          aria-label="Message input"
        />

        {/* Right controls */}
        <div className="input-right">
          <button className="voice-btn" title="Voice input">
            <Icons.Mic />
          </button>

          {isStreaming ? (
            <button
              className="send-btn stop-btn"
              onClick={onStop}
              title="Stop generating"
              aria-label="Stop generating"
            >
              <Icons.Stop />
            </button>
          ) : (
            <button
              className="send-btn"
              onClick={handleSend}
              disabled={!input.trim()}
              title="Send message"
              aria-label="Send message"
            >
              <Icons.Send />
            </button>
          )}
        </div>
      </div>

      {hasActiveConv && (
        <div className="input-footer">
          ChatGPT can make mistakes. Consider verifying important information.
        </div>
      )}
    </div>
  );
}

export default InputArea;
