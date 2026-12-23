for(let i=0;i<60;i++){const f=document.createElement('i'),s=2+Math.random()*5;f.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;opacity:${.4+Math.random()*.6};animation-duration:${6+Math.random()*8}s;animation-delay:-${Math.random()*14}s`;document.getElementById('snow').appendChild(f)}
['💗','🧸','🍬','⭐','🎀','💕','🦌','🍭','❤️','⛄'].forEach((c,i)=>{const b=document.createElement('b');b.textContent=c;b.style.cssText=`left:${i*10+2}%;animation-duration:${9+Math.random()*7}s;animation-delay:-${Math.random()*14}s`;document.getElementById('snow').appendChild(b)});
document.querySelectorAll('.row button').forEach(b=>b.onclick=()=>{document.getElementById('gift').textContent=b.dataset.m});
document.getElementById('yes').onclick=e=>{e.target.textContent='Yehey! I love you more 🥰'};
document.getElementById('env').onclick=e=>{e.currentTarget.style.display='none';document.getElementById('letter').style.display='block'};
(()=>{const P=Math.PI,N=14,M=420,pts=[];
for(let j=0;j<=M;j++){const th=-2*P+17*P*j/M,phi=P/2*Math.exp(-th/(8*P)),m=((3.6*th)%(2*P)+2*P)%(2*P),X=1-.5*Math.pow(1.25*Math.pow(1-m/P,2)-.25,2),row=[];
for(let i=0;i<=N;i++){const x=i/N,y=1.95653*x*x*Math.pow(1.27689*x-1,2)*Math.sin(phi),r=X*(x*Math.sin(phi)+y*Math.cos(phi));row.push([r*Math.sin(th),X*(x*Math.cos(phi)-y*Math.sin(phi)),r*Math.cos(th),x])}pts.push(row)}
const c=document.getElementById('rose'),g=c.getContext('2d'),o=document.createElement('canvas'),q=o.getContext('2d');o.width=o.height=360;
let a=0,drag=null;
function render(){const s=Math.sin(a),co=Math.cos(a),T=.95,st=Math.sin(T),ct=Math.cos(T),faces=[];
const V=pts.map(row=>row.map(v=>{const x=v[0]*co+v[2]*s,z=v[2]*co-v[0]*s;return[180+x*165,215-(v[1]*ct-z*st*.8)*165,z*ct+v[1]*st,v[3]]}));
for(let j=0;j<M;j++)for(let i=0;i<N;i++){const f=[V[j][i],V[j+1][i],V[j+1][i+1],V[j][i+1]];faces.push([f[0][2]+f[2][2],f])}
faces.sort((u,v)=>u[0]-v[0]);q.clearRect(0,0,360,360);
for(const[d,f]of faces){const l=Math.max(16,Math.min(80,22+f[2][3]*40+d*9));q.fillStyle=q.strokeStyle=`hsl(${222-f[2][3]*12},78%,${l}%)`;q.beginPath();f.forEach((v,k)=>k?q.lineTo(v[0],v[1]):q.moveTo(v[0],v[1]));q.closePath();q.fill();q.stroke()}}
function paint(){render();g.clearRect(0,0,600,640);
const poly=(col,d)=>{g.fillStyle=col;g.fill(new Path2D(d))};
poly('#b9d0fb','M60 250L300 625L540 250Q420 330 300 290Q180 330 60 250Z');
g.strokeStyle='#3d7a4a';g.lineWidth=9;for(const x of[160,300,440]){g.beginPath();g.moveTo(x,230);g.lineTo(300,450);g.stroke()}
poly('#4c8c58','M130 300Q40 270 30 190Q120 200 165 290ZM470 300Q560 270 570 190Q480 200 435 290Z');
g.drawImage(o,20,85,260,260);g.drawImage(o,320,85,260,260);g.drawImage(o,140,10,320,320);
poly('#e4eeff','M100 320Q200 380 320 350L300 625Z');poly('#d3e2ff','M500 320Q400 380 270 350L300 625Z');
poly('#2f5fc4','M300 470L225 432V508ZM300 470L375 432V508ZM290 475L255 570L285 560L300 585ZM310 475L345 570L315 560L300 585Z');
g.beginPath();g.arc(300,470,16,0,7);g.fill()}
let last=0;(function loop(t){if(c.offsetParent&&t-last>50){last=t;if(drag===null&&!matchMedia('(prefers-reduced-motion:reduce)').matches)a+=.04;paint()}requestAnimationFrame(loop)})(0);
c.onpointerdown=e=>drag=e.clientX;c.onpointermove=e=>{if(drag!==null){a+=(e.clientX-drag)*.02;drag=e.clientX}};c.onpointerup=c.onpointerleave=c.onpointercancel=()=>drag=null})();
let ac,vol,off=false,n=0;const mute=document.getElementById('mute');
const mel=[76,79,84,83,79,76,77,81,84,83,81,79,76,79,84,86,84,81,83,79,77,76,74,72],bass=[48,53,45,43];
function note(m,v,d){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.value=440*Math.pow(2,(m-69)/12);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(vol);o.start(t);o.stop(t+d)}
function setOff(x){off=x;if(vol)vol.gain.value=x?0:1;mute.textContent=x?'🔇':'🔊'}
document.getElementById('env').addEventListener('click',()=>{try{ac=new(window.AudioContext||window.webkitAudioContext)();ac.resume();vol=ac.createGain();vol.connect(ac.destination);mute.style.display='block';
const step=()=>{if(n%6==0)note(bass[(n/6)%4],.2,2.8);note(mel[n%24],.18,1.6);n++};step();setInterval(step,500)}catch(e){}});
mute.onclick=()=>{ac.resume();setOff(!off)};