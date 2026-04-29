// Shared wireframe primitives
const WfBox = ({children, className='', style={}, dashed=false, dotted=false, thick=false}) => (
  <div className={`${dashed?'ink-border-dashed':dotted?'ink-border-dotted':thick?'ink-border-thick':'ink-border'} ${className}`} style={style}>{children}</div>
);

const WfText = ({lines=3, w='100%', gap=8}) => (
  <div style={{display:'flex',flexDirection:'column',gap}}>
    {Array.from({length:lines}).map((_,i)=>(
      <div key={i} style={{
        height:6, borderRadius:6,
        background:'rgba(43,29,14,0.22)',
        width: i===lines-1 ? '60%' : (typeof w==='string'?w:'100%')
      }} />
    ))}
  </div>
);

const WfHeading = ({children, size=32, font='Caveat'}) => (
  <div style={{
    fontFamily:`'${font}', cursive`,
    fontWeight:700,
    fontSize:size,
    lineHeight:1.05,
    color:'var(--ink)',
    letterSpacing: font==='Caveat'?'0.5px':0,
  }}>{children}</div>
);

const WfBtn = ({children, primary=false, size='md', className=''}) => (
  <div className={`${className}`} style={{
    display:'inline-flex',alignItems:'center',justifyContent:'center',gap:8,
    fontFamily:"'Caveat',cursive",
    fontSize: size==='lg'?22:size==='sm'?16:18,
    fontWeight:600,
    padding: size==='lg'?'14px 28px':size==='sm'?'6px 14px':'10px 22px',
    border:'2px solid var(--ink)',
    borderRadius:999,
    background: primary?'var(--ink)':'transparent',
    color: primary?'var(--paper)':'var(--ink)',
    cursor:'pointer',
    boxShadow: primary?'3px 3px 0 rgba(184,101,31,0.5)':'none',
  }}>{children}</div>
);

const WfIcon = ({label, size=44}) => (
  <div style={{
    width:size,height:size,borderRadius:'50%',
    border:'2px solid var(--ink)',
    display:'flex',alignItems:'center',justifyContent:'center',
    fontFamily:"'Architects Daughter',cursive",
    fontSize:11,
    color:'var(--ink-soft)',
    background:'var(--paper-2)',
    flexShrink:0,
  }}>{label}</div>
);

const WfSection = ({label, children, style={}, noBorder=false}) => (
  <section style={{
    position:'relative',
    padding:'28px 28px 32px',
    borderBottom: noBorder?'none':'1.5px dashed rgba(43,29,14,0.35)',
    ...style,
  }}>
    <div className="hand-arch" style={{
      position:'absolute', top:8, left:14,
      fontSize:11, color:'var(--accent)',
      letterSpacing:1, textTransform:'uppercase',
    }}>{label}</div>
    {children}
  </section>
);

const WfPlaceholder = ({label, h=120, style={}, className=''}) => (
  <div className={`placeholder-img ${className}`} style={{height:h, ...style}}>
    <span>{label}</span>
  </div>
);

const Annotation = ({children, color='accent'}) => (
  <div className="hand-arch" style={{
    fontSize:12,
    color: color==='accent'?'var(--accent)':'var(--ink-soft)',
    fontStyle:'italic',
    marginTop:6,
  }}>↳ {children}</div>
);

const PinNote = ({children, rotate=-1.5, style={}}) => (
  <div className="pin-note" style={{transform:`rotate(${rotate}deg)`, ...style}}>{children}</div>
);

const Squiggle = ({width='100%', style={}}) => (
  <div className="squiggle" style={{width, ...style}} />
);

Object.assign(window, {WfBox, WfText, WfHeading, WfBtn, WfIcon, WfSection, WfPlaceholder, Annotation, PinNote, Squiggle});
