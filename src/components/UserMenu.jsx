// ============================================================
//  UserMenu.jsx — User profile dropdown
// ============================================================
import { Icons } from './Icons';

export function UserMenu({ onClose, onOpenSettings }) {
  return (
    <>
      <div className="user-menu-overlay" onClick={onClose} />
      <div className="user-menu">
        <div className="user-menu-header">
          <div className="user-avatar" style={{ width: 38, height: 38, fontSize: 14 }}>MN</div>
          <div>
            <div className="user-menu-name">MNET</div>
            <div className="user-menu-email">mnet@user.com</div>
          </div>
        </div>

        <div className="menu-item">
          <Icons.Upgrade /> Upgrade plan
        </div>
        <div className="menu-item">
          <Icons.Paint /> Customize ChatGPT
        </div>
        <div className="menu-divider" />
        <div className="menu-item">
          <Icons.Person /> Profile
        </div>
        <div
          className="menu-item"
          onClick={() => { onOpenSettings(); onClose(); }}
        >
          <Icons.Settings /> Settings
        </div>
        <div className="menu-item">
          <Icons.Help /> Help &amp; FAQ
          <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: 12 }}>›</span>
        </div>
        <div className="menu-divider" />
        <div className="menu-item danger">
          <Icons.Logout /> Log out
        </div>
      </div>
    </>
  );
}

export default UserMenu;
