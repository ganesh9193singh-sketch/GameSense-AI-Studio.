import {
  ArrowUpRightIcon,
  AwardIcon,
  BookOpenIcon,
  BriefcaseIcon,
  CameraIcon,
  ChartColumnIcon,
  CircleCheckIcon,
  CodeXmlIcon,
  CompassIcon,
  CpuIcon,
  EyeIcon,
  GlobeIcon,
  GraduationCapIcon,
  LayersIcon,
  LightbulbIcon,
  LockIcon,
  MailIcon,
  MapPinIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
  ZapIcon,
} from 'lucide-react';
import { Component, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export var LINKEDIN_URL = 'https://linkedin.com/in/ganesh-singh-b268453a3',
  yhe = [
    {
      category: 'Frontend & 3D Graphics',
      color: 'var(--accent)',
      items: [
        {
          name: 'React 19 + Vite',
          detail: 'Fast component architecture and optimized production builds',
        },
        {
          name: 'Three.js + React Three Fiber',
          detail: '3D GameSense AI Studio title emblem and optical CD archive',
        },
        {
          name: 'Drei & Framer Motion',
          detail: 'Studio lighting, smooth transitions, and 3D tilt cards',
        },
        {
          name: 'Lucide Icons & Custom CSS',
          detail:
            'Crisp iconography, Syne display typography, and dark glass surfaces',
        },
      ],
    },
    {
      category: 'Data & Visualization',
      color: 'var(--accent-2)',
      items: [
        {
          name: 'Pandas & NumPy',
          detail:
            'Cleaning, deduplication, split validation, and summary extraction',
        },
        {
          name: 'Recharts',
          detail:
            'Interactive bar charts for genres, ratings, platforms, and sentiment',
        },
        {
          name: 'Strict Split Discipline',
          detail:
            'Separate train (7,980), validation (1,710), and test (1,710) evaluation',
        },
        {
          name: 'Read-Only Frontend Snapshots',
          detail:
            'Fast loading summaries with zero accidental mutation of source data',
        },
      ],
    },
    {
      category: 'ML & Backend Architecture',
      color: 'var(--positive)',
      items: [
        {
          name: 'TF-IDF (Words 1–2 + Char 2–5)',
          detail:
            'Captures gaming slang, n-grams, and small spelling variations',
        },
        {
          name: 'Logistic Regression (C=10, balanced)',
          detail:
            'Validation macro-F1 0.837, test macro-F1 0.835, test accuracy 91.6%',
        },
        {
          name: 'Fair Model Benchmarking',
          detail:
            'Compared against majority baseline, Complement Naive Bayes, and Linear SVM',
        },
        {
          name: 'FastAPI Architecture',
          detail:
            'Clean backend separation keeping any future API keys off the client',
        },
      ],
    },
    {
      category: 'Experience & Accessibility',
      color: '#c4b5fd',
      items: [
        {
          name: 'Mobile QR Quick Access',
          detail:
            'One-scan QR code opening the live site on any phone or tablet',
        },
        {
          name: 'Ultron Voice Guide',
          detail:
            'Built-in speaking assistant explaining metrics, features, and limitations',
        },
        {
          name: 'Responsive Dark Studio UI',
          detail:
            'High-contrast typography, keyboard focus states, and mobile drawer',
        },
        {
          name: 'Honest Demo Labelling',
          detail:
            'Clearly shows DEMO MODE whenever the live backend model is offline',
        },
      ],
    },
  ],
  bhe = [
    {
      icon: ShieldCheckIcon,
      title: 'Strict Data Integrity',
      desc: 'Never mixes duplicate copies into training or charts, never joins mismatched IDs, and labels missing values as "Not available".',
      color: 'var(--positive)',
    },
    {
      icon: EyeIcon,
      title: 'Zero Black-Box Claims',
      desc: 'Clearly distinguishes between live ML backend predictions and DEMO MODE previews so users and judges always know what is running.',
      color: 'var(--accent)',
    },
    {
      icon: ChartColumnIcon,
      title: 'Macro-F1 Over Vanity Metrics',
      desc: 'Because positive reviews dominate (~86%), the model optimizes balanced macro-F1 (0.835 test) instead of misleading raw accuracy alone.',
      color: 'var(--accent-2)',
    },
    {
      icon: ZapIcon,
      title: '3D Platform Feel, Not a Dry Sheet',
      desc: 'Turns data science into an engaging gaming studio experience with a 3D project emblem, spinning CD archive, and smooth animations.',
      color: '#c4b5fd',
    },
    {
      icon: LockIcon,
      title: 'No Ads, Trackers or Clutter',
      desc: 'Focused cleanly on game discovery, review sentiment insight, and transparent project evaluation without distracting popups.',
      color: 'var(--warning)',
    },
    {
      icon: GlobeIcon,
      title: 'Ready for Live Demos Anywhere',
      desc: 'Responsive desktop & mobile layout paired with instant QR code sharing and an on-demand speaking guide.',
      color: '#60a5fa',
    },
  ],
  xhe = [
    {
      feature: 'Discovery Experience',
      typical: 'Static lists or noisy store grids full of ads and popups',
      gamesense:
        'Immersive 3D galaxy studio, instant search, filters, and 3D CD archive',
    },
    {
      feature: 'Data Transparency',
      typical: 'Hides missing values or mixes duplicate reviews into stats',
      gamesense:
        'Honest missing-value labels ("Not available") and strict split hygiene',
    },
    {
      feature: 'Review Sentiment Honesty',
      typical: 'Claims "AI-powered" with no clear explanation or mode badge',
      gamesense:
        'Clearly labels DEMO MODE until the real FastAPI ML model is connected',
    },
    {
      feature: 'ML Evaluation Rigor',
      typical: 'Shows a single accuracy number on imbalanced data',
      gamesense:
        'Compares 4 models using macro-F1 (0.837 val / 0.835 test) and 91.6% accuracy',
    },
    {
      feature: 'Presentation & Teaching Ready',
      typical: 'Requires digging through raw code to understand the project',
      gamesense:
        'Includes a built-in Teacher Hub, interactive charts, and Ultron voice guide',
    },
    {
      feature: 'Cross-Device Access',
      typical: 'Desktop-only student dashboards with cramped layouts',
      gamesense: 'Responsive React UI with one-scan Mobile QR code access',
    },
  ],
  She = [
    {
      icon: CompassIcon,
      title: 'For Players',
      color: 'var(--accent)',
      steps: [
        'Search any game or genre right from the Home screen for instant matches.',
        'Filter PC titles by genre, platform, rating, and playtime in Explore & Discover.',
        'Test game reviews in the Analyzer to inspect positive vs. negative signals.',
      ],
    },
    {
      icon: CodeXmlIcon,
      title: 'For Developers & Analysts',
      color: 'var(--accent-2)',
      steps: [
        'Explore real genre, rating, platform, and labeled sentiment split charts.',
        'Compare how similar titles overlap by genre tags and summary descriptions.',
        'Build on the separated React + FastAPI architecture for live model serving.',
      ],
    },
    {
      icon: BookOpenIcon,
      title: 'For Teachers & Judges',
      color: 'var(--positive)',
      steps: [
        'Inspect objectives, model comparisons, and honest limitations in Teacher Hub.',
        'Scan the built-in QR code to open and test the live website on any phone.',
        'Ask the Ultron voice assistant for quick explanations of metrics and design choices.',
      ],
    },
  ],
  Che = [
    {
      label: 'PC Games Catalogue',
      value: '68,796',
      note: '68,795 unique titles',
    },
    {
      label: 'Labeled Steam Reviews',
      value: '11,400',
      note: 'Train 7,980 • Val 1,710 • Test 1,710',
    },
    {
      label: 'Test Macro-F1',
      value: '0.835',
      note: 'Validation macro-F1: 0.837',
    },
    {
      label: 'Test Accuracy',
      value: '91.6%',
      note: 'TF-IDF + LogReg (C=10, balanced)',
    },
  ],
  whe = [
    {
      group: 'SQL',
      items: [
        'MySQL',
        'MySQL Workbench',
        'JOINs',
        'GROUP BY / HAVING',
        'Aggregate Functions',
        'NULL Handling',
      ],
    },
    {
      group: 'Python',
      items: [
        'Pandas',
        'NumPy',
        'Matplotlib',
        'Seaborn',
        'Regex',
        'Jupyter Notebook',
      ],
    },
    {
      group: 'BI & Visualization',
      items: [
        'Power BI',
        'DAX',
        'Data Modeling',
        'Microsoft Excel',
        'KPI Reporting',
      ],
    },
    {
      group: 'Analysis',
      items: [
        'Data Cleaning',
        'EDA',
        'Descriptive Stats',
        'Correlation Analysis',
        'Data Storytelling',
      ],
    },
    {
      group: 'Web & AI',
      items: [
        'React + Vite',
        'Three.js',
        'FastAPI Architecture',
        'Scikit-learn',
        'Prompt Engineering',
      ],
    },
  ],
  The = [
    {
      degree: 'Postgraduate Program in Data Science, AI and Analytics',
      school: 'Imarticus Learning, Mumbai',
      period: 'Expected Feb 2027',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA) — 68%',
      school: 'Yashwantrao Chavan Maharashtra Open University (YCMOU)',
      period: '2026',
    },
    {
      degree: 'Higher Secondary (12th) — 68%',
      school: 'Shree N. D. Bhuta Junior College, Maharashtra',
      period: '2023',
    },
  ];
