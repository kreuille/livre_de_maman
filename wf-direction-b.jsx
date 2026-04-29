// Direction B — "Lettre intime" : Hero asymétrique, livre étalé/ouvert, témoignage carrousel, pricing comparatif vertical, palette plus sombre/automnale, serif moderne
const DirectionB = () => (
  <div>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 28px',borderBottom:'1.5px solid var(--ink)',background:'rgba(43,29,14,0.05)'}}>
      <div style={{display:'flex',alignItems:'center',gap:10}}>
        <div style={{width:28,height:28,borderRadius:'50%',background:'var(--accent)',border:'2px solid var(--ink)'}}></div>
        <div className="hand-title" style={{fontSize:24}}>Le Livre de Maman</div>
      </div>
      <div style={{display:'flex',gap:14,alignItems:'center'}}>
        <span className="hand-arch" style={{fontSize:13}}>Notre métier</span>
        <span className="hand-arch" style={{fontSize:13}}>Tarifs</span>
        <span className="hand-arch" style={{fontSize:13}}>Récits</span>
        <WfBtn size="sm" primary>Prendre RDV</WfBtn>
      </div>
    </div>

    <WfSection label="HERO · asymétrique 60/40 · serif moderne (Fraunces)">
      <div style={{display:'grid',gridTemplateColumns:'1.1fr 1fr',gap:40,alignItems:'center',padding:'20px 0'}}>
        <div>
          <div className="hand-arch" style={{fontSize:11,letterSpacing:3,color:'var(--accent)',marginBottom:14}}>● UN SERVICE D'ARTISANAT FAMILIAL</div>
          <WfHeading size={64}>Ne laissez pas leurs histoires s'effacer.</WfHeading>
          <Annotation>Type éditorial moderne, gros tracking négatif, couleur ink profonde</Annotation>
          <div style={{marginTop:24, maxWidth:420}}><WfText lines={4} /></div>
          <div style={{display:'flex',gap:14,marginTop:28,alignItems:'center'}}>
            <WfBtn primary size="lg">Démarrer leur livre →</WfBtn>
            <span className="hand-arch" style={{fontSize:12,color:'var(--ink-soft)'}}>ou écouter un extrait sonore ♪</span>
          </div>
          <div style={{display:'flex',gap:24,marginTop:36,alignItems:'center'}}>
            <div style={{display:'flex'}}>
              {[0,1,2,3,4].map(i=><div key={i} style={{width:32,height:32,borderRadius:'50%',border:'2px solid var(--ink)',background:'var(--paper-2)',marginLeft:i?-10:0}} />)}
            </div>
            <div>
              <div className="hand-arch" style={{fontSize:11,color:'var(--accent)'}}>★★★★★ 4.9/5</div>
              <div className="hand-arch" style={{fontSize:11,color:'var(--ink-soft)'}}>+1200 familles · biographe humaine</div>
            </div>
          </div>
        </div>
        {/* Livre OUVERT */}
        <div style={{position:'relative',padding:20}}>
          <div style={{position:'relative',display:'flex',transform:'rotate(-2deg)',boxShadow:'8px 12px 0 rgba(43,29,14,0.12)'}}>
            <div style={{flex:1,aspectRatio:'3/4',background:'var(--paper)',border:'2px solid var(--ink)',borderRight:'1px solid var(--ink)',borderRadius:'8px 2px 2px 8px',padding:'18px 14px',display:'flex',flexDirection:'column',gap:8}}>
              <div className="hand-arch" style={{fontSize:9,color:'var(--ink-soft)'}}>— Chapitre III —</div>
              <div className="hand-title" style={{fontSize:14,fontStyle:'italic'}}>L'été à Saint-Briac</div>
              <div style={{height:60,background:'repeating-linear-gradient(135deg, rgba(43,29,14,0.15) 0 1px, transparent 1px 8px)',borderRadius:4,marginTop:4}}></div>
              <WfText lines={6} gap={4} />
            </div>
            <div style={{flex:1,aspectRatio:'3/4',background:'var(--paper)',border:'2px solid var(--ink)',borderLeft:'1px solid var(--ink)',borderRadius:'2px 8px 8px 2px',padding:'18px 14px',display:'flex',flexDirection:'column',gap:8}}>
              <WfText lines={4} gap={4} />
              <div style={{height:50,background:'repeating-linear-gradient(135deg, rgba(43,29,14,0.15) 0 1px, transparent 1px 8px)',borderRadius:4}}></div>
              <WfText lines={3} gap={4} />
              <div className="hand-arch" style={{fontSize:9,color:'var(--ink-soft)',textAlign:'right',marginTop:'auto'}}>— 47 —</div>
            </div>
          </div>
          <div className="arrow-tag" style={{position:'absolute',top:-10,left:-10,transform:'rotate(-12deg)'}}>↘ livre OUVERT<br/>pages visibles<br/>papier ivoire</div>
          <PinNote rotate={4} style={{position:'absolute',bottom:-30,right:-10,fontSize:11,maxWidth:140}}>
            extrait réel<br/>du livre — texte<br/>+ photo intégrée
          </PinNote>
        </div>
      </div>
    </WfSection>

    <WfSection label="PREUVE SOCIALE · marquee défilant">
      <div style={{display:'flex',alignItems:'center',gap:30,overflow:'hidden',padding:'10px 0',whiteSpace:'nowrap'}}>
        {['+ 1 247 livres reliés','★ Le Monde « bouleversant »','✦ Made in France','♥ Cadeau N°1 fête des mères 2025','✒ 7 ans d\'artisanat'].map((t,i)=>(
          <span key={i} className="hand-title" style={{fontSize:22,color:'var(--ink-soft)',fontStyle:'italic'}}>{t} <span style={{color:'var(--accent)'}}>·</span></span>
        ))}
      </div>
      <Annotation>Marquee défilant lentement (gauche → droite)</Annotation>
    </WfSection>

    <WfSection label="CONCEPT · 3 étapes en colonne narrative · timeline verticale">
      <div style={{display:'grid',gridTemplateColumns:'120px 1fr',gap:30}}>
        <div style={{position:'sticky',top:60}}>
          <div className="hand-arch" style={{fontSize:11,color:'var(--accent)',letterSpacing:2}}>NOTRE MÉTIER</div>
          <WfHeading size={32}>Comment ça se passe.</WfHeading>
        </div>
        <div style={{position:'relative'}}>
          <div style={{position:'absolute',left:24,top:0,bottom:0,width:1.5,background:'var(--ink)',borderStyle:'dashed'}}></div>
          {[
            {n:'01',icon:'☎',title:"L'appel",sub:"chaque semaine",desc:"Notre biographe Élise (ou Marc) appelle votre parent pendant 1h, pour une conversation tendre et patiente."},
            {n:'02',icon:'✒',title:"La rédaction",sub:"à la plume",desc:"Nous transcrivons, structurons, et rédigeons un manuscrit en 12 chapitres respectant leur voix."},
            {n:'03',icon:'📖',title:"Le livre",sub:"relié main",desc:"Imprimé sur papier ivoire, relié cuir, doré à chaud par un atelier en Dordogne."},
          ].map(s=>(
            <div key={s.n} style={{display:'flex',gap:24,marginBottom:30,position:'relative'}}>
              <div style={{width:50,height:50,borderRadius:'50%',background:'var(--paper-2)',border:'2px solid var(--ink)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,zIndex:1,position:'relative'}}>
                <span style={{fontSize:18}}>{s.icon}</span>
              </div>
              <div style={{flex:1}}>
                <div className="hand-arch" style={{fontSize:11,color:'var(--accent)'}}>ÉTAPE {s.n} · {s.sub}</div>
                <div className="hand-title" style={{fontSize:30,marginTop:4}}>{s.title}</div>
                <div style={{marginTop:8}}><WfText lines={2} /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </WfSection>

    <WfSection label="TÉMOIGNAGE · carrousel · 3 cartes navigables">
      <div style={{textAlign:'center',marginBottom:24}}>
        <div className="hand-arch" style={{fontSize:11,color:'var(--accent)',letterSpacing:2}}>RÉCITS DE FAMILLES</div>
        <WfHeading size={36}>Ce qu'elles en disent.</WfHeading>
      </div>
      <div style={{display:'flex',gap:20,alignItems:'stretch'}}>
        <div style={{display:'flex',alignItems:'center'}}><WfBtn size="sm">←</WfBtn></div>
        {[
          {q:"Maman l'ouvre tous les soirs. Elle nous lit ses propres souvenirs.",a:'Camille R.',c:'★★★★★'},
          {q:"Papa est parti 3 mois après. Le livre, c'est lui qui parle. À jamais.",a:'Thomas L.',c:'★★★★★', featured:true},
          {q:"Mes enfants connaissent enfin l'histoire de leur grand-mère.",a:'Sophie M.',c:'★★★★★'},
        ].map((t,i)=>(
          <WfBox key={i} thick={t.featured} style={{padding:24,flex:1,background:t.featured?'rgba(184,101,31,0.08)':'transparent'}}>
            <div className="hand-arch" style={{fontSize:11,color:'var(--accent)'}}>{t.c}</div>
            <div className="hand-title" style={{fontSize:t.featured?22:18,fontStyle:'italic',marginTop:10,lineHeight:1.4}}>« {t.q} »</div>
            <div style={{display:'flex',alignItems:'center',gap:10,marginTop:18}}>
              <div style={{width:36,height:36,borderRadius:'50%',background:'var(--paper-2)',border:'1.5px solid var(--ink)'}} />
              <div className="hand-arch" style={{fontSize:11}}>{t.a}</div>
            </div>
          </WfBox>
        ))}
        <div style={{display:'flex',alignItems:'center'}}><WfBtn size="sm" primary>→</WfBtn></div>
      </div>
      <div style={{display:'flex',justifyContent:'center',gap:6,marginTop:18}}>
        {[0,1,2,3].map(i=><div key={i} style={{width:i===1?20:8,height:8,borderRadius:8,background:i===1?'var(--accent)':'rgba(43,29,14,0.3)'}}></div>)}
      </div>
    </WfSection>

    <WfSection label="OFFRES · TABLE COMPARATIVE · star = Livre de Vie en colonne droite">
      <div style={{textAlign:'center',marginBottom:24}}>
        <WfHeading size={36}>Choisissez la formule.</WfHeading>
      </div>
      <WfBox thick style={{overflow:'hidden',borderRadius:24}}>
        <div style={{display:'grid',gridTemplateColumns:'1.4fr 1fr 1fr'}}>
          <div style={{padding:'18px 20px',borderRight:'1.5px solid var(--ink)',borderBottom:'1.5px solid var(--ink)',background:'rgba(43,29,14,0.04)'}}>
            <div className="hand-arch" style={{fontSize:11,color:'var(--ink-soft)'}}>COMPARAISON</div>
          </div>
          <div style={{padding:'18px 16px',borderRight:'1.5px solid var(--ink)',borderBottom:'1.5px solid var(--ink)',textAlign:'center'}}>
            <div className="hand-title" style={{fontSize:22}}>Le Carnet</div>
            <div className="hand-title" style={{fontSize:32}}>490€</div>
          </div>
          <div style={{padding:'18px 16px',borderBottom:'1.5px solid var(--ink)',textAlign:'center',background:'rgba(184,101,31,0.1)',position:'relative'}}>
            <div className="stamp" style={{position:'absolute',top:-12,left:'50%',transform:'translateX(-50%) rotate(-4deg)',background:'var(--paper)'}}>★ recommandé</div>
            <div className="hand-title" style={{fontSize:22,color:'var(--accent)'}}>Le Livre de Vie</div>
            <div className="hand-title" style={{fontSize:32,color:'var(--accent)'}}>1 290€</div>
          </div>

          {[
            ['Entretiens téléphoniques','4','12'],
            ['Pages','80','200'],
            ['Reliure','Brochée souple','Cuir + dorure'],
            ['Photos en couleur','✓','✓'],
            ['Arbre généalogique','—','✓'],
            ['Audio des entretiens','—','✓'],
            ['Exemplaires','1','3'],
            ['Service prioritaire','—','✓'],
          ].map((row,i)=>(
            <React.Fragment key={i}>
              <div style={{padding:'12px 20px',borderRight:'1.5px solid var(--ink)',borderBottom:i<7?'1px dashed rgba(43,29,14,0.3)':'none'}} className="hand-arch">{row[0]}</div>
              <div style={{padding:'12px 16px',borderRight:'1.5px solid var(--ink)',borderBottom:i<7?'1px dashed rgba(43,29,14,0.3)':'none',textAlign:'center'}} className="hand-arch">{row[1]}</div>
              <div className="hand-arch" style={{padding:'12px 16px',borderBottom:i<7?'1px dashed rgba(43,29,14,0.3)':'none',textAlign:'center',background:'rgba(184,101,31,0.06)',fontFamily:"'Architects Daughter',cursive",fontSize:13,fontWeight:row[2]==='✓'?700:400,color:row[2]==='✓'?'var(--accent)':'var(--ink)'}}>{row[2]}</div>
            </React.Fragment>
          ))}

          <div style={{padding:'18px 20px',borderRight:'1.5px solid var(--ink)'}}></div>
          <div style={{padding:'18px 16px',borderRight:'1.5px solid var(--ink)',textAlign:'center'}}><WfBtn>Choisir →</WfBtn></div>
          <div style={{padding:'18px 16px',textAlign:'center',background:'rgba(184,101,31,0.1)'}}><WfBtn primary>Offrir →</WfBtn></div>
        </div>
      </WfBox>
      <Annotation>Tableau comparatif premium · permet la décision rationnelle · colonne ocre = star</Annotation>
    </WfSection>

    <WfSection label="FORMULAIRE · cocon avec photo de famille en background flouté" noBorder>
      <div style={{position:'relative',borderRadius:32,overflow:'hidden',border:'2px solid var(--ink)'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:'repeating-linear-gradient(135deg, rgba(43,29,14,0.12) 0 1px, transparent 1px 14px)'}}></div>
        <div style={{position:'absolute',top:14,left:14}} className="arrow-tag">photo flou + voile crème (glassmorphism subtil)</div>
        <WfBox thick style={{position:'relative',padding:32,maxWidth:520,margin:'40px auto',background:'rgba(246,241,232,0.85)',backdropFilter:'blur(4px)',borderRadius:28}}>
          <div style={{textAlign:'center',marginBottom:20}}>
            <div className="hand-arch" style={{fontSize:11,color:'var(--accent)'}}>● APPEL DÉCOUVERTE GRATUIT · 30 MIN</div>
            <WfHeading size={28}>Et si on en parlait ?</WfHeading>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:14}}>
            <WfBox style={{padding:'14px 16px',borderRadius:18}}><span className="hand-arch" style={{fontSize:12,color:'var(--ink-soft)'}}>Votre prénom</span></WfBox>
            <WfBox style={{padding:'14px 16px',borderRadius:18}}><span className="hand-arch" style={{fontSize:12,color:'var(--ink-soft)'}}>Téléphone</span></WfBox>
            <WfBox style={{padding:'14px 16px',borderRadius:18}}><span className="hand-arch" style={{fontSize:12,color:'var(--ink-soft)'}}>Quand vous appeler ? (créneau)</span></WfBox>
            <WfBtn primary size="lg">Réserver mon appel →</WfBtn>
          </div>
        </WfBox>
      </div>
    </WfSection>

    <div style={{padding:'20px 28px',borderTop:'1.5px solid var(--ink)',display:'flex',justifyContent:'space-between',fontFamily:"'Architects Daughter',cursive",fontSize:11,color:'var(--ink-soft)'}}>
      <span>Le Livre de Maman · atelier en Dordogne</span>
      <span>Mentions · CGV · Confidentialité</span>
    </div>
  </div>
);

window.DirectionB = DirectionB;
