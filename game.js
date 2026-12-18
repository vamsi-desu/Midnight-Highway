const $=id=>document.getElementById(id),c=$('view'),g=c.getContext('2d'),bg=document.createElement('canvas'),a=bg.getContext('2d')
let lite=false,cache=[],hudTime=0,slow=0,damage=0,shield=0
let W,H,U,Y,mode='home',lane=0,x=0,d=0,v=0,fuel=100,traffic=[],next=0,held=false,t=0,record=0,model=0,ctx,osc,gain,mute=false
try{record=+localStorage.mhBest||0;model=+localStorage.mhCar||0}catch{}
const paints=['#ff2448','#16dfff','#fbd137'],names=['Viper','Glacier','Solar'],unlock=[0,500,1500]
function box(k,x,y,w,h,color){k.fillStyle=color;k.fillRect(x,y,w,h)}
function gradient(k,y,z,...colors){let l=k.createLinearGradient(0,y,0,z);colors.forEach((s,i)=>l.addColorStop(i/(colors.length-1),s));return l}
function resize(){
 dirty=true;W=c.width=bg.width=innerWidth*Math.min(devicePixelRatio,lite?.8:1.25,Math.sqrt((lite?450000:1100000)/(innerWidth*innerHeight)))|0;H=c.height=bg.height=innerHeight*Math.min(devicePixelRatio,lite?.8:1.25,Math.sqrt((lite?450000:1100000)/(innerWidth*innerHeight)))|0;U=Math.min(W*.89,H*1.27);Y=H*.535
 let seed=17,r=()=> (seed=seed*16807%2147483647)/2147483647
 box(a,0,0,W,Y+2,gradient(a,0,Y,'#21164c','#724097','#df619a','#ff966b','#ffe496'))
 for(let j=0;j<100;j++)box(a,r()*W,r()*Y,1+r()*2,1,'#ffeaffaa')
 a.save();a.translate(W/2,Y);let R=Math.min(H*.19,W*.29);a.beginPath();a.arc(0,-R*.46,R,0,7);a.clip()
 let sun=gradient(a,-R*1.46,0,'#fff58b','#ff873b','#ff1c69')
 for(let j=0;j<30;j++)box(a,-R,-R*1.46+j*R/20,2*R,R/20*1.05,sun)
 a.restore()
 for(let layer=0;layer<2;layer++)for(let i=0;i<W;){
 let w=U*(.013+r()*.036),h=U*(.018+r()*.06)+Math.min(1,Math.abs(i-W/2)/U*2)*H*.21*r(),y=Y-h,color=layer?'#100e35':'#53206c'
 box(a,i,y,w,h,color);box(a,i,y,w*.09,h,'#84288a');if(r()<.4){box(a,i+w*.5,y-h*.24,2,h*.25,color);box(a,i+w*.5,y-h*.24,2,3,'#ff5057')}
 for(let b=y+5;b<Y;b+=7)for(let e=i+4;e<i+w-3;e+=6)if(r()<.38)box(a,e,b,3,3,r()<.5?'#fe5cab':'#56bfff')
 i+=w+r()*4}
 box(a,0,Y*.93,W,Y*.072,gradient(a,Y*.93,Y,'#fc9885','#70509b','#261e50'))
 for(let j=0;j<280;j++)box(a,r()*W,Y*(.93+r()*.07),r()*U*.065,1,'#ffdaa878')
 for(let side of [-1,1])for(let j=0;j<4;j++)palm(a,W/2+side*W*(.49-j*.075),Y,H*(.39-j*.087),-side)
}
onresize=resize;resize()
function poly(color,...p){g.beginPath();for(let j=0;j<p.length;j+=2)g.lineTo(p[j],p[j+1]);g.closePath();g.fillStyle=color;g.fill()}
function car(X,y,w,m,police=false,player=false){
 let key=m+(police?(t%1<.5?3:6):0)
 if(!cache[key]){
 let canvas=document.createElement('canvas');canvas.width=510;canvas.height=250
 paint(canvas.getContext('2d'),255,220,480,m,police);cache[key]=canvas}
 if(player&&shield>0&&Math.floor(t*9)%2)g.globalAlpha=.38
 g.drawImage(cache[key],X-w*255/480,y-w*220/480,w*510/480,w*250/480)
 g.globalAlpha=1
 if(player&&held&&fuel>0&&mode==='run')for(let side of [-1,1]){
 let e=X+side*w*.33;poly('#70fffa',e-w*.05,y-w*.05,e+w*.05,y-w*.05,e,y+w*(.08+Math.random()*.17))}
}
function paint(g,X,y,w,m,police){
 function poly(color,...p){g.beginPath();for(let j=0;j<p.length;j+=2)g.lineTo(p[j],p[j+1]);g.closePath();g.fillStyle=color;g.fill()}
 g.save();g.translate(X,y);g.scale(w/200,w/200)
 let color=paints[m],dark='#08071b'
 box(g,-99,-9,198,12,dark)
 g.shadowColor=color;g.shadowBlur=w*.09;box(g,-86,-8,172,4,color);g.shadowBlur=0
 poly(color,-100,-47,-80,-55,-57,-78,57,-78,80,-55,100,-47,96,-14,73,-8,-73,-8,-96,-14)
 poly(gradient(g,-76,-47,'#101233','#522479','#171132'),-73,-52,-54,-75,54,-75,73,-52)
 for(let i=0;i<4;i++)box(g,-55-i*4,-71+i*5,110+i*8,2,dark)
 box(g,-55,-78,110,2,'#ffd2e2');box(g,-94,-48,188,3,'#ffb5ad')
 poly(dark,-97,-43,97,-43,93,-27,55,-23,-55,-23,-93,-27)
 poly('#240e32',-90,-18,90,-18,75,-6,-75,-6)
 for(let s of [-1,1]){
 g.save();g.scale(s,1);box(g,78,-56,20,5,color);box(g,78,-19,17,19,dark)
 g.shadowColor='#ff003c';g.shadowBlur=w*.045
 for(let i=0;i<3;i++){box(g,37+i*18,-40,16,10,'#ff123e');box(g,38+i*18,-39,14,3,'#fff5ce')}
 g.shadowBlur=0;box(g,57,-15,19,7,'#9285ad');box(g,59,-14,15,5,dark)
 g.restore()}
 box(g,-16,-29,32,11,'#ffda65');g.fillStyle=dark;g.font='bold 8px monospace';g.textAlign='center';g.fillText('MH-01',0,-20)
 if(police){box(g,-28,-85,28,7,t%1<.5?'red':'blue');box(g,0,-85,28,7,t%1<.5?'blue':'red')}
 g.restore()
}
function palm(k,X,y,h,flip){
 k.save();k.translate(X,y);k.scale(h*flip,h)
 k.fillStyle='#18112f';k.beginPath();k.moveTo(-.055,0);k.quadraticCurveTo(-.12,-.65,.1,-1);k.lineTo(.13,-1);k.quadraticCurveTo(-.055,-.68,.04,0);k.fill()
 k.translate(.11,-1)
 for(let n=0;n<11;n++){
 let dir=n%2?1:-1,L=.35+.21*Math.sin(n*7)**2,dy=-.36+.145*Math.floor(n/2)
 k.beginPath();k.moveTo(0,0)
 for(let j=0;j<=36;j++){
 let b=j/36;k.lineTo(dir*L*b,b*dy-.12*Math.sin(b*3.14))}
 for(let j=36;j>=0;j--){
 let b=j/36;k.lineTo(dir*L*b,b*dy-(j%3?.014:.095)*Math.sin(b*3.14))}
 k.fill()}
 k.restore()
}
function draw(){
 g.drawImage(bg,0,0);g.save();g.translate(W/2,Y)
 let A=H-Y,B=U*.88
 box(g,-W/2,0,W,A,gradient(g,0,A,'#432054','#130d30','#05051a'))
 function stripe(pos,width,p,q,col){poly(col,B*pos*p,A*p,B*(pos+width)*p,A*p,B*(pos+width)*q,A*q,B*pos*q,A*q)}
 stripe(-1,2,0,1,gradient(g,0,A,'#903569','#31204e','#13122f','#090922'))
 for(let s of [-1,1]){
 stripe(s-.012,.024,0,1,'#ff3499');stripe(s*1.1,.04,0,1,'#5938cf');stripe(s-.004,.008,0,1,'#ffe0ee')
 for(let j=0;j<(lite?9:15);j++){
 let p=1.4/Math.max(.6,1+j-(d/9%1)),q=p/(1+.35*p)
 stripe(s/3-.009,.018,q,p,'#f3d9fc')
 stripe(s-.05,.1,q,p,'#7d56ff88')
 if(p<1.1){
 let xx=s*B*p*1.22,yy=A*p,h=H*p*.47
 box(g,xx,yy-h,U*.011*p,h,'#090925')
 g.shadowColor='#00ecff';g.shadowBlur=0;box(g,xx,yy-h,-s*Math.min(h*.22,U*p*.2),h*.024,'#6dffff');g.shadowBlur=0
 }
 }}
 for(let o of traffic.slice().reverse()){
 let p=.55/(1+o.z/14);car(o.l*B*p*2/3,A*p,U*.33*p,o.m,o.cop)}
 car(x*B*.55*2/3,A*.55,U*(mode==='run'||mode==='pause'||mode==='over'?.182:.37),model,false,true)
 if(!lite&&Math.floor(d/600)%2)for(let j=0;j<95;j++){let xx=j*739%W-W/2,yy=(j*931+t*H*1.6)%H-Y;box(g,xx,yy,1,H*.027,'#aadaff77')}
 g.restore()
 if(mode==='run'){
 let size=Math.min(W*.26,H*.19),L=W*.04,T=H*.13
 g.save();g.translate(L,T);g.scale(size/100,size/100)
 box(g,0,0,100,86,'#131333dd')
 for(let j=0;j<4;j++)box(g,0,(j*24+d*.6)%86,100,2,'#625280')
 for(let j=0;j<3;j++)box(g,24+j*24,0,5,86,'#a29ac6')
 for(let o of traffic)box(g,47+o.l*24,70-o.z*.65,7,6,'#ff736d')
 let px=50+x*24;poly('#43ffdf',px,62,px-7,76,px,73,px+7,76)
 box(g,0,86,100,4,'#531c4b');box(g,0,86,100*(3-damage)/3,4,'#ff537b')
 g.restore()
 if(shield>1.35)box(g,0,0,W,H,'#ff244536')
 }
}
function ui(m){
 dirty=true;mode=m;held=false;$('lives').hidden=m!=='run';$('district').hidden=m!=='home';if(m==='run')hud()
 let run=m==='run',home=m==='home',shop=m==='shop',pause=m==='pause'
 $('veil').hidden=home||run||shop;$('best').value=record+' M'
 $('title').innerHTML='<i>'+ (home?'MIDNIGHT':shop?'YOUR':pause?'GAME':'RUN')+'</i><i>'+(home?'HIGHWAY':shop?'GARAGE':pause?'PAUSED':'OVER')+'</i>'
 $('title').hidden=$('menu').hidden=run;$('pads').hidden=$('pause').hidden=$('stats').hidden=!run
 $('go').textContent=home?'START ENGINE':shop?'BACK TO MENU':pause?'RESUME':'RACE AGAIN'
 $('garage').hidden=shop;$('garage').disabled=pause;$('garage').hidden=shop||pause
 $('info').hidden=home||run
 $('info').innerHTML=shop?names.map((n,i)=>'<button onclick="selectCar('+i+')" '+(record<unlock[i]?'disabled':'')+'>'+(model===i?'✓ ':'')+n+(record<unlock[i]?' · '+unlock[i]+' m':'')+'</button>').join(''):Math.floor(d)+' m  ·  Best '+record+' m'+(pause?'<br><button onclick="resetGame();ui(\'home\')">Quit run</button>':'')
 $('hint').textContent=shop?'Drive farther to unlock cars':matchMedia('(pointer:coarse)').matches?'Swipe or tap to steer · Hold ⚡ to boost':'←  →  Steer     SPACE  Nitro     P  Pause'
}
function selectCar(i){model=i;try{localStorage.mhCar=i}catch{}ui('shop')}
function resetGame(){damage=shield=d=lane=x=v=0;fuel=100;next=85;traffic=[{z:75,l:1,m:1},{z:110,l:-1,m:2}]}
function audioStart(){if(!ctx&&window.AudioContext){ctx=new AudioContext();osc=ctx.createOscillator();gain=ctx.createGain();gain.gain.value=0;osc.type='triangle';osc.connect(gain).connect(ctx.destination);osc.start()}ctx?.resume()}
$('go').onclick=()=>{audioStart();if(mode==='shop')return ui('home');if(mode!=='pause')resetGame();ui('run')}
$('sound').onclick=()=>{audioStart();mute=!mute;$('waves').setAttribute('d',mute?'M16 9L22 15M16 15L22 9':'M16 8Q20 12 16 16M19 5Q26 12 19 19')}
$('garage').onclick=()=>{resetGame();traffic=[];ui('shop')}
$('pause').onclick=()=>ui('pause')
function steer(n){if(mode==='run')lane=Math.max(-1,Math.min(1,lane+n))}
$('left').onpointerdown=()=>steer(-1);$('right').onpointerdown=()=>steer(1)
$('boost').onpointerdown=e=>{e.target.setPointerCapture(e.pointerId);held=true}
$('boost').onlostpointercapture=()=>held=false
onkeydown=e=>{if(e.code==='Space')e.preventDefault();if(e.repeat)return
 if(['ArrowLeft','KeyA'].includes(e.code))steer(-1)
 if(['ArrowRight','KeyD'].includes(e.code))steer(1)
 if(e.code==='Space')held=true
 if(e.code==='KeyP'||e.code==='Escape'){if(mode==='run')ui('pause');else if(mode==='pause')ui('run')}
 if(e.code==='Enter'){e.preventDefault();if(mode!=='run')$('go').click()}}
