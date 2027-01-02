import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SendIcon,
  SquareIcon,
  Volume2Icon,
  VolumeXIcon,
  XIcon,
} from 'lucide-react';

export var ASSISTANT_PROMPTS = [
  'Explain this project',
  'Verified Dataset Facts',
  'ML Model & Metrics',
  'Why Not Anonymous?',
  'About This Platform',
  'Limitations & Future',
];
export function getAssistantReply(e) {
  let t = e.toLowerCase();
  return t.includes('csv') ||
    t.includes('dataset') ||
    t.includes('data') ||
    t.includes('file') ||
    t.includes('anonymous')
    ? `Verified GameSense AI dataset facts:
• PC Catalogue: 68,796 games (68,795 unique).
• Labeled Steam Reviews: 11,400 total — train 7,980, validation 1,710, test 1,710.
• anonymous_reviews.csv is mostly a copy of these splits and is excluded from training and charts as new data.
• Catalogue id is NOT Steam app_id — never join them by ID.`
    : t.includes('notebook') ||
        t.includes('audit') ||
        t.includes('ipynb') ||
        t.includes('finding') ||
        t.includes('clean')
      ? `In the reviewed notebook (114 cells, 20 steps):
• Cross-split check found 25 short texts shared across splits with zero conflicting labels.
• Missing ratings and playtimes are shown honestly as "Not available".
• Catalogue has no release year and no game artwork.`
      : t.includes('model') ||
          t.includes('ml') ||
          t.includes('machine') ||
          t.includes('tfidf') ||
          t.includes('pipeline') ||
          t.includes('logistic') ||
          t.includes('metric') ||
          t.includes('f1') ||
          t.includes('accuracy')
        ? `Sentiment ML pipeline:
• TF-IDF (words 1–2 and character 2–5) + Logistic Regression (C=10, class_weight="balanced").
• Validation macro-F1: 0.837
• Test macro-F1: 0.835
• Test accuracy: 91.6%
• Compared with: majority baseline, Complement Naive Bayes, and Linear SVM.
• Analyzer runs in clearly labelled DEMO MODE until the FastAPI backend is connected.`
        : t.includes('about') ||
            t.includes('platform') ||
            t.includes('creator') ||
            t.includes('who') ||
            t.includes('resume')
          ? 'GameSense AI Studio is an interactive 3D gaming intelligence platform built for a Data Science Competition. It pairs 68,796 PC games (68,795 unique) and 11,400 labeled Steam reviews with a 3D project core, 3D optical disc archive, visual gallery, Teacher Hub, and transparent ML demo tools.'
          : t.includes('limit') ||
              t.includes('future') ||
              t.includes('scope') ||
              t.includes('weak')
            ? 'Key limitations: the dataset has no release year and no game artwork, many ratings and playtimes are missing ("Not available"), negative reviews are ~14% of labeled data, and sarcasm or mixed opinions are the hardest cases. VGChartz sales results belong to a separate project.'
            : 'Ultron here. I am here to explain the project. GameSense AI covers 68,796 PC games (68,795 unique) and 11,400 labeled Steam reviews (test accuracy 91.6%, test macro-F1 0.835). Ask me about dataset facts, ML models, limitations, or platform features.';
}
export function UltronAssistant() {
  let [e, t] = useState(false);
  let [n, r] = useState(true);
  let [i, a] = useState(false);
  let [o, s] = useState('');
  let [c, l] = useState([
    {
      role: 'assistant',
      text: 'Ultron here. I am here to explain the project. Ask me anything about the dataset facts, ML pipeline, metrics, or how this platform works.',
    },
  ]);
  let u = useRef(null);
  let d = useCallback(() => {
    typeof window < 'u' &&
      'speechSynthesis' in window &&
      window.speechSynthesis.cancel();
    a(false);
  }, []);
  let f = useCallback((e) => {
    if (typeof window < 'u' && 'speechSynthesis' in window)
      try {
        window.speechSynthesis.cancel();
        let t = new SpeechSynthesisUtterance(e);
        t.lang = 'en-US';
        t.rate = 1.02;
        t.pitch = 1;
        let n = window.speechSynthesis.getVoices();
        let r =
          n.find((e) =>
            /liam|ryan|andrew|guy|alex|sam|mark|google us english/i.test(
              e.name,
            ),
          ) || n.find((e) => e.lang?.startsWith('en'));
        r && (t.voice = r);
        t.onstart = () => a(true);
        t.onend = () => a(false);
        t.onerror = () => a(false);
        window.speechSynthesis.speak(t);
      } catch {
        a(false);
      }
  }, []);
  let p = useCallback(
    (e) => {
      if (!n) return;
      let t = e.replace(/[•]/g, ', ').replace(/_/g, ' ').replace(/\n+/g, '. ');
      d();
      f(t);
    },
    [n, d, f],
  );
  useEffect(() => () => d(), [d]);
  useEffect(() => {
    e && c.length === 1 && n && p(c[0].text);
    e || d();
  }, [e]);
  useEffect(() => {
    u.current?.scrollIntoView({
      behavior: 'smooth',
    });
  }, [c, e]);
  let m = (e) => {
    let t = e.trim();
    if (!t) return;
    let n = getAssistantReply(t);
    l((e) => [
      ...e,
      {
        role: 'user',
        text: t,
      },
      {
        role: 'assistant',
        text: n,
      },
    ]);
    s('');
    p(n);
  };
  return (
    <div
      style={{
        position: 'fixed',
        right: 22,
        bottom: 22,
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 12,
      }}
    >
      <AnimatePresence>
        {e && (
          <motion.div
            initial={{
              opacity: 0,
              y: 24,
              scale: 0.92,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 16,
              scale: 0.92,
            }}
            transition={{
              type: 'spring',
              stiffness: 280,
              damping: 24,
            }}
            style={{
              width: 'min(400px, calc(100vw - 32px))',
              height: 'min(540px, calc(100vh - 110px))',
              background: 'linear-gradient(180deg, #0b080b 0%, #07070b 100%)',
              border: '1px solid rgba(251, 113, 133, 0.5)',
              borderRadius: 20,
              boxShadow:
                '0 26px 80px rgba(0,0,0,0.82), 0 0 38px rgba(251,113,133,0.18)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
            role="dialog"
            aria-label="Ultron Project Explainer"
          >
            <div
              style={{
                padding: '14px 16px',
                borderBottom: '1px solid rgba(251,113,133,0.2)',
                background:
                  'linear-gradient(90deg, rgba(251,113,133,0.16), rgba(20,10,16,0.9))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <motion.div
                  className="ultron-core-mini"
                  animate={
                    i
                      ? {
                          scale: [1, 1.35, 1],
                        }
                      : {
                          scale: 1,
                        }
                  }
                  transition={
                    i
                      ? {
                          repeat: 1 / 0,
                          duration: 0.55,
                        }
                      : {}
                  }
                  aria-hidden="true"
                />
                <div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: '#fff',
                      letterSpacing: '0.09em',
                    }}
                  >
                    ULTRON HERE
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.64rem',
                      color: 'var(--negative)',
                    }}
                  >
                    {i ? 'SPEAKING...' : 'TO EXPLAIN THE PROJECT'}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {i && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      height: 18,
                      marginRight: 4,
                    }}
                    aria-hidden="true"
                  >
                    {[0, 0.12, 0.24, 0.08].map((e, t) => (
                      <motion.span
                        key={t}
                        style={{
                          width: 3,
                          borderRadius: 2,
                          background: 'var(--negative)',
                          display: 'block',
                        }}
                        animate={{
                          height: ['4px', '16px', '6px', '14px', '4px'],
                        }}
                        transition={{
                          repeat: 1 / 0,
                          duration: 0.7,
                          delay: e,
                        }}
                      />
                    ))}
                  </div>
                )}
                {i && (
                  <button
                    type="button"
                    onClick={d}
                    title="Stop speaking"
                    aria-label="Stop speaking"
                    style={{
                      border: '1px solid rgba(251,113,133,0.45)',
                      background: 'rgba(251,113,133,0.16)',
                      color: 'var(--negative)',
                      borderRadius: 999,
                      padding: 5,
                      display: 'grid',
                      placeItems: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <SquareIcon size={12} fill="currentColor" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    n && d();
                    r((e) => !e);
                  }}
                  title={n ? 'Mute voice' : 'Unmute voice'}
                  aria-label={n ? 'Mute voice' : 'Unmute voice'}
                  style={{
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: n
                      ? 'rgba(251,113,133,0.16)'
                      : 'rgba(255,255,255,0.05)',
                    color: n ? 'var(--negative)' : 'var(--text-muted)',
                    borderRadius: 999,
                    padding: 6,
                    display: 'grid',
                    placeItems: 'center',
                    cursor: 'pointer',
                  }}
                >
                  {n ? <Volume2Icon size={14} /> : <VolumeXIcon size={14} />}
                </button>
                <button
                  type="button"
                  onClick={() => t(false)}
                  aria-label="Close Ultron"
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'grid',
                    placeItems: 'center',
                    padding: 4,
                  }}
                >
                  <XIcon size={17} />
                </button>
              </div>
            </div>
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              {c.map((e, t) => (
                <motion.div
                  key={t}
                  initial={{
                    opacity: 0,
                    y: 10,
                    scale: 0.98,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  transition={{
                    duration: 0.24,
                  }}
                  style={{
                    alignSelf: e.role === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '88%',
                    padding: '10px 13px',
                    borderRadius:
                      e.role === 'user'
                        ? '14px 14px 4px 14px'
                        : '14px 14px 14px 4px',
                    background:
                      e.role === 'user'
                        ? 'var(--accent)'
                        : 'rgba(255,255,255,0.05)',
                    color:
                      e.role === 'user' ? 'var(--accent-ink)' : 'var(--text)',
                    border:
                      e.role === 'user'
                        ? 'none'
                        : '1px solid rgba(251,113,133,0.24)',
                    fontSize: '0.82rem',
                    lineHeight: 1.55,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {e.text}
                </motion.div>
              ))}
              <div ref={u} />
            </div>
            <div
              style={{
                padding: '8px 12px',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                gap: 6,
                overflowX: 'auto',
              }}
            >
              {ASSISTANT_PROMPTS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => m(e)}
                  className="mono"
                  style={{
                    flex: '0 0 auto',
                    border: '1px solid rgba(251,113,133,0.28)',
                    background: 'rgba(251,113,133,0.08)',
                    color: '#fda4af',
                    borderRadius: 999,
                    padding: '4px 10px',
                    fontSize: '0.68rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {e}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                m(o);
              }}
              style={{
                padding: 10,
                borderTop: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                gap: 8,
                background: '#06070a',
              }}
            >
              <input
                className="input"
                style={{
                  height: 38,
                  borderRadius: 999,
                  fontSize: '0.84rem',
                }}
                placeholder="Ask Ultron to explain..."
                value={o}
                onChange={(e) => s(e.target.value)}
              />
              <button
                type="submit"
                aria-label="Send message"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'var(--negative)',
                  color: '#0a0708',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <SendIcon size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        onClick={() => t((e) => !e)}
        aria-label={e ? 'Close Ultron' : 'Open Ultron'}
        className="ultron-orb-btn"
        whileHover={{
          scale: 1.1,
        }}
        whileTap={{
          scale: 0.94,
        }}
      >
        {e ? (
          <XIcon size={20} />
        ) : (
          <motion.span
            style={{
              display: 'grid',
              placeItems: 'center',
            }}
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              repeat: 1 / 0,
              duration: 9,
              ease: 'linear',
            }}
          >
            <span
              style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                border: '2px dashed rgba(251,113,133,0.9)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#fb7185',
                }}
              />
            </span>
          </motion.span>
        )}
      </motion.button>
    </div>
  );
}
