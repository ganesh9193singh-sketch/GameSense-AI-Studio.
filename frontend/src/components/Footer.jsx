import { Gamepad2Icon, SmartphoneIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { SITE_URL } from './QrModal.jsx';

export function Footer() {
  return (
    <footer className="footer">
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 32,
          alignItems: 'center',
        }}
      >
        <div>
          <div
            className="brand"
            style={{
              marginBottom: 10,
            }}
          >
            <span
              className="brand-mark"
              style={{
                width: 28,
                height: 28,
              }}
            >
              <Gamepad2Icon size={14} strokeWidth={2.4} />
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
          </div>
          <p
            className="subtle"
            style={{
              fontSize: '0.84rem',
              maxWidth: 380,
            }}
          >
            Data Science Competition gaming intelligence platform. All 5
            original CSV datasets and the reviewed notebook remain preserved
            untouched.
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            fontSize: '0.86rem',
          }}
          className="muted"
        >
          <Link to="/explore">Explore</Link>
          <Link to="/recommendations">Discover</Link>
          <Link to="/similar">Similar</Link>
          <Link to="/analyzer">Analyzer</Link>
          <Link to="/insights">Insights</Link>
          <Link to="/hub">Teacher Hub</Link>
          <Link to="/about">Profile</Link>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            justifySelf: 'start',
          }}
        >
          <div
            style={{
              padding: 8,
              borderRadius: 12,
              background: '#f4f2ec',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <QRCodeSVG
              value={SITE_URL}
              size={74}
              bgColor="#f4f2ec"
              fgColor="#070709"
              level="M"
            />
          </div>
          <div>
            <div
              className="mono"
              style={{
                fontSize: '0.72rem',
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                marginBottom: 4,
              }}
            >
              <SmartphoneIcon size={13} />
              {' MOBILE APP QR'}
            </div>
            <div
              className="muted"
              style={{
                fontSize: '0.8rem',
                maxWidth: 170,
              }}
            >
              Scan to open GameSense AI live on any phone.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
