// Rhinestone Eyes  •  p5.js / Web Audio
const R='#68edce', K='#0c1421', W='#f1f3eb', song=new Audio(track);
const bar=document.querySelector('footer'), slider=document.querySelector('input'), btn=document.querySelector('#play');
let ctx, analyser, waveData=new Uint8Array(2048), freq=new Uint8Array(1024), bass=0, amp=0, edge=0;
let g,w,h,u,grain,ready=false,started=false,timer;
const fontFace=new FontFace('Tomorrow',typeface);
document.fonts.add(fontFace);
fontFace.load().then(()=>{ready=true;if(g)redraw()});
function setup(){
  pixelDensity(Math.min(devicePixelRatio,1.5));let cv=createCanvas(innerWidth,innerHeight);
  cv.parent(document.querySelector('main'));cv.elt.onclick=toggle;
  g=drawingContext; frameRate(60);waveData.fill(128);
  let tile=document.createElement('canvas');tile.width=tile.height=480;
  let c=tile.getContext('2d');for(let i=0;i<80000;i++){
    c.fillStyle=Math.random()<.5?'#00000018':'#ffffff18';c.fillRect(Math.random()*480,Math.random()*480,1.3,1.3)}
  for(let i=0;i<630;i++){c.fillStyle=Math.random()<.5?'#00000055':'#ffffff66';c.fillRect(Math.random()*480,Math.random()*480,Math.random()*2,Math.random()*1.8)}
  grain=g.createPattern(tile,'repeat');
}
function windowResized(){resizeCanvas(innerWidth,innerHeight);redraw()}
function controls(){
  bar.hidden=!started||song.ended;bar.classList.remove('away');clearTimeout(timer);
  timer=setTimeout(()=>{if(!song.paused)bar.classList.add('away')},1850)
}
window.onpointermove=controls;
function toggle(){
  if(!ctx){ctx=new AudioContext();analyser=ctx.createAnalyser();analyser.smoothingTimeConstant=.48;
    ctx.createMediaElementSource(song).connect(analyser).connect(ctx.destination)}
  ctx.resume();
  if(song.paused){started=true;if(song.ended)song.currentTime=0;song.play();btn.textContent='Ⅱ';loop()}
  else{song.pause();btn.textContent='▶'}controls()
}
btn.onclick=()=>{btn.blur();toggle()};slider.onchange=()=>slider.blur();slider.oninput=()=>{song.currentTime=+slider.value;controls();redraw()};
song.onseeked=()=>{if(g)redraw()};song.onended=()=>{controls();redraw()};
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()}
document.querySelector('#full').onclick=fullscreen;
window.onkeydown=e=>{
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)toggle()}
  if(e.key.toLowerCase()==='f')fullscreen();
  if(e.key.toLowerCase()==='s')saveCanvas('Rhinestone-Eyes','png');
  if(started&&e.key.startsWith('Arrow')){e.preventDefault();song.currentTime=constrain(song.currentTime+(e.key==='ArrowRight'||e.key==='ArrowUp'?5:-5),0,song.duration);controls()}
};
function listen(){
  analyser.getByteTimeDomainData(waveData);analyser.getByteFrequencyData(freq);
  let sum=0;for(let v of waveData)sum+=((v-128)/128)**2;
  amp=Math.min(1,Math.sqrt(sum/2048)*10);
  bass=Math.pow((freq[2]+freq[3]+freq[4]+freq[5])/1020,4);
  edge=freq.slice(100,300).reduce((a,b)=>a+b)/51000
}
function rectFill(x,y,a,b,color){g.fillStyle=color;g.fillRect(x,y,a,b)}
function poly(points,color){g.beginPath();for(let [x,y] of points)g.lineTo(x,y);g.closePath();g.fillStyle=color;g.fill()}
function label(str,x,y,size,color){
  g.font='900 '+size+'px Arial';g.fillStyle=color;g.textAlign='left';g.textBaseline='middle';g.fillText(str,x,y)
}
// Fit real glyph bounds, including the comma, to the poster grid.
function type(str,x,y,a,b,color,cut=0,inside=false){
  g.save();g.font='200px Tomorrow';g.textAlign='left';g.textBaseline='alphabetic';
  let m=g.measureText(str),sx=a/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),sy=b/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
  let n=cut?19:1;
  for(let i=0;i<n;i++){
    g.save();if(n>1){g.beginPath();g.rect(-w,y+i*b/n,3*w,b/n+.6);g.clip()}
    g.translate(x+cut*Math.sin(i*37+t*8)*((i%4)? .12:1),y);
    g.scale(sx,sy);g.fillStyle=color;g.fillText(str,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);g.restore()
  }
  g.restore()
}
function signal(x,y,a,b,color,line=3){
  g.beginPath();for(let i=0;i<512;i++)g.lineTo(x+a*i/511,y+b*(waveData[i*3]-128)/128);
  g.lineWidth=line;g.strokeStyle=color;g.stroke()
}
// Screen print palette. Positions use the short side of the viewport.
const L=R,S='#a1b9cc',D='#18374a',M='#3e6c84',P='#ffce54',TAU2=Math.PI*2;
let t=0,kick=0,snap=0,hit=0,step=0,voice=0;
const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>sat(x)**2*(3-2*sat(x)),mix=(a,b,k)=>a+(b-a)*k;
const hash=i=>{let v=Math.sin(i*839.71+87)*47836.21;return v-Math.floor(v)};
function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU2);g.fill()}
function inkLine(points,c,l=2){g.strokeStyle=c;g.lineWidth=l;g.beginPath();for(let [x,y] of points)g.lineTo(x,y);g.stroke()}
function path(d,c,stroke,l=2){let a=new Path2D(d);if(c){g.fillStyle=c;g.fill(a)}if(stroke){g.strokeStyle=stroke;g.lineWidth=l;g.stroke(a)}}
function local(x,y,z,angle=0){g.save();g.translate(x,y);g.rotate(angle);g.scale(z,z)}
function star(x,y,r,c=W){local(x,y,r);poly([[0,-1],[.09,-.1],[.72,0],[.09,.1],[0,1],[-.09,.1],[-.72,0],[-.09,-.1]],c);g.restore()}
function mono(s,x,y,size,c,align='left'){g.font='bold '+size+'px monospace';g.fillStyle=c;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y)}
function bg(c){rectFill(0,0,w,h,c)}
function wave(y,b,c,l=3){g.save();g.lineJoin='round';signal(0,h*y,w,u*b,c,u*l/680);g.restore()}
function polar(r,a){return [r*Math.cos(a),r*Math.sin(a)]}
function halo(x,y,r,c,a=0){
  g.save();g.translate(x,y);g.rotate(a);g.strokeStyle=c;g.lineWidth=Math.max(1.5,u*.004);g.beginPath();
  for(let i=0;i<384;i++)g.lineTo(...polar(r*(1+(waveData[i*4]-128)/200),i*TAU2/384));
  g.closePath();g.stroke();g.restore()
}
function rosette(r,n,spin,burst=0){
  let palette=[W,L,'#ff6385',P,'#ff694c',S,'#197778',L];
  for(let j=0;j<n;j++){
    let a=spin+TAU2*j/n,b=a+TAU2/n,m=(a+b)/2;
    let q=burst*(.4+hash(j)*1.3);
    local(Math.cos(m)*q,Math.sin(m)*q,1,q*.004*(j%2?1:-1));
    let A=polar(r,a),B=polar(r,b),C=polar(r*.676,m),E=polar(r*.414,a),F=polar(r*.414,b);
    let shine=Math.floor(2*Math.sin(m*3+t*2)+j*13+40);
    for(let [points,ix] of [[[A,B,C],0],[[A,C,E],3],[[C,B,F],5],[[C,E,F],1]]){
      poly(points,palette[(shine+ix)%8]);inkLine([...points,points[0]],K,r<2?.006:1.35)
    }g.restore()
  }
}
function iris(x,y,r,burst=0){
  local(x,y,r/120);
  if(!burst)dot(0,0,121,K);
  rosette(118,16,t*.29,burst*200);
  if(burst<.65){
    let v=1-ease(burst/.65);
    dot(0,0,(48+6*kick)*v,K);dot(-16*v,-17*v,7*v,W);
    star(56,-69,(18+17*hit)*v);star(-75,44,10*v)
  }g.restore()
}
function eye(x,y,span,blink=1,burst=0){
  let z=span/680;
  local(x,y,z);
  if(burst<.96){
    g.save();g.scale(1,Math.max(.009,blink));g.globalAlpha*=1-ease(burst*1.35);
    path('M-330 0 Q-44 -256 203 -88 L330 0 Q0 258 -330 0Z',W,K,10);
    path('M-339 -21 Q-50 -289 216 -113 L330 -28 M-271 65 Q-4 257 271 65',null,S,3);
    path('M-300 0 Q0 -236 300 0 Q0 222 -300 0Z',K);
    for(let j=0;j<20;j++){
      let r=hash(j)*2+1;
      inkLine([[-289+j*6,0],[-175+j*6,-54-j]],M,r);
      inkLine([[289-j*6,0],[175-j*6,54+j]],M,r)
    }
    g.restore()
  }
  g.save();if(!burst){g.beginPath();g.moveTo(-300,0);g.quadraticCurveTo(0,-236*blink,300,0);g.quadraticCurveTo(0,222*blink,-300,0);g.clip()}
  iris(0,0,119+3*kick,burst);g.restore();g.restore()
}
function gem(x,y,r,rot=0,c=L){
  local(x,y,r,rot);let a=[-1,-.28],b=[-.58,-.8],d=[.58,-.8],e=[1,-.28],f=[0,.97],m=[-.46,-.28],n=[.46,-.28];
  for(let [pts,col] of [[[a,b,m],S],[[b,m,[0,-.8]],W],[[[0,-.8],m,n],c],[[[0,-.8],d,n],S],[[d,n,e],W],[[a,m,f],M],[[m,n,f],c],[[n,e,f],D]]){
    poly(pts,col);inkLine([...pts,pts[0]],K,.018)
  }g.restore()
}
function poster(){
  bg(K);let compact=w<h*.98,margin=w*.047;
  mono('GORILLAZ',margin,h*.061,u*.031,L);
  mono('07   /   03:24',w-margin,h*.061,u*.022,S,'right');
  rectFill(margin,h*.099,w-2*margin,1.5,S);
  type('RHINESTONE',margin,.134*h,w-2*margin,h*(compact?.166:.242),P);
  type('EYES',margin,(compact?.325:.41)*h,w*(compact?.9:.476),h*(compact?.199:.346),L);
  eye(w*(compact?.5:.758),h*(compact?.684:.586),w*(compact?.875:.414));
  let y=h*.895;
  rectFill(margin,y-u*.043,u*.086,u*.086,L);
  poly([[margin+u*.032,y-.023*u],[margin+.065*u,y],[margin+.032*u,y+.023*u]],K);
  mono('START',margin+u*.115,y,u*.03,W);
  for(let j=0;j<69;j++)rectFill(w*.655+j*w*.0043,y-u*.030,w*(.0007+.0026*hash(j)),u*.06,j%6?S:L)
}
function sea(y,c,under,amount=.1){
  rectFill(0,y,w,h-y,under);
  for(let j=0;j<15;j++){
    let base=y+h*.046*j;if(base>h+u*.1)break;
    g.beginPath();
    for(let i=0;i<=360;i++){
      let a=(waveData[(i*4+j*53)%2048]-128)/128;
      g.lineTo(w*i/360,base+u*(Math.sin(t*2.7+j*.78+i*.053)*.009+a*amount/(1+.08*j)))
    }
    g.strokeStyle=c;g.lineWidth=u*(j?.0022:.006);g.stroke()
  }
}
function sky(c,moon,yy=.35){
  bg(c);if(moon)dot(w*.71,h*yy,u*(.181+.008*kick),moon);
  for(let j=0;j<18;j++){
    let y=(hash(j)*.56)*h,x=((hash(j+50)+t*.022)%1.3-.25)*w;
    rectFill(x,y,w*(.03+.16*hash(j+24)),u*.0016,c===K?M:'#1118114a')
  }
}
function mill(x,y,s,c,glow){
  local(x,y,s);
  for(let j=0;j<4;j++){
    let xx=65*j,hh=56+hash(j)*43;
    poly([[xx,0],[xx,-hh],[xx+65,-hh-36],[xx+65,0]],c);
    for(let k=0;k<4;k++)rectFill(xx+6+k*14,-hh+9,9,10,(step+j+k)%5?glow:S)
  }
  for(let i=0;i<3;i++){
    let x=30+i*74,y=-150-38*hash(i+8)-i*18;
    poly([[x-4,-75],[x,y],[x+17,y],[x+23,-75]],c);
    rectFill(x-2,y+7,20,6,glow);rectFill(x-2,y+19,20,4,glow);
    g.save();g.globalAlpha*=.46;
    for(let j=0;j<21;j++){
      let p=(j/21+t*.235+i*.3)%1;
      dot(x+8+p*p*127,y-9-112*p+9*Math.sin(p*14+t),6+p*22,c)
    }g.restore()
  }g.restore()
}
function coast(invert=false,waterline=.69){
  let ground=h*waterline,col=invert?W:K;
  skyGradient(invert?deep:coral,invert?pool:honey);dot(w*.71,h*.34,u*(.181+.008*kick),invert?honey:W);
  let size=u*.00183;
  for(let j=-1;j<Math.ceil(w/(260*size))+2;j++){
    mill(j*260*size-(t*32)%(260*size),ground,size,col,invert?K:L)
  }
  sea(ground,invert?L:W,K,.154)
}
function tower(x,y,s,c){
  local(x,y,s);
  for(let side of [-1,1]){
    inkLine([[side*76,0],[side*28,-221],[side*10,-350],[0,-383]],c,7);
    for(let j=0;j<7;j++){
      let a=72-j*9,b=72-(j+1)*9;
      inkLine([[side*a,-j*46],[-side*b,-(j+1)*46]],c,3)
    }
  }
  for(let j=0;j<3;j++){
    let y=-320+j*49,r=66+j*19;
    inkLine([[-r,y],[0,y-18],[r,y],[-r,y]],c,4);
    for(let side of [-1,1])for(let q=0;q<5;q++)rectFill(side*r-4,y+q*4,8,2,c)
  }g.restore()
}
function grid(tone){
  let c=tone?K:W;sky(tone?L:K,tone?W:L);
  let scale=u*.00175,dist=Math.max(w*.45,scale*280),y=h*.86,shift=(t*dist*.18)%dist;
  for(let j=-1;j<w/dist+2;j++){
    let x=j*dist-shift;tower(x,y,scale,c);
    for(let k=0;k<3;k++){
      let yy=y-scale*(301-49*k),offset=scale*(66+k*19);g.beginPath();g.moveTo(x+offset,yy);g.quadraticCurveTo(x+dist*.5,yy+u*.12,x+dist-offset,yy);g.strokeStyle=c;g.lineWidth=2;g.stroke()
    }
  }
  rectFill(0,y,w,h-y,K);wave(.87,.175,L,4)
}
function guardian(){
  skyGradient(honey,coral);dot(w*.71,h*.3,u*.184,W);
  let z=Math.min(w/810,h/690);
  local(w/2,h*.66,z);
  for(let side of [-1,1]){
    g.save();g.scale(side,1);
    // Folded stone wings, negative-space cuts and a horned profile.
    path('M0 10 L96 -269 192 -364 344 -401 278 -297 322 -288 212 -206 263 -205 163 -89 138 -127 91 -46 104 -2Z',K);
    poly([[85,-111],[151,-282],[319,-387],[177,-252]],M);
    poly([[105,-104],[176,-240],[258,-286],[170,-202]],D);
    inkLine([[123,-140],[176,-193],[202,-192]],L,3);
    path('M0 -264 L61 -285 82 -335 87 -251 62 -193 131 -129 134 -38 89 6 0 -12Z',K);
    poly([[8,-241],[65,-261],[37,-235]],D);
    poly([[14,-232],[55,-246],[36,-225]],L);
    poly([[5,-219],[19,-196],[6,-189]],S);
    poly([[25,-155],[61,-180],[86,-115],[48,-88]],D);
    poly([[20,-6],[49,-69],[86,-70],[83,-4]],M);
    for(let i=0;i<3;i++)inkLine([[35+i*18,-25],[28+i*18,-1]],K,5);
    g.restore()
  }
  rectFill(-174,0,348,28,K);rectFill(-147,31,294,16,K);rectFill(-116,46,232,800,K);
  for(let i=0;i<5;i++)rectFill(-98+i*43,65,21,255,D);
  g.restore();wave(.685,.075,W,2)
}
function rain(n,phase,scale=1){
  for(let j=0;j<n;j++){
    let p=(hash(j+9)+phase*(.38+.5*hash(j+44)))%1;
    let r=(.011+.048*hash(j+13)**3)*u*scale,x=((hash(j+36)+1-.15*p)%1)*w,y=p*(h+4*r)-2*r;
    inkLine([[x+r*.7,y-r*3],[x,y]],S,1);gem(x,y,r,hash(j)*.8-.4+t*.16,[pool,W,pink,honey][j%4]);
    if(j%8===0)star(x+r*.34,y-r*.6,r*hit)
  }
}
function engine(a){
  bg(S);let n=w>h?3:2;
  for(let j=0;j<n;j++){
    let x=w*(j+.5)/n,y=h*.5,z=Math.min(w/n/2.5,h*.26);
    local(x,y,z,t*(j%2?1:-1)*.92);
    for(let i=0;i<14;i++){g.rotate(TAU2/14);rectFill(-.112,-1.09,.224,.28,K)}
    dot(0,0,.94,K);dot(0,0,.765,L);rosette(.706,12,-t*.54);dot(0,0,.29,K);g.restore()
  }
  wave(.5,.21,W,3)
}
function pixelFall(p){
  let cell=Math.max(9,Math.ceil(w/78));
  for(let x=0;x<w;x+=cell)for(let y=0;y<h;y+=cell){
    let d=p*1.52-x/w-hash(x+y*91)*.46;
    if(d>0)rectFill(x,y,cell+1,cell+1,d<.12?L:K)
  }
}
function prismField(a){
  bg(K);
  let phase=a%(240/93*4);
  if(phase<240/93){
    let q=ease((phase-.38)/1.85);
    for(let j=0;j<4;j++)halo(w/2,h/2,u*(.08+j*.131+.042*hit),j%2?D:L,t*.2+j);
    eye(w/2,h/2,Math.min(w*.89,h*1.69),1,q)
  }else if(phase<480/93){
    for(let j=0;j<7;j++){
      let p=(j/7+phase*.41)%1;
      g.save();g.globalAlpha=Math.sin(p*Math.PI);
      halo(w/2,h/2,u*(.08+.83*p*p),j%3?L:W,t*.46+j);
      g.restore()
    }
    gem(w/2,h/2,u*(.125+.034*hit),.26*Math.sin(t*2));star(w/2+u*.068,h/2-u*.087,u*.066*hit)
  }else if(phase<720/93){
    grid(false);
    let x=(.25+.51*hash(step))*w;local(x,0,u/660);g.globalAlpha=.38+.61*hit;
    poly([[0,0],[-114,236],[-47,223],[-140,471],[46,167],[-18,180],[53,0]],L);g.restore();
    for(let j=0;j<5;j++)star(hash(step+j)*w,h*hash(step+14+j),u*.045*hit)
  }else{
    let n=3,columns=w>h?5:3;
    for(let j=0;j<n;j++)for(let i=0;i<columns;i++){
      let x=(i+.5)*w/columns,y=h*(j+.5)/n,span=Math.min(w/columns,h*.65)*.98;
      if(i===(step+j*(columns===5?2:1))%columns)gem(x,y,span*.216,t*.3);
      else eye(x,y,span,.22+.78*Math.abs(Math.sin(t*2.7+j*.52+i*.48)))
    }
  }
}
function sunSea(a){
  sky(K,null);
  let q=ease(a/3.2),cy=h*(.24+.17*q),r=u*.206;
  discSun(w*.5,cy,r);
  let y=.69-.27*q;
  sea(h*y,L,K,.27+.1*kick)
}
function discSun(x,y,r){
  dot(x,y,r,coral);halo(x,y,r,W,-t*.36);
  for(let i=0;i<9;i++)rectFill(x-r,y+r*(.03+.111*i),r*2,r*(.012+i*.005),K)
}
function heli(x,y,z){
  local(x,y,z,Math.sin(t*4)*.03);
  path('M-235 -41 L-214 -76 -198 -72 -203 -30 -58 -4 -36 -35 10 -41 Q93 -33 119 23 Q105 51 3 48 L-45 26 -216 -16Z',K);
  poly([[25,-29],[61,-20],[97,10],[40,9]],S);poly([[9,-30],[20,-29],[33,10],[11,8]],L);
  rectFill(-15,-63,9,38,K);let rotor=95+89*Math.abs(Math.sin(t*26));rectFill(-12-rotor,-62,rotor*2,5,K);
  inkLine([[-37,45],[-42,62],[-66,62],[94,62],[104,55]],K,5);inkLine([[55,40],[62,62]],K,4);
  local(-220,-37,1,t*22);rectFill(-36,-3,72,6,K);rectFill(-3,-34,6,68,K);g.restore();g.restore()
}
function flight(a){
  skyGradient(pool,W);dot(w*.73,h*.275,u*.18,honey);sea(h*.8,K,S,.14);
  let sc=Math.min(w/1100,u/680);
  for(let j=0;j<3;j++){
    let p=((a*.16+1.24-j*.28)%1.3);
    heli(w*p,h*(.28+j*.15)+Math.sin(a*3+j)*u*.019,sc*(1-j*.16))
  }
  if(a>5.1){
    local(w/2,h*.45,u*.25);g.strokeStyle=K;g.lineWidth=.009;g.beginPath();g.arc(0,0,1,0,TAU2);g.stroke();
    for(let j=0;j<4;j++){g.rotate(Math.PI/2);rectFill(-.009,.75,.018,.48,K)}g.restore()
  }
}
function atom(){
  bg(K);let r=u*.36;
  for(let j=0;j<4;j++){
    local(w/2,h/2,r,t*.32+j*Math.PI/4);g.strokeStyle=j%2?S:L;g.lineWidth=.007;
    g.beginPath();g.ellipse(0,0,1,.295,0,0,TAU2);g.stroke();
    let a=t*3+j;dot(Math.cos(a),Math.sin(a)*.295,.039+.021*hit,W);g.restore()
  }
  gem(w/2,h/2,u*.097,t*.72)
}
function vinyl(){
  bg(L);local(w/2,h/2,u*.386);
  dot(0,0,1,K);for(let i=0;i<34;i++){g.strokeStyle=i%4?D:M;g.lineWidth=.002;g.beginPath();g.arc(0,0,.33+.0189*i,0,TAU2);g.stroke()}
  g.rotate(t*2);dot(0,0,.31,W);rectFill(-.22,-.16,.44,.038,K);dot(0,0,.048,K);
  g.restore();wave(.51,.28,P,4)
}
function caption(){
  let cue=lyrics.find(([a,b])=>t>=a&&t<b);if(!cue)return;
  if(['FROZEN','MY LUNGS','ENGINES','TIMES HAVE CHANGED'].includes(cue[2]))return;
  let [a,b,word,top]=cue,inset=ease((t-a)/.13),height=Math.min(u*.12,w*.90/word.length*1.27);
  let length=Math.min(w*.87,height*.99*word.length);
  let y=top?h*.054:h*.924-height;
  g.save();g.globalAlpha=ease((b-t)/.125);g.translate(w*.5,y+height*.5);g.translate(0,(1-inset)*height*.22);
  let pad=height*.19;
  rectFill(-length/2-pad,-height*.65,length+pad*2,height*1.3,K);
  rectFill(-length/2-pad,-height*.65,height*.062,height*1.3,L);
  g.beginPath();g.rect(-length/2-.01*w,-height,(length+.02*w)*inset,height*2);g.clip();
  type(word,-length/2,-height*.5,length,height,top?W:L,0);g.restore()
}
const coral='#ff5a47',honey='#ffcc52',pool='#57e9d1',pink='#ff83ac',deep='#10274a';
function skyGradient(a,b){
  let ramp=g.createLinearGradient(0,0,0,h);ramp.addColorStop(0,a);ramp.addColorStop(1,b);bg(ramp)
}
function surge(start){
 let a=t-start;
 bg(K);
 for(let i=0;i<32;i++){
   let x=w*(i+.5)/32,amp2=(freq[3+i*5]||0)/255;
   let y=u*(.025+amp2**2*.43);
   rectFill(x-w*.011,h*.5-y,w*.022,y*2,i%3?D:M)
 }
 for(let j=0;j<2;j++){
   let points=[];
   for(let i=0;i<=58;i++){
     let x=w*i/58,y=h*(j?.74:.26)+u*((.5+.5*Math.sin(i*37+t*14))-.5)*(.038+.116*hit)+u*(waveData[i*31]-128)/480;
     points.push([x,y])
   }
   inkLine(points,j?coral:pool,u*.012);inkLine(points,W,u*.002)
 }
 if(a<.33){type("THAT'S",w*.17,h*.372,w*.66,h*.255,W);return}
 let cut=u*.004*hit;
 type('ELECTRIC',w*.046,h*.395,w*.916,h*.25,coral,cut);
 type('ELECTRIC',w*.04,h*.377,w*.916,h*.25,honey,cut);
 // The audio contour cuts through the lower half of the letterforms.
 let line=[];
 for(let i=0;i<320;i++)line.push([w*(.04+.916*i/319),h*.546+u*.068*(waveData[i*5]-128)/128]);
 inkLine(line,K,u*.012);inkLine(line,pool,u*.004);
 let n=Math.min(6,Math.floor((a-.55)/.32258)+1);
 for(let j=0;j<n;j++){
   let p=ease((a-.55-j*.32258)/.072);
   // Once the six syllables have landed, keep the same lettering breathing on the beat.
   let tick=(a-.55)/.32258,lead=Math.floor(tick)%6;
   let pulse=j===lead?Math.exp(-5*(tick-Math.floor(tick))):0;
   let size=1+pulse*.09;
   if(p>0)type('IC',w*(.106+j*.156-.059*size),h*((j%2?.8545:.1435)-.0615*p*size),w*.118*size,h*.123*p*size,j===lead?W:pool)
 }
}
function cab(a){
  skyGradient('#383c76','#fc9583');
  dot(w*.75,h*.33,u*.182,honey);
  for(let k=0;k<2;k++){
    let size=u*(.104+k*.036);
    for(let i=-1;i<w/size+2;i++){
      let dx=a*u*(.158+k*.28),x=i*size-dx%size,ix=i+Math.floor(dx/size);
      let y=h*(.4+k*.193-.25*hash(ix+82*k));
      rectFill(x,y,size+1,h,k?K:deep);
      for(let j=0;j<4;j++)for(let m=0;m<5;m++)if(hash(ix*19+m*2+j)>.4)rectFill(x+size*(.09+.226*j),y+size*(.138+.21*m),size*.092,size*.108,k?coral:pool)
    }
  }
  rectFill(0,h*.745,w,h*.26,K);
  let s=Math.min(w/680,u/560),x=mix(-w*.21,w*1.31,ease((a+.18)/3.87));
  local(x,h*.691+kick*4,s);
  poly([[188,-4],[570,-86],[570,34],[188,13]],'#fff9b253');
  path('M-211 -10 L-202 -48 -123 -60 -68 -122 50 -122 112 -61 194 -48 215 -15 208 20 -206 20Z',honey,K,6);
  rectFill(-42,-152,82,30,W);mono('TAXI',0,-136,23,K,'center');
  poly([[-105,-62],[-60,-110],[-23,-110],[-23,-62]],deep);
  poly([[-13,-62],[-13,-110],[45,-110],[93,-62]],deep);
  for(let j=-15;j<=15;j++)rectFill(j*12,-40+(j%2===0?0:12),12,12,K);
  for(let xx of [-135,135]){dot(xx,17,43,K);dot(xx,17,28,S);dot(xx,17,14,K)}
  rectFill(189,-25,19,15,W);g.restore();wave(.79,.054,pool,3)
}
const still5=document.createElement('canvas');
let last5=-2,fade5=-1;
// Each endpoint is the next shot's first frame. The first two cuts land
// exactly on the pylon phase of the existing 93 BPM animation.
const barSeconds=240/93;
const refrain=[
 [111.41,'coast'],[114.98,'electric'],[113.57+2*barSeconds,'pylons'],
 [113.57+3*barSeconds,'tiles'],[124.98,'electric'],[113.57+6*barSeconds,'pylons'],
 [113.57+7*barSeconds,'tiles'],[134.18,'flight'],
 [150.68,'coast'],[156.22,'electric'],[160.64,'rain'],[166.46,'electric'],
 [171.4,'coast'],[176.87,'electric'],[181.46,'rain'],[187.14,'electric'],
 [192.03,'lastCoast'],[201.25,'credits']
];
function shotAt(time){
 for(let i=refrain.length-1;i>=0;i--)if(time>=refrain[i][0])return refrain[i];
}
function refrainFrame(){
 const [at,shot]=shotAt(t);
 switch(shot){
 case 'electric':surge(at);break;
 case 'coast':coast(false);break;
 case 'lastCoast':
   coast(true);g.save();g.globalAlpha=ease((t-197.48)/3.77);bg(K);g.restore();break;
 case 'rain':skyGradient(deep,'#412855');rain(50,t);wave(.55,.35,L,2);break;
 case 'tiles':case 'pylons':prismField(t-113.57);break;
 case 'flight':if(t<144.84)flight(t-134.18);else lungs5();break;
 case 'credits':bg(K);break;
 }
 if(t>200){g.save();g.globalAlpha=ease((t-200)/1.5);mono('GORILLAZ   /   RHINESTONE EYES',w*.5,h*.45,Math.min(w*.039,u*.033),W,'center');mono('↻  NOCH EINMAL',w*.5,h*.54,u*.023,L,'center');g.restore()}
}
const edits5=[10.34,13.25,16.18,18.38,20.66,28.55,31.05,33.78,36.46,44.42,47.38,51.97,72.25,78.72,83.06,93.23,94.71,98.32,103.47,106.35,109.32,144.84,...refrain.map(row=>row[0])];
function flow5(){
 if(t<last5||t-last5>.14)fade5=-1;
 else if(edits5.some(x=>last5<x&&x<=t)){
  still5.width=g.canvas.width;still5.height=g.canvas.height;
  still5.getContext('2d').drawImage(g.canvas,0,0);fade5=t
 }
 last5=t;composition();
 if(t-fade5<.245){let p=ease((t-fade5)/.245);g.save();g.globalAlpha=1-p;g.drawImage(still5,-w*.025*p,-h*.025*p,w*(1+.05*p),h*(1+.05*p));g.restore()}
 caption()
}
function snow5(strength){
 g.save();g.globalAlpha*=strength;
 for(let j=0;j<174;j++){
  let x=w*((hash(j+50)+.04*Math.sin(t+j)+1)%1),y=h*((hash(j)+t*(.045+.085*hash(j+13)))%1);
  if(j%6)dot(x,y,u*(.001+.003*hash(j)),W);else star(x,y,u*.018,W)
 }g.restore()
}
function frost5(){
 let freeze=ease((t-73.59)/1.44),rust=ease((t-76.15)/1.94);
 skyGradient(K,rust>.01?'#20283d':deep);snow5(freeze*(1-rust));
 embeddedWord();let z=u/744*(1+.079*kick*(1-freeze)+.025*Math.sin(t*4));
 local(w/2,h*.45,z);
 let pts=[[0,-132],[87,-215],[180,-223],[262,-132],[235,-11],[0,239],[-235,-11],[-262,-132],[-180,-223],[-87,-215]];
 const facets=cols=>{
 for(let j=0;j<10;j++){
  let a=pts[j],b=pts[(j+1)%10],m=[(a[0]+b[0])*.28,(a[1]+b[1])*.28-18];
  for(let [v,k] of [[[a,b,m],j%3],[[a,m,[0,-11]],3+j%2],[[m,b,[0,-11]],5+j%2]]){
   poly(v,cols[k]);inkLine([...v,v[0]],K,2.4)
  }
 }};
 facets([pink,coral,'#ffb18b','#b93669','#ed3d61','#8f224f','#f15283']);
 let y=256-530*freeze;
 g.save();g.beginPath();g.moveTo(-300,280);
 for(let i=0;i<41;i++)g.lineTo(-300+15*i,y+hash(i)*41-20);
 g.lineTo(300,280);g.clip();
 facets([W,'#acebff','#79dcff','#5b9bdf',pool,'#237ab0','#c3f6ff']);
 g.save();g.beginPath();for(let v of pts)g.lineTo(...v);g.closePath();g.clip();
 for(let j=0;j<24;j++){
 let x=hash(80+j)*510-255,b=hash(j)*430-205;
 local(x,b,.32+hash(j+33)*.64,t*.03+j);
 for(let k=0;k<6;k++){g.rotate(Math.PI/3);inkLine([[0,0],[0,43]],'#ffffffb0',1.8);inkLine([[-10,33],[0,21],[10,33]],W,1.6)}g.restore()
 }
 for(let j=0;j<500;j++){
 let x=hash(j+99)*550-275,b=hash(j+86)*480-230,r=hash(2*j+51)*23*ease((rust-hash(j)*.68)*3.3);
 if(r>0){dot(x,b,r,coral);dot(x,b,r*.83,'#9b3644');dot(x,b,r*.61,K)}
 }
 g.restore();g.restore();
 for(let j=0;j<19;j++){
 let x=(j-9)*24,b=232-Math.abs(x)*1.055,len=(24+hash(j)*69)*freeze*(1-rust);
 if(len>0){poly([[x-10,b],[x+10,b],[x-3,b+len]],'#86caff');poly([[x-10,b],[x,b],[x-3,b+len]],W)}
 }
 g.restore();star(w/2+z*170,h*.45-z*211,u*.067*(.45+hit));wave(.45,.095*(1-freeze+rust),W,2)
}
function lungs5(){
 let f=ease((t-146.29)/.87),p=ease((t-147.15)/.86);
 skyGradient(K,deep);snow5(f*(1-p*.77));
 for(let j=0;j<7;j++){g.save();g.globalAlpha=.78-p*.59;wave(.19+j*.087,.125,j===3?pool:S,j===3?4:1.4);g.restore()}
 if(!p)return;
 embeddedWord();let v=.053*kick+.027*Math.sin(t*12)+.014*Math.sin(t*51)*amp;
 local(w*.5,h*.435,u/710*(.72+.28*p));g.globalAlpha=p;
 for(let side of [-1,1]){
 g.save();g.scale(side*(1+v),1+v*.63);g.translate(3*Math.sin(t*49)*amp,0);
 const rim=[[26,-56],[45,-123],[83,-165],[123,-147],[166,-92],[204,-8],[231,86],[227,158],[199,193],[143,174],[92,146],[42,144],[17,111],[16,38]];
 const heartColors=[pink,coral,'#ffb18b','#b93669','#ed3d61','#8f224f','#f15283'];
 const core=[105,28];
 for(let j=0;j<rim.length;j++){
  const a=rim[j],b=rim[(j+1)%rim.length],m=[(a[0]+b[0])*.29+core[0]*.42,(a[1]+b[1])*.29+core[1]*.42];
  for(let [tri,k] of [[[a,b,m],j%3],[[a,m,core],3+j%2],[[m,b,core],5+j%2]]){
   poly(tri,heartColors[k]);inkLine([...tri,tri[0]],K,2.4)
  }
 }
 for(let branch of [[[55,1],[79,-48],[83,-87]],[[83,17],[129,-11],[154,-44]],[[105,28],[93,85],[62,119]],[[139,66],[178,68],[205,49]]]){
  inkLine(branch,K,7);inkLine(branch,'#fff0dd',2.8)
 }
 const stem=[[0,-180],[0,-40],[55,1],[105,28],[139,66],[174,126]];
 inkLine(stem,K,16);inkLine(stem,pool,7);
 star(83,-165,13+13*hit,W);star(199,193,7+7*kick,W);g.restore()
 }
 for(let k=0;k<12;k++)rectFill(-12,-183+k*11,24,5,W);
 g.restore();wave(.484,.14+.14*kick,W,3)
}
function ocean5(){
 let p=ease((t-36.5)/3.77),hot=ease((t-41.38)/2.43);
 skyGradient(deep,'#9e537d');g.save();g.globalAlpha=hot;skyGradient(coral,honey);g.restore();
 let r=u*(.15+.22*hot+.012*kick),cy=h*(.51-.16*hot);dot(w/2,cy,r,honey);
 for(let i=0;i<11;i++){let b=i*.084,dx=Math.sqrt(1-b*b)*r;rectFill(w/2-dx+Math.sin(t*7+i)*hot*18,cy+r*b,dx*2,2+i*.55,coral)}
 for(let j=0;j<14;j++){
  let y=h*(.78-.44*p+.32*hot+j*.058);
  g.beginPath();for(let i=0;i<=200;i++){
  let a=i/200;g.lineTo(a*w,y+u*(.047*Math.sin(10*a-t*3+j*.45)+.012*Math.sin(24*a+t*3)+.075*(waveData[i*7]-128)/128))}
  g.lineTo(w,h*1.6);g.lineTo(0,h*1.6);g.fillStyle=j%2?K:deep;g.fill();g.strokeStyle=j%3?pool:W;g.lineWidth=j?1.8:5;g.stroke()
 }
}
// The same sixteen radial sectors carry the iris, cog and dial.
function mechanism(x,y,r,gear,clock,angle){
 local(x,y,r/300,angle);
 let tooth=gear*(1-clock);
 for(let j=0;j<16;j++){
  g.rotate(TAU2/16);
  let edge=247+52*tooth;
  poly([[-32,-230],[-25,-edge],[25,-edge],[32,-230]],j%4===0?honey:pool)
 }
 dot(0,0,248,pool);dot(0,0,235,K);
 local(0,0,1,-angle);
 iris(0,0,218-146*clock);
 g.restore();
 if(clock>0){
  g.save();g.globalAlpha*=clock;
  for(let j=0;j<60;j++){
   let c=[pool,honey,coral,pink][Math.floor(j/15)],a=j*TAU2/60;
   inkLine([polar(245,a),polar(231-22*clock-(j%5?0:18),a)],c,j%5?4:9)
  }
  g.rotate(-angle);let p=(t-88.29)*2.1;
  inkLine([polar(29,p+Math.PI),polar(185*clock,p)],W,9);
  inkLine([[0,0],polar(134*clock,p/12-1.6)],pink,15);dot(0,0,14,P);g.restore()
 }
 g.restore()
}
function machineDream(){
 bg(K);
 embeddedWord();let shift=ease((t-22.11)/1.46),spread=ease((t-23.48)/1.1);
 let span=Math.min(.8*w,u*1.35),cy=h*mix(.46,.5,shift);
 let r=mix(span*.24,u*.35,shift)-spread*u*.105;
 let angle=t*.83;
 if(shift<1){
  for(let j=-2;j<=2;j++){
   g.save();g.globalAlpha=(1-shift)*(1-Math.abs(j)*.37);
   eye(w/2,cy+j*u*.14*(1-ease((t-21)/1.38)),span,1-.58*Math.sin(Math.PI*ease((t-20.66)/2.35)));g.restore()
  }
 }
 if(shift>0){
  g.save();g.globalAlpha=shift;
  let gap=spread*w*.327;
  if(spread>0&&w>h)for(let side of [-1,1])mechanism(w/2+side*gap,cy,r*spread,shift,0,-angle);
  mechanism(w/2,cy,r,shift,0,angle);g.restore()
 }
 wave(cy/h,.045+.13*spread,pink,2.4);
 if(t>26.77)pixelFall(ease((t-26.77)/1.68))
}
function timeDial(){
 let grow=ease((t-87.35)/.97),clock=ease((t-88.32)/1.62);
 if(grow<1)atom();else bg(K);
 embeddedWord();g.save();g.globalAlpha=grow;mechanism(w/2,h*(.50-.055*grow),u*(.12+.241*grow),1,clock,t*.68);g.restore()
}
function embeddedWord(){
 const cue=lyrics.find(([a,b])=>t>=a&&t<b);
 if(!cue)return;
 let [a,b,word]=cue;
 if(!['FROZEN','MY LUNGS','ENGINES','TIMES HAVE CHANGED'].includes(word))return;
 let p=ease((t-a)/.19)*ease((b-t)/.16);
 g.save();g.globalAlpha=p;
 if(word==='TIMES HAVE CHANGED'){
  const title='TIMES HAVE CHANGED',r=u*.381;
  for(let i=0;i<title.length;i++){
   let angle=(i-8.5)*.167+.16*(1-p);
   local(w/2,h*.445,1,angle);
   if(title[i]!==' ')type(title[i],-u*.024,-r-u*.047,u*.048,u*.066,i<5?P:W);
   g.restore()
  }
 }else{
  let icy=word==='FROZEN',body=icy||word==='MY LUNGS';
  let color=icy?'#b8eeff':body?pink:honey;
  let size=Math.min(u*.23,w*.153)*(.91+.09*p+.022*kick);
  let y=body?h*(icy?.672:.636):h*.663;
  let span=Math.min(.92*w,size*word.length*1.19);
  type(word,(w-span)/2,y,span,size,color);
  if(icy)for(let i=0;i<27;i++){
   let x=w*.5+span*(.02+.96*hash(i+43)-.5);
   let yy=y+size+.009*u;star(x,yy,u*.014*hash(i+12)*(.6+hit),W)
  }
 }
 g.restore()
}

