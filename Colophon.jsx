// Colophon: small print at the foot — studio info, location, copyright.
function Colophon() {
  return (
    <footer style={colophonStyles.wrap}>
      <img src="assets/marks/divider-squiggle.svg"
           style={{ width: '100%', height: 18, marginBottom: 28, opacity: .7 }}/>
      <div style={colophonStyles.row}>
        <div style={colophonStyles.col}>
          <span className="label">studio</span>
          <p style={colophonStyles.p}>
            objet a research is a two-person studio<br/>
            in lisbon, by way of taipei.
          </p>
        </div>
        <div style={colophonStyles.col}>
          <span className="label">elsewhere</span>
          <p style={colophonStyles.p}>
            <a href="#" className="squiggle-under">instagram</a><br/>
            <a href="#" className="squiggle-under">are.na</a><br/>
            <a href="#" className="squiggle-under">letterbox</a>
          </p>
        </div>
        <div style={colophonStyles.col}>
          <span className="label">colophon</span>
          <p style={colophonStyles.p}>
            set in tex gyre termes + caveat,<br/>
            with noto serif sc for chinese.<br/>
            illustrated in colour pencil + ink.<br/>
            no analytics. no cookies.
          </p>
        </div>
        <div style={colophonStyles.col}>
          <span className="label">© 2026</span>
          <p style={colophonStyles.p}>
            words ours, pictures ours,<br/>
            mistakes also ours.
          </p>
        </div>
      </div>

      <div style={colophonStyles.tiny}>
        <span>* the studio is named for objet petit a — the thing you can almost reach.</span>
        <span style={{ marginLeft: 'auto' }}>made on paper, served on the web</span>
      </div>
    </footer>
  );
}

const colophonStyles = {
  wrap: {
    padding: '40px 56px 56px',
    maxWidth: 1280, margin: '0 auto',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 28,
    paddingBottom: 28,
    borderBottom: '1px dashed var(--ink-4)',
  },
  col: { display: 'flex', flexDirection: 'column', gap: 10 },
  p: {
    fontFamily: 'var(--font-serif)', fontSize: 15, lineHeight: 1.6,
    color: 'var(--ink-2)', margin: 0,
  },
  tiny: {
    display: 'flex',
    paddingTop: 20,
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 11, letterSpacing: '.04em',
    color: 'var(--ink-3)',
  },
};
