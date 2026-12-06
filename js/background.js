/* Flowing dot background for the What's New page.
   Reacts to the pointer, clicks (ripples) and scrolling (parallax, stretch, sweeping bands). */
(function(){
const cv=document.getElementById('bg'),ctx=cv.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,g=9,cell=12,ripples=[],sv=0,prevY=0;
const m={x:-999,y:-999,tx:-999,ty:-999,last:-1e9};
const clamp=(x,a,b)=>x<a?a:x>b?b:x;

function size(){
  const dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
  cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  cell=Math.max(6,Math.round(Math.min(W/100,16)));g=Math.max(8,Math.round(cell*0.75));
}

function frame(ts){
  const t=ts/1000,sy=scrollY;
  sv+=((sy-prevY)-sv)*0.2;prevY=sy;
  const svn=clamp(sv/30,-1,1),av=Math.abs(svn);
  if(!reduce&&ts-m.last>2500){m.tx=W/2+Math.cos(t*0.7)*W*0.3;m.ty=H*0.5+Math.sin(t*1.1)*H*0.12;}
  m.x+=(m.tx-m.x)*0.18;m.y+=(m.ty-m.y)*0.18;
  ripples=ripples.filter(r=>t-r.t<2.2);
  ctx.fillStyle='#0b0b0b';ctx.fillRect(0,0,W,H);

  const LR=130,A=reduce?0:7*(1+av*1.6),base='rgba(140,135,138,.4)',bright='rgba(255,228,241,.85)',off=(sy*0.45)%g;
  let cur=null;
  for(let y=g/2-off-g;y<H+g;y+=g){for(let x=g/2;x<W;x+=g){
    let px=x,py=y;
    if(A){px+=Math.sin(y*0.011+t*0.8+Math.sin(x*0.007+t*0.5)*2.2)*A;py+=Math.cos(x*0.010+t*0.7+Math.cos(y*0.008-t*0.45)*2.2)*A;}
    if(av>0.02)px+=svn*10*Math.sin(y*0.03+t*2);
    const dx=x-m.x,dy=y-m.y,dd=Math.hypot(dx,dy),near=dd<LR,bw=Math.sin(y*0.035+sy*0.02);
    let s=1.2+(bw>0.8?(bw-0.8)*7:0),hh=s+av*5;
    if(near){const f=Math.exp(-(dd*dd)/(2*42*42)),p=f*10;px+=dx/(dd||1)*p;py+=dy/(dd||1)*p;s+=f*2;hh=s+av*5;}
    for(const r of ripples){const age=t-r.t,rr=age*420,ex=x-r.x,ey=y-r.y,ed=Math.hypot(ex,ey),w=ed-rr;
      if(Math.abs(w)<70){const p=Math.cos(w/70*Math.PI/2)*14*(1-age/2.2);px+=ex/(ed||1)*p;py+=ey/(ed||1)*p;}}
    const c=near?bright:base;if(c!==cur){ctx.fillStyle=c;cur=c;}
    ctx.fillRect(px-s/2,py-hh/2,s,hh);
  }}
  requestAnimationFrame(frame);
}

function move(e){m.tx=e.clientX;m.ty=e.clientY;m.last=performance.now();}
addEventListener('pointermove',move);
addEventListener('pointerdown',e=>{
  if(e.target.closest&&e.target.closest('header'))return;
  move(e);if(m.x<-900){m.x=m.tx;m.y=m.ty;}
  ripples.push({x:e.clientX,y:e.clientY,t:performance.now()/1000});
});
addEventListener('resize',size);
size();requestAnimationFrame(frame);
})();
