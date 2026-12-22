(()=>{
const el=id=>document.getElementById(id),read=(k,d)=>JSON.parse(localStorage.getItem('lc3.'+k)||'null')??d,save=(k,v)=>localStorage.setItem('lc3.'+k,JSON.stringify(v))
const rack=el('studio'),valid=x=>/^[A-Za-z0-9_-]{11}$/.test(x)
let tracks=[['jfKfPfyJRdk','Lofi • Góc học bài'],['rUxyKA_-grg','Lofi • Đêm êm dịu'],['4xDzrJKXOOY','Synthwave • Tập trung'],...(cfg.youtube||[]),...read('extra',[])].filter(([id])=>valid(id))
tracks=Array.from(new Map(tracks.map(t=>[t[0],t])).values())
let fav=read('stars',[]),last=read('last',''),player,ready=false,pending,deck=[],deadline=0
function options(){
el('queue').replaceChildren(...tracks.map(([id,label])=>new Option((fav.includes(id)?'♥ ':'')+label,id)))
el('queue').value=last;el('fav').textContent=fav.includes(last)?'♥':'♡'
}
function msg(s){el('radioMsg').textContent=s}
function randomize(){
let a=tracks.map(t=>t[0]).filter(id=>!el('onlyFav').checked||fav.includes(id))
if(!a.length){el('onlyFav').checked=false;return randomize()}
if(!deck.length){deck=mix(a);if(deck.length>1&&deck.at(-1)===last)deck.unshift(deck.pop())}
play(deck.pop())
}
function play(id){
if(!valid(id))return
if(musicId)music()
last=id;save('last',id);rack.hidden=false;options()
el('song').textContent=tracks.find(t=>t[0]===id)[1]
el('watch').href='https://www.youtube.com/watch?v='+id
msg('Nếu nhạc chưa chạy, nhấn ▶ trong video.')
if(ready){player.loadVideoById(id);return}
if(!player){
let frame=document.createElement('iframe');frame.id='loanYT';frame.title='YouTube • Loan Radio';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.referrerPolicy='strict-origin-when-cross-origin'
frame.src='https://www.youtube.com/embed/'+id+'?autoplay=1&playsinline=1&enablejsapi=1&origin='+encodeURIComponent(location.origin)
el('playerSlot').replaceChildren(frame)
if(window.YT?.Player)attach()
else if(!el('ytApi')){let s=document.createElement('script');s.id='ytApi';s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{s.remove();msg('Không tải được YouTube. Kiểm tra mạng hoặc mở link bên dưới.')};document.head.append(s)}
}else pending=id
}
function attach(){if(!el('loanYT')||player)return
player=new YT.Player('loanYT',{events:{onReady:e=>{ready=true;if(pending){e.target.loadVideoById(pending);pending=null}},onStateChange:e=>{if(e.data===0&&!rack.hidden)randomize();if(e.data===1)msg('Đang phát • Tự đổi khi video kết thúc')},onError:()=>msg('Video không phát được. Chọn Đổi bài hoặc mở YouTube ↗.')}})}
window.onYouTubeIframeAPIReady=attach
function stop(){pin(false);if(player?.destroy)player.destroy();player=null;ready=false;pending=null;el('playerSlot').replaceChildren();rack.hidden=true;deadline=0;el('stopTime').value='0'}

function pin(state){
rack.classList.toggle('pinned',state);el('pinYT').textContent=state?'Mở rộng':'Ghim mini'
if(!state&&innerWidth<1100&&!rack.hidden)rack.scrollIntoView({block:'start'})
}
el('pinYT').onclick=()=>pin(!rack.classList.contains('pinned'))
el('sideYT').onclick=()=>rack.classList.toggle('lefty')
el('miniYT').onclick=()=>{
rack.hidden=false;pin(false);el('moreYT').open=true;options()
if(!el('loanYT')){msg('Dán link video và bấm Xem, hoặc chọn một bài trong danh sách.');el('queue').selectedIndex=-1}
el('ytLink').focus()
}
el('radioToggle').onclick=()=>{if(rack.hidden||!el("loanYT")){randomize();pin(true)}else rack.scrollIntoView({block:'nearest'})}
el('closeRadio').onclick=stop;el('nextTrack').onclick=()=>{randomize();pin(true)}
el('fav').onclick=()=>{if(!el('loanYT'))return;fav=fav.includes(last)?fav.filter(x=>x!==last):fav.concat(last);save('stars',fav);deck=[];options()}
el('onlyFav').onchange=()=>{if(!fav.length){el('onlyFav').checked=false;msg('Bấm ♡ để lưu một bài trước.');return}deck=[];randomize()}
el('queue').onchange=e=>{deck=[];play(e.target.value);pin(true)}
el('addTrack').onsubmit=e=>{e.preventDefault();let u=new URL(el('ytLink').value),h=u.hostname.replace(/^(www|music|m)\./,''),p=u.pathname.split('/'),id=h==='youtu.be'?p[1]:h==='youtube.com'?(u.searchParams.get('v')||(['live','embed','shorts'].includes(p[1])?p[2]:'')):''
if(!valid(id))return msg('Hãy dán link của một video YouTube cụ thể.')
if(!tracks.some(t=>t[0]===id)){let item=[id,'Nhạc của Loan · '+id];tracks.push(item);save('extra',[...read('extra',[]),item])}
deck=[];el('ytLink').value='';play(id);pin(true)}
el('stopTime').onchange=e=>deadline=+e.target.value?Date.now()+e.target.value*60000:0
document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()})
el('exit').addEventListener('click',stop)
let focus=read('focus',0)
el('pom').onclick=()=>{focus=focus?0:Date.now()+1500000;save('focus',focus);clock()}
function clock(){if(deadline&&Date.now()>=deadline)stop()
if(focus&&Date.now()>=focus){focus=0;save('focus',0);el('pom').textContent='✓ Nghỉ 5 phút';tone(true);return}
if(focus)el('pom').textContent='◷ '+time(Math.ceil((focus-Date.now())/1000)).slice(3)
else if(!el('pom').textContent.includes('Nghỉ'))el('pom').textContent='◷ 25 phút'}
setInterval(clock,1000);clock()
const motion=()=>document.body.classList.toggle('quiet',read('quiet',false)||!cfg.effects)
motion();el('depth').onclick=()=>{save('quiet',!read('quiet',false));motion()}
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||document.body.classList.contains('quiet'))return
let x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
document.body.style.setProperty('--rx',(-y*7)+'deg');document.body.style.setProperty('--ry',(x*8)+'deg')
document.body.style.setProperty('--dx',x*15+'px');document.body.style.setProperty('--dy',y*10+'px')})
})()
