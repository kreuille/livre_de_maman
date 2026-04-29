// Direction C — "Mobile-first cocon" : Hero full-bleed avec image, livre étalé/flat-lay, témoignage citation magistrale plein écran, pricing 2 cartes côte à côte, palette automnale, mobile preview central
const DirectionC = () => (
  <div style={{padding:'30px 20px',background:'rgba(43,29,14,0.05)'}}>
    <div style={{display:'flex',gap:24,justifyContent:'center',alignItems:'flex-start',flexWrap:'wrap'}}>
      {/* MOBILE preview */}
      <div className="phone">
        <div style={{paddingTop:14,fontFamily:"'Architects Daughter',cursive",fontSize:9,color:'var(--ink-soft)',display:'flex',justifyContent:'space-between'}}>
          <span>9:41</span><span>· · ·</span>
        </div>
        {/* Hero full-bleed */}
        <div style={{margin:'10px -12px 0',position:'relative'}}>
          <div style={{aspectRatio:'1/1.1',background:'repeating-linear-gradient(135deg, rgba(43,29,14,0.18) 0 1px, transparent 1px 10px)',display:'flex',alignItems:'flex-end',padding:14,borderRadius:'0 0 18px 18px'}}>
            <div style={{color:'var(--ink)',background:'rgba(246,241,232,0.85)',padding:'10px 12px',borderRadius:14,backdropFilter:'blur(2px)'}}>
              <WfHeading size={28}>Leur vie<br/>est un trésor.</WfHeading>
            </div>
          </div>
          <div className="arrow-tag" style={{position:'absolute',top:6,right:6,fontSize:9}}>image full-bleed<br/>famille génération</div>
        </div>
        <div style={{padding:'14px 4px'}}>
          <WfText lines={2} />
          <div style={{marginTop:14}}><WfBtn primary>Offrir →</WfBtn></div>
        </div>
        {/* Preuve sociale */}
        <div style={{margin:'14px -2px',padding:'10px 8px',border:'1.5px solid var(--ink)',borderRadius:14,display:'flex',alignItems:'center',gap:8,background:'var(--paper)'}}>
          <div style={{display:'flex'}}>
            {[0,1,2].map(i=><div key={i} style={{width:18,height:18,borderRadius:'50%',border:'1px solid var(--ink)',background:'var(--paper-2)',marginLeft:i?-4:0}} />)}
          </div>
          <div className="hand-arch" style={{fontSize:9}}>+1200 familles · ★★★★★</div>
        </div>
        {/* Étapes mobile en stack */}
        <div className="hand-title" style={{fontSize:18,marginTop:14}}>3 étapes</div>
        {[
          {n:'1',i:'☎',t:"L'appel"},
          {n:'2',i:'✒',t:'La rédaction'},
          {n:'3',i:'📖',t:"L'objet"},
        ].map(s=>(
          <div key={s.n} style={{display:'flex',gap:10,alignItems:'center',padding:10,marginTop:8,border:'1.5px solid var(--ink)',borderRadius:14}}>
            <div style={{width:34,height:34,borderRadius:'50%',background:'var(--paper-2)',border:'1.5px solid var(--ink)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14}}>{s.i}</div>
            <div>
              <div className="hand-arch" style={{fontSize:9,color:'var(--accent)'}}>ÉTAPE {s.n}</div>
              <div className="hand-title" style={{fontSize:14}}>{s.t}</div>
            </div>
          </div>
        ))}
        {/* Témoignage mobile */}
        <div style={{margin:'18px -4px',padding:14,background:'rgba(184,101,31,0.08)',border:'1.5px solid var(--ink)',borderRadius:14}}>
          <div className="hand-title" style={{fontSize:14,fontStyle:'italic',lineHeight:1.4}}>« Maman a pleuré en l'ouvrant. »</div>
          <div className="hand-arch" style={{fontSize:9,marginTop:6,color:'var(--ink-soft)'}}>— Camille, Bordeaux</div>
        </div>
        {/* Pricing mobile - empilées */}
        <WfBox style={{padding:12,marginBottom:8}}>
          <div className="hand-arch" style={{fontSize:9,color:'var(--ink-soft)'}}>ESSENTIELLE</div>
          <div className="hand-title" style={{fontSize:18}}>Carnet · 490€</div>
        </WfBox>
        <WfBox thick style={{padding:12,background:'rgba(184,101,31,0.1)',position:'relative'}}>
          <div className="stamp" style={{position:'absolute',top:-10,right:6,fontSize:9,padding:'2px 8px'}}>★ STAR</div>
          <div className="hand-arch" style={{fontSize:9,color:'var(--accent)'}}>PATRIMOINE</div>
          <div className="hand-title" style={{fontSize:20,color:'var(--accent)'}}>Livre de Vie · 1290€</div>
          <div style={{marginTop:8}}><WfBtn primary>Offrir →</WfBtn></div>
        </WfBox>
        {/* CTA fixé en bas */}
        <div style={{position:'sticky',bottom:0,background:'var(--paper)',padding:'10px 0',borderTop:'1.5px dashed var(--ink)',marginTop:14,textAlign:'center'}}>
          <WfBtn primary>Réserver appel découverte</WfBtn>
        </div>
      </div>

      {/* DESKTOP preview compact à côté */}
      <div style={{flex:'1 1 380px',maxWidth:520}}>
        <div className="hand-arch" style={{fontSize:11,color:'var(--accent)',letterSpacing:2,marginBottom:8}}>● MOBILE-FIRST · DESKTOP DÉRIVÉ</div>
        <WfHeading size={24}>Comment ça scale en desktop.</WfHeading>
        <div style={{marginTop:14}}><WfText lines={3} /></div>

        {/* Hero desktop full-bleed */}
        <div style={{marginTop:24}}>
          <div className="hand-arch" style={{fontSize:11,color:'var(--accent)',marginBottom:8}}>HERO · full-bleed image · titre overlay glass</div>
          <WfBox thick style={{height:200,padding:0,position:'relative',overflow:'hidden'}}>
            <div style={{position:'absolute',inset:0,backgroundImage:'repeating-linear-gradient(135deg, rgba(43,29,14,0.2) 0 1px, transparent 1px 12px)'}}></div>
            <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',padding:24}}>
              <div style={{background:'rgba(246,241,232,0.85)',padding:'14px 18px',borderRadius:18,maxWidth:300,backdropFilter:'blur(2px)',border:'1.5px solid var(--ink)'}}>
                <WfHeading size={28}>Leur vie est un trésor.</WfHeading>
                <div style={{marginTop:10}}><WfBtn primary size="sm">Offrir →</WfBtn></div>
              </div>
            </div>
            <PinNote rotate={3} style={{position:'absolute',bottom:8,right:8,fontSize:10}}>image hero<br/>famille</PinNote>
          </WfBox>
        </div>

        {/* Livre flat-lay */}
        <div style={{marginTop:20}}>
          <div className="hand-arch" style={{fontSize:11,color:'var(--accent)',marginBottom:8}}>LIVRE · flat-lay · 3 livres en éventail</div>
          <WfBox thick style={{padding:18,position:'relative',height:180,overflow:'hidden'}}>
            <div style={{position:'absolute',top:30,left:40,width:90,height:120,background:'var(--paper-2)',border:'1.5px solid var(--ink)',borderRadius:6,transform:'rotate(-12deg)'}}></div>
            <div style={{position:'absolute',top:25,left:120,width:90,height:120,background:'var(--accent-soft)',border:'1.5px solid var(--ink)',borderRadius:6,transform:'rotate(2deg)'}}></div>
            <div style={{position:'absolute',top:35,left:200,width:90,height:120,background:'var(--paper-2)',border:'1.5px solid var(--ink)',borderRadius:6,transform:'rotate(10deg)'}}></div>
            <div className="arrow-tag" style={{position:'absolute',bottom:8,right:8}}>3 reliures · 3 couleurs</div>
          </WfBox>
        </div>

        {/* Témoignage plein écran */}
        <div style={{marginTop:20}}>
          <div className="hand-arch" style={{fontSize:11,color:'var(--accent)',marginBottom:8}}>TÉMOIGNAGE · pleine largeur · citation immense</div>
          <WfBox style={{padding:24,background:'rgba(43,29,14,0.06)',textAlign:'center'}}>
            <div className="hand-title" style={{fontSize:22,fontStyle:'italic',lineHeight:1.3}}>« Le livre, c'est lui qui parle. À jamais. »</div>
            <Annotation>Type ÉNORME en hi-fi (~80px), italique, fond ink soft</Annotation>
          </WfBox>
        </div>

        {/* Pricing 2 cartes */}
        <div style={{marginTop:20}}>
          <div className="hand-arch" style={{fontSize:11,color:'var(--accent)',marginBottom:8}}>PRICING · 2 cartes côte à côte · star plus haute</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1.1fr',gap:12,alignItems:'flex-start'}}>
            <WfBox style={{padding:14}}>
              <div className="hand-arch" style={{fontSize:10,color:'var(--ink-soft)'}}>Carnet</div>
              <div className="hand-title" style={{fontSize:22}}>490€</div>
            </WfBox>
            <WfBox thick style={{padding:18,background:'rgba(184,101,31,0.08)',position:'relative'}}>
              <div className="stamp" style={{position:'absolute',top:-12,right:10,fontSize:10}}>★ star</div>
              <div className="hand-arch" style={{fontSize:10,color:'var(--accent)'}}>Livre de Vie</div>
              <div className="hand-title" style={{fontSize:26,color:'var(--accent)'}}>1 290€</div>
            </WfBox>
          </div>
        </div>

        {/* Form */}
        <div style={{marginTop:20}}>
          <div className="hand-arch" style={{fontSize:11,color:'var(--accent)',marginBottom:8}}>FORM · cocon · sticky CTA mobile</div>
          <WfBox thick style={{padding:18,background:'rgba(246,241,232,0.85)'}}>
            <WfText lines={3} gap={10} />
            <div style={{marginTop:12}}><WfBtn primary>Réserver appel →</WfBtn></div>
          </WfBox>
        </div>

        <PinNote rotate={-2} style={{marginTop:24,maxWidth:300}}>
          ▸ Mobile-first absolu : tout est testé d'abord en 375px<br/>
          ▸ Sticky CTA bas de viewport mobile<br/>
          ▸ Hit targets 48px+<br/>
          ▸ Palette automnale : ocre + sienne + crème
        </PinNote>
      </div>
    </div>
  </div>
);

window.DirectionC = DirectionC;