onkeyup=e=>{if(e.code==='Space')held=false}
onblur=()=>{if(mode==='run')ui('pause')}
document.onvisibilitychange=()=>{if(document.hidden)onblur()}
function step(dt){
 shield=Math.max(0,shield-dt)
 x+=Math.sign(lane-x)*Math.min(Math.abs(lane-x),dt*6)
 let boost=held&&fuel>0;fuel=Math.min(100,Math.max(0,fuel+dt*(boost?-36:held?0:10)))
 v=Math.min(200+model*6,105+d*.045)+(boost?75:0)
 d+=v/3.6*dt
 if(d>=next){
 let l=Math.floor(Math.random()*3)-1
 traffic.push({z:100,l,m:Math.floor(Math.random()*3),cop:d>450&&Math.random()<.4})
 if(d>300)traffic.push({z:100,l:l===1?-1:l+1,m:2})
 next=d+Math.max(54,79-d*.01)}
 for(let o of traffic){
 o.z-=(v-42)*dt/3.6
 if(!shield&&Math.abs(o.z)<Math.min(3,3.6*U/H)&&Math.abs(o.l-x)<.54){
 damage++;shield=1.55;o.z=-6;if(damage<3)continue
 record=Math.max(record,Math.floor(d));try{localStorage.mhBest=record}catch{}ui('over');return}}
 traffic=traffic.filter(o=>o.z> -4)
}
function hud(){
 $('stats').textContent=Math.floor(v)+' km/h · '+Math.floor(d)+' m'
 $('lives').textContent='♥ '.repeat(3-damage)
 $('boost').textContent='⚡ '+Math.ceil(fuel)+'%'
}
var dirty=true,last=0
function loop(now){let dt=Math.min(.12,(now-last)/1000);last=now;t+=dt
 for(let remaining=dt;remaining>0&&mode==="run";remaining-=.016)step(Math.min(.016,remaining))
 if(mode==='run'){
 if(now-hudTime>100){hud();hudTime=now}
 slow=dt>.04?slow+1:Math.max(0,slow-1)
 if(!lite&&slow>24){quality(true)}
 }
 if(ctx){gain.gain.value=mode==='run'&&!mute?.065:0;osc.frequency.value=45+v*.6}
 if(mode==="run"||dirty){draw();dirty=false}requestAnimationFrame(loop)}
function quality(low){lite=low;slow=0;$('quality').textContent=lite?'ECO':'HD';resize()}
$('quality').onclick=()=>quality(!lite)
let swipe=null
c.onpointerdown=e=>{swipe=e.clientX;c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(swipe!=null&&Math.abs(e.clientX-swipe)>32){steer(Math.sign(e.clientX-swipe));swipe=e.clientX}}
c.onlostpointercapture=()=>swipe=null
ui('home');requestAnimationFrame(loop)