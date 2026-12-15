const $=id=>document.getElementById(id)
const rail=$('rail'), wall=$('wall'), sheet=$('sheet'), closeBtn=$('close')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
function load(key,fallback){try{return localStorage.getItem('tr-'+key)||fallback}catch{return fallback}}
function save(k,v){try{localStorage.setItem('tr-'+k,v)}catch{}}
const requested=new URLSearchParams(location.search).get('lang')
let lang=['zh','en'].includes(requested)?requested:load('locale','zh')
let theme=load('lighting','day'), sound=false, audio, current, trigger, view, revision=0, moving=false
const tr=(zh,en)=>lang==='zh'?zh:en
const data=()=>tr(chinese,english)
const asset=i=>renders[theme][i]
const code=n=>String(n<6?n+1:n+4).padStart(2,'0')
const screws='<i class="screw"></i>'.repeat(4)
const indicator='<i class="led"></i>'
function cabinetDiagram(){
 let boxes=''
 for(let k=0;k<3;k++){
  let d=k*235
  boxes+='<g transform="translate('+d+' 0)"><path d="M8 157v-118l21-19h142l23 20v117Z M8 39h186M9 141h185M28 158v7h27v-7m94 0v7h25v-7"/><rect x="24" y="52" width="115" height="76" rx="'+[2,15,5][k]+'"/><rect x="151" y="53" width="30" height="38" rx="3"/><path d="M157 61h18v14h-18zM158 82h2m7 0h2m6 0h2M153 117h25m-25 5h25m-25 5h25M83 52v76M74 78v24m18-24v24"/><path class="secondary" d="M0 20h210M0 158h210M8 10v170m186-170v170"/><circle class="signal" cx="166" cy="102" r="4"/></g>'
 }
 return '<svg viewBox="0 0 680 184">'+boxes+'</svg>'
}
function network(){
 let out=''
 for(let i=0;i<5;i++){
  let x=56+i*182
  out+='<path d="M420 58v22H'+x+'v35"/><g transform="translate('+x+' 137)"><rect x="-39" y="-21" width="78" height="45" rx="6"/><path d="M-26 11v-9m12 9v-21m13 21v-14m13 14v-8m13 8v-18" stroke-width="7"/><circle class="signal" cy="-43" r="4"/></g>'
 }
 return '<svg viewBox="0 0 840 182">'+out+'<rect x="351" y="6" width="138" height="52" rx="9"/><path d="M361 22h118m-118 18h118"/><circle class="signal" cx="370" cy="15" r="3"/><circle class="signal" cx="370" cy="31" r="3"/></svg>'
}
function fx(slide=false){
 if(!sound||!audio)return
 const now=audio.currentTime, len=slide?.43:.11,buf=audio.createBuffer(1,Math.round(audio.sampleRate*len),audio.sampleRate)
 let a=buf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()-.5
 const src=audio.createBufferSource(),gain=audio.createGain(),f=audio.createBiquadFilter()
 src.buffer=buf;f.type='bandpass';f.frequency.value=slide?670:1360
 gain.gain.setValueAtTime(.12,now);gain.gain.exponentialRampToValueAtTime(.0001,now+len)
 src.connect(f).connect(gain).connect(audio.destination);src.start()
 const osc=audio.createOscillator(),g=audio.createGain(),t=now+(slide?.36:0)
 osc.frequency.setValueAtTime(190,t);osc.frequency.exponentialRampToValueAtTime(58,t+.10)
 g.gain.setValueAtTime(.075,t);g.gain.exponentialRampToValueAtTime(.0001,t+.12)
 osc.connect(g).connect(audio.destination);osc.start(t);osc.stop(t+.14)
}
function title(el,s){el.title=s;el.setAttribute('aria-label',s)}
function light(){
 document.documentElement.dataset.theme=theme
 $('theme').setAttribute('aria-pressed',theme==='night')
 title($('theme'),theme==='day'?tr('切换到夜间','Switch to night'):tr('切换到白天','Switch to day'))
 document.querySelectorAll('.object img').forEach(im=>{im.src=asset(im.dataset.index)})
}
const plateNames={"belt":[4,"腰带结构与装配","Belt assembly"],"bench":[4,"传感图案与原型","Sensor prototypes"],"maize":[8,"声学装置","Acoustic device"],"field":[8,"田间场景与故事板","Field scenario"],"fibre":[7,"秸秆复合材料实验","Straw composites"],"route":[10,"风险分析与车辆调度","Risk and dispatch"],"clinic":[11,"医疗车与自测套件","Vehicle and self-test kit"],"pasture":[11,"牧区服务场景","Pastoral service"],"map":[12,"服务蓝图","Service blueprint"],"app":[16,"配套应用界面","Companion app"],"kin":[16,"家庭酒店体验","Family hotel experience"],"jaden":[17,"交互手势与结构","Gestures and assembly"],"jbox":[17,"",""],"kbox":[16,"",""],"pbox":[11,"",""]}
const pages={0:['belt','bench'],1:['maize','field','fibre'],12:['route','clinic','pasture','map'],13:['app','kin'],14:['jaden']}
const extras=[
 ['pbox','高原健康系统','Plateau One Health'],
 ['kbox','Kinship 亲子酒店','Kinship'],
 ['jbox','JADEN 太空伴侣','JADEN']
]
const jpg=k=>artwork[k]
function labelFor(k){const [p,z,e]=plateNames[k];return tr(z,e)+'  ·  '+tr('第 '+p+' 页','p. '+p)}
function libraryRow(){
 $('folios').replaceChildren()
 extras.forEach(([name,z,e],j)=>{
  const cell=document.createElement('div');cell.className='cell'
  const title=tr(z,e)
  cell.innerHTML='<button class="shell"><div class="board"><img loading="lazy" alt="" src="'+jpg(name)+'"></div><div class="caption"><b>0'+(7+j)+'</b><span>'+title+'</span></div></button>'
  const b=cell.firstChild
  b.setAttribute('aria-label',tr('打开','Open ')+title)
  b.onclick=()=>readPlate(j+12,0)
  $('folios').append(cell)
 })
}
function addScans(i){
 $('plates').replaceChildren()
 if(!pages[i])return
 pages[i].forEach((k,j)=>{
  const b=document.createElement('button')
  b.innerHTML='<img src="'+jpg(k)+'" alt=""><span>'+labelFor(k)+'</span><b>↗</b>'
  b.onclick=()=>readPlate(i,j);$('plates').append(b)
 })
}
let pageProject,pageIndex
function fitBook(zoomed=false){
 $('spread').classList.toggle('zoomed',zoomed)
 $('zoom').textContent=zoomed?'−':'＋'
 title($('zoom'),zoomed?tr('适应窗口','Fit to window'):tr('放大','Zoom in'))
 $('spread').scrollTo(0,0)
}
function readPlate(i,j){
 const list=pages[i];pageProject=i;pageIndex=(j+list.length)%list.length
 const k=list[pageIndex],im=$('folioImage')
 $('legend').textContent=(i<6?data()[i][0]:extras[i-12][lang==='zh'?1:2])+'   /   '+labelFor(k)+(list.length>1?'   ('+(pageIndex+1)+'/'+list.length+')':'')
 for(let id of ['previous','next'])$(id).hidden=list.length===1
 title($('previous'),tr('上一张','Previous sheet'));title($('next'),tr('下一张','Next sheet'));title($('done'),tr('合上原稿','Close sheets'))
 im.alt=labelFor(k);im.src=jpg(k)
 if(!$('book').open)$('book').showModal()
 fitBook()
}
$('previous').onclick=()=>readPlate(pageProject,pageIndex-1)
$('next').onclick=()=>readPlate(pageProject,pageIndex+1)
$('zoom').onclick=$('folioImage').onclick=()=>fitBook(!$('spread').classList.contains('zoomed'))
$('done').onclick=()=>$('book').close()
$('book').onclick=e=>{if(e.target===$('book'))$('book').close()}
$('book').onkeydown=e=>{if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('previous').click()}
function card(n,i){
 const name=data()[i][0],cell=document.createElement('div')
 cell.className='cell';cell.dataset.i=i
 const bay='<div class="window"><div class="well"><div class="ceiling"></div><div class="light"></div><div class="baseboard"></div><div class="object"><img data-index="'+i+'" draggable="false" alt="" src="'+asset(i)+'"></div><div class="sill"></div></div><div class="pane"><i class="hinge"></i><i class="hinge"></i><i class="grip"></i></div></div>'
 const study=i===7?'<div class="locker">'+screws+'<span class="vent">'+'<i></i>'.repeat(5)+'</span><span class="handle"></span></div>':'<div class="monitor">'+(i===6?cabinetDiagram():network())+'</div>'
 cell.innerHTML='<button class="shell">'+(n<6?bay:study)+'<div class="caption"><b>'+String(n<6?n+1:n+4).padStart(2,'0')+'</b><span>'+name+'</span></div></button>'
 const b=cell.querySelector('button')
 b.setAttribute('aria-label',tr('打开','Open ')+name)
 b.onclick=()=>openRecord(i,b)
 $(n<6?'collection':'studies').append(cell)
}
function update(){
 let zh=lang==='zh',pr=profile[lang]
 document.documentElement.lang=zh?'zh-CN':'en'
 document.title=tr('任恬静 · 设计档案馆','Tianjing Ren · Design Archive')
 $('name').textContent=tr('任恬静','Tianjing Ren')
 $('roman').textContent=tr('TIANJING REN','任恬静')
 $('school').textContent=tr('帝国理工学院','Imperial College London')
 $('role').textContent=pr.title
 $('place').textContent=tr('伦敦','London')
 $('lang').innerHTML='<span class="glyph">'+tr('EN / <b>中</b>','<b>EN</b> / 中')+'</span>'
 title($('lang'),tr('Switch to English','切换至中文'))
 title($('sound'),sound?tr('关闭音效','Mute sounds'):tr('开启音效','Enable sounds'))
 title($('top'),tr('回到展柜顶部','Back to the first shelf'))
 title(closeBtn,tr('关闭并归位','Close and return'))
 $('drawers').setAttribute('aria-label',tr('个人资料','Profile'))
 $('return').querySelector('span').textContent=tr('回到顶部','Back to top')
 wall.setAttribute('aria-label',tr('项目展柜，上下滚动浏览','Project cabinets, scroll vertically'))
 $('drawers').innerHTML='';$('collection').innerHTML='';$('studies').innerHTML=''
 pr.labels.forEach((label,n)=>{
  const b=document.createElement('button');b.className='drawer'
  b.innerHTML='<span class="trayLip"><span></span></span>'+label
  b.onclick=()=>openRecord(9+n,b);$('drawers').append(b)
 })
 order.forEach((i,n)=>card(n,i));libraryRow();light()
}
function tick(){$('top').querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Europe/London',hour12:false})}
tick();setInterval(tick,1000);update()
$('theme').onclick=()=>{
 theme=theme==='day'?'night':'day';save('lighting',theme);fx()
 light()
 if(!reduce.matches)wall.animate([{filter:'brightness(.77)'},{filter:'none'}],{duration:360,easing:'ease-out'})
}
$('lang').onclick=()=>{lang=tr('en','zh');let y=wall.scrollTop;save('locale',lang);update();wall.scrollTop=y;fx()
 if(location.protocol.startsWith('http')){
  const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url)
 }}