export function AboutPage() {
  let [e, t] = useState(() => {
    try {
      return localStorage.getItem('gamesense_creator_portrait') || null;
    } catch {
      return null;
    }
  });
  let n = useRef(null);
  return (
    <div
      className="page-wrap"
      style={{
        paddingTop: 0,
      }}
    >
      <section
        style={{
          padding: '58px 0 48px',
          marginBottom: 42,
          borderBottom: '1px solid var(--border)',
          background:
            'linear-gradient(180deg, rgba(6,7,10,0.78) 0%, rgba(6,7,10,0.95) 100%), url(/images/hero-bg.jpg) center/cover no-repeat',
        }}
      >
        <div className="container">
          <motion.div
            initial={{
              opacity: 0,
              y: 18,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.55,
            }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 32,
              alignItems: 'center',
            }}
          >
            <div
              style={{
                gridColumn: 'span 2',
                minWidth: 0,
              }}
            >
              <div className="page-eyebrow">
                About Our Project • Creator Profile
              </div>
              <h1
                className="heading-3d"
                style={{
                  fontSize: 'clamp(2.5rem, 5.8vw, 4.2rem)',
                  fontWeight: 700,
                  lineHeight: 1.02,
                  marginBottom: 18,
                }}
              >
                {'Ganesh '}
                <span
                  style={{
                    color: 'var(--accent)',
                  }}
                >
                  Singh.
                </span>
              </h1>
              <p
                className="muted"
                style={{
                  fontSize: '1.05rem',
                  maxWidth: 680,
                  lineHeight: 1.72,
                  marginBottom: 24,
                }}
              >
                {'Creator of '}
                <strong>GameSense AI Studio</strong>
                {
                  ' — an interactive 3D gaming intelligence platform built for a Data Science Competition. Data Analyst and BCA graduate (2026) based in Mumbai, Maharashtra, turning structured analytics and machine learning into engaging digital products.'
                }
              </p>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <BriefcaseIcon size={15} />
                  LinkedIn Profile
                  <ArrowUpRightIcon size={14} />
                </a>
                <a
                  href="mailto:ganesh9193singh@gmail.com"
                  className="btn btn-secondary btn-sm"
                >
                  <MailIcon size={15} />
                  ganesh9193singh@gmail.com
                </a>
                <span
                  className="badge mono"
                  style={{
                    padding: '8px 14px',
                  }}
                >
                  <MapPinIcon size={13} />
                  {' Mumbai, Maharashtra'}
                </span>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  rotateY: -28,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  rotateY: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  rotateY: 6,
                  rotateX: 4,
                  scale: 1.03,
                }}
                style={{
                  width: 248,
                  height: 320,
                  borderRadius: 22,
                  overflow: 'hidden',
                  border: '1.5px solid rgba(245,196,81,0.45)',
                  background: '#050608',
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                  boxShadow:
                    '0 28px 65px rgba(0,0,0,0.72), 0 0 36px rgba(245,196,81,0.14), 0 0 22px rgba(94,234,212,0.12)',
                }}
              >
                <img
                  src={e || '/images/ganesh-character.jpg'}
                  alt="Ganesh Singh"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(5,6,8,0) 58%, rgba(5,6,8,0.92) 100%)',
                    pointerEvents: 'none',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: 14,
                    right: 14,
                    bottom: 14,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    pointerEvents: 'none',
                  }}
                >
                  <div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.66rem',
                        color: 'var(--accent)',
                        letterSpacing: '0.1em',
                      }}
                    >
                      CREATOR CARD
                    </div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: '1.12rem',
                        fontWeight: 700,
                        color: '#fff',
                      }}
                    >
                      Ganesh Singh
                    </div>
                  </div>
                  <span
                    className="badge badge-cyan mono"
                    style={{
                      fontSize: '0.64rem',
                      padding: '2px 7px',
                    }}
                  >
                    DATA AI
                  </span>
                </div>
              </motion.div>
              <input
                ref={n}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  let n = e.target.files?.[0];
                  if (!n) return;
                  let r = new FileReader();
                  r.onload = () => {
                    let e = String(r.result || '');
                    t(e);
                    try {
                      localStorage.setItem('gamesense_creator_portrait', e);
                    } catch {}
                  };
                  r.readAsDataURL(n);
                }}
                style={{
                  display: 'none',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  gap: 8,
                }}
              >
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => n.current?.click()}
                >
                  <CameraIcon size={14} />{' '}
                  {e ? 'Change Photo' : 'Upload My Photo'}
                </button>
                {e && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      t(null);
                      try {
                        localStorage.removeItem('gamesense_creator_portrait');
                      } catch {}
                    }}
                    aria-label="Reset portrait photo"
                    style={{
                      padding: '8px 10px',
                    }}
                  >
                    <RotateCcwIcon size={14} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <div className="container">
        <section
          className="surface"
          style={{
            padding: 30,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 14,
            }}
          >
            <LightbulbIcon size={20} color="var(--accent)" />
            <h2
              style={{
                fontSize: '1.4rem',
              }}
            >
              About GameSense AI Studio
            </h2>
          </div>
          <p
            className="muted"
            style={{
              fontSize: '0.98rem',
              lineHeight: 1.78,
              maxWidth: 920,
              marginBottom: 14,
            }}
          >
            <strong>GameSense AI Studio</strong>
            {
              ' is an intelligent gaming discovery and sentiment analytics platform built to help players, developers, and teachers move beyond static lists and misleading single-number scores. It brings together '
            }
            <strong>game discovery</strong>
            {', '}
            <strong>similarity matching</strong>,{' '}
            <strong>review sentiment testing</strong>
            {', '}
            <strong>interactive data charts</strong>, and a{' '}
            <strong>3D studio interface</strong>
            {' inside one clean web application.'}
          </p>
          <p
            className="subtle"
            style={{
              fontSize: '0.9rem',
              lineHeight: 1.7,
              maxWidth: 920,
              marginBottom: 24,
            }}
          >
            <strong>Origin Note:</strong>
            {' The inspiration began during a '}
            <em>separate</em>
            {
              ' sales analytics study (VGChartz 2024), where critic scores showed only a weak correlation with commercial sales ('
            }
            <strong>r = 0.29</strong>). GameSense AI explores the player voice
            instead — while keeping all VGChartz findings completely separate
            from this platform's PC gaming and Steam review data (which contains
            no release year or official game artwork).
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 14,
            }}
          >
            {Che.map((e) => (
              <div
                key={e.label}
                className="surface-elevated"
                style={{
                  padding: 18,
                }}
              >
                <div
                  className="mono subtle"
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {e.label}
                </div>
                <div
                  className="font-display"
                  style={{
                    fontSize: '1.9rem',
                    fontWeight: 700,
                    color: 'var(--accent)',
                    margin: '6px 0 4px',
                  }}
                >
                  {e.value}
                </div>
                <div
                  className="muted"
                  style={{
                    fontSize: '0.78rem',
                  }}
                >
                  {e.note}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section
          style={{
            marginBottom: 44,
          }}
        >
          <div
            style={{
              marginBottom: 22,
            }}
          >
            <div className="page-eyebrow">
              <LayersIcon size={14} />
              {' Built With Modern Tools'}
            </div>
            <h2
              style={{
                fontSize: 'clamp(1.65rem, 3vw, 2.25rem)',
              }}
            >
              What We Used in This Project
            </h2>
            <p
              className="muted"
              style={{
                fontSize: '0.94rem',
                marginTop: 6,
                maxWidth: 720,
              }}
            >
              Every layer — from the interactive 3D React experience to the
              scikit-learn NLP pipeline and clean API architecture — was chosen
              for reliability, speed, and transparent storytelling.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 18,
            }}
          >
            {yhe.map((e) => (
              <motion.div
                key={e.category}
                className="surface"
                style={{
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
                initial={{
                  opacity: 0,
                  y: 12,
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
                  duration: 0.35,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: e.color,
                      boxShadow: `0 0 12px ${e.color}`,
                    }}
                  />
                  <h3
                    style={{
                      fontSize: '1.12rem',
                      color: e.color,
                    }}
                  >
                    {e.category}
                  </h3>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  {e.items.map((e) => (
                    <div
                      key={e.name}
                      className="surface-elevated"
                      style={{
                        padding: '12px 14px',
                      }}
                    >
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: '0.9rem',
                          marginBottom: 3,
                        }}
                      >
                        {e.name}
                      </div>
                      <div
                        className="muted"
                        style={{
                          fontSize: '0.8rem',
                          lineHeight: 1.5,
                        }}
                      >
                        {e.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        <section
          style={{
            marginBottom: 44,
          }}
        >
          <div
            style={{
              marginBottom: 22,
            }}
          >
            <div className="page-eyebrow">
              <AwardIcon size={14} />
              {' Core Strengths'}
            </div>
            <h2
              style={{
                fontSize: 'clamp(1.65rem, 3vw, 2.25rem)',
              }}
            >
              Key Advantages of GameSense AI
            </h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: 18,
            }}
          >
            {bhe.map((e) => {
              let Component = e.icon;
              return (
                <div
                  key={e.title}
                  className="surface"
                  style={{
                    padding: 24,
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--border)',
                      display: 'grid',
                      placeItems: 'center',
                      color: e.color,
                      marginBottom: 14,
                    }}
                  >
                    <Component size={20} />
                  </div>
                  <h3
                    style={{
                      fontSize: '1.08rem',
                      marginBottom: 8,
                    }}
                  >
                    {e.title}
                  </h3>
                  <p
                    className="muted"
                    style={{
                      fontSize: '0.86rem',
                      lineHeight: 1.65,
                    }}
                  >
                    {e.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
        <section
          className="surface"
          style={{
            padding: 28,
            marginBottom: 44,
            overflowX: 'auto',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 8,
            }}
          >
            <SparklesIcon size={20} color="var(--accent)" />
            <h2
              style={{
                fontSize: '1.35rem',
              }}
            >
              Why GameSense AI Is Better Than Other Gaming Websites
            </h2>
          </div>
          <p
            className="muted"
            style={{
              fontSize: '0.9rem',
              marginBottom: 20,
            }}
          >
            How this platform stands apart from typical gaming lists, ad-heavy
            review portals, and static dashboards:
          </p>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '0.88rem',
              minWidth: 640,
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
                  Area
                </th>
                <th
                  style={{
                    padding: '12px 10px',
                  }}
                >
                  Typical Websites
                </th>
                <th
                  style={{
                    padding: '12px 10px',
                    color: 'var(--accent)',
                  }}
                >
                  GameSense AI Studio
                </th>
              </tr>
            </thead>
            <tbody>
              {xhe.map((e) => (
                <tr
                  key={e.feature}
                  style={{
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <td
                    style={{
                      padding: '14px 10px',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {e.feature}
                  </td>
                  <td
                    style={{
                      padding: '14px 10px',
                    }}
                    className="subtle"
                  >
                    {e.typical}
                  </td>
                  <td
                    style={{
                      padding: '14px 10px',
                      color: 'var(--text)',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'flex-start',
                        gap: 8,
                      }}
                    >
                      <CircleCheckIcon
                        size={15}
                        color="var(--positive)"
                        style={{
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                      />
                      <span>{e.gamesense}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section
          style={{
            marginBottom: 44,
          }}
        >
          <div
            style={{
              marginBottom: 22,
            }}
          >
            <div className="page-eyebrow">
              <UsersIcon size={14} />
              {' Practical Value'}
            </div>
            <h2
              style={{
                fontSize: 'clamp(1.65rem, 3vw, 2.25rem)',
              }}
            >
              How This Platform Is Used
            </h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: 18,
            }}
          >
            {She.map((e) => {
              let Component = e.icon;
              return (
                <div
                  key={e.title}
                  className="surface"
                  style={{
                    padding: 24,
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--border)',
                      display: 'grid',
                      placeItems: 'center',
                      color: e.color,
                      marginBottom: 14,
                    }}
                  >
                    <Component size={20} />
                  </div>
                  <h3
                    style={{
                      fontSize: '1.15rem',
                      marginBottom: 12,
                    }}
                  >
                    {e.title}
                  </h3>
                  <ul
                    className="muted"
                    style={{
                      paddingLeft: 18,
                      margin: 0,
                      lineHeight: 1.75,
                      fontSize: '0.88rem',
                    }}
                  >
                    {e.steps.map((e, t) => (
                      <li key={t}>{e}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              marginTop: 22,
            }}
          >
            <Link to="/explore" className="btn btn-primary btn-sm">
              <CompassIcon size={15} />
              {' Explore Games'}
            </Link>
            <Link to="/analyzer" className="btn btn-secondary btn-sm">
              <SparklesIcon size={15} />
              {' Try Review Analyzer'}
            </Link>
            <Link to="/hub" className="btn btn-secondary btn-sm">
              <BookOpenIcon size={15} />
              {' Open Teacher Hub'}
            </Link>
          </div>
        </section>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
          }}
        >
          <div
            className="surface"
            style={{
              padding: 26,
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
              <CpuIcon size={20} color="var(--accent)" />
              <h2
                style={{
                  fontSize: '1.25rem',
                }}
              >
                Creator Skills
              </h2>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              {whe.map((e) => (
                <div key={e.group}>
                  <div
                    className="label"
                    style={{
                      marginBottom: 6,
                    }}
                  >
                    {e.group}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 6,
                    }}
                  >
                    {e.items.map((e) => (
                      <span
                        key={e}
                        className="badge"
                        style={{
                          fontSize: '0.76rem',
                        }}
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="surface"
            style={{
              padding: 26,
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
              <GraduationCapIcon size={20} color="var(--accent-2)" />
              <h2
                style={{
                  fontSize: '1.25rem',
                }}
              >
                Education
              </h2>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              {The.map((e) => (
                <div
                  key={e.degree}
                  className="surface-elevated"
                  style={{
                    padding: 16,
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.74rem',
                      color: 'var(--accent)',
                      marginBottom: 4,
                    }}
                  >
                    {e.period}
                  </div>
                  <h3
                    style={{
                      fontSize: '1rem',
                      marginBottom: 4,
                    }}
                  >
                    {e.degree}
                  </h3>
                  <p
                    className="muted"
                    style={{
                      fontSize: '0.86rem',
                    }}
                  >
                    {e.school}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
