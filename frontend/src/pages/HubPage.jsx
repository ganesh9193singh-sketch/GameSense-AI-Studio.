import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpenIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CircleCheckIcon,
  CopyIcon,
  DatabaseIcon,
  SmartphoneIcon,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { ghe, hhe, mhe } from '../data/gameData.js';
import { SITE_URL } from '../components/QrModal.jsx';

export function HubPage() {
  let [e, t] = useState(false);
  let [n, r] = useState(0);
  return (
    <div
      className="page-wrap"
      style={{
        paddingTop: 0,
      }}
    >
      <section
        style={{
          padding: '54px 0 40px',
          marginBottom: 36,
          borderBottom: '1px solid var(--border)',
          background:
            'linear-gradient(180deg, rgba(7,7,9,0.72) 0%, rgba(7,7,9,0.97) 100%), url(/images/hero-bg.jpg) center/cover no-repeat',
        }}
      >
        <div className="container">
          <motion.div
            className="page-header"
            style={{
              marginBottom: 0,
            }}
            initial={{
              opacity: 0,
              y: 14,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.45,
            }}
          >
            <div className="page-eyebrow">{'For Teachers & Judges'}</div>
            <h1 className="page-title heading-3d">Teacher Hub</h1>
            <p className="page-subtitle">
              Clean summary of the 5 CSV datasets, combined dataset, reviewed
              notebook, verification checklist, and instant mobile QR code.
            </p>
          </motion.div>
        </div>
      </section>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 22,
            marginBottom: 34,
          }}
        >
          <motion.div
            className="surface"
            style={{
              padding: 26,
            }}
            initial={{
              opacity: 0,
              y: 16,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.4,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 16,
              }}
            >
              <CircleCheckIcon size={20} color="var(--positive)" />
              <h2
                style={{
                  fontSize: '1.25rem',
                }}
              >
                Project Audit Checklist
              </h2>
            </div>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {ghe.map((e) => (
                <li
                  key={e}
                  style={{
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start',
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <CircleCheckIcon
                    size={16}
                    color="var(--accent)"
                    style={{
                      flexShrink: 0,
                      marginTop: 3,
                    }}
                  />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            className="surface"
            style={{
              padding: 26,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 14,
            }}
            initial={{
              opacity: 0,
              y: 16,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.4,
              delay: 0.08,
            }}
          >
            <div className="badge badge-accent">
              <SmartphoneIcon size={13} />
              {' Mobile Live App'}
            </div>
            <div
              style={{
                padding: 14,
                borderRadius: 18,
                background: '#f4f2ec',
              }}
            >
              <QRCodeSVG
                value={SITE_URL}
                size={168}
                bgColor="#f4f2ec"
                fgColor="#070709"
                level="M"
              />
            </div>
            <div
              className="mono subtle"
              style={{
                fontSize: '0.72rem',
                wordBreak: 'break-all',
              }}
            >
              {SITE_URL}
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(SITE_URL);
                  t(true);
                  setTimeout(() => t(false), 1600);
                } catch {
                  t(false);
                }
              }}
            >
              {e ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              {e ? 'Copied Live URL' : 'Copy Live Link'}
            </button>
          </motion.div>
        </div>
        <motion.div
          className="surface"
          style={{
            padding: 26,
            marginBottom: 34,
          }}
          initial={{
            opacity: 0,
            y: 16,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.4,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 18,
            }}
          >
            <BookOpenIcon size={20} color="var(--accent-2)" />
            <h2
              style={{
                fontSize: '1.25rem',
              }}
            >
              Reviewed Notebook Walkthrough (114 Cells • 20 Steps)
            </h2>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            {hhe.map((e, t) => {
              let i = n === t;
              return (
                <div
                  key={e.phase}
                  className="surface-elevated"
                  style={{
                    overflow: 'hidden',
                    borderColor: i ? 'rgba(94,234,212,0.38)' : undefined,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => r(i ? -1 : t)}
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--text)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontWeight: 600,
                      fontSize: '0.94rem',
                    }}
                  >
                    <span>{e.phase}</span>
                    {i ? (
                      <ChevronUpIcon size={16} color="var(--accent-2)" />
                    ) : (
                      <ChevronDownIcon size={16} />
                    )}
                  </button>
                  {i && (
                    <motion.div
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: 1,
                      }}
                      style={{
                        padding: '0 18px 16px',
                        fontSize: '0.88rem',
                        color: 'var(--text-muted)',
                        lineHeight: 1.65,
                      }}
                    >
                      {e.detail}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
        <motion.div
          className="surface"
          style={{
            padding: 26,
            overflowX: 'auto',
          }}
          initial={{
            opacity: 0,
            y: 16,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.4,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 16,
            }}
          >
            <DatabaseIcon size={20} color="var(--accent)" />
            <h2
              style={{
                fontSize: '1.25rem',
              }}
            >
              {'5 CSVs, Combined Dataset & Code File'}
            </h2>
          </div>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '0.9rem',
              minWidth: 520,
            }}
          >
            <thead>
              <tr
                style={{
                  borderBottom: '1px solid var(--border-strong)',
                  textAlign: 'left',
                }}
                className="mono subtle"
              >
                <th
                  style={{
                    padding: '12px 10px',
                  }}
                >
                  File
                </th>
                <th
                  style={{
                    padding: '12px 10px',
                  }}
                >
                  Type
                </th>
                <th
                  style={{
                    padding: '12px 10px',
                  }}
                >
                  Size
                </th>
                <th
                  style={{
                    padding: '12px 10px',
                  }}
                >
                  Rows / Info
                </th>
              </tr>
            </thead>
            <tbody>
              {mhe.map((e) => (
                <tr
                  key={e.name}
                  style={{
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <td
                    style={{
                      padding: '12px 10px',
                    }}
                    className="mono"
                  >
                    {e.name}
                  </td>
                  <td
                    style={{
                      padding: '12px 10px',
                    }}
                  >
                    <span
                      className="badge"
                      style={{
                        fontSize: '0.72rem',
                      }}
                    >
                      {e.tag}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: '12px 10px',
                    }}
                    className="mono muted"
                  >
                    {e.size}
                  </td>
                  <td
                    style={{
                      padding: '12px 10px',
                    }}
                    className="mono"
                  >
                    {e.rows}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </div>
  );
}
