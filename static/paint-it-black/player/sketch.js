// Paint It, Black  •  p5.js / Web Audio
const R='#e91010', K='#080808', W='#f5f3ee', song=new Audio(track);
const bar=document.querySelector('footer'), slider=document.querySelector('input'), btn=document.querySelector('#play');
let ctx, analyser, waveData=new Uint8Array(2048), freq=new Uint8Array(1024), bass=0, amp=0, edge=0;
let g,w,h,u,grain,ready=false,started=false,timer;
const fontFace=new FontFace('Anton',typeface);
document.fonts.add(fontFace);
fontFace.load().then(()=>{ready=true;if(g)redraw()});
function setup(){
  pixelDensity(Math.min(devicePixelRatio,2));let cv=createCanvas(innerWidth,innerHeight);
  cv.parent(document.querySelector('main'));cv.elt.onclick=toggle;
  g=drawingContext; frameRate(40);waveData.fill(128);
  let tile=document.createElement('canvas');tile.width=tile.height=480;
  let c=tile.getContext('2d');for(let i=0;i<80000;i++){
    c.fillStyle=Math.random()<.5?'#00000018':'#ffffff18';c.fillRect(Math.random()*480,Math.random()*480,1.3,1.3)}
  for(let i=0;i<630;i++){c.fillStyle=Math.random()<.5?'#00000055':'#ffffff66';c.fillRect(Math.random()*480,Math.random()*480,Math.random()*3,Math.random()*1.8)}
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
song.onseeked=()=>{if(g&&ready)redraw()};song.onended=()=>{controls();redraw()};
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()}
document.querySelector('#full').onclick=fullscreen;
window.onkeydown=e=>{
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)toggle()}
  if(e.key.toLowerCase()==='f')fullscreen();
  if(e.key.toLowerCase()==='s')saveCanvas('Paint-It-Black','png');
  if(started&&e.key.startsWith('Arrow')){e.preventDefault();song.currentTime=constrain(song.currentTime+(e.key==='ArrowRight'||e.key==='ArrowUp'?5:-5),0,song.duration);controls()}
};
function listen(){
  analyser.getByteTimeDomainData(waveData);analyser.getByteFrequencyData(freq);
  let sum=0;for(let v of waveData)sum+=((v-128)/128)**2;
  amp=Math.min(1,Math.sqrt(sum)*4);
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
  g.save();g.font='200px Anton';g.textAlign='left';g.textBaseline='alphabetic';
  let m=g.measureText(str),sx=a/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),sy=b/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
  let n=cut?19:1;
  for(let i=0;i<n;i++){
    g.save();if(n>1){g.beginPath();g.rect(-w,y+i*b/n,3*w,b/n+.6);g.clip()}
    g.translate(x+cut*Math.sin(i*37+Math.floor(song.currentTime*12))*((i%4)? .12:1),y);
    g.scale(sx,sy);g.fillStyle=color;g.fillText(str,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);g.restore()
  }
  g.restore()
}
function signal(x,y,a,b,color,line=3){
  g.beginPath();for(let i=0;i<512;i++)g.lineTo(x+a*i/511,y+b*(waveData[i*3]-128)/128);
  g.lineWidth=line;g.strokeStyle=color;g.stroke()
}
function brush(x,y,a,b,angle,color,seed){
  g.save();g.translate(x,y);g.rotate(angle);randomSeed(seed);
  rectFill(0,-b*.41,a*.92,b*.82,color);
  for(let i=0;i<155;i++){
    let dy=random(-.5,.5)*b;rectFill(-random(.04)*a,dy,a*random(.87,1.07),random(.003,.055)*b,color)
  }
  for(let i=0;i<90;i++){let r=random(.004,.04)*b;rectFill(random(.85,1.15)*a,random(-.63,.63)*b,r,r,color)}
  g.restore()
}
function door(x,y,a,b,open,back=K){
  g.save();g.translate(x,y);rectFill(0,0,a,b,back);
  g.strokeStyle=R;g.lineWidth=a*.034;g.strokeRect(0,0,a,b);
  g.transform(1-open,.27*open,0,1,0,0);rectFill(0,0,a,b,R);
  g.strokeStyle=K;g.lineWidth=.016*a;
  for(let i of [.1,.54])for(let j of [.06,.56])g.strokeRect(i*a,j*b,.36*a,.38*b);
  g.fillStyle=K;g.beginPath();g.arc(.88*a,.50*b,.044*a,0,7);g.fill();
  randomSeed(37);for(let i=0;i<130;i++)rectFill(random(a),random(b),random(.009)*a,random(.055)*b,'#08080844');g.restore()
}
function poster(){
  rectFill(0,0,w,h,W);let narrow=w<h*.92;
  let margin=.055*w,sz=Math.min(w*.043,h*.035);
  label('THE ROLLING STONES',margin,h*.073,sz,K);
  rectFill(margin,h*.113,w-2*margin,3,K);
  let a=narrow?.89*w:.582*w;
  type('PAINT IT,',margin,h*.153,a,h*(narrow?.208:.32),K);
  type('BLACK',margin,h*(narrow?.344:.447),a,h*(narrow?.205:.344),K);
  brush(margin*.8,h*(narrow?.54:.786),a*.98,h*.032,-.045,R,88);
  let dx=narrow?.676*w:.72*w,dy=h*(narrow?.605:.173),dw=w*(narrow?.215:.218),dh=h*(narrow?.26:.59);
  poly([[dx,dy+dh],[dx+dw,dy+dh],[dx+dw-.43*h,h],[dx-.65*h,h]],K);
  door(dx,dy,dw,dh,.33);
  let cy=h*(narrow?.714:.906),r=Math.min(w*.068,h*.047);
  g.beginPath();g.arc(margin+r,cy,r,0,7);g.fillStyle=R;g.fill();
  poly([[margin+r*.76,cy-r*.44],[margin+r*1.48,cy],[margin+r*.76,cy+r*.44]],W);
  label('START',margin+r*2.45,cy,sz*1.09,K)
}
function bookends(t){
  let dark=t>=87;rectFill(0,0,w,h,dark?K:W);
  if(t<8.33){
    let a=u*.245,b=u*.54;
    g.strokeStyle=R;g.lineWidth=5;g.setLineDash([2*(a+b)*t/8.33,4*(a+b)]);
    g.strokeRect((w-a)/2,(h-b)/2,a,b);g.setLineDash([]);
    signal(0,h/2,w,u*.8,R,2+amp*5)
  }else{
    let f=constrain((224-t)/8,0,1);if(f>0)trace(.5,.32*f,R,3);
    if(f>0){g.globalAlpha=f;door(w/2-u*.09*f,h/2-u*.2,u*.18*f,u*.4,f*.4);g.globalAlpha=1}
  }
}
// Hits from the isolated drum track, in hundredths of a second.
// Reconstruct the active strokes from the playhead, including after a seek.
function ink(x,y,r,col,seed){
  randomSeed(seed);g.save();g.translate(x,y);g.fillStyle=col;
  g.beginPath();
  for(let j=0;j<68;j++){
    let theta=j*Math.PI/34,rad=r*random(.76,1.08)*(j%13===0?1.42:1);
    g.lineTo(Math.cos(theta)*rad,Math.sin(theta)*rad*.84)
  }
  g.closePath();g.fill();
  for(let j=0;j<47;j++){
    let theta=random(6.283),dist=r*random(.8,3.8),q=r*random(.015,.16);
    g.beginPath();g.ellipse(Math.cos(theta)*dist,Math.sin(theta)*dist*.77,q*(j%6?1:2.7),q,theta,0,6.284);g.fill()
  }g.restore()
}
function swipe(x,y,len,th,angle,col,seed,progress){
  randomSeed(seed);g.save();g.translate(x,y);g.rotate(angle);g.fillStyle=col;
  let a=len*progress,bend=random(-.18,.18)*len,p=progress;
  // Curved dry brush with individually broken bristles.
  for(let j=0;j<83;j++){
    let dy=random(-.5,.5)*th, end=a*random(.86,1.06),start=random(-.04,.05)*a;
    g.strokeStyle=col;g.lineWidth=th*random(.008,.075);g.beginPath();g.moveTo(start,dy*.68);
    g.quadraticCurveTo(end*.48,dy*1.35+bend*p,end,dy*random(.72,1.1)+bend*p*(2-2*p));g.stroke()
  }
  for(let j=0;j<54;j++)rectFill(a*random(.7,1.11),random(-.55,.55)*th+bend*p*(2-2*p),random(.003,.051)*a,random(.005,.032)*th,col);
  g.restore()
}
function sung(t){
  let cue=lyrics.find(([start,end])=>t>=start&&t<end);if(!cue)return;
  let [start,end,word,x,y,size,angle]=cue,age=t-start;
  let p=constrain(age/.105,0,1),a=w*size*(1+.1*(1-p)),b=Math.min(h*.24,a/word.length*1.64);
  g.save();g.translate(x*w,y*h);g.rotate(angle);
  g.globalAlpha=Math.min(1,(end-t)*9);
  brush(-a*.55,-b*.02,a*1.14,b*1.35,0,K,Math.floor(start*100));
  if(word==='BLACK'||word==='RED'){
    for(let i=1;i<=3;i++){g.globalAlpha*=.64;type(word,-a*.5+i*u*.012,-b*.5-i*u*.025,a,b,R)}
    g.globalAlpha=Math.min(1,(end-t)*9)
  }
  type(word,-a*.5,-b*.5,a,b,word==='RED'?R:W,(1-p)*a*.11);g.restore()
}
// Poster lettering behind the live paint.
function backdrop(word,color,opacity,t,rows=1){
  g.save();g.globalAlpha=opacity;
  for(let i=0;i<rows;i++){
    let wide=rows===1?1.02:1.24;
    type(word,w*((1-wide)/2+.055*Math.sin(t*1.3+i*3)),h*(i+.034)/rows,w*wide,h*.93/rows,color)
  }g.restore()
  if(word==='COLORS'){
    let thick=h*.054/rows;
    for(let i=0;i<rows;i++)rectFill(0,h*(i+.50)/rows-thick/2,w,thick,K)
  }
}
const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
function path(d,fill,stroke,weight=2){
  let p=new Path2D(d);
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=weight;g.stroke(p)}
}
function disc(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
// Horizontal sections of a head: height, half width, back, face, nasal/lip relief.
const skull=[[-157,0,-12,-12,0],[-154,24,-42,17,0],[-146,46,-64,40,0],[-132,63,-82,60,0],[-114,74,-94,74,0],[-94,80,-101,81,0],[-67,83,-103,84,0],[-48,82,-102,85,2],[-39,81,-101,85,4],[-28,80,-98,79,6],[-15,78,-94,80,12],[0,75,-88,81,19],[7,73,-84,81,23],[11,72,-81,81,21],[14,71,-77,80,8],[18,70,-73,79,3],[24,68,-67,79,4],[29,66,-61,80,9],[32,65,-57,80,5],[35,64,-53,80,3],[39,62,-48,80,7],[44,60,-45,79,5],[50,56,-42,77,1],[59,51,-41,79,2],[68,45,-41,80,3],[75,39,-42,76,3],[80,37,-43,67,1],[82,37,-44,54,0],[86,37,-45,33,0],[100,39,-48,29,0],[119,46,-57,31,0],[134,65,-77,42,0],[146,98,-111,69,0],[161,128,-133,95,0]];
function portrait(x,y,size,yaw,amount,accent,weight=3.6){
  g.save();g.translate(x,y);g.scale(size/320,size/320);g.lineJoin='round';g.lineCap='round';
  let sn=Math.sin(yaw),cs=Math.cos(yaw),left=[],right=[];
  for(let [yy,r,back,front,tip] of skull){
    let centre=(front+back)*.5*sn,extent=Math.hypot(r*cs,(front-back)*.5*sn);
    left.push([Math.min(centre-extent,(front+tip)*sn),yy]);
    right.push([Math.max(centre+extent,(front+tip)*sn),yy])
  }
  let shape=new Path2D(),points=left.concat(right.reverse());
  shape.moveTo(...points[0]);
  for(let j=1;j<points.length-1;j++){
    let [x,y]=points[j],[nx,ny]=points[j+1];
    if(j===left.length-1||j===left.length)shape.lineTo(x,y);
    else shape.quadraticCurveTo(x,y,(x+nx)/2,(y+ny)/2)
  }
  shape.lineTo(...points[points.length-1]);shape.closePath();
  g.fillStyle=W;g.fill(shape);g.save();g.clip(shape);
  if(amount>0){
    let level=185-385*amount;
    rectFill(-155,level,310,380,K);
    randomSeed(11);
    for(let i=0;i<145;i++){
      let xx=-145+i*2,dy=12+8*Math.sin(i*.14+amount*5)+random(9);
      rectFill(xx,level-dy,2.4,dy+2,K);
      if(i%5===0)disc(xx,level-dy-random(12),random(2.2),K)
    }
    ink(35,level-4,14,K,454)
  }
  g.restore();g.strokeStyle=accent;g.lineWidth=weight;g.stroke(shape);g.restore()
}
function heads(t,beat){
  let many=t>=51,p=many?(t-51)/3:(t-32)/8;
  rectFill(0,0,w,h,many?R:W);
  backdrop(many?'TURN':t<34.7?'TURN':t<36.25?'HEAD':t<36.95?'DARKNESS':'GOES',many?K:R,.87,t,many?2:1);
  let count=many?3:1;
  for(let j=0;j<count;j++){
    let turn=many?smooth((p-.095*j)/.72):smooth((t-33.63)/2.35);
    let fill=many?smooth((p-.22-.07*j)/.58):smooth((t-35.85)/1.62);
    let size=many?Math.min(h*.72,w*.39):Math.min(h*.85,w*1.12);
    portrait(w*(j+.5)/count,h*(many?.48+.068*(j%2):.5),size,(turn*2-1)*1.54*(j===1?-1:1),fill,K)
  }
  if(!many&&t>37.5){
    let q=smooth((t-37.5)/2.45);
    for(let i=0;i<7;i++)swipe(w*.5,h*(.18+i*.105),w*.82,u*(.14+.035*beat),i%2?3.35:-.21,K,25+i,q)
  }
}
function coupe(x,y,a,travel,col,bg){
  g.save();g.translate(x,y);g.scale(a/420,a/420);
  path('M3 88 L11 62 91 51 149 10 Q161 3 181 3 L249 4 Q260 4 269 11 L321 51 397 61 414 72 418 102 404 112 18 112 2 103Z',col);
  path('M111 51 L158 14 196 13 194 51Z M207 13 L247 13 Q254 13 262 21 L302 51 207 51Z',bg);
  path('M11 70 L88 63 319 63 399 70 M197 57 L198 99 278 99 M215 72 L236 72 M9 98 L410 98',null,bg,2);
  rectFill(391,74,21,10,W);rectFill(4,77,12,8,K);rectFill(385,101,34,5,W);
  for(let xx of [83,331]){
    disc(xx,107,38,bg);disc(xx,107,33,K);disc(xx,107,22,W);disc(xx,107,17,K);
    g.save();g.translate(xx,107);g.rotate(travel*420/a/33);
    for(let j=0;j<5;j++){g.rotate(Math.PI*2/5);rectFill(-2,3,4,13,W)}
    disc(0,0,6,W);g.restore()
  }g.restore()
}
function convoy(t,beat){
  let bg=t<43?W:R,col=t<43?R:K;
  rectFill(0,0,w,h,bg);backdrop(t<43?'CARS':'BLACK',col,.22,t);
  for(let j=0;j<3;j++){
    let a=Math.min(w*(.28+j*.102),h*(.45+j*.16)),space=a*1.32,
      y=h*(.12+j*.286)-a*.048,travel=(t-40)*w*(.32+j*.094);
    rectFill(0,y+a*.336,w,Math.max(2,u*.005),col);
    for(let i=0;i<=Math.ceil(travel/space);i++){
      let x=travel-i*space-a-j*w*.12;if(x>w||x< -a)continue;
      for(let k=0;k<4;k++)rectFill(x-a*(.07+k*.035),y+a*(.16+.025*k),a*(.06+k*.035),1.6,col);
      coupe(x,y-beat*u*.002,a,travel,col,bg)
    }
  }
}
const heartShape=new Path2D('M0 128 C-22 107 -143 23 -143 -48 C-143 -127 -46 -153 0 -86 C46 -153 143 -127 143 -48 C143 23 22 107 0 128Z');
// Clip the heart to adjoining Voronoi polygons, then animate each shard.
const pieces=(()=>{
  let sites=[[0,0],[-15,-16],[18,-12],[-6,19],[23,28],[-37,9],[-66,-39],[52,-52],[88,-9],[-96,17],[-55,64],[37,82],[0,111],[-102,-93],[103,-84],[3,-85],[-139,-21],[138,-27]];
  return sites.map(([x,y],i)=>{
    let pts=[[-160,-160],[160,-160],[160,160],[-160,160]];
    for(let [a,b] of sites){
      let side=([X,Y])=>(X-(a+x)/2)*(a-x)+(Y-(b+y)/2)*(b-y),next=[];
      pts.forEach((v,j)=>{let r=pts[(j+1)%pts.length],d=side(v),e=side(r);
        if(d<=0)next.push(v);
        if((d<=0)!=(e<=0))next.push(v.map((k,n)=>k+(r[n]-k)*d/(d-e)))
      });pts=next
    }
    let clip=new Path2D();pts.forEach(v=>clip.lineTo(...v));clip.closePath();return {x,y,clip,i}
  })
})();
function heartbeat(t){
  let broken=t>=66,q=Math.max(0,t-66),v=0;
  for(let s of [62.98,63.73,64.49,65.25,65.65]){
    let d=t-s;if(d>=0)v+=.18*Math.exp(-d*11)+.085*Math.exp(-((d-.135)**2)/.0019)
  }
  rectFill(0,0,w,h,broken?R:'#fff');
  g.save();g.translate(w/2,h*.50);let scale=u*.00242*(broken?1:1+v);g.scale(scale,scale);
  if(!broken){g.fillStyle=R;g.fill(heartShape)}
  else{
    let burst=1-Math.exp(-q*6),fall=Math.max(0,q-1.6)**2;
    for(let {x,y,clip,i} of pieces){
      g.save();let r=Math.atan2(y,x)+.14*Math.sin(i*32),dist=burst*(13+10*Math.abs(Math.sin(i*7)))+q*3;
      g.translate(x+Math.cos(r)*dist,y+Math.sin(r)*dist+fall*(40+i*6));
      g.rotate((burst*.095+fall*.6)*Math.sin(i*47));g.translate(-x,-y);
      g.clip(clip);g.fillStyle=K;g.fill(heartShape);g.restore()
    }
    for(let i=0;i<44;i++){let r=i*2.4,d=burst*(85+i*3.4);disc(Math.cos(r)*d,Math.sin(r)*d+fall*130,1+i%4,K)}
  }
  g.restore()
}
function blackPoster(t,beat){
  rectFill(0,0,w,h,K);
  let z=1+.046*beat+.24*smooth((t-49)/1.1);
  g.save();g.translate(w/2,h/2);g.scale(z,z);g.translate(-w/2,-h/2);
  type('BLACK',.03*w,.15*h,.94*w,.74*h,R);
  type('BLACK',.015*w,.115*h,.94*w,.74*h,W,w*.032*beat);
  swipe(-.06*w,h*.75,w*1.24,u*.12,-.23,R,89,smooth((t-46)/.51));
  signal(0,h*.53,w,h*.36,K,u*.012);g.restore()
}

// Timeline in seconds. All transitions are tied to the media clock.
function trace(y,depth,c,weight=4){
  g.save();g.lineJoin='round';signal(0,h*y,w,u*depth,c,Math.max(1.5,u*weight/700));g.restore()
}
function orbit(x,y,r,depth,col,lw,t){
  g.save();g.translate(x,y);g.rotate(t*.32);g.beginPath();
  for(let i=0;i<512;i++){
    let a=i*Math.PI/256,d=r+depth*(waveData[i*3]-128)/128;
    g.lineTo(d*Math.cos(a),d*Math.sin(a))
  }g.closePath();g.strokeStyle=col;g.lineWidth=lw;g.lineJoin='round';g.stroke();g.restore()
}
function opening(t,beat){
  let index=hits.filter(([at,p])=>at>=833&&at<=t*100&&p>=.96).length-1;
  let [bg,a,b]=[[R,K,W],[W,R,K],[K,W,R]][Math.max(0,index)%3];
  rectFill(0,0,w,h,bg);
  let d=beat*.012;
  type('PAINT IT,',(.06-d)*w,(.085-d)*h,(.88+d*2)*w,.411*h,a);
  type('BLACK',(.06-d)*w,.49*h,(.88+d*2)*w,(.42+d)*h,b);
  trace(.49,.19,bg,12);trace(.49,.19,a,4)
}
// A dry, irregular advancing ink edge, accelerated from the first sketch.
function flood(p,beat,reverse=false){
  if(p<=0)return;
  g.save();if(reverse){g.translate(w,0);g.scale(-1,1)}
  let f=smooth(p);
  for(let i=0;i<11;i++){
    let lead=1.72*f-.22+.12*Math.sin(i*12.7+i)+.046*beat;
    if(lead>0)brush(-.12*w,h*(i*.124),w*lead,h*.19,-.105*h/w,K,i+23)
  }
  randomSeed(117);
  for(let i=0;i<33;i++){
    let x=w*(random(.07,1.08)),y=h*random(),radius=random(.009,.087)*u;
    let q=smooth((p-.51*x/w-.06)/.32);
    if(q>0)ink(x,y,radius*q*(1+beat*.1),K,i+161)
  }
  if(p>=.99)rectFill(0,0,w,h,K);
  g.restore()
}
function paintedDoor(t,start,finish,beat,repeat=false){
  let p=smooth((t-start)/1.15),q=smooth((t-finish+1.23)/1.23);
  rectFill(0,0,w,h,W);
  if(repeat)backdrop('RED',R,.19,t,3);
  trace(.5,.32,K,3);
  let a=u*(.26+.066*p),b=a*2.15,x=(w-a)/2,y=(h-b)/2;
  door(x,y,a,b,(1-q)*(.35-.27*p+.04*beat));
  g.save();g.beginPath();g.rect(x-a*.019,y-a*.019,a*1.038,b+a*.038);g.clip();
  for(let j=0;j<7;j++){
    let v=smooth((q*8-j)/1.7);
    if(v)brush(x-a*.15,y+b*(.052+j*.16),a*1.6*v,b*.232,-.14,K,50+j)
  }g.restore();
  let end=smooth((t-finish)/1.05);
  if(end>0){let s=1+end*Math.max(w/a,h/b);rectFill(w/2-a*s/2,h/2-b*s/2,a*s,b*s,K);trace(.5,.33*end,R,5)}
}
function planet(t,beat){
  rectFill(0,0,w,h,R);
  let r=u*(.34+.012*beat);g.save();g.translate(w/2,h/2);
  disc(0,0,r,W);g.strokeStyle=K;g.lineWidth=u*.005;
  for(let j=0;j<9;j++){
    let a=(t-81)*.61+j*Math.PI/9;
    g.beginPath();g.ellipse(0,0,Math.abs(Math.cos(a))*r,r,0,0,Math.PI*2);g.stroke()
  }
  for(let j=-3;j<=3;j++){
    let y=j*r*.24;g.beginPath();g.ellipse(0,y,Math.sqrt(r*r-y*y),r*.062,0,0,Math.PI*2);g.stroke()
  }g.restore();orbit(w/2,h/2,r,.102*u,K,5,t);
  flood((t-84.28)/1.51,beat);trace(.5,.28,W,3)
}
function water(t,y,c,depth){
  for(let j=0;j<12;j++){
    let base=h*y+j*h*.061;
    g.beginPath();for(let i=0;i<=320;i++){
      let v=(waveData[(i*4+j*49)%2048]-128)/128;
      g.lineTo(w*i/320,base+u*(.011*Math.sin(i*.065-t*2+j)+depth*v/(1+j*.21)))
    }
    g.strokeStyle=c;g.lineWidth=u*(j===0?.009:.0035);g.stroke()
  }
}
// The profile turns on "face", settles straight ahead on "facts", then fills the frame.
function faceFacts(t){
  let turn=smooth((t-78.12)/.91),zoom=smooth((t-78.88)/2.12);
  rectFill(0,0,w,h,R);
  let a=smooth((t-78.78)/.19);
  g.save();g.globalAlpha=.88*(1-a);
  type('FACE',.032*w,.106*h,.936*w,.788*h,W);
  g.globalAlpha=.93*a;
  type('FACTS',.032*w,.106*h,.936*w,.788*h,W);g.restore();
  trace(.5,.23,K,3);
  let size=Math.min(.76*h,1.08*w);
  let factor=Math.pow(Math.max(2.6*w,2.4*h)/size,zoom);
  let y=h*.53+size*factor*.093- .06*h*(1-turn);
  g.save();g.translate(w/2,y);g.scale(factor,factor);
  portrait(0,0,size,-1.54*(1-turn),1,K,1.75);
  g.restore()
}
// Red type is printed behind the eye, in staggered rows.
function youField(t){
  let reveal=smooth((t-97.45)/.15)*(1-smooth((t-98.55)/.86));
  if(!reveal)return;
  let step=h/9.3,dx=step*1.72;
  g.save();g.globalAlpha=.39*reveal;
  for(let j=0;j<10;j++){
    let left=-dx+(j%2)*dx*.5;
    for(let x=left;x<w;x+=dx)type('YOU',x,(j-.27)*step,dx*.895,step*.83,R)
  }
  g.restore()
}
function eye(t,beat){
  rectFill(0,0,w,h,K);youField(t);
  let lock=smooth((t-97.02)/.42);
  let s=Math.min(w*.8,h*1.416)*(1+.036*lock);
  let blink=1-.977*Math.exp(-(((t-96.06)/.118)**2));
  // One continuous red disc, from the iris to the setting and rising sun.
  let morph=smooth((t-99.03)/2.37),lidFade=smooth((t-99.16)/1.82);
  let set=smooth((t-101.69)/3.17),rise=smooth((t-108.65)/2.29);
  let r0=128*s/600,r=r0+(u*.206-r0)*morph;
  let birth=smooth((t-91.52)/2.27);
  let cy=h*(.32+.18*birth-.179*morph)+(.31*h+r*1.28)*(set-rise);
  r=u*.087*(1-birth)+r*birth;
  let opening=smooth((t-92.06)/1.75);
  if(t<93.8){
    g.save();g.globalAlpha=1-opening;
    water(t,.48-.18*smooth((t-88.5)/4.5)+.57*birth,W,.133);g.restore()
  }
  g.save();g.translate(w/2,cy);g.scale(r/128,r/128*blink);
  g.save();g.globalAlpha=(1-lidFade)*opening;
  g.scale(1+lidFade*.74,1+lidFade*.09);
  let lid=new Path2D('M-300 0 C-128 -177 121 -181 300 0 C126 173 -119 179 -300 0Z');
  g.lineJoin='round';g.lineCap='round';
  path('M-284 -30 Q-6 -286 284 -29',null,W,1.65);
  path('M-237 65 Q0 236 237 65',null,W,1.15);
  g.strokeStyle=K;g.lineWidth=12;g.stroke(lid);
  g.fillStyle=W;g.fill(lid);g.restore();
  if(!lidFade&&opening===1)g.clip(lid);
  let x=opening*(1-lock)*(58*Math.sin((t-93.2)*1.78)-9);
  g.translate(x,0);
  disc(0,0,128+4*opening,K);disc(0,0,128,R);
  g.save();g.globalAlpha=(1-morph)*birth;
  let pupil=52+9*beat+5*lock;
  randomSeed(319);
  g.strokeStyle='#230804';g.lineWidth=.85;
  g.beginPath();
  for(let i=0;i<224;i++){
    let angle=i*Math.PI/112,dx=Math.cos(angle),dy=Math.sin(angle);
    let r1=random(97,125),r2=random(61,78);
    g.moveTo(128*dx,128*dy);g.lineTo(r1*dx,r1*dy);
    g.moveTo(pupil*dx,pupil*dy);g.lineTo(r2*dx,r2*dy)
  }
  g.stroke();
  g.save();g.scale(1+.39*morph,1+.39*morph);
  orbit(0,0,89,35,K,3.8,t);
  orbit(0,0,92,35,W,1.05,t);
  g.restore();
  let contraction=birth*(1-smooth((t-99.46)/1.74));
  g.scale(contraction,contraction);
  disc(0,0,pupil,K);disc(-19,-24,9,W);disc(-5,-33,3.2,W);
  g.restore();
  if(morph>0){
    g.globalAlpha=morph;
    orbit(0,0,128,12,R,1.8,t);
    for(let i=0;i<8;i++){
      let y=14+i*14,a=Math.sqrt(128*128-y*y);
      rectFill(-a-1,y,a*2+2,(1+i*.55)*morph,K)
    }
  }
  g.restore()
  if(t>98.87)tidalLines(t,smooth((t-98.87)/2.29),set-rise);
}
// The upper audio trace masks the sun. Broken red reflections follow the same samples.
function tidalLines(t,p,submerged){
  let horizon=h*(1.08-.484*p);
  let glow=smooth((1-submerged)*1.46);
  g.save();g.lineJoin='round';
  for(let j=0;j<10;j++){
    let y=horizon+h*.053*j;
    if(y>h+u*.16)break;
    let ridge=new Path2D(),glints=new Path2D();
    let spread=u*(.178-.010*j)*glow;
    for(let i=0;i<=420;i++){
      let x=i*w/420,idx=(i*4+j*31)%2048;
      let v=(waveData[idx]-128)/128;
      let yy=y+u*(.008*Math.sin(i*.057-t*2.7+j)+v*(.053+.008*j));
      ridge.lineTo(x,yy);
      if(Math.abs(x-w/2+u*.021*Math.sin(j*16+t*4))<spread*(.79+.18*Math.sin(t*5+j*3))&&Math.sin(i*.19+j+t*3)>-.62)glints.lineTo(x,yy);
      else glints.moveTo(x,yy)
    }
    let mask=new Path2D(ridge);mask.lineTo(w,h+u);mask.lineTo(0,h+u);mask.closePath();
    g.fillStyle=K;g.fill(mask);
    g.strokeStyle=W;g.lineWidth=Math.max(1.2,u*(j===0?.005:.0027));g.stroke(ridge);
    g.strokeStyle=R;g.lineWidth=u*(.009-j*.00053);g.stroke(glints)
  }
  g.restore()
}
function dresses(t,beat){
  rectFill(0,0,w,h,W);disc(w*.77,h*.23,u*.148,R);
  trace(.79,.12,K,4);
  for(let j=0;j<7;j++){
    let x=w*(1.12-(t-123.1)*.32+j*.31),s=Math.min(w*.00132,h*.00256);
    if(x<-.3*w||x>w*1.3)continue;
    g.save();g.translate(x,h*.41+Math.sin(j*2+t*9)*7);g.scale(s,s);g.rotate(Math.sin(t*5+j)*.11);
    let col=j%2?K:R;
    path('M-43 -91 L-21 -99 Q0 -56 21 -99 L43 -91 Q23 -54 27 -18 Q58 48 90 81 Q0 122 -90 81 Q-51 26 -27 -18 Q-23 -61 -43 -91Z',col);
    for(let i=-2;i<=2;i++)path('M'+i*9+' -9 L'+i*29+' 88',null,W,2);
    rectFill(-29,-22,58,8,W);g.restore()
  }
}
function eclipse(t,beat){
  rectFill(0,0,w,h,R);
  let r=u*.289,p=smooth((t-165)/3.75);
  disc(w/2,h/2,r,W);orbit(w/2,h/2,r,.114*u,W,5,t);
  disc(w/2+r*2.65*(1-p),h/2,r*(1.02+smooth((t-168.74)/1.22)*3),K);
  trace(.52,.23,R,4)
}
// The same contours travel outwards as their corners soften into audio rings.
function roundTunnel(t,beat,start,end){
  let age=t-start,duration=end-start;
  rectFill(0,0,w,h,K);
  let blend=smooth((age-duration*.22)/(duration*.52));
  let close=start===198?smooth((t-210.5)/5):0;
  let clock=age-Math.max(0,t-210.5)**2/10;
  for(let j=0;j<9;j++){
    let phase=(j/9+clock*.144)%1,p=phase**1.53;
    let mix=smooth((blend-.11*phase+.06*beat)/.9);
    let exponent=2+Math.pow(1-mix,2)*29+close**3*61;
    let ax=w*.92*(1-mix)+u*.78*mix,ay=h*1.24*(1-mix)+u*.78*mix;
    let theta=.22*Math.sin(age*.78+p*3)*(1-mix)+mix*.13*age;
    g.save();g.translate(w/2,h/2);g.rotate(theta*(1-close));
    g.globalAlpha=Math.min(1,phase*9,(1-phase)*6)*(j%3?1:1-close);g.lineJoin='round';
    g.beginPath();
    for(let i=0;i<512;i++){
      let a=i*Math.PI/256,x=Math.cos(a),y=Math.sin(a);
      let distance=(Math.abs(x/ax)**exponent+Math.abs(y/ay)**exponent)**(-1/exponent);
      let wave=(waveData[(i*3+j*29)%2048]-128)/128;
      let target=u/((Math.abs(x/.15)**exponent+Math.abs(y/.33)**exponent)**(1/exponent));
      let r=p*distance*(1+.033*beat)+wave*u*(.011+.134*mix)*Math.sqrt(p);
      r=r*(1-close)+target*close;g.lineTo(x*r,y*r)
    }
    g.closePath();g.strokeStyle=j%3?R:W;
    g.lineWidth=Math.max(1.25,u*(.003+.013*p*(1-mix)+mix*.004)*(1+.4*beat));g.stroke();g.restore()
  }
  g.save();g.globalAlpha=1-blend;trace(.5,.31,W,4);g.restore();
  if(close>0){
    g.save();g.globalAlpha=smooth((t-214.24)/1.26);
    door(w/2-u*.15,h/2-u*.33,u*.30,u*.66,.82);g.restore()
  }
}
function flower(x,y,size,angle,bloom,color){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(size/100,size/100);
  path('M0 0 Q-12 77 10 151',null,K,6);
  g.scale(bloom,bloom);
  for(let i=0;i<5;i++){g.rotate(Math.PI*.4);disc(0,-25,19,color)}
  disc(0,0,11,K);g.restore()
}
function lookAway(t){
  let word=t<53.43?'TURN':t<54.16?'QUICKLY':t<54.62?'LOOK':'AWAY';
  rectFill(0,0,w,h,R);
  let many=t<53.43;
  if(many)backdrop(word,K,.84,t,2);
  else type(word,.035*w,.05*h,.93*w,.28*h,W);
  let q=smooth((t-53.12)/.51);
  let size=Math.min(h*(.72-.11*q),w*.39);
  for(let j=0;j<3;j++){
    let dir=j===1?-1:1;
    let turn=smooth((t-51-j*.18)/1.57),front=smooth((t-53.32-j*.045)/.58);
    let avert=smooth((t-54.35-j*.087)/.48);
    let yaw=1.54*(dir*(2*turn-1)*(1-front)+(j===0?-1:1)*avert);
    let fill=smooth((t-51.49-j*.2)/1.38);
    portrait(w*(j+.5)/3,h*(.48+.165*q+.046*(j%2)),size,yaw,fill,K)
  }
  if(!many)trace(.963,.067,W,3)
}
function cradle(t,beat){
  let age=t-56.64,day=smooth((t-60.49)/.48);
  let grow=smooth((t-61.9)/1.08);
  rectFill(0,0,w,h,W);
  backdrop(t<60.55?'BABY':t<60.92?'EVERY':'DAY',K,.20,t);
  let a=Math.min(w*.00228,h*.00254),sway=.137*Math.sin(age*4.09);
  let y=h*.576+u*.012*Math.cos(age*8.18);
  let sun=smooth((age-.3)/2.84);
  disc(w*.5,h*(.62-.342*sun),u*(.132+.016*beat),R);
  g.save();g.translate(w*.5,y);g.scale(a,a);g.rotate(sway);
  // Rocker, cradle hood and a sleeping profile.
  path('M-80 32 L-102 75 M80 32 L102 75 M-135 60 Q0 118 135 60',null,K,9);
  path('M-131 -43 Q-129 -144 -31 -136 L-35 -43Z',K);
  path('M-118 -46 Q-116 -123 -43 -124',null,W,3);
  disc(-54,-56,34,K);disc(-54,-56,30,W);
  path('M-68 -59 Q-61 -52 -55 -59 M-47 -59 Q-41 -53 -36 -59',null,K,2.4);
  path('M-31 -37 Q30 -94 104 -41Z',R);
  path('M-143 -43 L143 -43 Q122 51 49 51 L-49 51 Q-122 51 -143 -43Z',K);
  rectFill(-135,-35,270,5,W);

  g.restore();
  trace((y+a*94)/h,.074+beat*.035,R,3.8);
  if(day>0){
    g.save();g.globalAlpha=day;
    for(let i=0;i<9;i++){
      let ang=(i-4)*.35;
      g.save();g.translate(w/2,h*.278);g.rotate(ang);
      rectFill(-u*.003,-u*(.215+.02*beat),u*.006,u*.046,R);g.restore()
    }g.restore()
  }

  g.save();g.globalAlpha=smooth((t-62.05)/.93);rectFill(0,0,w,h,'#fff');g.restore();
  // Keep the heart anchored to the rocking basket until it takes over the frame.
  let z=.125*a*(1-grow)+u*.00242*grow;
  g.save();g.translate(w*.5,y+(h*.5-y)*grow);g.rotate(sway*(1-grow));
  g.scale(z,z);g.fillStyle=R;g.fill(heartShape);g.restore()
}
function night(t,beat){
  rectFill(0,0,w,h,K);randomSeed(139);
  for(let j=0;j<124;j++){
    let x=random(w),y=random(h),r=random(.75,2.7)*u/645;
    let shine=(.5+.5*Math.sin(t*random(2,7)+random(6.28)))**3;
    g.globalAlpha=Math.min(1,.15+.85*shine+.1*beat);
    disc(x,y,r*(.75+.5*shine),W);
    if(j%6===0){
      let len=r*(1+shine*3.2);
      poly([[x,y-len],[x+r*.5,y-r*.5],[x+len*.76,y],[x+r*.5,y+r*.5],[x,y+len],[x-r*.5,y+r*.5],[x-len*.76,y],[x-r*.5,y-r*.5]],W)
    }
  }g.globalAlpha=1;
  let p=smooth((t-162.14)/2.12),x=w*.55,y=h*.405,r=u*.204;
  disc(x,y,r,K);
  g.beginPath();g.arc(x,y,r,Math.PI*.5,Math.PI*1.5);
  for(let i=0;i<=100;i++){let a=Math.PI*(i/100-.5);g.lineTo(x+r*(1-1.55*p)*Math.cos(a),y+r*Math.sin(a))}
  g.closePath();g.fillStyle=W;g.fill();
  trace(.76,.19,R,4)
}
function laugh(t,beat){
  let q=smooth((t-105.26)/.85)*(1-smooth((t-107.68)/.97));
  let waveY=.596-.128*q;
  rectFill(0,0,w,h,K);
  tidalLines(t,1,1);
  let energy=0;
  for(let j=0;j<512;j++)energy+=Math.abs(waveData[j]-128);
  let open=q*(.52+.22*Math.sin((t-106.38)*12)+Math.min(.37,energy/18000)+.1*beat);
  let scale=Math.min(w*.0023,h*.003);
  g.save();g.translate(w/2,h*waveY);g.scale(scale,scale*q);
  // A smile opens along the same curve as the top of the sea.
  let low=33+open*91;
  path('M-155 -32 Q-85 -15 -25 -34 Q-8 -38 0 -29 Q8 -38 25 -34 Q85 -15 155 -32 C84 '+(low+46)+' -84 '+(low+46)+' -155 -32Z',R);
  path('M-132 -21 Q0 8 132 -21 Q0 '+(low*1.52)+' -132 -21Z',K);
  path('M-125 -19 Q0 8 125 -19 Q0 38 -125 -19Z',W);
  g.restore()
}
function memorial(t,beat){
  let age=t-45,arrival=smooth(age/.64),rise=smooth((age-.99)/.94);
  if(age<.64){
    convoy(t,beat);
    rectFill(0,h*(1-arrival),w,h*arrival,R)
  }else rectFill(0,0,w,h,R);
  let floorY=h*.824;
  if(rise>0){
    g.save();g.translate(w*.5,floorY+u*.71*(1-rise));g.scale(u*.002,u*.002);
    path('M-92 0 L-92 -216 C-92 -340 92 -340 92 -216 L92 0Z',K);
    path('M-80 -21 L-80 -216 C-80 -323 80 -323 80 -216 L80 -21',null,W,1.65);
    rectFill(-112,-24,224,24,K);rectFill(-103,-24,206,2,W);
    let split=smooth((t-47.92)/1.2);
    g.save();g.translate(0,-201);g.scale(.23,.23);
    for(let side of [-1,1]){
      g.save();g.translate(side*22*split,side*11*split);g.rotate(.15*side*split);
      let cut=new Path2D('M0 -150 L0 -86 L-15 -13 L14 0 L-12 47 L0 140 L'+side*170+' 140 L'+side*170+' -150Z');
      g.clip(cut);g.fillStyle=R;g.fill(heartShape);g.restore()
    }
    if(!split){g.fillStyle=R;g.fill(heartShape)}
    g.restore();
    g.save();g.globalAlpha=smooth((age-1.6)/.28);
    type('LOVE',-55,-140,110,48,W);rectFill(-32,-76,64,1.6,W);g.restore();g.restore()
  }
  if(age>.38){
    rectFill(0,floorY,w,h-floorY,K);
    trace(.824,.047,K,6);trace(.888,.073,W,2.4)
  }
  let bloom=smooth((age-.16)/.5),fall=smooth((age-.94)/1.17);
  if(bloom)flower(w*.5-u*.232*fall,h*.309*(1-fall)+(floorY-u*.079)*fall,
    u*(.227-.112*fall)*(1+beat*.023),-.18-fall*.94,bloom,W)
  if(age>4.45){
    let q=smooth((age-4.45)/1.52);
    rectFill(0,h*(1-q),w,h*q,K);trace(1-q,.062*(1-q),W,2)
  }
}
function rings(t,beat){
  rectFill(0,0,w,h,K);
  for(let j=0;j<6;j++){
    let p=(j/6+t*.125)%1;
    g.globalAlpha=Math.sin(p*Math.PI);
    orbit(w/2,h/2,u*(.055+.63*p),u*(.045+.085*p),j%3?R:W,u*.006*(1+beat*.35),t+j)
  }g.globalAlpha=1
}
// Vocal envelope from the isolated voice, sampled at 50 Hz.
// [start, end, number of impressions, normalized intensity samples]
const hums=[
[135.55,136.82,2,[50,54,59,61,57,53,55,66,79,86,86,85,84,83,81,82,87,92,96,99,100,100,100,100,99,95,91,92,95,97,95,87,81,81,80,77,76,80,84,90,96,100,100,100,95,88,83,83,82,80,79,78,77,73,68,63,64,62,55,53,58,70,79,84,85]],
[136.82,137.74,4,[100,100,97,93,95,100,100,100,97,94,90,87,85,89,98,100,99,89,83,83,83,79,73,65,55,48,48,53,61,66,70,72,76,81,83,82,83,86,89,89,83,74,66,64,67,69,67,63]],
[137.74,139.11,3,[78,84,99,100,100,100,100,100,96,85,72,67,74,82,89,93,94,93,96,99,97,86,71,66,80,96,100,100,100,96,93,88,82,77,78,83,89,94,96,97,92,87,91,96,97,91,84,82,85,90,92,95,96,94,95,95,94,89,75,53,35,28,35,49,65,70,66,55,48,45]],
[139.35,140.48,1,[45,39,32,31,40,62,85,97,98,91,81,78,83,87,88,83,69,51,39,49,74,100,100,100,100,90,77,67,70,78,87,89,90,92,99,100,100,89,76,70,67,61,50,40,38,42,47,49,46,42,45,53,59,60,53,47,41,37]],
[141.67,143.65,4,[54,55,60,63,63,65,74,79,73,57,49,55,77,98,100,100,89,79,80,89,95,91,87,87,90,88,82,75,74,74,82,94,100,98,88,81,81,84,80,71,67,67,67,64,60,53,47,46,53,62,69,73,79,85,93,100,100,96,88,82,78,76,76,81,87,93,100,100,100,100,100,100,91,78,68,66,69,71,68,63,56,49,40,36,40,46,50,53,52,47,42,45,53,60,64,67,65,58,44,26,10]],
[144.08,145.08,2,[0,1,46,82,100,98,86,71,58,49,48,51,61,68,67,61,59,59,62,63,66,73,82,97,100,100,100,92,75,65,67,70,72,74,72,65,60,57,56,56,59,69,80,90,100,100,100,92,84,72,62,50]],
[145.14,146.4,3,[3,3,14,32,49,68,93,100,100,100,100,97,80,67,70,82,91,94,96,97,95,90,87,91,100,100,100,99,84,73,72,73,71,65,61,60,58,54,50,43,36,34,39,48,61,75,87,92,86,67,47,38,44,63,78,77,60,41,31,30,36,40,37,23,3]],
[147.56,148.26,1,[0,34,76,99,100,100,100,100,96,93,86,80,75,70,65,60,49,37,27,25,35,38,36,36,40,45,43,34,24,7,1,1,7,17,22,18]],
[150.15,151.02,2,[4,48,81,91,72,42,12,8,23,44,53,59,63,64,68,77,75,66,49,30,7,0,0,1,1,2,18,57,88,100,100,100,99,100,100,95,81,65,45,25,15,12,9,7,6]],
[151.42,152.18,1,[38,28,27,39,57,74,82,86,89,89,86,77,78,92,100,100,100,89,79,71,78,92,97,97,100,100,99,89,75,54,38,26,20,28,39,32,10,1,6,20]],
[153.17,154.16,3,[58,73,87,99,100,100,100,85,69,61,63,72,83,88,81,63,39,19,25,42,56,63,65,64,67,72,81,90,96,100,100,100,98,90,76,58,43,44,68,97,100,81,62,59,69,77,70,64,70,83,93]],
[154.16,155.33,4,[87,85,79,77,84,100,100,100,96,90,85,76,66,64,71,79,84,89,94,100,100,99,81,61,48,40,30,17,18,36,54,65,67,64,62,62,61,60,60,67,83,100,100,100,74,48,30,25,23,28,40,59,77,87,85,76,60,40,18,8]],
[156.06,157.78,2,[62,67,66,64,67,74,85,91,97,100,93,81,75,77,81,81,75,67,62,61,64,66,64,58,47,44,47,51,52,58,71,84,92,91,80,73,81,95,100,100,100,100,100,100,100,99,100,100,100,92,77,69,70,67,59,55,68,85,98,97,91,85,72,55,42,32,16,8,14,35,47,46,34,22,15,15,20,37,50,57,58,70,78,76,64,53,47,36]],
[178.02,179.22,2,[44,43,41,37,33,33,38,45,51,60,70,78,82,84,87,95,100,100,100,91,75,62,54,55,55,51,46,45,51,57,55,47,42,44,53,71,92,100,100,100,94,96,94,84,75,69,67,71,80,93,100,100,97,93,86,78,73,66,56,48,45]],
[183.7,185.1,3,[40,60,78,93,100,100,100,100,100,100,100,96,78,65,69,77,78,70,58,49,54,69,80,83,79,74,72,69,64,65,76,91,98,100,99,96,96,98,97,91,82,77,82,87,85,74,64,64,69,73,75,79,89,99,100,96,89,82,69,51,35,25,25,39,59,71,72,68,62,56,46,31]],
[186.51,187.66,1,[96,79,64,59,59,57,55,59,69,84,96,100,100,97,96,94,93,90,87,86,91,94,92,88,86,86,86,86,86,89,95,100,100,100,100,100,100,100,100,99,96,93,94,96,92,82,77,83,91,94,90,82,79,81,82,78,71,65,60]],
[189.68,190.94,4,[53,63,76,90,95,95,93,92,89,91,93,94,91,85,77,71,74,87,100,100,100,100,94,82,82,86,87,89,93,99,100,100,100,97,92,87,84,84,83,78,73,71,73,72,74,77,84,88,85,72,55,47,47,50,55,59,61,60,53,45,45,51,61,71,77]],
[195.56,197.38,2,[56,73,81,85,91,99,100,100,97,89,80,79,89,97,98,94,91,87,85,87,91,95,99,100,100,100,100,100,98,93,96,98,98,96,91,85,85,89,94,100,100,100,98,87,73,60,53,46,45,51,61,67,72,82,92,99,93,82,80,88,95,94,91,89,85,81,76,75,79,85,89,84,78,81,92,95,88,73,60,49,41,36,34,37,40,44,51,63,73,76,77,75,74]],
[202.35,203.25,1,[97,92,80,72,67,60,44,35,38,43,47,53,63,78,96,100,100,100,100,100,85,79,85,90,89,88,92,92,89,93,100,98,84,72,62,70,82,91,90,85,77,71,69,68,59,44,36]],
[207.71,209.68,3,[77,82,81,74,68,71,72,64,50,44,65,96,100,100,97,84,73,66,66,72,76,69,58,52,63,74,76,77,82,89,93,90,88,95,97,95,94,96,90,77,62,60,64,69,72,72,74,78,86,92,94,92,90,85,84,85,87,92,95,96,96,100,99,90,73,58,54,59,69,77,83,87,88,82,77,77,78,67,42,20,22,54,91,100,100,100,100,100,100,100,100,92,75,56,46,49,54,50,38,29]]
];
const humPositions=[
  [.155,.205,-.13],[.762,.745,.095],[.464,.382,.04],[.845,.175,-.06],
  [.218,.79,.095],[.635,.19,-.12],[.115,.527,-.07],[.83,.497,.13],
  [.481,.844,-.075],[.35,.155,.095],[.59,.622,-.1],[.304,.55,.055]
];
function hum(t){
  let j=hums.findIndex(([a,b])=>t>=a&&t<b);if(j<0)return;
  let [start,end,count,env]=hums[j],frame=(t-start)*50;
  let k=Math.floor(frame),fraction=frame-k;
  let voice=((1-fraction)*env[k]+fraction*(env[k+1]??0))*.01;
  let edge=smooth((t-start)/.065)*smooth((end-t)/.11);
  if(!voice||!edge)return;
  const dark=t>137.2&&t<148||t>151.1&&t<155.6||t>=178;
  for(let i=0;i<count;i++){
    let [x,y,angle]=humPositions[(j*5+i)%humPositions.length];
    let emphasis=smooth((voice-.12*i)/.42)*edge;
    if(emphasis<.015)continue;
    let a=Math.min(w*.20,h*.366)*(1-.105*i)*(.86+.18*voice);
    let b=a*.48;
    let bg=dark?((j+i)%2?R:W):K,ink=bg===W?K:W;
    g.save();g.translate(w*x,h*y);g.rotate(angle);
    g.globalAlpha=emphasis*(1-.09*i);
    brush(-a*.55,0,a*1.14,b*1.4,0,bg,69+j*7+i);
    type('MHM',-a*.455,-b*.5,a*.91,b,ink);
    g.restore()
  }
}
function secondHalf(t,beat){
  if(t<75)return paintedDoor(t,69,73.04,beat);
  if(t>=78.11&&t<81)return faceFacts(t);
  if(t<78.11){
    rectFill(0,0,w,h,K);
    for(let i=0;i<6;i++){
      let p=smooth((t-75-i*.17)/2.05);
      g.globalAlpha=(1-p)*(.92-i*.105);
      type(i%2?'AWAY':'FADE',w*(.07+p*(i%2?1:-1)),h*(.05+i*.15),w*.86,h*.14,i%2?R:W)
    }g.globalAlpha=1;

    trace(.5,.44,R,7);return
  }
  if(t<87.1)return planet(t,beat);
  if(t<91.52){
    rectFill(0,0,w,h,K);disc(w*.5,h*.32,u*.087,R);
    water(t,.48-.18*smooth((t-88.5)/4.5),W,.133);return
  }
  if(t>=105.26&&t<108.65)return laugh(t,beat);
  if(t<111.48)return eye(t,beat);
  if(t<117.45)return paintedDoor(t,111.48,115.58,beat,true);
  if(t<123.46){
    rectFill(0,0,w,h,R);backdrop('COLORS',W,.82,t);
    flood((t-119.55)/2.55,beat,true);trace(.52,.44,t<121?K:W,6);return
  }
  if(t<129)return dresses(t,beat);
  if(t<134){
    let p=smooth((t-130.14)/2.1);
    rectFill(0,0,w,h,R);backdrop(t<131.5?'TURN':t<132.93?'HEAD':'DARKNESS',K,.38,t);
    trace(.53,.235,W,4);portrait(w*.5,h*.5,Math.min(h*.89,w*1.06),1.53-3.06*p,smooth((t-132.6)/1.1),K);return
  }
  if(t<140){rectFill(0,0,w,h,R);flood((t-134)/3.85,beat);trace(.51,.43,W,6);return}
  if(t<148)return rings(t,beat);
  if(t<155.6){
    rectFill(0,0,w,h,R);backdrop('BLACK',K,.68,t,3);
    flood((t-149.2)/3.54,beat,true);trace(.5,.53,W,7);return
  }
  if(t<161.72){
    rectFill(0,0,w,h,W);backdrop(t<160.5?'PAINT IT,':'BLACK',R,.93,t);
    flood((t-158.75)/2.32,beat);trace(.52,.34,R,6);return
  }
  if(t<164.91)return night(t,beat);
  if(t<170.1)return eclipse(t,beat);
  if(t<176.5){
    rectFill(0,0,w,h,R);
    for(let i=0;i<3;i++)if(t>=[170.72,171.85,172.6][i])type('PAINTED',w*.035,h*(.04+i*.324),w*.93,h*.286,i%2?K:W);
    flood((t-172.9)/1.51,beat,true);trace(.48,.4,W,4);
    if(t>173.6)type(t<175.48?'BLACK':'YEAH',w*.15,h*.32,w*.7,h*.36,R,beat*w*.02);return
  }
  if(t<191)return roundTunnel(t,beat,176.5,191);
  if(t>=198)return roundTunnel(t,beat,198,210.5);
  if(t<198){
    rectFill(0,0,w,h,W);backdrop('BLACK',R,.86,t);
    flood((t-192)/3.4,beat);trace(.5,.52,t<193?K:W,6);return
  }
  rectFill(0,0,w,h,R);flood((t-210.5)/4.35,beat,true);trace(.5,.42*(216-t)/5.5,W,5)
}

// Übergänge folgen der Songzeit. Dadurch stimmen sie auch nach einem Sprung.
function scene(t){
  const joins=[[14.95,.38,0],[20.66,.35,1],[26.5,.4,0],[32,.38,2],[40,.44,1],
    [51,.34,1],[56.64,.42,0],[69,.48,2],[75,.4,0],[78.11,.38,1],[81,.46,2],
    [87.1,.45,0],[111.48,.5,2],[117.45,.35,1],[123.46,.44,0],[129,.46,2],
    [134,.34,1],[140,.4,2],[148,.48,1],[155.6,.36,0],[161.72,.38,2],
    [164.91,.37,0],[170.1,.32,1],[176.5,.38,2],[191,.43,0],[198,.41,2]];
  let join=joins.find(([at,len])=>t>=at-len*.6&&t<at+len*.4);
  if(!join)return renderScene(t);
  let [at,len,mode]=join,p=smooth((t-at)/len+.6);
  renderScene(Math.min(t,at-.001));
  g.save();g.beginPath();
  if(mode===2){
    g.arc(w*.5,h*.5,Math.hypot(w,h)*.51*p,0,Math.PI*2)
  }else if(mode===1){
    let x=(1.34*p-.17)*w;
    g.moveTo(0,0);g.lineTo(x+.13*w,0);g.lineTo(x-.13*w,h);g.lineTo(0,h);g.closePath()
  }else{
    g.moveTo(0,h);
    for(let i=0;i<=320;i++)g.lineTo(w*i/320,h*(1.15-p*1.3)+u*.12*(waveData[i*4]-128)/128);
    g.lineTo(w,h);g.closePath()
  }
  g.clip();renderScene(Math.max(t,at+.001));g.restore()
}
function renderScene(t){
  if(t<8.33)return bookends(t);
  if(t>=215.5){
    rectFill(0,0,w,h,K);
    let open=.82*(1-smooth((t-215.5)/6.58));
    door(w/2-u*.15,h/2-u*.33,u*.30,u*.66,open);
    g.save();g.globalAlpha=smooth((t-222.12)/1.94);rectFill(0,0,w,h,K);g.restore();return
  }
  let last=hits.findIndex(hit=>hit[0]>t*100);if(last<0)last=hits.length;
  let beat=0;
  if(last){let [at,p]=hits[last-1];beat=p*Math.exp(-10*(t-at/100))}
  if(t<14.95)return opening(t,beat);
  if(t>=69){secondHalf(t,beat);hum(t);return}
  if(t>=32&&t<40)return heads(t,beat);
  if(t>=51&&t<56.64)return lookAway(t);
  if(t>=40&&t<45)return convoy(t,beat);
  if(t>=45&&t<51)return memorial(t,beat);
  if(t>=62.98)return heartbeat(t);
  if(t<20.66)return paintedDoor(t,14.95,18.86,beat);
  if(t<26.5){
    rectFill(0,0,w,h,R);backdrop('COLORS',W,.76,t,2);
    flood((t-22.58)/2.86,beat);trace(.5,.37,W,5);return
  }
  if(t<32)return dresses(t+96.6,beat);
  cradle(t,beat)
}
function draw(){
  if(!ready)return;
  w=width;h=height;u=Math.min(w,h);
  if(!started)poster();else{
    listen();let t=song.currentTime;scene(t);slider.value=t;
    document.querySelector('#time').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
    if(song.ended)rectFill(0,0,w,h,'#000')
  }
  if(song.currentTime<224)rectFill(0,0,w,h,grain);else rectFill(0,0,w,h,'#000');
  if(song.paused)noLoop()
}

// Optionaler Einstieg in eine Szene aus der Portfolioseite.
const einstieg=Number(location.hash.slice(1));
if(einstieg>0&&einstieg<224)song.currentTime=einstieg;
