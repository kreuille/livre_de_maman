// Hero section
const Hero = ({heroLayout='asymmetric'}) => {
  return (
    <section style={{paddingTop:0, paddingBottom:0}}>
      <div className="container">
        <div className="hero-grid">
          <div>
            <Reveal>
              <div className="eyebrow"><span className="dot"></span>Biographie familiale · depuis 2019</div>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="hero-title" style={{margin:'24px 0 0'}}>
                Ne laissez pas leurs <em>histoires</em><br/>s'effacer.
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="body-lg" style={{maxWidth:480, marginTop:24}}>
                Une biographe humaine appelle votre parent chaque semaine, recueille ses souvenirs avec patience, et les rassemble dans un livre relié main. Un trésor à transmettre.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <div style={{display:'flex',gap:14,marginTop:36,flexWrap:'wrap',alignItems:'center'}}>
                <a href="#offres" className="btn btn-primary btn-lg">
                  Offrir le livre
                  <Icon name="ArrowRight" size={18} />
                </a>
                <a href="#concept" className="btn btn-ghost btn-lg">
                  <Icon name="Play" size={16} />
                  Écouter un extrait
                </a>
              </div>
            </Reveal>
            <Reveal delay={480}>
              <div style={{display:'flex',alignItems:'center',gap:18,marginTop:44}}>
                <div style={{display:'flex'}}>
                  {[0,1,2,3,4].map(i=>(
                    <span key={i} className="ph-avatar" style={{width:40,height:40,marginLeft:i?-12:0, background:`linear-gradient(135deg, ${['#D4A574','#A8754A','#C9876B','#E8A155','#8B5234'][i]}, var(--gold-deep))`}} />
                  ))}
                </div>
                <div>
                  <div style={{display:'flex',alignItems:'center',gap:6,color:'var(--gold-deep)'}}>
                    {[0,1,2,3,4].map(i=><Icon key={i} name="Star" size={14} strokeWidth={2} />)}
                    <span style={{marginLeft:6,fontSize:13,fontWeight:600,color:'var(--ink)'}}>4,9/5</span>
                  </div>
                  <div style={{fontSize:13,color:'var(--ink-soft)',marginTop:2}}>+1&nbsp;247 familles ont confié leurs souvenirs</div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Book flat-lay visual */}
          <Reveal delay={200}>
            <div className="book-stage">
              <div className="book-shadow"></div>
              <div className="book-flatlay">
                {/* Book 3 - back */}
                <div style={{position:'absolute', width:'46%', aspectRatio:'3/4', transform:'rotate(-14deg) translate(-30%, 6%)', zIndex:1}}>
                  <div className="book-cover cream" style={{height:'100%'}}>
                    <div style={{fontFamily:'Fraunces',fontSize:11,letterSpacing:2,opacity:0.7,textTransform:'uppercase'}}>— mémoires —</div>
                    <div className="serif-italic" style={{fontSize:22,lineHeight:1.1}}>Henri<br/>Lefebvre</div>
                    <div style={{fontSize:9,opacity:0.7,letterSpacing:1}}>1938—</div>
                  </div>
                </div>
                {/* Book 2 - middle (featured) */}
                <div style={{position:'absolute', width:'52%', aspectRatio:'3/4', transform:'rotate(2deg) translate(0, 0)', zIndex:3}}>
                  <div className="book-cover" style={{height:'100%', background:'linear-gradient(135deg, #5A2C14 0%, var(--ink) 100%)'}}>
                    <div style={{fontFamily:'Fraunces',fontSize:12,letterSpacing:3,color:'var(--gold-soft)',textTransform:'uppercase'}}>— mémoires de —</div>
                    <div>
                      <div className="serif" style={{fontSize:36,lineHeight:0.95,color:'var(--paper)'}}>Jeanne</div>
                      <div className="serif-italic" style={{fontSize:36,lineHeight:0.95,color:'var(--gold-soft)',marginTop:4}}>Moreau</div>
                    </div>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end'}}>
                      <div style={{width:30,height:1,background:'var(--gold-soft)'}}></div>
                      <div style={{fontSize:10,color:'var(--gold-soft)',letterSpacing:1}}>1942—</div>
                    </div>
                  </div>
                </div>
                {/* Book 1 - front */}
                <div style={{position:'absolute', width:'44%', aspectRatio:'3/4', transform:'rotate(11deg) translate(35%, 12%)', zIndex:2}}>
                  <div className="book-cover gold" style={{height:'100%'}}>
                    <div style={{fontFamily:'Fraunces',fontSize:10,letterSpacing:2,opacity:0.8,textTransform:'uppercase'}}>— mémoires —</div>
                    <div className="serif-italic" style={{fontSize:20,lineHeight:1.1,color:'var(--paper)'}}>Marguerite<br/>Dubois</div>
                    <div style={{fontSize:9,opacity:0.7,letterSpacing:1}}>1945—</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

window.Hero = Hero;