function special5(){
 if(t>=20.66&&t<28.55){machineDream();return true}
 if(t>=87.35&&t<93.23){timeDial();return true}

 if(t>=31.05&&t<33.78){
  bg(K);wave(.46,.22,pool,3);
  for(let j=0;j<4;j++){let a=((t-31.05)*.83+j*.25)%1;g.save();g.globalAlpha=1-a;halo(w/2,h*.46,u*(.19+.45*a),pink,t*.34);g.restore()}
  local(w*.5,h*.46,u/665,-.24+.07*Math.sin(t*24)*Math.exp(-(t-31.05)*1.6));
  path('M-144 -123 Q-158 -92 -106 -21 Q-37 85 76 129 Q119 146 143 114 L160 66 Q164 54 144 46 L79 18 Q61 11 53 24 L28 51 Q-27 21 -62 -40 L-31 -66 Q-21 -75 -29 -92 L-63 -154 Q-70 -165 -87 -156Z',honey,K,6);g.restore()
 }else if(t>=33.78&&t<36.46){
  coast(true,.6);g.save();g.globalAlpha=ease((t-34.87)/1.37)*.94;bg(W);g.restore()
 }else if(t>=36.46&&t<44.42)ocean5();
 else if(t>=72.25&&t<78.72)frost5();
 else if(t>=78.72&&t<83.06){
  bg(K);let a=t-78.72;for(let j=0;j<11;j++){let p=(a*.31+j/11)%1;g.save();g.globalAlpha=Math.sin(p*Math.PI);halo(w/2,h*.45,u*(.1+p*p*.63),j%2?pink:pool,t*.32+j);g.restore()}
  gem(w/2,h*.45,u*(.16+.023*kick),a*.42,honey)
 }else if(t>=93.23&&t<94.71){bg(K);eye(w/2,h*.45,Math.min(w*.9,h*1.45),1-.92*ease((t-93.35)/1.15))}
 else if(t>=94.71&&t<98.32){cab(t-94.71);g.save();g.globalAlpha=.68*Math.exp(-((t-96.57)**2)/.049);bg(honey);g.restore()}
 else if(t>=98.32&&t<103.47){
  skyGradient(K,'#574377');rain(62,t,1.1);sea(h*.64,pool,K,.23);
  for(let j=0;j<4;j++){let v=Math.exp(-Math.abs(t-[98.69,99.17,100.38,101.26][j])*5);g.save();g.globalAlpha=v;
  local(w*(.23+hash(j)*.58),0,u/670);poly([[0,0],[-114,236],[-47,223],[-140,471],[46,167],[-18,180],[53,0]],W);g.restore();g.restore()}
 }
 else return false;
 return true
}
function rosette5(a){local(w*.5,h*.44,u*.00088,-a*.5);rosette(100,12,a*.4);g.restore()}

