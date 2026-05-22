// LetterSignup: small newsletter card — underlined input + ghost submit.
function LetterSignup() {
  const [email, setEmail] = React.useState('');
  const [done, setDone] = React.useState(false);

  return (
    <section style={letterStyles.wrap}>
      <div style={letterStyles.card} className="rough-box">
        <div style={letterStyles.left}>
          <svg width="48" height="48" viewBox="-24 -24 48 48" style={{ flexShrink: 0 }}>
            <g stroke="var(--nanjing)" strokeWidth="2.4" strokeLinecap="round" fill="none" transform="rotate(8)">
              <line x1="-18" y1="0" x2="18" y2="0"/>
              <line x1="0" y1="-18" x2="0" y2="18"/>
              <line x1="-13" y1="-13" x2="13" y2="13"/>
              <line x1="-13" y1="13" x2="13" y2="-13"/>
            </g>
          </svg>
          <div>
            <h3 style={letterStyles.h}>a letter, monthly</h3>
            <p style={letterStyles.p}>
              one note a month — what we&rsquo;re reading, what we&rsquo;re drawing,
              and the occasional photograph of a river. no more, no less.
            </p>
          </div>
        </div>

        {done ? (
          <div style={letterStyles.thanks}>
            <span className="hand" style={{ fontSize: 32, color: 'var(--pencil-sap)' }}>
              thank you — see you in june.
            </span>
          </div>
        ) : (
          <form style={letterStyles.form}
                onSubmit={(e) => { e.preventDefault(); if (email) setDone(true); }}>
            <label style={letterStyles.field}>
              <span className="label">your email</span>
              <input type="email"
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     placeholder="you@—.com"
                     style={letterStyles.input}/>
            </label>
            <button className="btn-ghost" type="submit">send →</button>
          </form>
        )}
      </div>
    </section>
  );
}

const letterStyles = {
  wrap: { padding: '32px 56px 64px', maxWidth: 1280, margin: '0 auto' },
  card: {
    display: 'flex',
    gap: 40,
    padding: '28px 32px',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  left: {
    display: 'flex', alignItems: 'flex-start', gap: 16, flex: 1, minWidth: 320,
  },
  h: {
    fontFamily: 'var(--font-serif)',
    fontSize: 32, fontWeight: 400, letterSpacing: '-.01em',
    color: 'var(--ink)', margin: '0 0 8px',
  },
  p: {
    fontFamily: 'var(--font-serif)', fontSize: 16, lineHeight: 1.5,
    color: 'var(--ink-2)', margin: 0, maxWidth: 480,
  },
  form: { display: 'flex', alignItems: 'flex-end', gap: 14, flex: 1, minWidth: 280 },
  field: { display: 'flex', flexDirection: 'column', gap: 6, flex: 1 },
  input: {
    fontFamily: 'var(--font-serif)',
    fontSize: 18,
    color: 'var(--ink)',
    background: 'var(--paper)',
    padding: '10px 12px',
    border: 'none',
    borderBottom: '1.5px solid var(--ink)',
    outline: 'none',
  },
  thanks: { flex: 1, textAlign: 'right', minWidth: 280 },
};
