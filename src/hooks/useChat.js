// ============================================================
//  useChat.js — Core chat state + OpenRouter streaming logic
// ============================================================
import { useState, useRef, useEffect, useCallback } from 'react';
import { streamChatCompletion, DEFAULT_MODEL } from '../utils/api';
import { loadConversations, saveConversations, loadActiveId, saveActiveId } from '../utils/storage';

// Seed conversations for first load
const SEED_CONVERSATIONS = {};

export function useChat() {
  const [conversations, setConversations] = useState(() => {
    const stored = loadConversations();
    return Object.keys(stored).length > 0 ? stored : SEED_CONVERSATIONS;
  });

  const [activeId, setActiveIdState] = useState(() => {
    const storedId = loadActiveId();
    const stored = loadConversations();
    // Only restore if conversation still exists
    return storedId && stored[storedId] ? storedId : null;
  });

  const [selectedModel, setSelectedModel] = useState(DEFAULT_MODEL);
  const [isStreaming, setIsStreaming]       = useState(false);
  const [isThinking, setIsThinking]         = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState(null);

  const abortRef = useRef(null);

  // Persist conversations whenever they change
  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);

  // Persist active ID
  const setActiveId = useCallback((id) => {
    setActiveIdState(id);
    saveActiveId(id);
  }, []);

  const activeConv = activeId ? conversations[activeId] : null;
  const messages   = activeConv?.messages ?? [];

  // ---- New conversation ----
  const newConversation = useCallback(() => {
    setActiveId(null);
  }, [setActiveId]);

  // ---- Delete conversation ----
  const deleteConversation = useCallback((id) => {
    setConversations(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setActiveIdState(current => (current === id ? null : current));
  }, []);

  // ---- Clear all conversations ----
  const clearAllConversations = useCallback(() => {
    setConversations({});
    setActiveId(null);
  }, [setActiveId]);

  // ---- Rename conversation ----
  const renameConversation = useCallback((id, newTitle) => {
    setConversations(prev => ({
      ...prev,
      [id]: { ...prev[id], title: newTitle },
    }));
  }, []);

  // ---- Send message ----
  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || isStreaming) return;

    // Get or create conversation
    let convId = activeId;
    if (!convId) {
      convId = `conv-${Date.now()}`;
      const title = text.length > 35 ? `${text.slice(0, 35)}…` : text;
      setConversations(prev => ({
        [convId]: { id: convId, title, messages: [] },
        ...prev,
      }));
      setActiveId(convId);
    }

    const userMsgId = `msg-${Date.now()}-u`;
    const asstMsgId = `msg-${Date.now()}-a`;
    const timestamp = Date.now();

    // Add user message
    setConversations(prev => ({
      ...prev,
      [convId]: {
        ...prev[convId],
        messages: [
          ...(prev[convId]?.messages ?? []),
          { id: userMsgId, role: 'user', content: text, timestamp },
        ],
      },
    }));

    setIsThinking(true);
    setIsStreaming(true);
    setStreamingMsgId(asstMsgId);

    // Build history for API (include conversation history)
    const currentConv = conversations[convId];
    const history = [
      ...(currentConv?.messages ?? []).map(m => ({ role: m.role, content: m.content })),
      { role: 'user', content: text },
    ];

    // Create AbortController
    const controller = new AbortController();
    abortRef.current = controller;

    await streamChatCompletion({
      messages: history,
      modelId: selectedModel.id,
      signal: controller.signal,

      onToken: (delta) => {
        setIsThinking(false);
        setConversations(prev => {
          const conv = prev[convId];
          if (!conv) return prev;

          const existing = conv.messages.find(m => m.id === asstMsgId);
          if (existing) {
            // Update existing assistant message
            return {
              ...prev,
              [convId]: {
                ...conv,
                messages: conv.messages.map(m =>
                  m.id === asstMsgId ? { ...m, content: m.content + delta } : m
                ),
              },
            };
          } else {
            // First token — create the assistant message
            return {
              ...prev,
              [convId]: {
                ...conv,
                messages: [
                  ...conv.messages,
                  { id: asstMsgId, role: 'assistant', content: delta, timestamp: Date.now() },
                ],
              },
            };
          }
        });
      },

      onDone: () => {
        setIsThinking(false);
        setIsStreaming(false);
        setStreamingMsgId(null);
        abortRef.current = null;
      },

      onError: (err) => {
        console.error('Chat error:', err);
        setIsThinking(false);
        setIsStreaming(false);
        setStreamingMsgId(null);
        abortRef.current = null;

        const errContent = `Sorry, an error occurred: ${err.message ?? 'Unknown error'}. Please try again.`;
        setConversations(prev => {
          const conv = prev[convId];
          if (!conv) return prev;
          return {
            ...prev,
            [convId]: {
              ...conv,
              messages: [
                ...conv.messages.filter(m => m.id !== asstMsgId),
                { id: asstMsgId, role: 'assistant', content: errContent, timestamp: Date.now(), isError: true },
              ],
            },
          };
        });
      },
    });
  }, [activeId, isStreaming, conversations, selectedModel.id, setActiveId]);

  // ---- Regenerate last assistant message ----
  const regenerateLastMessage = useCallback(async () => {
    if (!activeId || isStreaming) return;
    const conv = conversations[activeId];
    if (!conv) return;

    // Find the last assistant message and remove it
    const msgs = conv.messages;
    const lastAssistantIdx = [...msgs].reverse().findIndex(m => m.role === 'assistant');
    if (lastAssistantIdx === -1) return;
    const actualIdx = msgs.length - 1 - lastAssistantIdx;

    // Get the user message just before it
    const userMsg = msgs.slice(0, actualIdx).reverse().find(m => m.role === 'user');
    if (!userMsg) return;

    // Remove the old assistant message (and any error messages after it)
    const trimmedMessages = msgs.slice(0, actualIdx);

    setConversations(prev => ({
      ...prev,
      [activeId]: { ...prev[activeId], messages: trimmedMessages },
    }));

    // Rebuild history up to and including that user message
    const historyForRegen = trimmedMessages.map(m => ({ role: m.role, content: m.content }));

    const asstMsgId = `msg-${Date.now()}-a`;
    setIsThinking(true);
    setIsStreaming(true);
    setStreamingMsgId(asstMsgId);

    const controller = new AbortController();
    abortRef.current = controller;

    const convId = activeId;

    await streamChatCompletion({
      messages: historyForRegen,
      modelId: selectedModel.id,
      signal: controller.signal,

      onToken: (delta) => {
        setIsThinking(false);
        setConversations(prev => {
          const c = prev[convId];
          if (!c) return prev;
          const existing = c.messages.find(m => m.id === asstMsgId);
          if (existing) {
            return {
              ...prev,
              [convId]: {
                ...c,
                messages: c.messages.map(m =>
                  m.id === asstMsgId ? { ...m, content: m.content + delta } : m
                ),
              },
            };
          } else {
            return {
              ...prev,
              [convId]: {
                ...c,
                messages: [
                  ...c.messages,
                  { id: asstMsgId, role: 'assistant', content: delta, timestamp: Date.now() },
                ],
              },
            };
          }
        });
      },

      onDone: () => {
        setIsThinking(false);
        setIsStreaming(false);
        setStreamingMsgId(null);
        abortRef.current = null;
      },

      onError: (err) => {
        console.error('Regenerate error:', err);
        setIsThinking(false);
        setIsStreaming(false);
        setStreamingMsgId(null);
        abortRef.current = null;
        const errContent = `Sorry, an error occurred: ${err.message ?? 'Unknown error'}. Please try again.`;
        setConversations(prev => {
          const c = prev[convId];
          if (!c) return prev;
          return {
            ...prev,
            [convId]: {
              ...c,
              messages: [
                ...c.messages,
                { id: asstMsgId, role: 'assistant', content: errContent, timestamp: Date.now(), isError: true },
              ],
            },
          };
        });
      },
    });
  }, [activeId, isStreaming, conversations, selectedModel.id]);

  // ---- Stop streaming ----
  const stopStreaming = useCallback(() => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setIsThinking(false);
    setStreamingMsgId(null);
  }, []);

  return {
    // State
    conversations,
    activeId,
    activeConv,
    messages,
    isStreaming,
    isThinking,
    streamingMsgId,
    selectedModel,

    // Actions
    setActiveId,
    setSelectedModel,
    newConversation,
    deleteConversation,
    clearAllConversations,
    renameConversation,
    sendMessage,
    regenerateLastMessage,
    stopStreaming,
  };
}
