const { useState } = React;
const { TweaksPanel, useTweaks, TweakSection, TweakRadio } = window;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "direction": "A",
  "showAnnotations": true
}/*EDITMODE-END*/;

const DIRECTIONS = [
  { id:'A', name:'Album de famille', sub:'Hero centré · livre 3D · citation magistrale · pricing 2 cartes · serif classique · crème claire' },
  { id:'B', name:'Lettre intime', sub:'Hero asymétrique · livre ouvert · témoignages carrousel · table comparative · serif moderne · automnal' },
  { id:'C', name:'Mobile-first cocon', sub:'Mobile en vedette · hero full-bleed image · livre flat-lay · citation immense · pricing empilé' },
];

const App = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [tab, setTab] = useState(tweaks.direction || 'A');

  // sync tab → tweak (so tweaks panel reflects current tab)
  const switchTab = (id) => {
    setTab(id);
    setTweak('direction', id);
  };

  const current = DIRECTIONS.find(d=>d.id===tab) || DIRECTIONS[0];

  return (
    <div style={{minHeight:'100vh',padding:'20px 24px 80px'}}>
      {/* Header */}
      <header style={{maxWidth:1200,margin:'0 auto 20px',display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:14}}>
        <div>
          <div className="hand-arch" style={{fontSize:12,color:'var(--accent)',letterSpacing:3,textTransform:'uppercase'}}>Phase 01 · Wireframes</div>
          <div className="hand-title" style={{fontSize:54,lineHeight:1}}>Le Livre de Maman</div>
          <div className="hand-arch" style={{fontSize:13,color:'var(--ink-soft)',marginTop:4}}>3 directions structurelles à explorer · choisis-en une et on passe en hi-fi</div>
        </div>
        <div className="pin-note" style={{maxWidth:280,fontSize:12}}>
          Comment lire : chaque carte explore <b>plusieurs axes en même temps</b> (hero, livre, témoignage, pricing, palette, typo). Les notes 🟧 indiquent les choix d'hi-fi.
        </div>
      </header>

      {/* Tabs */}
      <div style={{maxWidth:1200,margin:'0 auto 14px',display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
        <span className="hand-arch" style={{fontSize:12,color:'var(--ink-soft)'}}>Direction :</span>
        {DIRECTIONS.map(d=>(
          <button key={d.id} className={`tab-btn ${tab===d.id?'active':''}`} onClick={()=>switchTab(d.id)}>
            {d.id} — {d.name}
          </button>
        ))}
      </div>

      {/* Subtitle of current */}
      <div style={{maxWidth:1200,margin:'0 auto 16px'}}>
        <div className="hand-arch" style={{fontSize:13,color:'var(--ink-soft)'}}><b style={{color:'var(--accent)'}}>{current.id}</b> · {current.sub}</div>
      </div>

      {/* Frame */}
      <div style={{maxWidth:1200,margin:'0 auto',height:'80vh',minHeight:700}}>
        <div className="frame-shell">
          <div className="meta-bar">
            <span>📄 lelivredemaman.fr · Direction {current.id}</span>
            <span>1440 × scroll · wireframe ↓</span>
          </div>
          <div className="scroll-host">
            {tab==='A' && <DirectionA />}
            {tab==='B' && <DirectionB />}
            {tab==='C' && <DirectionC />}
          </div>
        </div>
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Direction">
          <TweakRadio
            label="Wireframe affiché"
            value={tab}
            onChange={(v)=>switchTab(v)}
            options={[
              {value:'A', label:'A — Album'},
              {value:'B', label:'B — Lettre'},
              {value:'C', label:'C — Mobile'},
            ]}
          />
        </TweakSection>
        <TweakSection title="Notes">
          <div style={{fontFamily:"'Architects Daughter',cursive",fontSize:12,lineHeight:1.5,color:'var(--ink)'}}>
            Une fois la direction choisie, dis-moi laquelle (A, B, C) ou un mix — je passe en haute fidélité avec la palette finale (#FAF3EF / #431407 / #D97706), Lucide icons, et toutes les micro-interactions.
          </div>
        </TweakSection>
      </TweaksPanel>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