$('sound').onclick=()=>{
 try{audio??=new AudioContext();audio.resume();sound=!sound}catch{sound=false}
 $('sound').setAttribute('aria-pressed',sound);title($('sound'),sound?tr('关闭音效','Mute sounds'):tr('开启音效','Enable sounds'));fx()
}
$('top').onclick=$('return').onclick=()=>wall.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})
rail.addEventListener('wheel',e=>{if(!e.ctrlKey&&rail.scrollHeight<=rail.clientHeight){e.preventDefault();wall.scrollTop+=e.deltaY*(e.deltaMode===1?24:1)}},{passive:false})
const links='<a href="https://www.linkedin.com/in/tianjing-ren-9691493b7/" target="_blank" rel="noopener">LinkedIn</a><a href="https://github.com/PileCarrot" target="_blank" rel="noopener">GitHub</a>'
function fill(i){
 const p=profile[lang],record=data()[i],paper=i>5;addScans(i)
 $('sheet').classList.toggle('paper',paper)
 $('actions').innerHTML='';$('notes').innerHTML=''
 if(i<9){
  const [name,area,intro,h1,s1,h2,s2]=record
  $('heading').textContent=name
  $('label').textContent=code(order.indexOf(i))+'  /  '+area
  $('notes').innerHTML='<p id="intro">'+intro+'</p><h3>'+h1+'</h3><p>'+s1+'</p><h3>'+h2+'</h3><p>'+s2+'</p>'
  if(!paper){
   $('notes').innerHTML+='<small>'+tr('展柜模型为项目概念示意。','Concept model created for this archive.')+'</small>'
   $('still').src=asset(i);$('still').alt=name
   $('spin').textContent=tr('查看 3D 模型','Inspect in 3D')
   $('help').textContent=''
  }
 }else{
  $('heading').textContent=i===11?tr('任恬静','Tianjing Ren'):p.labels[i-9]
  $('label').textContent='D-0'+(i-8)+'  /  '+(i===11?p.labels[2]:tr('任恬静','Tianjing Ren'))
  $('notes').innerHTML='<p id="intro">'+(i===9?p.contact:p.intro)+'</p>'
  if(i!==9)$('notes').innerHTML+=p.history.map(([date,org,what])=>'<h3><span>'+date+'</span>'+org+'</h3><p>'+what+'</p>').join('')
  if(i===9)$('actions').innerHTML=links
  if(i===11){
   $('notes').innerHTML+='<h3>'+p.skills+'</h3><p>'+p.tools+'</p><small>'+p.city+' · github.com/PileCarrot · linkedin.com/in/tianjing-ren-9691493b7</small>'
   $('actions').innerHTML='<button>'+p.print+'</button>'+$('actions').innerHTML
   $('actions').firstChild.onclick=()=>window.print()
  }
 }
}
function dispose(){
 revision++
 if(view)view.dispose()
 view=null;$('viewer').replaceChildren();$('still').hidden=false;$('spin').disabled=false
}
async function inspect(){
 const b=$('spin')
 if(view){dispose();b.textContent=tr('查看 3D 模型','Inspect in 3D');$('help').textContent='';return}
 const n=++revision
 b.disabled=true;b.textContent=tr('模型载入中…','Loading model…')
 try{
  const lib=ArchiveViewer
  if(n!==revision)return
  const result=await lib.inspect($('viewer'),current,()=>n===revision)
  if(n!==revision){result?.dispose();return}
  view=result
  $('still').hidden=true
  b.textContent=tr('查看渲染图','Show still render')
  $('help').textContent=tr('拖动旋转 · 滚轮或双指缩放','Drag to rotate · Scroll or pinch to zoom')
  $('viewer').firstChild.setAttribute('aria-label',tr('拖动或使用方向键旋转，滚动缩放','Drag or use arrow keys to rotate. Scroll to zoom.'))
 }catch{if(n===revision)b.textContent=tr('重新加载 3D','Retry 3D view')}
 if(n===revision)b.disabled=false
}
$('spin').onclick=inspect
async function transition(out){
 const source=trigger.querySelector('.object img'),ghost=source?.cloneNode()
 const duration=reduce.matches?0:out?540:390
 const opt={duration,easing:'cubic-bezier(.23,.62,.23,1)',direction:out?'normal':'reverse',fill:'both'}
 sheet.scrollTop=0
 const panel=$('contents')
 if(source){
  const a=source.getBoundingClientRect(),b=$('still').getBoundingClientRect()
  ghost.className='flight';ghost.alt=''
  Object.assign(ghost.style,{width:a.width+'px',height:a.height+'px',top:a.top+'px',left:a.left+'px'})
  sheet.append(ghost)
  const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2
  source.style.visibility='hidden'
  const scale=Math.min(b.width/a.width,b.height/a.height)
  ghost.animate([{opacity:1,transform:'none'},{opacity:1,transform:'translate('+dx*.4+'px,'+(dy*.4-18)+'px) scale(1.14)',offset:.34},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'}],opt)
 }
 sheet.classList.add('transit')
 let start='translateY(8px)'
 if(!source){
  const s=trigger.getBoundingClientRect(),d=sheet.getBoundingClientRect()
  start='translate('+(s.left+s.width/2-d.left-d.width/2)+'px,'+(s.top+s.height/2-d.top-d.height/2)+'px) scale(.23) rotate(-4deg)'
 }
 const show=panel.animate([{opacity:0,transform:start},{opacity:1,transform:'none'}],opt)
 const x=closeBtn.animate([{opacity:0},{opacity:1}],opt)
 await show.finished
 ghost?.remove();show.cancel();x.cancel();sheet.classList.remove('transit')
 if(!out&&source)source.style.visibility=''
}
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
async function openRecord(i,b){
 if(moving||sheet.open)return
 moving=true;rail.inert=wall.inert=true;trigger=b;current=i;fill(i);fx(true)
 const drawer=b.classList.contains('drawer')
 const frame=drawer?b:b.parentElement
 frame.classList.add('active')
 if(!reduce.matches)await pause(i<6?470:drawer||i===7?385:170)
 sheet.showModal();closeBtn.focus({preventScroll:true})
 await transition(true);moving=false
 if(i<6&&sheet.open)inspect()
}
async function dismiss(){
 if(moving||!sheet.open)return
 moving=true;dispose();await transition(false)
 sheet.close();fx(true)
 trigger.classList.remove('active');trigger.parentElement.classList.remove('active')
 rail.inert=wall.inert=false;trigger.focus({preventScroll:true})
 moving=false
}
closeBtn.onclick=dismiss
sheet.oncancel=e=>{e.preventDefault();dismiss()}
sheet.onclick=e=>{if(e.target===sheet){const b=sheet.getBoundingClientRect();if(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom)dismiss()}}

