/**
 * Kings of Doom Command Center
 * Arquivo: components/effects/royal-effects.ts
 * Responsabilidade: variante visual exclusiva da escalação CWL.
 * Autor: stigmandroid
 * Última atualização: 26/12/2026
 */
export function mountRoyalEffects(root: HTMLElement, motion: MediaQueryList): () => void {
  const panel = root.querySelector<HTMLElement>("[data-kod-royal]");
  if (!panel || !("IntersectionObserver" in window)) return () => {};
  const canvas = document.createElement("canvas");
  canvas.className = "kod-royal-canvas";
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  panel.append(canvas);
  let visible = false, frame = 0, entered = false, last = 0;
  let sparks: { x:number; y:number; life:number; speed:number }[] = [];
  const players = Array.from(panel.querySelectorAll<HTMLElement>("[data-kod-royal-starters] > *"));
  players.forEach((el,i) => el.style.setProperty("--kod-royal-delay", `${i*100}ms`));
  function stop() { if (frame) cancelAnimationFrame(frame); frame=0; }
  function draw(t:number) {
    frame=0;
    if (!visible || motion.matches || document.hidden || !panel?.isConnected || !ctx) return;
    const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(window.devicePixelRatio||1,1.5);
    if (!w || !h) return;
    if (canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)) { canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr); }
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
    const x=12,y=40,r=w-12,b=h-40,dt=Math.min((t-last)/16.67||1,2); last=t;
    const power=panel.matches(":hover")?1.35:1;
    for (let i=0;i<Math.ceil((r-x)/10);i++) {
      const px=x+i*10, ht=Math.min(38,(12+(Math.sin(i*2.1+t*.004)+Math.sin(i*.7-t*.006)+2)*7)*power), sway=Math.sin(t*.006+i)*8;
      const g=ctx.createLinearGradient(px,y+3,px,y-ht);
      g.addColorStop(0,"rgba(255,228,140,.95)");g.addColorStop(.25,"rgba(255,157,30,.85)");g.addColorStop(.65,"rgba(244,52,8,.55)");g.addColorStop(1,"rgba(130,12,0,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(px-8,y+3);ctx.bezierCurveTo(px-14,y-ht*.35,px+sway-4,y-ht*.7,px+sway,y-ht);ctx.bezierCurveTo(px+sway+8,y-ht*.55,px+12,y-ht*.3,px+9,y+3);ctx.fill();
    }
    for(let py=y;py<b;py+=12) for(const side of [x,r]) {
      const rad=7+4*Math.sin(py*.12+t*.005);const g=ctx.createRadialGradient(side,py,0,side,py,rad);g.addColorStop(0,"rgba(255,184,52,.8)");g.addColorStop(.45,"rgba(240,67,8,.5)");g.addColorStop(1,"rgba(255,30,0,0)");ctx.fillStyle=g;ctx.fillRect(side-rad,py-rad,rad*2,rad*2);
    }
    const base=ctx.createLinearGradient(0,b,0,b+26);base.addColorStop(0,"rgba(255,202,90,.85)");base.addColorStop(.4,"rgba(255,73,10,.4)");base.addColorStop(1,"rgba(255,30,0,0)");ctx.fillStyle=base;ctx.fillRect(x,b,r-x,26);
    const perimeter=2*(r-x+b-y);ctx.strokeStyle="#ffe2a0";ctx.lineWidth=2;ctx.shadowColor="#ff9c22";ctx.shadowBlur=8;ctx.setLineDash([perimeter*.08,perimeter*.92]);ctx.lineDashOffset=-t*.12;ctx.strokeRect(x,y,r-x,b-y);ctx.setLineDash([]);ctx.shadowBlur=0;
    if(sparks.length<70) sparks.push({x:x+Math.random()*(r-x),y:b,life:1,speed:.5+Math.random()*1.8});
    sparks=sparks.filter(p=>p.life>0);for(const p of sparks){p.y-=p.speed*dt;p.life-=.009*dt;ctx.fillStyle=`rgba(255,178,58,${Math.max(0,p.life)})`;ctx.fillRect(p.x,p.y,2,2);}
    frame=requestAnimationFrame(draw);
  }
  function sync(){stop();if(visible&&!motion.matches&&!document.hidden){if(!entered){entered=true;panel?.setAttribute("data-kod-royal-enter", "");}last=performance.now();frame=requestAnimationFrame(draw);}else{ctx?.clearRect(0,0,canvas.width,canvas.height);sparks=[];}}
  const observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);sync();},{threshold:0});
  observer.observe(panel);motion.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);
  return ()=>{stop();observer.disconnect();motion.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync);canvas.remove();panel.removeAttribute("data-kod-royal-enter");players.forEach(el=>el.style.removeProperty("--kod-royal-delay"));};
}
