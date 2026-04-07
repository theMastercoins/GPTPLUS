// ============================================================
//  Icons — all inline SVG icons used throughout the app
// ============================================================

export const Icons = {
  ChatGPT: () => (
    <svg width="20" height="20" viewBox="0 0 41 41" fill="none">
      <path
        d="M37.5 16.6a10.5 10.5 0 00-.9-8.6 10.6 10.6 0 00-11.4-5.1A10.5 10.5 0 0017 .3a10.6 10.6 0 00-10.1 7.3 10.5 10.5 0 00-7 5.1 10.6 10.6 0 001.3 12.4 10.5 10.5 0 00.9 8.6 10.6 10.6 0 0011.4 5.1 10.5 10.5 0 008.2 2.6 10.6 10.6 0 0010.1-7.3 10.5 10.5 0 007-5.1 10.6 10.6 0 00-1.3-12.4z"
        fill="currentColor"
      />
    </svg>
  ),

  ChatGPTLogo: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 41 41" fill="none">
      <path
        d="M37.5 16.6a10.5 10.5 0 00-.9-8.6 10.6 10.6 0 00-11.4-5.1A10.5 10.5 0 0017 .3a10.6 10.6 0 00-10.1 7.3 10.5 10.5 0 00-7 5.1 10.6 10.6 0 001.3 12.4 10.5 10.5 0 00.9 8.6 10.6 10.6 0 0011.4 5.1 10.5 10.5 0 008.2 2.6 10.6 10.6 0 0010.1-7.3 10.5 10.5 0 007-5.1 10.6 10.6 0 00-1.3-12.4z"
        fill="#000"
      />
    </svg>
  ),

  NewChat: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <path
        d="M15.673 3.913a3.121 3.121 0 114.414 4.414l-5.937 5.937a5 5 0 01-2.828 1.415l-2.18.31a1 1 0 01-1.132-1.13l.311-2.18A5 5 0 019.736 9.85l5.937-5.937zM11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  Search: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
      <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),

  Images: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="2" />
      <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),

  Apps: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <rect x="3" y="3"   width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="14" y="3"  width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="3" y="14"  width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),

  DeepSearch: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <path d="M12 2a10 10 0 100 20A10 10 0 0012 2zM2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"
        stroke="currentColor" strokeWidth="2"
      />
    </svg>
  ),

  Code: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),

  Projects: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  Chevron: ({ dir = 'down' }) => {
    const paths = {
      down: 'M6 9l6 6 6-6',
      up: 'M18 15l-6-6-6 6',
      right: 'M9 18l6-6-6-6',
      left: 'M15 18l-6-6 6-6',
    };
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
        <path d={paths[dir] || paths.down} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  },

  Sidebar: () => (
    <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M9 3v18" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),

  Share: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  More: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <circle cx="5"  cy="12" r="1.5" fill="currentColor" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="19" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),

  Mic: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M5 10a7 7 0 0014 0M12 21v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),

  Send: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),

  Stop: () => (
    <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
      <rect x="4" y="4" width="16" height="16" rx="3" />
    </svg>
  ),

  Plus: () => (
    <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),

  Copy: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),

  Check: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),

  ThumbUp: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  ThumbDown: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10zM17 2h2.67A2.31 2.31 0 0122 4v7a2.31 2.31 0 01-2.33 2H17"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  Regenerate: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M1 4v6h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.51 15a9 9 0 102.13-9.36L1 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),

  Upgrade: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  Person: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),

  Settings: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
        stroke="currentColor" strokeWidth="2"
      />
    </svg>
  ),

  Help: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  Logout: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  Play: () => (
    <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  ),

  Bell: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  Paint: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10M7 12a5 5 0 0010 0"
        stroke="currentColor" strokeWidth="2"
      />
    </svg>
  ),

  Grid: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <rect x="3"  y="3"  width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="14" y="3"  width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="3"  y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),

  Database: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <ellipse cx="12" cy="5" rx="9" ry="3" stroke="currentColor" strokeWidth="2" />
      <path d="M21 12c0 1.66-4.03 3-9 3S3 13.66 3 12M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      />
    </svg>
  ),

  Lock: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),

  Parent: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  Account: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),

  ArrowDown: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),

  Trash: () => (
    <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
      <polyline points="3 6 5 6 21 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m5 0V4a1 1 0 011-1h2a1 1 0 011 1v2"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  Edit: () => (
    <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  ),

  Sparkle: () => (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
      />
    </svg>
  ),
};

export default Icons;
