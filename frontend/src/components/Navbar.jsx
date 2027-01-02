import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Gamepad2Icon, MenuIcon, QrCodeIcon, XIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { QrModal } from './QrModal.jsx';

export var NAV_LINKS = [
  {
    to: '/',
    label: 'Home',
  },
  {
    to: '/explore',
    label: 'Explore',
  },
  {
    to: '/recommendations',
    label: 'Discover',
  },
  {
    to: '/similar',
    label: 'Similar',
  },
  {
    to: '/analyzer',
    label: 'Analyzer',
  },
  {
    to: '/insights',
    label: 'Insights',
  },
  {
    to: '/hub',
    label: 'Teacher Hub',
  },
  {
    to: '/about',
    label: 'Profile',
  },
];
export function Navbar() {
  let [e, t] = useState(false);
  let [n, r] = useState(false);
  return (
    <>
      <header className="navbar-shell">
        <div className="navbar-pill">
          <Link to="/" className="brand" onClick={() => t(false)}>
            <span className="brand-mark" aria-hidden="true">
              <Gamepad2Icon size={17} strokeWidth={2.4} />
            </span>
            <span>
              {'GameSense '}
              <span
                style={{
                  color: 'var(--accent)',
                }}
              >
                Studio
              </span>
            </span>
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_LINKS.map((e) => (
              <NavLink
                key={e.to}
                to={e.to}
                end={e.to === '/'}
                className={({ isActive }) =>
                  `nav-link${isActive ? ' active' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-link-indicator"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                      />
                    )}
                    {e.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <button
              type="button"
              onClick={() => r(true)}
              className="btn btn-secondary btn-sm"
              style={{
                padding: '7px 12px',
                gap: 6,
              }}
              aria-label="Open mobile QR code"
            >
              <QrCodeIcon size={15} color="var(--accent)" />
              <span
                className="mono"
                style={{
                  fontSize: '0.72rem',
                }}
              >
                QR
              </span>
            </button>
            <button
              type="button"
              className="nav-mobile-btn"
              onClick={() => t((e) => !e)}
              aria-label={e ? 'Close menu' : 'Open menu'}
              aria-expanded={e}
            >
              {e ? <XIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>
        {e && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_LINKS.map((e) => (
              <NavLink
                key={e.to}
                to={e.to}
                end={e.to === '/'}
                className={({ isActive }) =>
                  `nav-link${isActive ? ' active' : ''}`
                }
                onClick={() => t(false)}
              >
                {e.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      <QrModal open={n} onClose={() => r(false)} />
    </>
  );
}