function composition(){
  if(t>=111.41)return refrainFrame();
  if(special5())return;
  if(t<10.34){
    bg(K);let progress=ease(t/8.4);
    let r=u*(.056+.235*progress);
    for(let i=0;i<3;i++)halo(w/2,h/2,r*(1.12+i*.22),i===step%3?L:D,t*.27+i);
    if(t<5.51){gem(w/2,h/2,r*(1+.14*hit),t*.24);star(w/2+r*.45,h/2-r*.57,u*.075*hit)}
    else eye(w/2,h/2,Math.min(w*.86,h*1.6),.2+.8*ease((t-5.51)/1.4));
    if(t>7.44){type('RHINESTONE',.052*w,.034*h,.896*w,.143*h,W,.009*w*hit);type('EYES',.312*w,.82*h,.376*w,.14*h,L)}
  }else if(t<13.25||t>=103.47&&t<106.35)guardian();
  else if(t<16.18||t>=106.35&&t<109.32)grid(false);
  else if(t<18.38||t>=109.32&&t<111.41){
    bg(K);let a=t<20?t-16.18:t-109.32;eye(w/2,h*.432,Math.min(w*.92,h*1.65),ease(a/.25),ease((a-1.66)/.55))
  }else if(t<20.66||t>=28.55&&t<31.05)coast(t>=28.55&&t<31.05||t>180);
  else if(t<23.51){
    bg(K);for(let i=0;i<3;i++)eye(w/2,h*(.18+i*.31),Math.min(w*.68,h*.71),.15+.85*Math.abs(Math.sin(t*3+i)))
  }else if(t<28.55){engine();pixelFall(ease((t-26.77)/1.68))}
  else if(t<36.46)coast(true,.64-.077*ease((t-31)/5));
  else if(t<44.42)sunSea(t-36.46);
  else if(t<47.38)grid(true);
  else if(t<51.97){
    skyGradient(deep,'#412855');rain(50,t);wave(.55,.35,L,2)
  }else if(t<72.65)prismField(t-51.97);
  else if(t<80.36)frost5();
  else if(t<83.06){bg(K);eye(w/2,h*.5,Math.min(w*.89,h*1.6),1-ease((t-81.52)/1.43))}
  else if(t<88.31)atom();
  else if(t<93.23){sky(S,W);sea(h*.49,L,K,.35);gem(w/2,h*.49,u*(.19+.03*kick),t*.31)}
  else if(t<98.32)vinyl();
  else if(t<103.47){sunSea(t-98.32);rain(16,t,.73)}
}
function draw(){
  if(!ready)return;w=width;h=height;u=Math.min(w,h);
  t=song.currentTime;g.save();
  if(!started)poster();else{
    listen();hit=kick=snap=0;
    step=hits.findIndex(a=>a[0]>t*100);if(step<0)step=hits.length;
    for(let j=step-1;j>=0&&t-hits[j][0]*.01<.61;j--){
      let [at,p,low]=hits[j],d=t-at*.01;
      hit=Math.max(hit,p*Math.exp(-7*d));
      if(low)kick=Math.max(kick,p*Math.exp(-7*d));else snap=Math.max(snap,p*Math.exp(-14*d))
    }
    kick=Math.max(kick,.44*hit);
    flow5();
    slider.value=t;document.querySelector('#time').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
  }
  g.restore();rectFill(0,0,w,h,grain);
  if(song.paused)noLoop()
}
