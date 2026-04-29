// Pricing + Form + Footer + Nav

const Pricing = () => {
  const [hovered, setHovered] = React.useState(null);
  return (
    <section id="offres">
      <div className="container">
        <Reveal>
          <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 64px'}}>
            <div className="eyebrow" style={{justifyContent:'center'}}><span className="dot"></span>Nos formules</div>
            <h2 className="section-title" style={{margin:'18px 0 16px'}}>
              Deux façons d'<em>offrir</em>.
            </h2>
            <p className="body-lg">Du carnet souple à l'édition reliée cuir — choisissez la formule qui correspond à votre histoire.</p>
          </div>
        </Reveal>
        <div style={{display:'grid', gap:28, gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', maxWidth:880, margin:'0 auto', alignItems:'stretch'}}>
          {/* Carnet */}
          <Reveal>
            <div className="price-card" onMouseEnter={()=>setHovered('a')} onMouseLeave={()=>setHovered(null)}>
              <div>
                <div className="eyebrow" style={{color:'var(--ink-soft)'}}>Formule essentielle</div>
                <h3 className="serif" style={{fontSize:32,fontWeight:400,margin:'12px 0 4px'}}>Le Carnet</h3>
                <p style={{fontSize:14,color:'var(--ink-soft)',margin:'0 0 24px'}}>Pour un premier livre de souvenirs, simple et précieux.</p>
                <div style={{display:'flex',alignItems:'baseline',gap:8,marginBottom:8}}>
                  <span className="serif" style={{fontSize:56,fontWeight:400,lineHeight:1,color:'var(--ink)'}}>490</span>
                  <span className="serif" style={{fontSize:24,color:'var(--ink-soft)'}}>€</span>
                </div>
                <div style={{fontSize:13,color:'var(--ink-soft)'}}>ou 4× 125€ sans frais</div>
                <div style={{height:1,background:'var(--line)',margin:'28px 0'}}></div>
                <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:14}}>
                  {[
                    '4 entretiens téléphoniques (1h)',
                    'Reliure brochée souple',
                    '80 pages illustrées',
                    'Photos couleur incluses',
                    '1 exemplaire',
                  ].map(t=>(
                    <li key={t} style={{display:'flex',alignItems:'flex-start',gap:12,fontSize:15,color:'var(--ink)'}}>
                      <Icon name="Check" size={18} strokeWidth={2.2} color="var(--gold-deep)" style={{marginTop:2,flexShrink:0}} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className="btn btn-ghost" style={{marginTop:32,width:'100%'}}>Choisir le Carnet</a>
            </div>
          </Reveal>

          {/* Livre de Vie - featured */}
          <Reveal delay={120}>
            <div className="price-card featured" onMouseEnter={()=>setHovered('b')} onMouseLeave={()=>setHovered(null)}>
              <div className="price-badge">
                <Icon name="Sparkles" size={12} strokeWidth={2.2} />
                Le plus offert
              </div>
              <div>
                <div className="eyebrow">Formule patrimoine</div>
                <h3 className="serif" style={{fontSize:36,fontWeight:400,margin:'12px 0 4px'}}>Le <span style={{fontStyle:'italic',color:'var(--gold-deep)'}}>Livre de Vie</span></h3>
                <p style={{fontSize:14,color:'var(--ink-soft)',margin:'0 0 24px'}}>L'édition complète, reliée à la main, à transmettre aux générations.</p>
                <div style={{display:'flex',alignItems:'baseline',gap:8,marginBottom:8}}>
                  <span className="serif" style={{fontSize:64,fontWeight:400,lineHeight:1,color:'var(--gold-deep)'}}>1 290</span>
                  <span className="serif" style={{fontSize:26,color:'var(--gold-deep)'}}>€</span>
                </div>
                <div style={{fontSize:13,color:'var(--ink-soft)'}}>ou 6× 215€ sans frais</div>
                <div style={{height:1,background:'rgba(217,119,6,0.2)',margin:'28px 0'}}></div>
                <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:14}}>
                  {[
                    '12 entretiens approfondis (1h)',
                    'Reliure cuir véritable + dorure',
                    '200 pages — papier ivoire',
                    'Arbre généalogique inclus',
                    '3 exemplaires offerts',
                    'Audio des entretiens en cadeau',
                    'Service prioritaire dédié',
                  ].map(t=>(
                    <li key={t} style={{display:'flex',alignItems:'flex-start',gap:12,fontSize:15,color:'var(--ink)',fontWeight:500}}>
                      <Icon name="Check" size={18} strokeWidth={2.2} color="var(--gold-deep)" style={{marginTop:2,flexShrink:0}} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className="btn btn-primary" style={{marginTop:32,width:'100%'}}>
                Offrir le Livre de Vie
                <Icon name="ArrowRight" size={18} />
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <div style={{textAlign:'center',marginTop:40,fontSize:14,color:'var(--ink-soft)',display:'flex',alignItems:'center',gap:8,justifyContent:'center',flexWrap:'wrap'}}>
            <Icon name="ShieldCheck" size={16} color="var(--gold-deep)" />
            Satisfait ou remboursé · Paiement sécurisé · Livraison offerte en France métropolitaine
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const Form = () => {
  const [data, setData] = React.useState({prenom:'',email:'',tel:'',msg:''});
  const [touched, setTouched] = React.useState({});
  const [submitted, setSubmitted] = React.useState(false);
  const isEmail = (s) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s);
  const errs = {
    prenom: touched.prenom && !data.prenom.trim() ? 'Votre prénom' : null,
    email: touched.email && !isEmail(data.email) ? 'Un email valide' : null,
    tel: touched.tel && data.tel.replace(/\D/g,'').length < 8 ? 'Téléphone à 10 chiffres' : null,
  };
  const submit = (e) => {
    e.preventDefault();
    setTouched({prenom:true,email:true,tel:true,msg:true});
    if(data.prenom.trim() && isEmail(data.email) && data.tel.replace(/\D/g,'').length>=8){
      setSubmitted(true);
    }
  };
  const update = (k,v) => setData(d=>({...d,[k]:v}));
  const blur = (k) => setTouched(t=>({...t,[k]:true}));

  return (
    <section id="contact" style={{position:'relative'}}>
      <div className="container">
        <Reveal>
          <div className="glass-cocoon" style={{
            maxWidth:680, margin:'0 auto',
            padding:'48px 40px', borderRadius:'var(--r-xl)',
            position:'relative', overflow:'hidden'
          }}>
            {/* Subtle warm radial */}
            <div style={{position:'absolute',top:-80,right:-80,width:240,height:240,borderRadius:'50%',background:'radial-gradient(circle, rgba(217,119,6,0.18), transparent 70%)',pointerEvents:'none'}}></div>
            <div style={{position:'absolute',bottom:-60,left:-60,width:200,height:200,borderRadius:'50%',background:'radial-gradient(circle, rgba(67,20,7,0.12), transparent 70%)',pointerEvents:'none'}}></div>

            <div style={{position:'relative'}}>
              <div style={{textAlign:'center', marginBottom:32}}>
                <div className="eyebrow" style={{justifyContent:'center'}}><span className="dot"></span>Appel découverte · gratuit · 30 min</div>
                <h2 className="section-title" style={{margin:'16px 0 12px',fontSize:'clamp(30px,4vw,44px)'}}>
                  Et si on en <em>parlait</em>&nbsp;?
                </h2>
                <p className="body-md" style={{maxWidth:440, margin:'0 auto'}}>
                  Sans engagement. Nous vous rappelons dans les 24h pour comprendre votre projet et vous présenter notre travail.
                </p>
              </div>

              {submitted ? (
                <div style={{textAlign:'center',padding:'40px 20px'}}>
                  <div style={{width:64,height:64,borderRadius:'50%',background:'linear-gradient(135deg, var(--gold-soft), var(--gold-deep))',color:'var(--paper)',display:'inline-flex',alignItems:'center',justifyContent:'center',marginBottom:20}}>
                    <Icon name="Check" size={32} strokeWidth={2.4} />
                  </div>
                  <h3 className="serif" style={{fontSize:28,fontWeight:400}}>Merci, {data.prenom}.</h3>
                  <p className="body-md" style={{maxWidth:380,margin:'12px auto 0'}}>Notre équipe vous appelle au {data.tel} dans les 24 heures. À très vite.</p>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="field-row two">
                    <div>
                      <label className="label" htmlFor="prenom">Votre prénom</label>
                      <input id="prenom" className="input" placeholder="Camille" value={data.prenom} onChange={e=>update('prenom',e.target.value)} onBlur={()=>blur('prenom')} style={{borderColor: errs.prenom ? '#B45309' : undefined}} />
                      {errs.prenom && <div style={{color:'#B45309',fontSize:12,marginTop:6}}>{errs.prenom}</div>}
                    </div>
                    <div>
                      <label className="label" htmlFor="email">Email</label>
                      <input id="email" type="email" className="input" placeholder="camille@exemple.fr" value={data.email} onChange={e=>update('email',e.target.value)} onBlur={()=>blur('email')} style={{borderColor: errs.email ? '#B45309' : undefined}} />
                      {errs.email && <div style={{color:'#B45309',fontSize:12,marginTop:6}}>{errs.email}</div>}
                    </div>
                  </div>
                  <div style={{marginTop:18}}>
                    <label className="label" htmlFor="tel">Téléphone</label>
                    <input id="tel" type="tel" className="input" placeholder="06 12 34 56 78" value={data.tel} onChange={e=>update('tel',e.target.value)} onBlur={()=>blur('tel')} style={{borderColor: errs.tel ? '#B45309' : undefined}} />
                    {errs.tel && <div style={{color:'#B45309',fontSize:12,marginTop:6}}>{errs.tel}</div>}
                  </div>
                  <div style={{marginTop:18}}>
                    <label className="label" htmlFor="msg">Parlez-nous de votre parent <span style={{color:'var(--ink-mute)',fontWeight:400}}>(optionnel)</span></label>
                    <textarea id="msg" className="input" placeholder="Pour qui est ce livre ? À quelle occasion ?" value={data.msg} onChange={e=>update('msg',e.target.value)} />
                  </div>
                  <div style={{marginTop:28,display:'flex',flexDirection:'column',alignItems:'center',gap:14}}>
                    <button type="submit" className="btn btn-primary btn-lg" style={{width:'100%',maxWidth:360}}>
                      Réserver mon appel découverte
                      <Icon name="ArrowRight" size={18} />
                    </button>
                    <div style={{fontSize:12,color:'var(--ink-soft)',display:'flex',alignItems:'center',gap:8,textAlign:'center'}}>
                      <Icon name="Lock" size={12} />
                      Vos données restent confidentielles · Aucune relance commerciale
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer>
    <div className="container">
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:40, marginBottom:48}}>
        <div>
          <div className="serif" style={{fontSize:24,letterSpacing:'-0.01em'}}>Le Livre <span style={{fontStyle:'italic',color:'var(--gold-deep)'}}>de Maman</span></div>
          <p style={{marginTop:14,fontSize:14,maxWidth:260}}>Biographies familiales reliées à la main, écrites avec patience et tendresse.</p>
        </div>
        <div>
          <div style={{fontWeight:600,color:'var(--ink)',marginBottom:14,fontSize:14}}>Le service</div>
          <div style={{display:'flex',flexDirection:'column',gap:10,fontSize:14}}>
            <a href="#concept" style={{color:'inherit',textDecoration:'none'}}>Notre métier</a>
            <a href="#offres" style={{color:'inherit',textDecoration:'none'}}>Nos formules</a>
            <a href="#contact" style={{color:'inherit',textDecoration:'none'}}>Appel découverte</a>
          </div>
        </div>
        <div>
          <div style={{fontWeight:600,color:'var(--ink)',marginBottom:14,fontSize:14}}>L'atelier</div>
          <div style={{display:'flex',flexDirection:'column',gap:10,fontSize:14}}>
            <span>Sarlat, Dordogne</span>
            <span>+33 1 23 45 67 89</span>
            <span>bonjour@lelivredemaman.fr</span>
          </div>
        </div>
        <div>
          <div style={{fontWeight:600,color:'var(--ink)',marginBottom:14,fontSize:14}}>Légal</div>
          <div style={{display:'flex',flexDirection:'column',gap:10,fontSize:14}}>
            <span>Mentions légales</span>
            <span>CGV</span>
            <span>Confidentialité</span>
          </div>
        </div>
      </div>
      <div style={{paddingTop:24,borderTop:'1px solid var(--line)',display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:14,fontSize:13,color:'var(--ink-mute)'}}>
        <span>© 2026 Le Livre de Maman · Tous droits réservés</span>
        <span style={{display:'inline-flex',alignItems:'center',gap:6}}><Icon name="Heart" size={12} color="var(--gold-deep)" /> Fait avec soin en France</span>
      </div>
    </div>
  </footer>
);

const Nav = () => (
  <nav className="topnav">
    <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'18px 24px'}}>
      <a href="#" style={{textDecoration:'none',color:'inherit'}}>
        <div className="serif" style={{fontSize:22,letterSpacing:'-0.01em'}}>Le Livre <span style={{fontStyle:'italic',color:'var(--gold-deep)'}}>de Maman</span></div>
      </a>
      <div style={{display:'flex',gap:32,alignItems:'center'}}>
        <a href="#concept" className="nav-link" style={{display:window.innerWidth<720?'none':'block'}}>Notre métier</a>
        <a href="#offres" className="nav-link" style={{display:window.innerWidth<720?'none':'block'}}>Formules</a>
        <a href="#contact" className="nav-link nav-cta-desktop"><span className="btn btn-primary btn-sm">Réserver un appel</span></a>
      </div>
    </div>
  </nav>
);

window.Pricing = Pricing;
window.Form = Form;
window.Footer = Footer;
window.Nav = Nav;
