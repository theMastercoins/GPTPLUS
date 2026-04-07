// ============================================================
//  Sidebar.jsx — Left navigation panel with conversation list
// ============================================================
import { useState, useRef, useEffect } from 'react';
import { Icons } from './Icons';

// Group conversations by date (Today, Yesterday, Previous 7 days, Older)
function groupConversations(convList) {
  const now  = Date.now();
  const DAY  = 86400000;
  const groups = { Today: [], Yesterday: [], 'Previous 7 days': [], Older: [] };

  for (const conv of convList) {
    // Use the timestamp of the first message, or conv.createdAt, or fall back to now
    const ts = conv.createdAt ?? conv.messages?.[0]?.timestamp ?? now;
    const age = now - ts;
    if (age < DAY)         groups.Today.push(conv);
    else if (age < 2*DAY)  groups.Yesterday.push(conv);
    else if (age < 7*DAY)  groups['Previous 7 days'].push(conv);
    else                    groups.Older.push(conv);
  }
  return groups;
}

// Single conversation row with hover actions
function ConvItem({ conv, isActive, onClick, onDelete, onRename }) {
  const [editing, setEditing]   = useState(false);
  const [editVal, setEditVal]   = useState(conv.title);
  const inputRef                = useRef(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const commitRename = () => {
    const val = editVal.trim();
    if (val && val !== conv.title) onRename(conv.id, val);
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter')  { e.preventDefault(); commitRename(); }
    if (e.key === 'Escape') { setEditVal(conv.title); setEditing(false); }
  };

  return (
    <div
      className={`conv-item ${isActive ? 'active' : ''}`}
      onClick={() => !editing && onClick(conv.id)}
    >
      {editing ? (
        <input
          ref={inputRef}
          value={editVal}
          onChange={e => setEditVal(e.target.value)}
          onBlur={commitRename}
          onKeyDown={handleKeyDown}
          onClick={e => e.stopPropagation()}
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--text-primary)', fontSize: 13, fontFamily: 'inherit',
          }}
        />
      ) : (
        <span className="conv-item-text">{conv.title}</span>
      )}

      <div className="conv-actions">
        <button
          className="conv-action-btn"
          title="Rename"
          onClick={e => { e.stopPropagation(); setEditing(true); setEditVal(conv.title); }}
        >
          <Icons.Edit />
        </button>
        <button
          className="conv-action-btn delete"
          title="Delete"
          onClick={e => { e.stopPropagation(); onDelete(conv.id); }}
        >
          <Icons.Trash />
        </button>
      </div>
    </div>
  );
}

// Main Sidebar component
export function Sidebar({
  isOpen,
  conversations,
  activeId,
  onNewChat,
  onSelectConv,
  onDeleteConv,
  onRenameConv,
  onOpenSettings,
  onToggleSidebar,
}) {
  const convList = Object.values(conversations).sort((a, b) => {
    const ta = a.createdAt ?? a.messages?.[0]?.timestamp ?? 0;
    const tb = b.createdAt ?? b.messages?.[0]?.timestamp ?? 0;
    return tb - ta;
  });

  const grouped = groupConversations(convList);
  const hasConvs = convList.length > 0;

  return (
    <div className={`sidebar ${isOpen ? '' : 'collapsed'}`}>
      {/* Top: logo + new chat button */}
      <div className="sidebar-top">
        <div className="sidebar-logo" onClick={onToggleSidebar} title="Collapse sidebar">
          <div className="sidebar-logo-icon">
            <Icons.ChatGPTLogo size={16} />
          </div>
          <span className="sidebar-logo-text">ChatGPT</span>
          <span className="sidebar-logo-chevron">
            <Icons.Chevron dir="left" />
          </span>
        </div>
        <button className="icon-btn" onClick={onNewChat} title="New chat">
          <Icons.NewChat />
        </button>
      </div>

      {/* Nav items */}
      <div className="sidebar-nav">
        <div className="nav-item" onClick={onNewChat}>
          <Icons.NewChat /> New chat
        </div>
        <div className="nav-item">
          <Icons.Search /> Search chats
        </div>
        <div className="nav-item">
          <Icons.Images /> Images
        </div>
        <div className="nav-item">
          <Icons.Apps /> Apps
        </div>
        <div className="nav-item">
          <Icons.DeepSearch /> Deep Research
        </div>
        <div className="nav-item">
          <Icons.Code /> Codex
        </div>
        <div className="nav-item">
          <Icons.Projects /> Projects
        </div>
      </div>

      {/* Conversation list */}
      {hasConvs && (
        <div className="conv-list">
          {Object.entries(grouped).map(([label, convs]) => {
            if (convs.length === 0) return null;
            return (
              <div key={label}>
                <div className="sidebar-section-label">{label}</div>
                {convs.map(conv => (
                  <ConvItem
                    key={conv.id}
                    conv={conv}
                    isActive={activeId === conv.id}
                    onClick={onSelectConv}
                    onDelete={onDeleteConv}
                    onRename={onRenameConv}
                  />
                ))}
              </div>
            );
          })}
        </div>
      )}

      {/* Footer: user profile */}
      <div className="sidebar-footer">
        <div className="user-btn" onClick={onOpenSettings}>
          <div className="user-avatar" style={{ width: 32, height: 32 }}>MN</div>
          <div className="user-info">
            <div className="user-name">MNET</div>
            <div className="user-plan">Free plan</div>
          </div>
          <Icons.Settings />
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
