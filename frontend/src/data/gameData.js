import featuredGames from './featuredGames.json';

export { featuredGames };

export const datasetSummary = {
  generatedAt: '2026-12-23T13:42:08.512Z',
  sourceNote:
    'Read-only summary derived from the original datasets in C:\\Users\\GANESH SINGH\\Documents\\Data Science compations without modifying source files.',
  gamesDataset: {
    file: 'all_games_PC.csv',
    totalRows: 68796,
    columns: [
      'genres',
      'id',
      'name',
      'platforms',
      'summary',
      'storyline',
      'rating',
      'main',
      'extra',
      'completionist',
      'review_score',
      'review_count',
      'people_polled',
    ],
    ratedGames: 11709,
    avgRating: 66.4,
    topGenres: [
      {
        name: 'Indie',
        count: 33635,
      },
      {
        name: 'Adventure',
        count: 24012,
      },
      {
        name: 'Simulator',
        count: 12001,
      },
      {
        name: 'Strategy',
        count: 11437,
      },
      {
        name: 'RPG',
        count: 9299,
      },
      {
        name: 'Shooter',
        count: 7722,
      },
      {
        name: 'Puzzle',
        count: 6150,
      },
      {
        name: 'Platform',
        count: 4036,
      },
      {
        name: 'Arcade',
        count: 3631,
      },
      {
        name: 'Sport',
        count: 3273,
      },
    ],
    topPlatforms: [
      {
        name: 'PC (Windows)',
        count: 68796,
      },
      {
        name: 'macOS',
        count: 13856,
      },
      {
        name: 'Linux',
        count: 8598,
      },
      {
        name: 'PS4',
        count: 5017,
      },
      {
        name: 'Xbox One',
        count: 4436,
      },
      {
        name: 'Switch',
        count: 4248,
      },
      {
        name: 'iOS',
        count: 2796,
      },
      {
        name: 'Android',
        count: 2681,
      },
    ],
    ratingDistribution: [
      {
        bucket: '90–100',
        count: 202,
      },
      {
        bucket: '80–89',
        count: 2258,
      },
      {
        bucket: '70–79',
        count: 3905,
      },
      {
        bucket: '60–69',
        count: 2353,
      },
      {
        bucket: '50–59',
        count: 2136,
      },
      {
        bucket: '<50',
        count: 855,
      },
    ],
  },
  reviewDatasets: {
    train: {
      file: 'train.csv',
      rows: 7980,
      columns: [
        'app_id',
        'game_name',
        'review_text',
        'recommended',
        'votes_helpful',
        'playtime_forever',
        'comment_count',
        'weighted_vote_score',
        'steam_purchase',
        'received_for_free',
        'written_during_early_access',
      ],
      positive: 6865,
      negative: 1115,
      positiveRate: 86,
      earlyAccess: 1067,
      avgPlaytimeHours: 240.9,
    },
    validation: {
      file: 'validation.csv',
      rows: 1710,
      columns: [
        'app_id',
        'game_name',
        'review_text',
        'recommended',
        'votes_helpful',
        'playtime_forever',
        'comment_count',
        'weighted_vote_score',
        'steam_purchase',
        'received_for_free',
        'written_during_early_access',
      ],
      positive: 1471,
      negative: 239,
      positiveRate: 86,
      earlyAccess: 239,
      avgPlaytimeHours: 242.8,
    },
    test: {
      file: 'test.csv',
      rows: 1710,
      columns: [
        'app_id',
        'game_name',
        'review_text',
        'recommended',
        'votes_helpful',
        'playtime_forever',
        'comment_count',
        'weighted_vote_score',
        'steam_purchase',
        'received_for_free',
        'written_during_early_access',
      ],
      positive: 1471,
      negative: 239,
      positiveRate: 86,
      earlyAccess: 248,
      avgPlaytimeHours: 239.4,
    },
    anonymous: {
      file: 'anonymous_reviews.csv',
      rows: 15e3,
      columns: [
        'app_id',
        'game_name',
        'review_text',
        'recommended',
        'votes_helpful',
        'playtime_forever',
        'comment_count',
        'weighted_vote_score',
        'steam_purchase',
        'received_for_free',
        'written_during_early_access',
      ],
      positive: 12333,
      negative: 2667,
      positiveRate: 82.2,
      earlyAccess: 1554,
      avgPlaytimeHours: 421.1,
    },
  },
  topReviewedGames: [
    {
      game: 'Rust',
      positive: 337,
      negative: 163,
      total: 500,
    },
    {
      game: 'Left 4 Dead 2',
      positive: 486,
      negative: 14,
      total: 500,
    },
    {
      game: 'Cyberpunk 2077',
      positive: 489,
      negative: 11,
      total: 500,
    },
    {
      game: 'Terraria',
      positive: 496,
      negative: 4,
      total: 500,
    },
    {
      game: 'Project Zomboid',
      positive: 452,
      negative: 48,
      total: 500,
    },
    {
      game: 'Palworld',
      positive: 444,
      negative: 56,
      total: 500,
    },
    {
      game: 'Valheim',
      positive: 419,
      negative: 81,
      total: 500,
    },
    {
      game: "No Man's Sky",
      positive: 431,
      negative: 69,
      total: 500,
    },
    {
      game: 'Stardew Valley',
      positive: 496,
      negative: 4,
      total: 500,
    },
    {
      game: 'The Witcher 3: Wild Hunt',
      positive: 482,
      negative: 18,
      total: 500,
    },
  ],
};

