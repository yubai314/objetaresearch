// ReadingList: a pencil-numbered book list with marginalia notes.
function ReadingList() {
  const books = [
    { author: 'John Berger',         title: 'Ways of Seeing',            note: 're-read, very slowly', mark: 'eye' },
    { author: 'Robert Macfarlane',   title: 'Landmarks',                 note: 'for the ochre vocab', mark: 'leaf' },
    { author: 'Anne Carson',         title: 'Plainwater',                note: '\u2014 again',          mark: 'river' },
    { author: 'Italo Calvino',       title: 'Six Memos for the Next Millennium', note: 'lightness chapter', mark: 'spiral' },
    { author: 'Édouard Glissant',    title: 'Poetics of Relation',       note: 'borrowed from A.',     mark: 'arrow' },
  ];

  return (
    <section style={readingStyles.wrap}>
      <header style={readingStyles.head}>
        <h2 style={readingStyles.title}>reading, may</h2>
        <span className="label">five books, in order of usefulness</span>
      </header>

      <ol style={readingStyles.list}>
        {books.map((b, i) => (
          <li key={i} style={readingStyles.row}>
            <span style={readingStyles.num}>{String(i + 1).padStart(2,'0')}</span>
            <div style={readingStyles.body}>
              <span style={readingStyles.author}>{b.author}</span>
              <span style={readingStyles.sep}>·</span>
              {b.title}
              <span className="hand" style={readingStyles.note}>{b.note}</span>
            </div>
            <img src={`assets/marks/mark-${b.mark}.svg`} width="32" height="32" alt=""/>
          </li>
        ))}
      </ol>
    </section>
  );
}

const readingStyles = {
  wrap: { padding: '40px 56px 64px', maxWidth: 1280, margin: '0 auto' },
  head: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 24 },
  title: {
    fontFamily: 'var(--font-serif)', fontWeight: 400,
    fontSize: 42, letterSpacing: '-.02em', color: 'var(--ink)',
    margin: 0,
  },
  list: { listStyle: 'none', padding: 0, margin: 0 },
  row: {
    display: 'flex', alignItems: 'center', gap: 20,
    padding: '18px 0',
    borderBottom: '1px dashed var(--ink-4)',
  },
  num: {
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 12, color: 'var(--nanjing)',
    letterSpacing: '.08em',
    width: 36,
  },
  body: {
    flex: 1,
    display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap',
    fontFamily: 'var(--font-serif)', fontSize: 19,
    color: 'var(--ink)',
  },
  author: { fontWeight: 500 },
  sep: { color: 'var(--ink-4)' },
  titleEm: {},
  note: {
    fontSize: 22, color: 'var(--nanjing)',
    marginLeft: 8, transform: 'rotate(-1deg)', display: 'inline-block',
  },
};
