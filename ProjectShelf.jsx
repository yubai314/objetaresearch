// ProjectCard: an "illustration card" — flat-color square with ink drawing on top,
// then a title and meta below on the page.
function ProjectCard({ project, onClick }) {
  const [hover, setHover] = React.useState(false);
  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      style={{
        ...projectCardStyles.card,
        transform: hover ? 'translateY(-3px)' : 'none',
      }}>
      <div style={{
        ...projectCardStyles.illoWrap,
      }}>
        <img src={`assets/illos/${project.illo}`} alt="" style={projectCardStyles.illoImg}/>
      </div>
      <div style={projectCardStyles.text}>
        <div style={projectCardStyles.meta}>
          <span>{project.kind}</span>
          <span style={{ color: 'var(--ink-4)' }}>·</span>
          <span>{project.date}</span>
        </div>
        <h3 style={projectCardStyles.title}>{project.title}</h3>
        <p style={projectCardStyles.dek}>{project.dek}</p>
      </div>
    </article>
  );
}

const projectCardStyles = {
  card: {
    display: 'flex',
    flexDirection: 'column',
    gap: 18,
    cursor: 'pointer',
    transition: 'transform .22s cubic-bezier(.2,.8,.2,1)',
    background: 'transparent',
    border: 'none',
    padding: 0,
  },
  illoWrap: {
    aspectRatio: '1 / 1',
    borderRadius: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  illoImg: {
    width: '100%',
    height: '100%',
    display: 'block',
    objectFit: 'cover',
  },
  text: { display: 'flex', flexDirection: 'column', gap: 8 },
  meta: {
    display: 'flex',
    gap: 8,
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    letterSpacing: '.06em',
    color: 'var(--ink-3)',
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontWeight: 400,
    fontSize: 26,
    lineHeight: 1.18,
    letterSpacing: '-.015em',
    color: 'var(--ink)',
    margin: 0,
  },
  dek: {
    fontFamily: 'var(--font-serif)',
    fontSize: 16,
    lineHeight: 1.5,
    color: 'var(--ink-2)',
    margin: 0,
  },
};

function ProjectShelf({ onOpen }) {
  const projects = [
    { no: 47, kind: 'field notes', date: 'mar–may 2026',
      title: 'reading the river, march to may',
      dek: 'A small river outside Lisbon, photographed and re-drawn weekly. Notes on current, light, and what doesn\u2019t stay still.',
      illo: 'illo-river.svg' },
    { no: 46, kind: 'essay',       date: 'feb 2026',
      title: 'colour as a kind of attention',
      dek: 'A long letter on what we mean when we say a colour looks right, and why every photograph of it lies a little.',
      illo: 'illo-sunhill.svg' },
    { no: 45, kind: 'exhibition',  date: 'jan 2026',
      title: 'a small room of drawings',
      dek: 'Seven loose drawings, installed at a friend\u2019s kitchen table in Porto. Open for three Sundays.',
      illo: 'illo-tree.svg' },
    { no: 44, kind: 'reading',     date: 'dec 2025',
      title: 'on the way of seeing, again',
      dek: 'A re-read of Berger, with notes pinned in the margins. Mostly about what we forget between books.',
      illo: 'illo-clouds.svg' },
    { no: 43, kind: 'in progress', date: 'ongoing',
      title: 'a field guide to non-finishing',
      dek: 'On projects that are nearly done, on purpose. Currently twenty-four pages, with three to go \u2014 for now.',
      illo: 'illo-peaks.svg' },
    { no: 42, kind: 'letter',      date: 'jun 2025',
      title: 'a letter from the studio, in june',
      dek: 'The one we send each month. Last issue covered ledger paper, libraries, and lunch.',
      illo: 'illo-boat.svg' },
  ];

  return (
    <section style={shelfStyles.wrap}>
      <header style={shelfStyles.head}>
        <h2 style={shelfStyles.title}>the shelf, in no particular order</h2>
        <div style={shelfStyles.aside}>
          <span className="label">six of forty-seven</span>
          <a href="#" className="squiggle-under" style={shelfStyles.all}>see all the work &rarr;</a>
        </div>
      </header>

      <div className="divider-squiggle" style={{ margin: '24px 0 40px' }}/>

      <div style={shelfStyles.grid}>
        {projects.map((p) => (
          <ProjectCard key={p.no} project={p} onClick={() => onOpen(p)}/>
        ))}
      </div>
    </section>
  );
}

const shelfStyles = {
  wrap: { padding: '24px 56px 64px', maxWidth: 1280, margin: '0 auto' },
  head: { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32 },
  title: {
    fontFamily: 'var(--font-serif)', fontWeight: 400,
    fontSize: 46, lineHeight: 1.08, letterSpacing: '-.02em',
    color: 'var(--ink)', margin: 0, maxWidth: 720,
  },
  aside: {
    display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8,
    paddingBottom: 8,
  },
  all: {
    fontFamily: 'var(--font-serif)',
    fontSize: 18, color: 'var(--ink)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 36,
  },
};
