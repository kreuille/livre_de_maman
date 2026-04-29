// Direction A — "Album de famille" : Hero centré, 3D mockup, citation magistrale, pricing 2 cartes côte à côte
const DirectionA = () => (
  <div>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 28px',borderBottom:'1.5px solid var(--ink)'}}>
      <div className="hand-title" style={{fontSize:24}}>Le Livre de Maman</div>
      <div style={{display:'flex',gap:14,alignItems:'center'}}>
        <span className="hand-arch" style={{fontSize:13}}>Concept</span>
        <span className="hand-arch" style={{fontSize:13}}>Offres</span>
        <span className="hand-arch" style={{fontSize:13}}>Témoignages</span>
        <WfBtn size="sm" primary>Commander</WfBtn>
      </div>
    </div>

    <WfSection label="HERO · centré · serif éditorial classique">
      <div style={{textAlign:'center',padding:'30px 20px 10px',position:'relative'}}>
        <div className="stamp" style={{position:'absolute',top:0,right:20}}>+1200 livres</div>
        <div className="hand-arch" style={{fontSize:11,letterSpacing:3,color:'var(--accent)',marginBottom:12}}>BIOGRAPHIE FAMILIALE · DEPUIS 2019</div>
        <WfHeading size={56}>"Leur vie est<br/>un trésor."</WfHeading>
        <Annotation>H1 · Cormorant ou EB Garamond · italique sur "trésor"</Annotation>
        <div style={{maxWidth:480, margin:'24px auto 0'}}><WfText lines={3} /></div>
        <Annotation>Sous-titre — ne laissez pas leurs histoires s'effacer</Annotation>
        <div style={{display:'flex',gap:14,justifyContent:'center',marginTop:24}}>
          <WfBtn primary size="lg">Offrir le livre →</WfBtn>
          <WfBtn size="lg">Voir un extrait</WfBtn>
        </div>
      </div>
      <div style={{display:'flex',justifyContent:'center',marginTop:30,position:'relative'}}>
        <div style={{position:'relative',width:280,height:340}}>
          <div style={{position:'absolute',inset:0,border:'2px solid var(--ink)',borderRadius:'4px 14px 14px 4px',background:'var(--paper-2)',transform:'perspective(800px) rotateY(-18deg)',boxShadow:'10px 10px 0 rgba(43,29,14,0.15)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:14,padding:'40px 30px'}}>
            <div className="hand-arch" style={{fontSize:11, color:'var(--accent)'}}>— mémoires de —</div>
            <div className="hand-title" style={{fontSize:34, textAlign:'center'}}>Jeanne<br/>Moreau</div>
            <div style={{width:60, height:1.5, background:'var(--ink)'}} />
            <div className="hand-arch" style={{fontSize:11, color:'var(--ink-soft)'}}>1942 — aujourd'hui</div>
          </div>
          <div className="arrow-tag" style={{position:'absolute',bottom:-20,right:-30, transform:'rotate(8deg)'}}>↗ mockup 3D<br/>cuir + dorure</div>
        </div>
      </div>
    </WfSection>

    <WfSection label="PREUVE SOCIALE · barre discrète">
      <div style={{display:'flex',justifyContent:'space-around',alignItems:'center',padding:'10px 0',gap:20,flexWrap:'wrap'}}>
        {[['1 247','familles servies'],['4.9/5','★★★★★ · 320 avis'],['7 ans',"d'artisanat"]].map((s,i)=>(
          <React.Fragment key={i}>
            {i>0 && <div style={{width:1, height:40, background:'rgba(43,29,14,0.3)'}} />}
            <div style={{textAlign:'center'}}>
              <div className="hand-title" style={{fontSize:34, color:'var(--accent)'}}>{s[0]}</div>
              <div className="hand-arch" style={{fontSize:11}}>{s[1]}</div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </WfSection>

    <WfSection label="CONCEPT · 3 étapes en ligne · icônes fines">
      <div style={{textAlign:'center',marginBottom:28}}><WfHeading size={36}>Trois étapes, une vie racontée.</WfHeading></div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:24,alignItems:'start'}}>
        {[
          {n:'01', icon:'☎', title:"L'appel"},
          {n:'02', icon:'✒', title:'La rédaction'},
          {n:'03', icon:'📖', title:"L'objet"},
        ].map(s=>(
          <WfBox key={s.n} thick style={{padding:'24px 18px',textAlign:'center'}}>
            <div className="hand-arch" style={{fontSize:11, color:'var(--accent)', marginBottom:8}}>ÉTAPE {s.n}</div>
            <div style={{display:'flex',justifyContent:'center'}}><WfIcon label={s.icon} size={56} /></div>
            <div className="hand-title" style={{fontSize:26, marginTop:12}}>{s.title}</div>
            <div style={{marginTop:10}}><WfText lines={2} /></div>
          </WfBox>
        ))}
      </div>
    </WfSection>

    <WfSection label="TÉMOIGNAGE · citation magistrale · grande italique">
      <div style={{textAlign:'center',padding:'20px 30px',position:'relative'}}>
        <div style={{fontFamily:"'Caveat',cursive",fontSize:120,lineHeight:1,color:'var(--accent-soft)',position:'absolute',top:-20,left:30}}>"</div>
        <div className="hand-title" style={{fontSize:32, fontStyle:'italic', maxWidth:680, margin:'0 auto', lineHeight:1.3}}>
          Quand maman a tenu son livre, elle a pleuré. Et toute la famille avec elle. C'est plus qu'un cadeau, c'est notre mémoire.
        </div>
        <Annotation>~36-44px en hi-fi · serif italic</Annotation>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:14,marginTop:24}}>
          <div style={{width:48,height:48,borderRadius:'50%',border:'2px solid var(--ink)',background:'var(--paper-2)'}} />
          <div style={{textAlign:'left'}}>
            <div className="hand-title" style={{fontSize:20}}>Camille R.</div>
            <div className="hand-arch" style={{fontSize:11,color:'var(--ink-soft)'}}>fille de Jeanne · Bordeaux</div>
          </div>
        </div>
      </div>
    </WfSection>

    <WfSection label="OFFRES · 2 cartes côte à côte · star = Livre de Vie">
      <div style={{textAlign:'center',marginBottom:24}}><WfHeading size={36}>Deux façons d'offrir.</WfHeading></div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
        <WfBox style={{padding:24}}>
          <div className="hand-arch" style={{fontSize:11,color:'var(--ink-soft)',letterSpacing:2}}>FORMULE ESSENTIELLE</div>
          <div className="hand-title" style={{fontSize:30, marginTop:6}}>Le Carnet</div>
          <div className="hand-title" style={{fontSize:42, marginTop:8}}>490€</div>
          <div className="hand-arch" style={{fontSize:11, color:'var(--ink-soft)'}}>broché · 80 pages · 4 entretiens</div>
          <div style={{height:1, background:'rgba(43,29,14,0.2)', margin:'18px 0'}} />
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            {['4 entretiens téléphoniques','Reliure brochée souple','Photos couleur incluses','1 exemplaire'].map(t=>(
              <div key={t} style={{display:'flex',alignItems:'center',gap:10}}>
                <div style={{width:14,height:14,borderRadius:'50%',border:'1.5px solid var(--ink)'}} />
                <span className="hand-arch" style={{fontSize:12}}>{t}</span>
              </div>
            ))}
          </div>
          <div style={{marginTop:20}}><WfBtn>Choisir le Carnet</WfBtn></div>
        </WfBox>
        <WfBox thick style={{padding:24,position:'relative',background:'rgba(184,101,31,0.06)'}}>
          <div style={{position:'absolute',top:-12,right:20}} className="stamp">★ Le plus offert</div>
          <div className="hand-arch" style={{fontSize:11,color:'var(--accent)',letterSpacing:2}}>FORMULE PATRIMOINE</div>
          <div className="hand-title" style={{fontSize:34, marginTop:6}}>Le Livre de Vie</div>
          <div className="hand-title" style={{fontSize:48, color:'var(--accent)', marginTop:8}}>1 290€</div>
          <div className="hand-arch" style={{fontSize:11, color:'var(--ink-soft)'}}>relié cuir · 200 pages · 12 entretiens · dorure</div>
          <div style={{height:1, background:'rgba(184,101,31,0.3)', margin:'18px 0'}} />
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            {['12 entretiens approfondis','Reliure cuir + dorure','Arbre généalogique','3 exemplaires','Audio des entretiens','Service prioritaire'].map(t=>(
              <div key={t} style={{display:'flex',alignItems:'center',gap:10}}>
                <div style={{width:14,height:14,borderRadius:'50%',background:'var(--accent)',border:'1.5px solid var(--ink)'}} />
                <span className="hand-arch" style={{fontSize:12}}>{t}</span>
              </div>
            ))}
          </div>
          <div style={{marginTop:20}}><WfBtn primary size="lg">Offrir le Livre de Vie →</WfBtn></div>
        </WfBox>
      </div>
    </WfSection>

    <WfSection label="FORMULAIRE · bloc cocon rassurant" noBorder>
      <WfBox thick style={{padding:32, maxWidth:560, margin:'0 auto', background:'rgba(43,29,14,0.04)', borderRadius:32}}>
        <div style={{textAlign:'center',marginBottom:20}}>
          <WfHeading size={28}>Discutons de votre projet.</WfHeading>
          <Annotation>"Sans engagement · Réponse en 24h"</Annotation>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          <div style={{display:'flex',gap:12}}>
            <WfBox style={{padding:'14px 16px',flex:1,borderRadius:18}}><span className="hand-arch" style={{fontSize:12,color:'var(--ink-soft)'}}>Prénom</span></WfBox>
            <WfBox style={{padding:'14px 16px',flex:1,borderRadius:18}}><span className="hand-arch" style={{fontSize:12,color:'var(--ink-soft)'}}>Email</span></WfBox>
          </div>
          <WfBox style={{padding:'14px 16px',borderRadius:18}}><span className="hand-arch" style={{fontSize:12,color:'var(--ink-soft)'}}>Téléphone</span></WfBox>
          <WfBox style={{padding:'14px 16px',height:90,borderRadius:18}}><span className="hand-arch" style={{fontSize:12,color:'var(--ink-soft)'}}>Parlez-nous de votre parent…</span></WfBox>
          <div style={{textAlign:'center',marginTop:6}}>
            <WfBtn primary size="lg">Recevoir un appel découverte →</WfBtn>
          </div>
        </div>
      </WfBox>
    </WfSection>

    <div style={{padding:'20px 28px',borderTop:'1.5px solid var(--ink)',display:'flex',justifyContent:'space-between',fontFamily:"'Architects Daughter',cursive",fontSize:11,color:'var(--ink-soft)'}}>
      <span>Le Livre de Maman · Paris · 2026</span>
      <span>Mentions · CGV · Confidentialité</span>
    </div>
  </div>
);

window.DirectionA = DirectionA;
