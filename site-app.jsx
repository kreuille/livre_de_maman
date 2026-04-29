const { useState } = React;
const { TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakSelect } = window;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "default",
  "density": "comfortable"
}/*EDITMODE-END*/;

const App = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(()=>{
    document.body.dataset.palette = tweaks.palette || 'default';
    document.body.dataset.density = tweaks.density || 'comfortable';
  },[tweaks]);

  return (
    <div>
      <Nav />
      <main>
        <Hero />
        <SocialProof />
        <Concept />
        <Testimonial />
        <Pricing />
        <Form />
      </main>
      <Footer />

      {/* Mobile sticky CTA */}
      <a href="#contact" className="sticky-cta">
        <span style={{fontSize:14,fontWeight:500,color:'var(--ink)'}}>Appel découverte gratuit</span>
        <span className="btn btn-primary btn-sm" style={{padding:'10px 16px'}}>
          Réserver
          <Icon name="ArrowRight" size={14} />
        </span>
      </a>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Palette">
          <TweakRadio
            label="Tonalité"
            value={tweaks.palette}
            onChange={(v)=>setTweak('palette',v)}
            options={[
              {value:'default', label:'Sauge'},
              {value:'perle', label:'Perle / Nuit'},
              {value:'mono', label:'Monochrome'},
            ]}
          />
        </TweakSection>
        <TweakSection title="Densité">
          <TweakRadio
            label="Espacement"
            value={tweaks.density}
            onChange={(v)=>setTweak('density',v)}
            options={[
              {value:'comfortable', label:'Aéré'},
              {value:'compact', label:'Compact'},
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
