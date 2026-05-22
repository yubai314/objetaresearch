// Hero: bold upright display headline, a confident lede, and a flat-color illustration card.
function Hero() {
  return (
    <section style={heroStyles.wrap}>
      <div style={heroStyles.grid}>
        <div style={heroStyles.copy}>
          <div style={heroStyles.label}>a studio for slow research, est. 2021</div>

          <h1 style={heroStyles.headline}>
            we read, draw, and follow the thread &mdash; usually on paper, first.
          </h1>

          <p style={heroStyles.lede}>
            objet a is a small research studio in the form of a sketchbook.
            we make essays, exhibitions, and the occasional book &mdash; slowly,
            in colour, and rarely in a straight line.
          </p>

          <div style={heroStyles.currently}>
            <span style={heroStyles.currentlyLabel}>currently looking at</span>
            <span style={heroStyles.currentlyText}>
              rivers, peaks, and slow horizons.
            </span>
          </div>
        </div>

        <div style={heroStyles.illoWrap}>
          <img src="assets/illos/illo-moon.svg"
               alt=""
               style={heroStyles.illo}/>
        </div>
      </div>
    </section>
  );
}

const heroStyles = {
  wrap: { padding: '40px 56px 72px', maxWidth: 1280, margin: '0 auto' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)',
    gap: 56,
    alignItems: 'center',
  },
  copy: { display: 'flex', flexDirection: 'column', gap: 28 },
  label: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    letterSpacing: '.16em',
    textTransform: 'uppercase',
    color: 'var(--ink-3)',
  },
  headline: {
    fontFamily: 'var(--font-serif)',
    fontWeight: 400,
    fontSize: 'clamp(48px, 6vw, 84px)',
    lineHeight: 1.04,
    letterSpacing: '-0.02em',
    color: 'var(--ink)',
    margin: 0,
    maxWidth: 760,
  },
  lede: {
    fontFamily: 'var(--font-serif)',
    fontSize: 22,
    lineHeight: 1.5,
    color: 'var(--ink-2)',
    margin: 0,
    maxWidth: 640,
  },
  currently: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 14,
    flexWrap: 'wrap',
    paddingTop: 4,
  },
  currentlyLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    letterSpacing: '.14em',
    textTransform: 'uppercase',
    color: 'var(--ink-3)',
  },
  currentlyText: {
    fontFamily: 'var(--font-serif)',
    fontSize: 20,
    color: 'var(--nanjing)',
    lineHeight: 1.3,
  },
  illoWrap: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  illo: {
    width: '100%',
    maxWidth: 360,
    height: 'auto',
    display: 'block',
  },
};
