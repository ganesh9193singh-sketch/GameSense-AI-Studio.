import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { datasetSummary } from '../data/gameData.js';

export var TOOLTIP_STYLE = {
  backgroundColor: '#12151c',
  border: '1px solid rgba(255,255,255,0.14)',
  borderRadius: '10px',
  color: '#f3f5f8',
  fontSize: '0.84rem',
};
export var REVIEW_SPLITS = [
  {
    split: 'Train',
    positive: datasetSummary.reviewDatasets.train.positive,
    negative: datasetSummary.reviewDatasets.train.negative,
    total: datasetSummary.reviewDatasets.train.rows,
  },
  {
    split: 'Validation',
    positive: datasetSummary.reviewDatasets.validation.positive,
    negative: datasetSummary.reviewDatasets.validation.negative,
    total: datasetSummary.reviewDatasets.validation.rows,
  },
  {
    split: 'Test',
    positive: datasetSummary.reviewDatasets.test.positive,
    negative: datasetSummary.reviewDatasets.test.negative,
    total: datasetSummary.reviewDatasets.test.rows,
  },
  {
    split: 'Anonymous',
    positive: datasetSummary.reviewDatasets.anonymous.positive,
    negative: datasetSummary.reviewDatasets.anonymous.negative,
    total: datasetSummary.reviewDatasets.anonymous.rows,
  },
];
export function InsightsPage() {
  let e = REVIEW_SPLITS.reduce((e, t) => e + t.total, 0);
  return (
    <div
      className="page-wrap"
      style={{
        paddingTop: 0,
      }}
    >
      <section
        style={{
          padding: '54px 0 38px',
          marginBottom: 32,
          borderBottom: '1px solid var(--border)',
          background:
            'linear-gradient(180deg, rgba(6,7,10,0.78) 0%, rgba(8,9,12,0.96) 100%), url(/images/gallery-scifi.jpg) center/cover no-repeat',
        }}
      >
        <div className="container">
          <div
            className="page-header"
            style={{
              marginBottom: 0,
            }}
          >
            <div className="page-eyebrow">
              Real Dataset Analytics • Orbital View
            </div>
            <h1 className="page-title heading-3d">Gaming Insights</h1>
            <p className="page-subtitle">
              Interactive charts generated directly from your original datasets
              in read-only mode — preserving every source CSV and keeping train,
              validation, test, and anonymous splits distinct.
            </p>
          </div>
        </div>
      </section>
      <div className="container">
        <div
          className="stats-strip"
          style={{
            marginTop: 0,
            marginBottom: 32,
          }}
        >
          <div className="stat-card">
            <div className="stat-value">
              {datasetSummary.gamesDataset.totalRows.toLocaleString()}
            </div>
            <div className="stat-label">Total Games (all_games_PC.csv)</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {datasetSummary.gamesDataset.ratedGames.toLocaleString()}
            </div>
            <div className="stat-label">Games With Numeric Ratings</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{e.toLocaleString()}</div>
            <div className="stat-label">Total Reviews Across 4 Splits</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {datasetSummary.reviewDatasets.train.avgPlaytimeHours}h
            </div>
            <div className="stat-label">Avg Reviewer Playtime (Train)</div>
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 22,
          }}
        >
          <div
            className="surface"
            style={{
              padding: 24,
            }}
          >
            <h2
              style={{
                fontSize: '1.2rem',
                marginBottom: 4,
              }}
            >
              Popular Genres
            </h2>
            <p
              className="subtle"
              style={{
                fontSize: '0.82rem',
                marginBottom: 18,
              }}
            >
              {'Multi-label genre occurrences across '}
              {datasetSummary.gamesDataset.totalRows.toLocaleString()}
              {' PC games'}
            </p>
            <div
              style={{
                width: '100%',
                height: 300,
              }}
            >
              <ResponsiveContainer>
                <BarChart
                  data={datasetSummary.gamesDataset.topGenres}
                  layout="vertical"
                  margin={{
                    left: 16,
                    right: 16,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.06)"
                    horizontal={false}
                  />
                  <XAxis type="number" stroke="#667085" fontSize={12} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="#98a2b3"
                    fontSize={12}
                    width={88}
                  />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Bar
                    dataKey="count"
                    name="Games"
                    fill="#c8ff2e"
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div
            className="surface"
            style={{
              padding: 24,
            }}
          >
            <h2
              style={{
                fontSize: '1.2rem',
                marginBottom: 4,
              }}
            >
              Rating Distribution
            </h2>
            <p
              className="subtle"
              style={{
                fontSize: '0.82rem',
                marginBottom: 18,
              }}
            >
              {datasetSummary.gamesDataset.ratedGames.toLocaleString()}
              {' rated titles grouped by score bucket (mean: '}
              {datasetSummary.gamesDataset.avgRating})
            </p>
            <div
              style={{
                width: '100%',
                height: 300,
              }}
            >
              <ResponsiveContainer>
                <BarChart data={datasetSummary.gamesDataset.ratingDistribution}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.06)"
                    vertical={false}
                  />
                  <XAxis dataKey="bucket" stroke="#98a2b3" fontSize={12} />
                  <YAxis stroke="#667085" fontSize={12} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Bar
                    dataKey="count"
                    name="Games"
                    fill="#4de2ff"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div
            className="surface"
            style={{
              padding: 24,
            }}
          >
            <h2
              style={{
                fontSize: '1.2rem',
                marginBottom: 4,
              }}
            >
              Platform Distribution
            </h2>
            <p
              className="subtle"
              style={{
                fontSize: '0.82rem',
                marginBottom: 18,
              }}
            >
              Cross-platform availability of PC titles in all_games_PC.csv
            </p>
            <div
              style={{
                width: '100%',
                height: 300,
              }}
            >
              <ResponsiveContainer>
                <BarChart data={datasetSummary.gamesDataset.topPlatforms}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.06)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#98a2b3"
                    fontSize={11}
                    angle={-18}
                    textAnchor="end"
                    height={52}
                  />
                  <YAxis stroke="#667085" fontSize={12} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Bar
                    dataKey="count"
                    name="Titles"
                    fill="#818cf8"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div
            className="surface"
            style={{
              padding: 24,
            }}
          >
            <h2
              style={{
                fontSize: '1.2rem',
                marginBottom: 4,
              }}
            >
              Review Sentiment by Split
            </h2>
            <p
              className="subtle"
              style={{
                fontSize: '0.82rem',
                marginBottom: 18,
              }}
            >
              Separate train, validation, test, and anonymous Steam review files
            </p>
            <div
              style={{
                width: '100%',
                height: 300,
              }}
            >
              <ResponsiveContainer>
                <BarChart data={REVIEW_SPLITS}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.06)"
                    vertical={false}
                  />
                  <XAxis dataKey="split" stroke="#98a2b3" fontSize={12} />
                  <YAxis stroke="#667085" fontSize={12} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Legend />
                  <Bar
                    dataKey="positive"
                    name="Recommended"
                    stackId="a"
                    fill="#34d399"
                  />
                  <Bar
                    dataKey="negative"
                    name="Not Recommended"
                    stackId="a"
                    fill="#fb7185"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div
          className="surface"
          style={{
            padding: 24,
            marginTop: 22,
          }}
        >
          <h2
            style={{
              fontSize: '1.2rem',
              marginBottom: 4,
            }}
          >
            Top Reviewed Games (Labeled Splits)
          </h2>
          <p
            className="subtle"
            style={{
              fontSize: '0.82rem',
              marginBottom: 18,
            }}
          >
            Combined positive vs negative review counts across train.csv,
            validation.csv, and test.csv
          </p>
          <div
            style={{
              width: '100%',
              height: 340,
            }}
          >
            <ResponsiveContainer>
              <BarChart
                data={datasetSummary.topReviewedGames}
                layout="vertical"
                margin={{
                  left: 12,
                  right: 16,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.06)"
                  horizontal={false}
                />
                <XAxis type="number" stroke="#667085" fontSize={12} />
                <YAxis
                  type="category"
                  dataKey="game"
                  stroke="#98a2b3"
                  fontSize={11}
                  width={215}
                />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Legend />
                <Bar
                  dataKey="positive"
                  name="Positive"
                  stackId="a"
                  fill="#34d399"
                />
                <Bar
                  dataKey="negative"
                  name="Negative"
                  stackId="a"
                  fill="#fb7185"
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
