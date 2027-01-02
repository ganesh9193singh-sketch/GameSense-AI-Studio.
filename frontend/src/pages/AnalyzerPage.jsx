import { Component, useState } from 'react';
import {
  RotateCcwIcon,
  ScaleIcon,
  ShuffleIcon,
  SparklesIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  TriangleExclamationPointIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { analyzeSentimentDemo } from '../utils/sentimentDemo.js';

export var SAMPLE_REVIEWS = [
  {
    label: 'Positive RPG',
    text: 'Absolute masterpiece. The story is deeply immersive, combat feels smooth and rewarding, and it is easily worth every hour. Definitely recommend it to any RPG fan.',
  },
  {
    label: 'Negative Launch',
    text: 'Broken and buggy right now. Constant crashes, clunky controls, and repetitive missions make it frustrating and unplayable. Very disappointing.',
  },
  {
    label: 'Mixed Experience',
    text: 'Great atmosphere and beautiful visuals, but the gameplay loop gets slow and tedious after a few hours with some annoying glitches.',
  },
];
export function AnalyzerPage() {
  let [e, t] = useState(SAMPLE_REVIEWS[0].text);
  let [n, r] = useState(() => analyzeSentimentDemo(SAMPLE_REVIEWS[0].text));
  let [i, a] = useState('');
  let o = (t) => {
    t.preventDefault();
    !e.trim() || e.trim().length < 5
      ? a('Please enter at least a short review sentence to analyze.')
      : (a(''), r(analyzeSentimentDemo(e)));
  };
  let s =
    n?.sentiment === 'Positive'
      ? 'var(--positive)'
      : n?.sentiment === 'Negative'
        ? 'var(--negative)'
        : 'var(--warning)';
  let Component =
    n?.sentiment === 'Positive'
      ? ThumbsUpIcon
      : n?.sentiment === 'Negative'
        ? ThumbsDownIcon
        : ScaleIcon;
  return (
    <div className="page-wrap">
      <div className="container">
        <div className="page-header">
          <div className="page-eyebrow">NLP Sentiment Sandbox</div>
          <h1 className="page-title">AI Review Analyzer</h1>
          <p className="page-subtitle">
            Paste any player review to preview sentiment classification,
            demonstration confidence scoring, and detected polarity keywords.
          </p>
        </div>
        <div className="demo-banner">
          <TriangleExclamationPointIcon
            size={18}
            style={{
              flexShrink: 0,
              marginTop: 2,
            }}
          />
          <div>
            <strong>Demonstration Mode — Not a Trained ML Model Yet:</strong>
            {
              ' Results below use a transparent client-side keyword lexicon for UI preview only. Real predictions will connect to'
            }{' '}
            <strong>Logistic Regression</strong>
            {' and '}
            <strong>Multinomial Naive Bayes</strong>
            {' models trained on'} <code>train.csv</code>
            {' (7,980 reviews) via FastAPI.'}
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 24,
            alignItems: 'start',
          }}
        >
          <form
            onSubmit={o}
            className="surface"
            style={{
              padding: 26,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
              }}
            >
              <label
                className="label"
                htmlFor="review-input"
                style={{
                  marginBottom: 0,
                }}
              >
                Game Review Text
              </label>
              <span className="badge badge-demo">DEMO MODE</span>
            </div>
            <textarea
              id="review-input"
              className="textarea"
              placeholder="Write or paste a game review here..."
              value={e}
              onChange={(e) => t(e.target.value)}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 8,
              }}
            >
              <span
                className="mono subtle"
                style={{
                  fontSize: '0.74rem',
                }}
              >
                {e.length}
                {' characters'}
              </span>
              <button
                type="button"
                className="mono"
                onClick={() => {
                  let e =
                    SAMPLE_REVIEWS[
                      Math.floor(Math.random() * SAMPLE_REVIEWS.length)
                    ];
                  t(e.text);
                  a('');
                  r(analyzeSentimentDemo(e.text));
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--accent-2)',
                  fontSize: '0.76rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <ShuffleIcon size={12} />
                {' Try Random Sample'}
              </button>
            </div>
            {i && (
              <p
                style={{
                  color: 'var(--negative)',
                  fontSize: '0.84rem',
                  marginTop: 8,
                }}
              >
                {i}
              </p>
            )}
            <div
              style={{
                marginTop: 14,
              }}
            >
              <span
                className="label"
                style={{
                  marginBottom: 6,
                }}
              >
                Load a sample review
              </span>
              <div className="chip-group">
                {SAMPLE_REVIEWS.map((e) => (
                  <button
                    key={e.label}
                    type="button"
                    className="chip"
                    onClick={() => {
                      t(e.text);
                      a('');
                      r(analyzeSentimentDemo(e.text));
                    }}
                  >
                    {e.label}
                  </button>
                ))}
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: 10,
                marginTop: 22,
              }}
            >
              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  flex: 1,
                }}
              >
                <SparklesIcon size={16} />
                Analyze Review
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  t('');
                  r(null);
                  a('');
                }}
                aria-label="Clear review input"
              >
                <RotateCcwIcon size={16} />
              </button>
            </div>
          </form>
          <AnimatePresence mode="wait">
            {n ? (
              <motion.div
                key={`${n.sentiment}-${n.score}-${n.wordCount}`}
                className="surface"
                style={{
                  padding: 26,
                }}
                initial={{
                  opacity: 0,
                  y: 14,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -10,
                }}
                transition={{
                  duration: 0.25,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 20,
                  }}
                >
                  <span
                    className="label"
                    style={{
                      marginBottom: 0,
                    }}
                  >
                    Demo Analysis Result
                  </span>
                  <span
                    className="mono subtle"
                    style={{
                      fontSize: '0.78rem',
                    }}
                  >
                    {n.wordCount}
                    {' words'}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    marginBottom: 24,
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      display: 'grid',
                      placeItems: 'center',
                      background: `${s}1a`,
                      border: `1px solid ${s}55`,
                      color: s,
                      flexShrink: 0,
                    }}
                  >
                    <Component size={26} />
                  </div>
                  <div>
                    <div
                      className="subtle mono"
                      style={{
                        fontSize: '0.74rem',
                      }}
                    >
                      PREDICTED POLARITY (DEMO)
                    </div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: '1.9rem',
                        fontWeight: 700,
                        color: s,
                      }}
                    >
                      {n.sentiment}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    marginBottom: 22,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.84rem',
                      marginBottom: 8,
                    }}
                  >
                    <span className="muted">Demo Confidence Estimate</span>
                    <span
                      className="mono"
                      style={{
                        fontWeight: 600,
                      }}
                    >
                      {n.confidence}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 10,
                      borderRadius: 999,
                      background: 'rgba(255,255,255,0.08)',
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{
                        width: 0,
                      }}
                      animate={{
                        width: `${n.confidence}%`,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: 'easeOut',
                      }}
                      style={{
                        height: '100%',
                        background: s,
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                    marginBottom: 22,
                  }}
                >
                  <div
                    className="surface-elevated"
                    style={{
                      padding: 14,
                    }}
                  >
                    <div
                      className="subtle mono"
                      style={{
                        fontSize: '0.72rem',
                      }}
                    >
                      POSITIVE SIGNALS
                    </div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        color: 'var(--positive)',
                        marginTop: 4,
                      }}
                    >
                      {n.positiveHits}
                    </div>
                  </div>
                  <div
                    className="surface-elevated"
                    style={{
                      padding: 14,
                    }}
                  >
                    <div
                      className="subtle mono"
                      style={{
                        fontSize: '0.72rem',
                      }}
                    >
                      NEGATIVE SIGNALS
                    </div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        color: 'var(--negative)',
                        marginTop: 4,
                      }}
                    >
                      {n.negativeHits}
                    </div>
                  </div>
                </div>
                <div>
                  <span className="label">Detected Keywords</span>
                  {n.keywords.length === 0 ? (
                    <p
                      className="subtle"
                      style={{
                        fontSize: '0.86rem',
                      }}
                    >
                      No lexicon keywords detected — add descriptive opinion
                      words to see signals.
                    </p>
                  ) : (
                    <div className="chip-group">
                      {n.keywords.map((e) => (
                        <span
                          key={e.word}
                          className="badge mono"
                          style={{
                            color:
                              e.polarity === 'positive'
                                ? 'var(--positive)'
                                : 'var(--negative)',
                            borderColor:
                              e.polarity === 'positive'
                                ? 'rgba(52,211,153,0.4)'
                                : 'rgba(251,113,133,0.4)',
                            background:
                              e.polarity === 'positive'
                                ? 'rgba(52,211,153,0.08)'
                                : 'rgba(251,113,133,0.08)',
                          }}
                        >
                          {e.word}
                          {' ×'}
                          {e.count}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <div
                className="surface"
                style={{
                  padding: 48,
                  textAlign: 'center',
                }}
              >
                <p className="muted">
                  Enter a review on the left and click Analyze Review to inspect
                  results.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
