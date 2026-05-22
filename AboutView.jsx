// AboutView: studio philosophy + pencil swatch + people.
function AboutView() {
  return (
    <section style={aboutStyles.wrap}>
      <span className="label">about the studio</span>
      <h1 style={aboutStyles.h1}>
        we are a two-person studio for slow,<br/>
        sideways, on-paper research.
      </h1>
      <p style={aboutStyles.lede}>
        objet a is named for a missing thing. We borrow the term and use it as a method —
        keep walking around what you can&rsquo;t quite see, take notes, draw what&rsquo;s
        there, and resist the urge to finish too quickly. The output is part
        essay, part field-note, part exhibition. The pace is unhurried by design.
      </p>

      <img src="assets/swatch-pencil.svg"
           style={{ width: '100%', maxWidth: 720, height: 'auto', margin: '32px 0' }}/>

      <div style={aboutStyles.principles}>
        <div style={aboutStyles.p}>
          <span className="label">on method</span>
          <p style={aboutStyles.text}>
            look until it looks back. we work in stretches of weeks, not sprints.
            we keep three notebooks and one bad camera.
          </p>
        </div>
        <div style={aboutStyles.p}>
          <span className="label">on output</span>
          <p style={aboutStyles.text}>
            essays, exhibitions, books. the website is the index;
            the work lives on paper, in rooms, and in the post.
          </p>
        </div>
        <div style={aboutStyles.p}>
          <span className="label">on pace</span>
          <p style={aboutStyles.text}>
            one letter a month. two essays a year. a small show, when it&rsquo;s ready.
            never more — sometimes less.
          </p>
        </div>
      </div>
    </section>
  );
}

const aboutStyles = {
  wrap: { padding: '32px 56px 64px', maxWidth: 1100, margin: '0 auto' },
  h1: {
    fontFamily: 'var(--font-serif)', fontWeight: 400,
    fontSize: 'clamp(36px, 5vw, 60px)',
    letterSpacing: '-.02em', lineHeight: 1.08,
    color: 'var(--ink)', margin: '14px 0 24px',
  },
  lede: {
    fontFamily: 'var(--font-serif)',
    fontSize: 22, lineHeight: 1.5, color: 'var(--ink-2)',
    margin: 0, maxWidth: 760,
  },
  principles: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28,
    paddingTop: 24, borderTop: '1px dashed var(--ink-4)',
  },
  p: { display: 'flex', flexDirection: 'column', gap: 8 },
  text: {
    fontFamily: 'var(--font-serif)', fontSize: 17, lineHeight: 1.55,
    color: 'var(--ink)', margin: 0,
  },
};