export const qE =
  datasetSummary.reviewDatasets.train.rows +
  datasetSummary.reviewDatasets.validation.rows +
  datasetSummary.reviewDatasets.test.rows;

export const iie = featuredGames.slice(0, 6);

export const aie = [
  {
    label: 'Deep RPGs',
    genre: 'RPG',
    minRating: 0,
  },
  {
    label: 'Fast Shooters',
    genre: 'Shooter',
    minRating: 0,
  },
  {
    label: 'Masterpieces (90+)',
    genre: 'All',
    minRating: 90,
  },
  {
    label: 'Strategy & Tactics',
    genre: 'Strategy',
    minRating: 0,
  },
  {
    label: 'Indie Gems',
    genre: 'Indie',
    minRating: 0,
  },
  {
    label: 'Sci-Fi & Adventure',
    genre: 'Adventure',
    minRating: 0,
  },
];

export const JE = [
  'GAMESENSE AI STUDIO',
  '68,796 PC GAMES (68,795 UNIQUE)',
  '11,400 LABELED REVIEWS',
  'VAL MACRO-F1: 0.837',
  'TEST MACRO-F1: 0.835',
  'TEST ACCURACY: 91.6%',
];
export var mhe = [
    {
      name: 'GameSense_AI_Combined.csv',
      size: '39.71 MB',
      rows: '95,196 rows',
      tag: 'Combined CSV',
    },
    {
      name: 'GameSense_AI_Project_Reviewed.ipynb',
      size: '118 KB',
      rows: '114 cells',
      tag: 'Code Notebook',
    },
    {
      name: 'all_games_PC.csv',
      size: '27.93 MB',
      rows: '68,796 rows',
      tag: 'Source CSV',
    },
    {
      name: 'train.csv',
      size: '2.61 MB',
      rows: '7,980 rows',
      tag: 'Source CSV',
    },
    {
      name: 'validation.csv',
      size: '0.56 MB',
      rows: '1,710 rows',
      tag: 'Source CSV',
    },
    {
      name: 'test.csv',
      size: '0.62 MB',
      rows: '1,710 rows',
      tag: 'Source CSV',
    },
    {
      name: 'anonymous_reviews.csv',
      size: '4.59 MB',
      rows: '15,000 rows',
      tag: 'Source CSV',
    },
  ],
  hhe = [
    {
      phase: 'Steps 1–4 • Load & Deduplication',
      detail:
        'Splits Excel into 5 tables (train, validation, test, anonymous, games). Removed 3,361 duplicate rows from anonymous (15,000 → 11,639) and 1 from games (68,796 → 68,795). Zero duplicates in labeled splits.',
    },
    {
      phase: 'Steps 5–8 • Balance, Missing, Leakage & Outliers',
      detail:
        'Labeled splits balanced at ~86% recommended. Dropped 2 blank texts in anonymous. Cross-split check: 25 short texts overlap with 0 conflicting labels. Catalog match: 21/30 games matched directly. IQR flags reported without deletion.',
    },
    {
      phase: 'Step 9 • Exploratory Visuals',
      detail:
        'KPI cards, rating distribution, sentiment by split, top 10 genre IDs, platform breakdown (PC/Linux/Mac), and top reviewed games stacked bars.',
    },
    {
      phase: 'Steps 10–14 • TF-IDF & Sentiment Models',
      detail:
        'TfidfVectorizer + DummyClassifier baseline compared against Logistic Regression, Multinomial Naive Bayes, and linear classifiers using validation macro-F1 (including class_weight="balanced"), confusion matrix, and error analysis.',
    },
    {
      phase: 'Steps 15–20 • Player Tools & Evaluation',
      detail:
        'Genre rankings, reviewer-liked rankings, game search & compare, complaint reader, interactive player menu, plus honest Limitations & Future Scope.',
    },
  ],
  ghe = [
    'All 5 original CSVs preserved untouched',
    'Combined dataset (95,196 rows) tagged with source_dataset column',
    'Zero conflicting sentiment labels across train / validation / test splits',
    '114-cell reviewed notebook covering EDA, modeling & player tools',
    'Live HTTPS deployment active on Vercel with SPA routing',
    'Scannable Mobile QR Code integrated for instant phone access',
  ];
