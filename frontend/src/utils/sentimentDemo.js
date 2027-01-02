export var POSITIVE_WORDS =
    'amazing.awesome.great.best.love.loved.fun.fantastic.incredible.masterpiece.peak.good.recommend.recommended.beautiful.immersive.addictive.smooth.replayable.worth.brilliant.solid.polished.exciting.banger.favorite.enjoy.enjoyable.stunning.deep.rewarding.classic.excellent'.split(
      '.',
    ),
  NEGATIVE_WORDS =
    'bad.boring.broken.bug.bugs.buggy.crash.crashes.awful.terrible.worst.hate.refund.slow.clunky.lag.unplayable.disappointing.disappointed.tedious.paywall.greedy.obtuse.repetitive.hollow.empty.stale.frustrating.poor.glitch.glitches.waste.dead.falling.apart.blurry'.split(
      '.',
    );
export function analyzeSentimentDemo(e) {
  let t = e
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  let n = [];
  let r = [];
  for (let e = 0; e < t.length; e++) {
    let i = t[e];
    let a = t[e - 1] || '';
    let o = a === 'not' || a === 'never' || a === "don't" || a === 'barely';
    POSITIVE_WORDS.includes(i)
      ? o
        ? r.push(`not ${i}`)
        : n.push(i)
      : NEGATIVE_WORDS.includes(i) && (o ? n.push(`not ${i}`) : r.push(i));
  }
  let i = n.length;
  let a = r.length;
  let o = i + a;
  let s = 'Neutral / Mixed';
  let c = 0.52;
  let l = 0;
  o > 0 &&
    ((l = (i - a) / o) >= 0.2
      ? ((s = 'Positive'),
        (c = Math.min(0.94, 0.58 + l * 0.3 + Math.min(o, 5) * 0.02)))
      : l <= -0.2
        ? ((s = 'Negative'),
          (c = Math.min(
            0.94,
            0.58 + Math.abs(l) * 0.3 + Math.min(o, 5) * 0.02,
          )))
        : ((s = 'Mixed'), (c = 0.54)));
  let u = {};
  for (let e of [...n, ...r]) u[e] = (u[e] || 0) + 1;
  let d = Object.entries(u)
    .sort((e, t) => t[1] - e[1])
    .slice(0, 8)
    .map(([e, t]) => ({
      word: e,
      count: t,
      polarity: r.includes(e) ? 'negative' : 'positive',
    }));
  return {
    isDemo: true,
    sentiment: s,
    confidence: Math.round(c * 100),
    positiveHits: i,
    negativeHits: a,
    wordCount: t.length,
    keywords: d,
    score: Math.round(l * 100),
  };
}
