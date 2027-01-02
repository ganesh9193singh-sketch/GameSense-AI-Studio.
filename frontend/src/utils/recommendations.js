export var IGNORED_TERMS = new Set(
  'the.and.for.that.with.this.from.into.your.you.are.was.were.has.have.had.not.but.all.its.will.can.who.what.when.where.which.their.they.them.then.than.more.most.very.some.such.one.two.game.games.play.player.players.world.new.set.take'.split(
    '.',
  ),
);
export function tokenize(e = '') {
  return new Set(
    e
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((e) => e.length > 2 && !IGNORED_TERMS.has(e)),
  );
}
export function overlapScore(e, t) {
  if (!e.size || !t.size) return 0;
  let n = 0;
  for (let r of e) t.has(r) && n++;
  let r = e.size + t.size - n;
  return r === 0 ? 0 : n / r;
}
export function findSimilarGames(e, t, n = 6) {
  if (!e) return [];
  let r = new Set(e.genres || []);
  let i = tokenize(e.summary);
  return t
    .filter((t) => t.id !== e.id)
    .map((e) => {
      let t = new Set(e.genres || []);
      let n = tokenize(e.summary);
      let a = overlapScore(r, t);
      let o = overlapScore(i, n);
      let s = a * 0.62 + o * 0.38;
      return {
        game: e,
        genreScore: Math.round(a * 100),
        descScore: Math.round(o * 100),
        overallScore: Math.round(Math.min(99, s * 100 + 8)),
        sharedGenres: (e.genres || []).filter((e) => r.has(e)),
      };
    })
    .sort((e, t) => t.overallScore - e.overallScore)
    .slice(0, n);
}
export function recommendGames(e, t) {
  let { genre, platform, minRating, maxHours } = t;
  return e
    .filter(
      (e) =>
        !(
          (genre !== 'All' && !(e.genres || []).includes(genre)) ||
          (platform !== 'All' && !(e.platforms || []).includes(platform)) ||
          e.rating < minRating ||
          (maxHours !== 'any' &&
            e.mainHours !== null &&
            ((maxHours === 'short' && e.mainHours > 12) ||
              (maxHours === 'medium' &&
                (e.mainHours < 10 || e.mainHours > 35)) ||
              (maxHours === 'long' && e.mainHours < 30)))
        ),
    )
    .sort((e, t) => t.rating - e.rating);
}
