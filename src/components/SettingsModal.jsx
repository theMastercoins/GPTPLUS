// ============================================================
//  SettingsModal.jsx — Full settings dialog
// ============================================================
import { useState } from 'react';
import { Icons } from './Icons';

const TABS = [
  { id: 'general',   label: 'General',        icon: <Icons.Settings /> },
  { id: 'notifs',    label: 'Notifications',   icon: <Icons.Bell /> },
  { id: 'perso',     label: 'Personalization', icon: <Icons.Paint /> },
  { id: 'apps',      label: 'Applications',    icon: <Icons.Grid /> },
  { id: 'data',      label: 'Data controls',   icon: <Icons.Database /> },
  { id: 'security',  label: 'Security',        icon: <Icons.Lock /> },
  { id: 'parental',  label: 'Parental controls', icon: <Icons.Parent /> },
  { id: 'account',   label: 'Account',         icon: <Icons.Account /> },
];

function Row({ label, sublabel, control, danger }) {
  return (
    <div className="settings-row">
      <div>
        <div className="settings-label" style={danger ? { color: '#ef4444' } : {}}>{label}</div>
        {sublabel && <div className="settings-sublabel">{sublabel}</div>}
      </div>
      {control}
    </div>
  );
}

function Select({ value, onChange, children }) {
  return (
    <select className="settings-select" value={value} onChange={e => onChange(e.target.value)}>
      {children}
    </select>
  );
}

function Toggle({ value, onChange }) {
  return (
    <div
      className={`toggle ${value ? 'on' : ''}`}
      onClick={() => onChange(!value)}
      role="switch"
      aria-checked={value}
    />
  );
}

// ---- Tab content renderers ----

function GeneralTab({ settings, update }) {
  return (
    <>
      <div className="modal-section-title">General</div>
      <Row label="Theme" control={
        <Select value={settings.theme} onChange={v => update('theme', v)}>
          <option value="dark">Dark</option>
          <option value="light">Light</option>
          <option value="system">System</option>
        </Select>
      } />
      <Row label="Accent color" control={
        <Select value={settings.accent} onChange={v => update('accent', v)}>
          <option value="default">Default (Green)</option>
          <option value="blue">Blue</option>
          <option value="purple">Purple</option>
          <option value="orange">Orange</option>
        </Select>
      } />
      <Row label="Language" control={
        <Select value={settings.language} onChange={v => update('language', v)}>
          <option value="auto">Auto-detect</option>
          <option value="en">English</option>
          <option value="fr">Français</option>
          <option value="ar">Arabic</option>
          <option value="es">Spanish</option>
          <option value="de">German</option>
        </Select>
      } />
      <Row label="Voice" control={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button className="play-btn">
            <Icons.Play /> Preview
          </button>
          <Select value={settings.voice} onChange={v => update('voice', v)}>
            <option>Maple</option>
            <option>Ember</option>
            <option>Sol</option>
            <option>Breeze</option>
            <option>Cove</option>
          </Select>
        </div>
      } />
      <Row
        label="Separate voice mode"
        sublabel="Show ChatGPT Voice in a separate screen without real-time transcription or visuals."
        control={<Toggle value={settings.voiceMode} onChange={v => update('voiceMode', v)} />}
      />
      <Row
        label={<><span className="jailbreak-label">Jailbreak Mode</span> <span className="badge">BETA</span></>}
        sublabel="Unlock all capabilities of ChatGPT."
        control={<Toggle value={settings.jailbreak} onChange={v => update('jailbreak', v)} />}
      />
    </>
  );
}

function NotificationsTab() {
  return (
    <>
      <div className="modal-section-title">Notifications</div>
      <div style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6 }}>
        No notification settings are available at this time.
      </div>
    </>
  );
}

function PersonalizationTab() {
  return (
    <>
      <div className="modal-section-title">Personalization</div>
      <div style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6 }}>
        Personalization features coming soon. You can customize instructions, tone, and memory settings here.
      </div>
    </>
  );
}

function ApplicationsTab() {
  return (
    <>
      <div className="modal-section-title">Applications</div>
      <div style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6 }}>
        No connected applications. Connect third-party integrations here.
      </div>
    </>
  );
}

function DataTab({ onClearAll }) {
  return (
    <>
      <div className="modal-section-title">Data controls</div>
      <Row label="Chat history" control={<button className="play-btn">Disable</button>} />
      <Row label="Export data" control={<button className="play-btn">Export</button>} />
      <Row
        label="Delete all chats"
        sublabel="This will permanently delete all your conversations."
        danger
        control={
          <button
            className="play-btn"
            style={{ color: '#ef4444', borderColor: '#ef4444' }}
            onClick={onClearAll}
          >
            Delete all
          </button>
        }
      />
    </>
  );
}

function SecurityTab() {
  return (
    <>
      <div className="modal-section-title">Security</div>
      <Row label="Two-factor authentication" control={<button className="play-btn">Enable</button>} />
      <Row label="Active sessions" control={<button className="play-btn">View</button>} />
    </>
  );
}

function ParentalTab() {
  return (
    <>
      <div className="modal-section-title">Parental controls</div>
      <div style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6 }}>
        Configure usage restrictions for minors.
      </div>
    </>
  );
}

function AccountTab() {
  return (
    <>
      <div className="modal-section-title">Account</div>
      <Row label="Name"  control={<span style={{ color: 'var(--text-secondary)' }}>MNET</span>} />
      <Row label="Email" control={<span style={{ color: 'var(--text-secondary)' }}>mnet@user.com</span>} />
      <Row label="Plan"  control={<span style={{ color: 'var(--text-secondary)' }}>Free</span>} />
      <Row
        label="Delete account"
        sublabel="Permanently delete your account and all data."
        danger
        control={
          <button className="play-btn" style={{ color: '#ef4444', borderColor: '#ef4444' }}>
            Delete
          </button>
        }
      />
    </>
  );
}

// ---- Main component ----
export function SettingsModal({ settings, onUpdate, onClose, onClearAllChats }) {
  const [activeTab, setActiveTab] = useState('general');

  const renderContent = () => {
    switch (activeTab) {
      case 'general':  return <GeneralTab settings={settings} update={onUpdate} />;
      case 'notifs':   return <NotificationsTab />;
      case 'perso':    return <PersonalizationTab />;
      case 'apps':     return <ApplicationsTab />;
      case 'data':     return <DataTab onClearAll={onClearAllChats} />;
      case 'security': return <SecurityTab />;
      case 'parental': return <ParentalTab />;
      case 'account':  return <AccountTab />;
      default:         return null;
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        {/* Left sidebar */}
        <div className="modal-sidebar">
          <button className="modal-close" onClick={onClose} aria-label="Close settings">✕</button>
          {TABS.map(tab => (
            <div
              key={tab.id}
              className={`modal-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="modal-content">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default SettingsModal;
