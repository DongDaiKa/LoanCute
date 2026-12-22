(()=>{
const $=id=>document.getElementById(id),root=document.documentElement,watch=matchMedia('(prefers-reduced-motion: reduce)')
const read=(k,d)=>JSON.parse(localStorage.getItem('lc.fx.'+k)||'null')??d,save=(k,v)=>localStorage.setItem('lc.fx.'+k,JSON.stringify(v))
const pics=['pets.webp','winter.webp','garden.webp','rain.webp'],names=['Góc đọc sách','Làng tuyết','Vườn anh đào','Chiều mưa'],modes=['glow','snow','petal','rain']
let pic=read('pic',0),mode=read('mode','auto'),density=read('density',75),cycle=read('cycle',true),clickFX=read('click',true),queue=[],last=0,W=0,H=0,dpr=1,parts=[],bursts=[],raf=0
const cvs=$('sky'),ctx=cvs.getContext('2d'),fx=$('fxPanel'),btn=$('fxOpen')
function active(){return mode==='auto'?modes[pic]:mode}
function paused(){return document.hidden||document.body.classList.contains('quiet')||watch.matches||!cfg.effects}
function create(initial=false){
let z=Math.random(),k=active(),rain=k==='rain',x=Math.random()*(W+150)
return {x,y:initial?Math.random()*H:-Math.random()*48-22,z,r:rain?9+12*z:3+z*7,vy:rain?430+610*z: k==='glow'?7+18*z:28+64*z,vx:rain?-130-90*z:6+18*z,a:Math.random()*6.28,sw:Math.random()*3+1,tint:Math.random()}}
function seed(){
let target=Math.round(Math.min(W<650?108:270,Math.max(68,W*H/7200))*density/75*(active()==='rain'?1.7:1))
parts=Array.from({length:target},()=>create(true))
}
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio,1.6);cvs.width=W*dpr;cvs.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);seed()}
function flake(r){
ctx.strokeStyle='#a2c8ec';ctx.lineWidth=2.7;ctx.beginPath()
for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.moveTo(0,0);ctx.lineTo(0,r);ctx.moveTo(-r*.28,r*.54);ctx.lineTo(0,r*.76);ctx.lineTo(r*.28,r*.54)}
ctx.stroke();ctx.strokeStyle='white';ctx.lineWidth=1.45;ctx.stroke()
}
function petal(r,a,t){
ctx.scale(.55+.43*Math.cos(a),1);ctx.fillStyle=t>.55?'#ff9ebd':'#ffcadb';ctx.strokeStyle='#e86598';ctx.lineWidth=.75
ctx.beginPath();ctx.moveTo(0,r);ctx.bezierCurveTo(-r*1.5,0,-r,-r*1.55,0,-r*.74);ctx.bezierCurveTo(r,-r*1.55,r*1.4,0,0,r);ctx.fill();ctx.stroke()
ctx.strokeStyle='#fff2f6';ctx.beginPath();ctx.moveTo(0,r*.8);ctx.lineTo(-r*.1,-r*.45);ctx.stroke()
}
function sparkle(r,t){
ctx.fillStyle=t>.5?'#fff9c5':'#ffe6ac';ctx.strokeStyle=t>.5?'#f9a443':'#ed8bb2';ctx.lineWidth=1.05
ctx.beginPath();ctx.moveTo(0,-r*1.28);for(let i=0;i<4;i++){ctx.quadraticCurveTo(r*.1,-r*.14,r*1.28,0);ctx.rotate(Math.PI/2)}ctx.closePath();ctx.fill();ctx.stroke()
}
function animate(ms){
raf=0;if(paused())return
let dt=Math.min(.05,(ms-last)/1000)
if(dt<.022){raf=requestAnimationFrame(animate);return}
last=ms;ctx.clearRect(0,0,W,H)
let k=active(),rain=k==='rain',inTest=view==='test',center=W*.5
if(k!=='none')for(let j=0;j<parts.length;j++){
let p=parts[j];p.a+=dt*p.sw*.67;p.y+=p.vy*dt;p.x+=(p.vx+(rain?0:Math.sin(p.a)*35))*dt
if(p.y>H+30||p.x< -32||p.x>W+180){parts[j]=create();continue}
let middle=Math.abs(p.x-center)<Math.min(456,center-14)
ctx.save();ctx.translate(p.x,p.y)
ctx.globalAlpha=(.52+.44*p.z)*(middle?(inTest?.17:.46):1)
if(rain){
ctx.strokeStyle=document.body.classList.contains('light')?'#acdefa':'#679bce';ctx.lineWidth=.8+p.z*1.3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(p.r*.23,-p.r);ctx.stroke()
}else{
ctx.rotate(p.a)
if(k==='snow'){if(p.z>.52)flake(p.r);else{ctx.beginPath();ctx.arc(0,0,p.r*.62,0,Math.PI*2);ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle='#b6d8ff';ctx.stroke()}}
else if(k==='petal')petal(p.r*1.25,p.a,p.tint)
else{ctx.globalAlpha*=.5+.46*Math.sin(p.a*2);sparkle(p.r,p.tint)}
}
ctx.restore()
}
bursts=bursts.filter(p=>p.life>0)
for(let p of bursts){p.life-=dt;p.y+=p.vy*dt;p.x+=p.vx*dt;p.vy+=210*dt;ctx.save();ctx.translate(p.x,p.y);ctx.globalAlpha=Math.max(0,p.life*1.45);ctx.rotate(p.life*3);sparkle(p.life*11,p.tint);ctx.restore()}
if(k!=='none'||bursts.length)raf=requestAnimationFrame(animate)
}
function restart(){cancelAnimationFrame(raf);ctx.clearRect(0,0,W,H);last=0;raf=0;if(!paused())raf=requestAnimationFrame(animate)}
function show(i){
pic=i;save('pic',pic);root.style.setProperty('--photo','url("'+pics[pic]+'")')
$('picName').textContent=names[pic];$('pickBg').value=String(i);btn.textContent=({snow:'❄',rain:'☂',glow:'✦',petal:'✿',none:'○'})[active()]+' Cảnh'
if(mode==='auto')seed()
if(!raf)restart()
}
function next(){
if(!queue.length){queue=mix([0,1,2,3]);if(queue.at(-1)===pic)queue.unshift(queue.pop())}
show(queue.pop())
}
$('pickBg').replaceChildren(...names.map((n,i)=>new Option(n,i)))
$('pickBg').onchange=e=>{queue=[];show(+e.target.value)}
$('nextBg').onclick=next
$('fxMode').value=mode;$('fxMode').onchange=e=>{mode=e.target.value;save('mode',mode);seed();show(pic);restart()}
$('fxCount').value=density;$('fxCount').oninput=e=>{density=+e.target.value;save('density',density);seed()}
$('cycleBg').checked=cycle;$('cycleBg').onchange=e=>{cycle=e.target.checked;save('cycle',cycle)}
$('burst').checked=clickFX;$('burst').onchange=e=>{clickFX=e.target.checked;save('click',clickFX)}
btn.onclick=()=>{fx.hidden=!fx.hidden;btn.setAttribute('aria-expanded',String(!fx.hidden))}
$('closeFx').onclick=()=>{fx.hidden=true;btn.setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{
if(e.target.closest('#fxPanel,#fxOpen,#depth')||(!e.isTrusted&&e.detail===0))return
if(!fx.hidden)$('closeFx').click()
if(cycle&&e.detail>0)next()
if(clickFX&&!paused()&&e.detail>0){
for(let i=0;i<10;i++){let a=Math.random()*6.28,r=50+Math.random()*120;bursts.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*r,vy:Math.sin(a)*r-65,life:.63,tint:Math.random()})}
if(!raf)restart()
}
},true)
function state(){
$('depth').textContent=paused()?'◇ 3D tắt':'◆ 3D'
$('fxStatus').textContent=watch.matches?'Thiết bị đang bật giảm chuyển động.':paused()?'Nhấn 3D để bật chuyển động.':'Hiệu ứng dịu hơn trên nội dung bài thi.'
restart()
}
window.addEventListener('resize',size);document.addEventListener('visibilitychange',state);watch.addEventListener('change',state)
$('depth').addEventListener('click',state)
size();show(pic);state()
for(let src of pics){let im=new Image();im.src=src}
})()
