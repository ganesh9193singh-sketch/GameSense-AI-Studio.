import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  SmartphoneIcon,
  XIcon,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export var SITE_URL = 'https://frontend-mocha-three-96.vercel.app';
export function QrModal({ open, onClose }) {
  let [n, r] = useState(false);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            style={{
              maxWidth: 410,
              padding: 28,
              textAlign: 'center',
              position: 'relative',
            }}
            initial={{
              opacity: 0,
              scale: 0.94,
              y: 18,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 12,
            }}
            transition={{
              duration: 0.2,
            }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Open GameSense AI on mobile"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close QR modal"
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid var(--border)',
                background: 'rgba(255,255,255,0.05)',
                color: 'var(--text)',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <XIcon size={16} />
            </button>
            <div
              className="badge badge-accent"
              style={{
                marginBottom: 14,
              }}
            >
              <SmartphoneIcon size={13} />
              {' Mobile Quick Open'}
            </div>
            <h2
              style={{
                fontSize: '1.5rem',
                marginBottom: 8,
              }}
            >
              Scan on Your Phone
            </h2>
            <p
              className="muted"
              style={{
                fontSize: '0.88rem',
                marginBottom: 22,
              }}
            >
              Point any mobile camera at this QR code to open the live GameSense
              AI Studio website instantly.
            </p>
            <div
              style={{
                display: 'inline-flex',
                padding: 16,
                borderRadius: 20,
                background: '#f4f2ec',
                boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
                marginBottom: 20,
              }}
            >
              <QRCodeSVG
                value="https://frontend-mocha-three-96.vercel.app"
                size={196}
                bgColor="#f4f2ec"
                fgColor="#070709"
                level="M"
              />
            </div>
            <div
              className="mono subtle"
              style={{
                fontSize: '0.72rem',
                marginBottom: 18,
                wordBreak: 'break-all',
              }}
            >
              https://frontend-mocha-three-96.vercel.app
            </div>
            <div
              style={{
                display: 'flex',
                gap: 10,
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(SITE_URL);
                    r(true);
                    setTimeout(() => r(false), 1800);
                  } catch {
                    r(false);
                  }
                }}
              >
                {n ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                {n ? 'Link Copied' : 'Copy Link'}
              </button>
              <a
                href="https://frontend-mocha-three-96.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                {'Open Live '}
                <ExternalLinkIcon size={14} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
