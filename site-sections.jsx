// Concept (3 steps), Social Proof, Testimonial, Pricing, Form, Footer

const SocialProof = () => (
  <section style={{padding:'40px 0', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)'}}>
    <div className="container">
      <div className="marquee">
        <div className="marquee-track">
          {[...Array(2)].map((_,k)=>(
            <React.Fragment key={k}>
              {[
                {icon:'Users', text:'+1 247 livres reliés'},
                {icon:'Star', text:'★★★★★ 4,9/5 sur 320 avis'},
                {icon:'MapPin', text:'Atelier en Dordogne'},
                {icon:'Award', text:'Cadeau N°1 fête des mères 2025'},
                {icon:'Feather', text:'7 ans d\'artisanat'},
                {icon:'BookOpen', text:'Imprimé en France'},
              ].map((item,i)=>(
                <div key={`${k}-${i}`} style={{display:'flex',alignItems:'center',gap:12,color:'var(--ink-soft)'}}>
                  <Icon name={item.icon} size={18} color="var(--gold-deep)" />
                  <span className="serif-italic" style={{fontSize:22,color:'var(--ink)'}}>{item.text}</span>
                  <span style={{color:'var(--gold)',fontSize:18,marginLeft:12}}>·</span>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Concept = () => (
  <section id="concept">
    <div className="container">
      <Reveal>
        <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 64px'}}>
          <div className="eyebrow" style={{justifyContent:'center'}}><span className="dot"></span>Notre métier</div>
          <h2 className="section-title" style={{margin:'18px 0 16px'}}>
            Trois étapes, une <em>vie</em> racontée.
          </h2>
          <p className="body-lg">Chaque livre naît d'une rencontre humaine, prend forme sous une plume, et se conclut par un objet que l'on transmet.</p>
        </div>
      </Reveal>
      <div style={{display:'grid', gap:24, gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))'}}>
        {[
          {
            n:'01', icon:'PhoneCall', title:"L'appel",
            desc:"Notre biographe appelle votre parent chaque semaine. Une heure de conversation, tendre et patiente, à son rythme.",
            detail:'12 entretiens · 1h chacun'
          },
          {
            n:'02', icon:'Feather', title:"La rédaction",
            desc:"Nous transcrivons, structurons et rédigeons un manuscrit en chapitres, dans le respect de sa voix et de ses mots.",
            detail:'Manuscrit relu · validé en famille'
          },
          {
            n:'03', icon:'BookOpen', title:"Le livre",
            desc:"Imprimé sur papier ivoire, relié cuir véritable, doré à chaud par un atelier artisanal en Dordogne.",
            detail:'Reliure cuir · dorure à chaud'
          },
        ].map((s,i)=>(
          <Reveal key={s.n} delay={i*120}>
            <div className="step-card">
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:8}}>
                <div className="icon-wrap"><Icon name={s.icon} size={28} strokeWidth={1.4} /></div>
                <div className="serif-italic" style={{fontSize:48,color:'var(--paper-3)',lineHeight:1}}>{s.n}</div>
              </div>
              <h3 className="serif" style={{fontSize:30,fontWeight:400,margin:'8px 0 12px',letterSpacing:'-0.01em'}}>{s.title}</h3>
              <p className="body-md" style={{margin:0}}>{s.desc}</p>
              <div style={{marginTop:24,paddingTop:20,borderTop:'1px dashed var(--line-strong)',display:'flex',alignItems:'center',gap:8,fontSize:13,color:'var(--gold-deep)',fontWeight:500}}>
                <Icon name="Check" size={14} strokeWidth={2.2} />
                {s.detail}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const Testimonial = () => (
  <section style={{background:'linear-gradient(180deg, var(--paper) 0%, var(--paper-2) 100%)'}}>
    <div className="container">
      <Reveal>
        <div style={{position:'relative', maxWidth:880, margin:'0 auto', textAlign:'center'}}>
          <div className="big-quote" style={{position:'absolute', top:-40, left:0}}>"</div>
          <p className="serif-italic" style={{
            fontSize:'clamp(28px, 4.2vw, 48px)',
            lineHeight:1.25, fontWeight:300,
            color:'var(--ink)', position:'relative', zIndex:1,
            margin:'0 auto', maxWidth:780,
            letterSpacing:'-0.01em',
          }}>
            Quand maman a tenu son livre, elle a pleuré. Et toute la famille avec elle. Aujourd'hui, mes enfants connaissent enfin l'histoire de leur grand-mère. C'est plus qu'un cadeau — c'est <span style={{color:'var(--gold-deep)'}}>notre mémoire</span>.
          </p>
          <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:16,marginTop:48}}>
            <span className="ph-avatar" style={{width:56,height:56, background:'linear-gradient(135deg, #D4A179, var(--gold-deep))'}} />
            <div style={{textAlign:'left'}}>
              <div className="serif" style={{fontSize:18,fontWeight:500}}>Camille R.</div>
              <div style={{fontSize:13,color:'var(--ink-soft)'}}>fille de Jeanne · Bordeaux</div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Stats row */}
      <Reveal delay={200}>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:24, marginTop:80, maxWidth:900, margin:'80px auto 0', textAlign:'center'}}>
          {[
            {n:1247, suffix:'', label:'familles servies'},
            {n:49, suffix:'/5', label:'note moyenne (320 avis)', divide:10},
            {n:7, suffix:' ans', label:"d'artisanat"},
            {n:96, suffix:'%', label:'recommandent à un proche'},
          ].map((s,i)=>(
            <div key={i} style={{padding:'0 12px'}}>
              <div className="serif" style={{fontSize:'clamp(40px,5vw,56px)',color:'var(--gold-deep)',fontWeight:400,lineHeight:1, letterSpacing:'-0.02em'}}>
                {s.divide ? <span>{(s.n/s.divide).toFixed(1).replace('.',',')}{s.suffix}</span> : <Counter to={s.n} suffix={s.suffix} />}
              </div>
              <div style={{fontSize:13,color:'var(--ink-soft)',marginTop:10,letterSpacing:'0.02em'}}>{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

window.SocialProof = SocialProof;
window.Concept = Concept;
window.Testimonial = Testimonial;
