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
  let sparks: { x:number; y:number; speed:number; alpha:number; size:number }[] = [];
  let voltage: { distance:number; born:number; life:number; length:number; seed:number }[] = [];
  let nextVoltage=0;
  const players = Array.from(panel.querySelectorAll<HTMLElement>("[data-kod-royal-starters] > *, [data-kod-royal-reserves] > *"));
  players.forEach((el,i) => el.style.setProperty("--kod-royal-delay", `${i*100}ms`));
  function stop() { if (frame) cancelAnimationFrame(frame); frame=0; }
  function draw(t:number) {
    frame=0;
    if (!visible || motion.matches || document.hidden || !panel?.isConnected || !ctx) return;
    const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(window.devicePixelRatio||1,1.5);
    if (!w || !h) return;
    if (canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)) { canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr); }
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
    const compact = window.matchMedia("(max-width: 640px)").matches;
    const pad = compact ? 20 : 40;
    const x=pad,y=pad,r=w-pad,b=h-pad;
    const dt=Math.max(0,Math.min((t-last)/1000, .05)); last=t;
    if (r<=x || b<=y) { frame=requestAnimationFrame(draw); return; }
    const radius=Math.min(parseFloat(getComputedStyle(panel).borderTopLeftRadius)||0,(r-x)/2,(b-y)/2);
    const horizontal=r-x-2*radius, vertical=b-y-2*radius;
    const arc=Math.PI*radius/2, perimeter=2*(horizontal+vertical)+4*arc;
    // Percorre retas e arcos tangentes, orientando cada descarga pela normal externa.
    function pointAt(distance:number): [number,number,number] {
      let d=distance;
      const segments:[number,number,number,number,boolean][]=[
        [horizontal,x+radius,y,0,false],[arc,r-radius,y+radius,-Math.PI/2,true],
        [vertical,r,y+radius,Math.PI/2,false],[arc,r-radius,b-radius,0,true],
        [horizontal,r-radius,b,Math.PI,false],[arc,x+radius,b-radius,Math.PI/2,true],
        [vertical,x,b-radius,-Math.PI/2,false],[arc,x+radius,y+radius,Math.PI,true]
      ];
      for(const [len,ox,oy,angle,curved] of segments){
        if(d<=len && len>0){if(curved){const a=angle+d/radius;return [ox+radius*Math.cos(a),oy+radius*Math.sin(a),a+Math.PI/2];}return [ox+d*Math.cos(angle),oy+d*Math.sin(angle),angle];}d-=len;
      }
      return [x+radius,y,0];
    }
    // Royal Voltage: descargas locais discretas, sem pulsar a borda permanente.
    voltage=voltage.filter(v=>t-v.born<v.life);
    if(t>=nextVoltage || voltage.length<3){
      while(voltage.length<3 || (voltage.length<5 && t>=nextVoltage)){
        // Choose the largest free arc to keep concurrent discharges separated.
        const positions=voltage.map(v=>v.distance/perimeter%1).sort((a,b)=>a-b);
        let position=Math.random();
        if(positions.length){
          let gap=-1;
          for(let i=0;i<positions.length;i++){
            const end=i+1<positions.length?positions[i+1]:positions[0]+1;
            if(end-positions[i]>gap){gap=end-positions[i];position=(positions[i]+gap*(.35+Math.random()*.3))%1;}
          }
        }
        voltage.push({distance:position*perimeter,born:t,life:650+Math.random()*250,length:14+Math.random()*24,seed:Math.random()*100});
        nextVoltage=t+180+Math.random()*120;
      }
    }
    const scale=compact?.65:1;
    for(const v of voltage){
      const age=(t-v.born)/v.life;
      ctx.save();ctx.globalAlpha=Math.sin(age*Math.PI)*.85;
      ctx.beginPath();
      for(let j=0;j<=8;j++){
        const k=j/8,[px,py,angle]=pointAt((v.distance+k*v.length*scale)%perimeter);
        const z=Math.sin(k*Math.PI)*(2+3*Math.abs(Math.sin(j*5.3+v.seed+t*.004)))*scale;
        const xx=px+Math.sin(angle)*z,yy=py-Math.cos(angle)*z;
        if(j===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy);
      }
      ctx.shadowColor="#ffbd48";ctx.shadowBlur=6;ctx.strokeStyle="#ffb32e";ctx.lineWidth=2*scale;ctx.stroke();
      ctx.shadowBlur=2;ctx.strokeStyle="#fff0bb";ctx.lineWidth=.8*scale;ctx.stroke();
      const [px,py,angle]=pointAt((v.distance+v.length*scale*.5)%perimeter);
      const nx=Math.sin(angle),ny=-Math.cos(angle),d=5*scale;
      ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+nx*d*.5-ny*2,py+ny*d*.5+nx*2);ctx.lineTo(px+nx*d,py+ny*d);ctx.stroke();
      ctx.shadowBlur=0;ctx.fillStyle="#ffdc85";
      for(let j=0;j<3;j++){
        const dist=age*(6+j*3)*scale;
        ctx.beginPath();ctx.arc(px+nx*dist-ny*(j-1)*age*5,py+ny*dist+nx*(j-1)*age*5,.65,0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    }
    ctx.strokeStyle="#ffe2a0";ctx.lineWidth=2;ctx.shadowColor="#ff9c22";ctx.shadowBlur=8;ctx.setLineDash([perimeter*.08,perimeter*.42,perimeter*.08,perimeter*.42]);ctx.lineDashOffset=-t*.12;ctx.beginPath();ctx.roundRect(x,y,r-x,b-y,radius);ctx.stroke();ctx.setLineDash([]);ctx.shadowBlur=0;
    // População constante, distribuída desde o primeiro quadro por toda a altura.
    const target=Math.min(compact?100:140,Math.max(45,Math.round((r-x)*(b-y)/11000)));
    const makeSpark=(initial:boolean)=>({x:Math.random(),y:initial?Math.random():1,speed:35+Math.random()*65,alpha:.35+Math.random()*.5,size:1+Math.random()*1.3});
    while(sparks.length<target)sparks.push(makeSpark(true));
    if(sparks.length>target)sparks.length=target;
    ctx.save();ctx.beginPath();ctx.roundRect(x,y,r-x,b-y,radius);ctx.clip();
    for(let i=0;i<sparks.length;i++){
      let p=sparks[i];p.y-=p.speed*dt/(b-y);
      if(p.y<0){p=makeSpark(false);sparks[i]=p;}
      ctx.fillStyle=`rgba(255,178,58,${p.alpha})`;ctx.fillRect(x+p.x*(r-x),y+p.y*(b-y),p.size,p.size);
    }
    ctx.restore();
    frame=requestAnimationFrame(draw);
  }
  function sync(){stop();if(visible&&!motion.matches&&!document.hidden){if(!entered){entered=true;panel?.setAttribute("data-kod-royal-enter", "");}last=performance.now();frame=requestAnimationFrame(draw);}else{ctx?.clearRect(0,0,canvas.width,canvas.height);sparks=[];voltage=[];nextVoltage=0;}}
  const observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);sync();},{threshold:0});
  observer.observe(panel);motion.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);
  return ()=>{stop();observer.disconnect();motion.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync);canvas.remove();panel.removeAttribute("data-kod-royal-enter");players.forEach(el=>el.style.removeProperty("--kod-royal-delay"));};
}
