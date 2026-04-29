// Lucide icon component
const Icon = ({name, size=20, strokeWidth=1.6, color='currentColor', style={}}) => {
  const ref = React.useRef(null);
  React.useEffect(()=>{
    if(ref.current && window.lucide){
      ref.current.innerHTML='';
      const el = window.lucide.createElement(window.lucide.icons[name] || window.lucide.icons.Circle);
      el.setAttribute('width', size); el.setAttribute('height', size);
      el.setAttribute('stroke-width', strokeWidth); el.setAttribute('stroke', color);
      ref.current.appendChild(el);
    }
  },[name,size,strokeWidth,color]);
  return <span ref={ref} style={{display:'inline-flex',alignItems:'center',...style}} />;
};

// Animated counter on scroll
const Counter = ({to, suffix='', duration=1800}) => {
  const [v, setV] = React.useState(0);
  const ref = React.useRef(null);
  const started = React.useRef(false);
  React.useEffect(()=>{
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting && !started.current){
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start)/duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setV(Math.floor(to * eased));
            if(t<1) requestAnimationFrame(tick);
            else setV(to);
          };
          requestAnimationFrame(tick);
        }
      });
    },{threshold:0.4});
    if(ref.current) io.observe(ref.current);
    return ()=>io.disconnect();
  },[to,duration]);
  return <span ref={ref} className="counter">{v.toLocaleString('fr-FR')}{suffix}</span>;
};

// Reveal on scroll wrapper
const Reveal = ({children, delay=0, as:As='div', className='', style={}}) => {
  const ref = React.useRef(null);
  React.useEffect(()=>{
    const el = ref.current; if(!el) return;
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          setTimeout(()=>el.classList.add('in'), delay);
          io.disconnect();
        }
      });
    },{threshold:0.15});
    io.observe(el);
    return ()=>io.disconnect();
  },[delay]);
  return <As ref={ref} className={`reveal ${className}`} style={style}>{children}</As>;
};

window.Icon = Icon;
window.Counter = Counter;
window.Reveal = Reveal;
