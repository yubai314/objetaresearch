// Top navigation: wordmark + lowercase links.
// The current page is underlined in vermilion squiggle; others get ochre on hover.
function TopNav({ current, onNav, issueNo = 47 }) {
  const items = [
    { id: 'work',    label: 'work' },
    { id: 'reading', label: 'reading' },
    { id: 'about',   label: 'about' },
    { id: 'letter',  label: 'letter' },
  ];
  return (
    <nav style={topNavStyles.bar}>
      <a href="#" onClick={(e) => { e.preventDefault(); onNav('work'); }}
         style={topNavStyles.brand}>
        <svg width="22" height="22" viewBox="-12 -12 24 24" style={{ display:'inline-block', verticalAlign:'-3px', marginRight:10 }}>
          <g stroke="var(--nanjing)" strokeWidth="2.2" strokeLinecap="round" fill="none">
            <line x1="-9" y1="0"  x2="9"  y2="0"/>
            <line x1="0"  y1="-9" x2="0"  y2="9"/>
            <line x1="-6" y1="-6" x2="6"  y2="6"/>
            <line x1="-6" y1="6"  x2="6"  y2="-6"/>
          </g>
        </svg>
        objet <span style={{ position:'relative' }}>
          a
          <svg width="28" height="26" viewBox="0 0 28 26"
               style={{ position:'absolute', left:-5, top:-2, pointerEvents:'none' }}>
            <ellipse cx="14" cy="13" rx="11" ry="10" fill="none"
                     stroke="var(--nanjing)" strokeWidth="1.6"
                     strokeLinecap="round" transform="rotate(-6 14 13)"/>
          </svg>
        </span> research
      </a>

      <div style={topNavStyles.links}>
        {items.map((it) => {
          const cur = it.id === current;
          return (
            <a key={it.id}
               href="#"
               onClick={(e) => { e.preventDefault(); onNav(it.id); }}
               className={cur ? 'vermilion-under' : ''}
               style={{
                 ...topNavStyles.link,
                 color: cur ? 'var(--ink)' : 'var(--ink-2)',
               }}>
              {it.label}
            </a>
          );
        })}
      </div>

      <div style={topNavStyles.meta}>
        № {String(issueNo).padStart(2, '0')} &nbsp;·&nbsp; may 2026
      </div>
    </nav>
  );
}

const topNavStyles = {
  bar: {
    display: 'flex',
    alignItems: 'center',
    gap: 40,
    padding: '28px 56px 20px',
    maxWidth: 1280,
    margin: '0 auto',
  },
  brand: {
    fontFamily: 'var(--font-serif)',
    fontSize: 24,
    letterSpacing: '-0.01em',
    color: 'var(--ink)',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
  links: {
    display: 'flex',
    gap: 28,
    marginLeft: 24,
  },
  link: {
    fontFamily: 'var(--font-serif)',
    fontSize: 17,
    color: 'var(--ink)',
    cursor: 'pointer',
    paddingBottom: 4,
  },
  meta: {
    marginLeft: 'auto',
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 11,
    letterSpacing: '.14em',
    textTransform: 'uppercase',
    color: 'var(--ink-3)',
  },
};
