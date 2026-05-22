// ProjectView: a long-form view shown when a card is clicked.
// Two-column reading layout with a wide margin on the right for marginalia.
function ProjectView({ project, onBack }) {
  return (
    <article style={projectViewStyles.wrap}>
      <button onClick={onBack} className="btn-ghost" style={projectViewStyles.back}>
        ← back to the shelf
      </button>

      <div style={projectViewStyles.head}>
        <span style={projectViewStyles.kind}>{project.kind} · № {String(project.no).padStart(2,'0')}</span>
        <h1 style={projectViewStyles.h1}>
          {project.title}
        </h1>
        <p style={projectViewStyles.dek}>{project.dek}</p>
        <div style={projectViewStyles.meta}>
          <span>{project.date}</span>
          <span style={{ color: 'var(--ink-4)' }}>·</span>
          <span>{project.length}</span>
          <span style={{ color: 'var(--ink-4)' }}>·</span>
          <span>field site: a small river outside lisbon</span>
        </div>
      </div>

      <div className="divider-squiggle" style={{ margin: '32px 0 40px' }}/>

      <div style={projectViewStyles.body}>
        <div style={projectViewStyles.col}>
          <p style={projectViewStyles.lede}>
            We began with a single question: can a river be photographed honestly?
            What we found, instead, was a list of colours and a stack of questionable
            negatives. The list became this set of notes.
          </p>

          <p style={projectViewStyles.p}>
            For three months we walked the same hundred metres of bank.
            The current shifted with the rain; the ochres did not. We came back each
            week with a different pencil and the same notebook<sup style={projectViewStyles.sup}>1</sup>.
          </p>

          <h3 style={projectViewStyles.h3}>I. colour as a kind of attention</h3>
          <p style={projectViewStyles.p}>
            Ochre is a difficult honest pigment. It refuses to be exact. The first week we
            mixed three from memory and brought them to the bank; none of them matched.
            By the fourth week we had stopped trying to match anything.
          </p>

          <blockquote style={projectViewStyles.quote}>
            what we look at long enough begins to look back. that is the whole method.
          </blockquote>

          <h3 style={projectViewStyles.h3}>II. the ledger</h3>
          <p style={projectViewStyles.p}>
            We kept a ledger of small things — a stone, a phrase, a coin, a piece of wire.
            The ledger is now twenty-two pages. We do not intend to finish it.
          </p>

          <p style={projectViewStyles.p}>
            More to come in the next letter. For now, see the
            <a href="#" className="squiggle-under" style={{ margin: '0 4px' }}>swatch of seven colours</a>
            we ended up with — and the negative we will probably never print.
          </p>

          <p style={projectViewStyles.foot}>
            <sup>1</sup>&nbsp; a moleskine, ledger-ruled, given to us in 2019 by a friend
            who has since moved to Porto.
          </p>
        </div>

        <aside style={projectViewStyles.margin}>
          <div style={projectViewStyles.marginNote}>
            <span className="hand" style={{ fontSize: 26, color: 'var(--nanjing)', display: 'block', marginBottom: 8, transform: 'rotate(-2deg)' }}>
              !! reread Berger,<br/>p. 27
            </span>
            <svg width="40" height="32" viewBox="0 0 40 32">
              <path d="M2 22 Q 16 4, 38 12"
                    fill="none" stroke="var(--nanjing)"
                    strokeWidth="1.6" strokeLinecap="round"/>
              <path d="M30 8 L 38 12 L 32 20"
                    fill="none" stroke="var(--nanjing)"
                    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div style={projectViewStyles.marginNote}>
            <img src="assets/marks/mark-river.svg" width="48" height="48"/>
            <span className="hand" style={{ fontSize: 22, color: 'var(--pencil-cobalt)', display: 'block', marginTop: 6, transform: 'rotate(1deg)' }}>
              the river ran ochre after rain — see fig. iii.
            </span>
          </div>

          <div style={projectViewStyles.marginNote}>
            <span className="hand" style={{ fontSize: 22, color: 'var(--pencil-sap)', transform: 'rotate(-1deg)', display: 'block' }}>
              ↳ start <u>here</u> if rushed
            </span>
          </div>
        </aside>
      </div>
    </article>
  );
}

const projectViewStyles = {
  wrap: { padding: '32px 56px 80px', maxWidth: 1280, margin: '0 auto' },
  back: { marginBottom: 32 },
  head: { maxWidth: 820 },
  kind: {
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase',
    color: 'var(--ink-3)',
  },
  h1: {
    fontFamily: 'var(--font-serif)', fontWeight: 400,
    fontSize: 'clamp(40px, 5.5vw, 76px)', lineHeight: 1.04,
    letterSpacing: '-.02em', color: 'var(--ink)',
    margin: '14px 0 16px',
  },
  dek: {
    fontFamily: 'var(--font-serif)',
    fontSize: 22, lineHeight: 1.45, color: 'var(--ink-2)',
    margin: '0 0 18px',
  },
  meta: {
    display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap',
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 11, letterSpacing: '.06em',
    color: 'var(--ink-3)',
  },
  body: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 260px',
    gap: 56,
  },
  col: { maxWidth: 680 },
  lede: {
    fontFamily: 'var(--font-serif)', fontSize: 22, lineHeight: 1.5,
    color: 'var(--ink)', margin: '0 0 24px',
  },
  p: {
    fontFamily: 'var(--font-serif)', fontSize: 18, lineHeight: 1.65,
    color: 'var(--ink)', margin: '0 0 20px',
  },
  h3: {
    fontFamily: 'var(--font-serif)', fontWeight: 500,
    fontSize: 24, letterSpacing: '-.01em',
    color: 'var(--ink)', margin: '32px 0 14px',
  },
  quote: {
    margin: '28px 0',
    padding: '6px 0 6px 22px',
    borderLeft: '3px solid var(--nanjing)',
    fontFamily: 'var(--font-serif)',
    fontSize: 24, lineHeight: 1.4, color: 'var(--ink-2)',
  },
  sup: { fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'var(--nanjing)' },
  foot: {
    fontFamily: 'var(--font-serif)', fontSize: 14, lineHeight: 1.55,
    color: 'var(--ink-3)', margin: '24px 0 0',
    borderTop: '1px dashed var(--ink-4)', paddingTop: 14,
  },
  margin: {
    display: 'flex', flexDirection: 'column', gap: 36,
    paddingTop: 8,
  },
  marginNote: {
    paddingLeft: 14,
    borderLeft: '1px dashed var(--ink-4)',
  },
};
