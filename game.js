import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// Kielce, September 1996 — a tiny, walkable city life.
const places = [
  {id:'home',name:'Your flat',kind:'HOME',icon:'⌂',x:-26,z:12,color:'#c78e63',floors:3,desc:'Your little flat above a corner courtyard. The kettle is waiting.',actions:[['☕','Make tea','A quiet moment before the day.','home'],['🛏','Take a nap','Get some energy back.','rest'],['📻','Listen to the radio','A little music from the kitchen.','fun']]},
  {id:'grocer',name:'Społem grocery',kind:'SHOP',icon:'▣',x:-10,z:13,color:'#dbbd76',floors:1,desc:'A familiar neighbourhood shop. The shelves are full of Polish staples.',actions:[['🥖','Buy fresh bread','A loaf of warm, crusty bread.','bread'],['🥛','Milk & groceries','A few basics for the week.','groceries'],['💼','Ask about a shift','The manager needs an extra pair of hands.','work']]},
  {id:'school',name:'Primary school No. 8',kind:'SCHOOL',icon:'▤',x:12,z:14,color:'#d99f83',floors:2,desc:'The school corridors smell of chalk and floor polish.',actions:[['📚','Study in the library','Make a little progress.','study'],['🧹','Help the caretaker','Earn a few złoty after class.','work']]},
  {id:'clinic',name:'City hospital',kind:'HEALTH',icon:'✚',x:27,z:13,color:'#e0d9c8',floors:3,desc:'The busy city hospital. A nurse greets you at the entrance.',actions:[['🩺','Health check','Take care of yourself.','health'],['🧤','Help at reception','Lend a hand for a small wage.','work']]},
  {id:'cafe',name:'Kawiarnia Teatralna',kind:'CAFE',icon:'☕',x:-27,z:-8,color:'#bb8768',floors:2,desc:'A cosy café near the theatre. Coffee, cheesecake, and familiar faces.',actions:[['☕','Order a coffee · 6 zł','A proper little pick-me-up.','coffee'],['🍰','Have a slice · 9 zł','The cheesecake looks homemade.','cake'],['💬','Chat with someone','A good conversation changes the day.','social']]},
  {id:'cinema',name:'Kino Moskwa',kind:'CULTURE',icon:'▣',x:-10,z:-7,color:'#c87e69',floors:2,desc:'The lights of Kino Moskwa glow over the street. What is showing tonight?',actions:[['🎞','Catch a matinee · 12 zł','Escape into a film for a while.','cinema'],['🧹','Ask about work','The projectionist could use some help.','work']]},
  {id:'rynek',name:'Rynek · Town Hall',kind:'OLD TOWN',icon:'⌂',x:10,z:-9,color:'#cfb286',floors:3,desc:'The old market square is the heart of Kielce. A good place to slow down.',actions:[['🚶','Take in the square','Watch the city go by.','social'],['📰','Read the newspaper · 2 zł','The latest news from Poland and the world.','news']]},
  {id:'post',name:'Post office',kind:'SERVICES',icon:'✉',x:27,z:-8,color:'#d8b66c',floors:2,desc:'A classic red sign above the post office window.',actions:[['✉','Send a postcard · 3 zł','Someone back home would love a note.','post'],['💼','Sort mail for an hour','A temporary job behind the counter.','work']]},
  {id:'market',name:'Plac Wolności market',kind:'MARKET',icon:'▧',x:-28,z:-26,color:'#bd966a',floors:1,desc:'The market is busy with stalls, voices, and the smell of fresh produce.',actions:[['🍎','Buy apples · 4 zł','Crisp fruit from a local stall.','fruit'],['🥟','Get pierogi · 8 zł','A hot plate of homemade pierogi.','pierogi'],['🧺','Help at a stall','Unload the morning delivery for pay.','work']]},
  {id:'church',name:'Cathedral Basilica',kind:'LANDMARK',icon:'♜',x:-9,z:-27,color:'#d2c7a8',floors:2,desc:'The cathedral towers over the old streets, quiet and cool inside.',actions:[['🕯','Light a candle','A peaceful moment to reflect.','social'],['🎼','Listen to the choir','Let the music lift your mood.','fun']]},
  {id:'park',name:'Stanisław Staszic Park',kind:'OUTDOORS',icon:'♣',x:10,z:-28,color:'#adc09a',floors:1,desc:'A leafy park with a pond, benches, and room to breathe.',actions:[['🌳','Take a walk','A breath of fresh air costs nothing.','walk'],['🪑','Rest by the pond','Sit down and enjoy the afternoon.','rest'],['🤝','Meet a neighbour','Say hello to someone out for a stroll.','social']]},
  {id:'station',name:'Kielce railway station',kind:'TRANSPORT',icon:'▰',x:27,z:-27,color:'#b9a58a',floors:2,desc:'Trains rattle through the station, connecting Kielce with the wider world.',actions:[['🗺','Check the departures','Maybe another day, another destination.','news'],['🧹','Help the porter','A few bags to carry, a few złoty to earn.','work']]},
  {id:'library',name:'Public library',kind:'CULTURE',icon:'▤',x:-28,z:29,color:'#c9a78b',floors:2,desc:'Quiet shelves, warm light, and a whole world between the covers.',actions:[['📖','Read for a while','Find a comfortable chair and a good book.','study'],['🗂','Help sort returns','Put the books back in order for a small wage.','work']]},
  {id:'workshop',name:'Polmozbyt garage',kind:'WORKSHOP',icon:'⚙',x:-9,z:29,color:'#8f9c98',floors:1,desc:'An old radio plays as mechanics work on a Polski Fiat.',actions:[['🔧','Help the mechanic','Get your hands dirty and earn 18 zł.','work'],['📻','Listen to the radio','The afternoon hits are playing.','fun']]},
  {id:'school2',name:'High school · Żeromski',kind:'SCHOOL',icon:'▤',x:10,z:29,color:'#c7a27c',floors:2,desc:'A grand old school with a lively courtyard and a very serious headmaster.',actions:[['📚','Study for exams','A little effort now pays off later.','study'],['🧹','After-school job','Help tidy up and earn a little.','work']]},
  {id:'bus',name:'PKS bus station',kind:'TRANSPORT',icon:'▰',x:27,z:29,color:'#9eaa9b',floors:1,desc:'The bus station is full of stories arriving and leaving.',actions:[['🗺','Browse the timetable','Explore the region from the platform.','news'],['🧹','Help at the kiosk','Restock magazines for a few złoty.','work']]},
];
const byId = Object.fromEntries(places.map(p => [p.id,p]));
const world = document.querySelector('#world');
const scene = new THREE.Scene(); scene.background = new THREE.Color('#c8d1c1'); scene.fog = new THREE.Fog('#c8d1c1',52,105);
const camera = new THREE.OrthographicCamera(-25,25,18,-18,.1,180);
camera.position.set(0,38,38); camera.lookAt(0,0,0);
const renderer = new THREE.WebGLRenderer({antialias:true,alpha:false}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.65)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12; world.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xf5f1dc,0x778477,2.15));
const sun=new THREE.DirectionalLight(0xffe4b2,3.0); sun.position.set(-25,38,24); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); sun.shadow.camera.left=-48; sun.shadow.camera.right=48; sun.shadow.camera.top=48; sun.shadow.camera.bottom=-48; sun.shadow.bias=-.0002; scene.add(sun);
const mat=(color,roughness=.88)=>new THREE.MeshStandardMaterial({color,roughness});
const ground= new THREE.Mesh(new THREE.PlaneGeometry(100,100),mat('#c4c9b2')); ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; scene.add(ground);
const cityGroup=new THREE.Group(); scene.add(cityGroup);
function box(parent,x,y,z,w,h,d,color,opts={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));m.position.set(x,y,z);m.castShadow=opts.shadow!==false;m.receiveShadow=true;parent.add(m);return m}
function groundTile(x,z,w,d,color){let m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(color));m.rotation.x=-Math.PI/2;m.position.set(x,.012,z);m.receiveShadow=true;cityGroup.add(m);return m}
// Broad walkable streets and quieter cross streets.
for(const x of [-20,0,20]){groundTile(x,0,7,82,'#92998b');groundTile(x-4.15,0,1.2,82,'#ded8c6');groundTile(x+4.15,0,1.2,82,'#ded8c6');for(let z=-38;z<40;z+=4){box(cityGroup,x,0.024,z,2.4,.025,.12,'#d9d6c8',{shadow:false})}}
for(const z of [-20,0,20]){groundTile(0,z,82,7,'#92998b');groundTile(0,z-4.15,82,1.2,'#ded8c6');groundTile(0,z+4.15,82,1.2,'#ded8c6');for(let x=-38;x<40;x+=4){box(cityGroup,x,0.024,z, .12,.025,2.4,'#d9d6c8',{shadow:false})}}
// Green courtyards and urban squares break up the blocks.
groundTile(-29,-19,12,11,'#b9c8a5'); groundTile(29,-19,12,11,'#bec9a9'); groundTile(-29,20,12,11,'#b8c8a4'); groundTile(29,20,12,11,'#bdc9a8');
groundTile(-10,0,8,8,'#bdb9a5'); groundTile(10,0,8,8,'#c2b89f');
// A small fountain and benches in the Rynek square.
const fountain=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.2,.22,20),mat('#879b99'));fountain.position.set(10,.12,0);cityGroup.add(fountain);const water=new THREE.Mesh(new THREE.CylinderGeometry(.76,.76,.08,20),mat('#8bb8b5'));water.position.set(10,.27,0);cityGroup.add(water);
for(let n=0;n<3;n++){box(cityGroup,7+n*3,.22,2.7,1.5,.25,.38,'#856b51');box(cityGroup,7+n*3,.52,2.95,1.5,.48,.13,'#856b51')}
// Individual buildings: stucco facades, sash windows, awnings, signs and walk-up doors.
const buildingGroups={};
function labelSprite(text,color='#273331'){
 const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='rgba(246,244,232,.94)';ctx.beginPath();ctx.roundRect(4,12,504,102,14);ctx.fill();ctx.strokeStyle='rgba(37,51,46,.18)';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle=color;ctx.font='bold 40px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text.toUpperCase(),256,65,470);
 const tex=new THREE.CanvasTexture(c);const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));sprite.scale.set(6.5,1.62,1);sprite.renderOrder=4;return sprite;
}
function makeBuilding(p){
 const g=new THREE.Group();g.position.set(p.x,0,p.z);cityGroup.add(g);buildingGroups[p.id]=g;
 const w=p.id==='park'?6:6.7,d=p.id==='park'?5:6.2,floors=p.floors||2,h=floors*2.05;
 box(g,0,h/2,0,w,h,d,p.color);
 box(g,0,h+.16,0,w+.28,.32,d+.28,p.id==='cinema'?'#59605a':'#665e51');
 // Decorative roof ridge on the older town houses.
 if(['rynek','church','station','post'].includes(p.id)){const roof= new THREE.Mesh(new THREE.ConeGeometry(w*.75,.8,4),mat('#775f4c'));roof.rotation.y=Math.PI/4;roof.position.set(0,h+.62,0);g.add(roof)}
 for(let floor=0;floor<floors;floor++){
   const y=1.08+floor*2.05;
   const winCount=p.id==='cinema'?3:3;
   for(let i=0;i<winCount;i++){
     const x=(i-(winCount-1)/2)*1.72;
     if(floor===0&&i===1){continue}
     box(g,x,y,d/2+.055,.8,1.02,.12,'#43595a',{shadow:false});box(g,x,y,.055+d/2+.07,.13,1.16,.15,'#e1d2b4',{shadow:false});
     box(g,x,y,.13+d/2+.055,.055,1.02,.13,'#a4b6ad',{shadow:false});
     box(g,x,y,.20+d/2+.055,.045,.95,.14,'#b9c8be',{shadow:false});
   }
 }
 // Street-facing entrance and shop awning.
 box(g,0,.9,d/2+.08,.9,1.8,.16,p.id==='grocer'?'#46584d':'#58483b',{shadow:false});
 box(g,0,1.65,d/2+.11,1.15,.18,.2,p.id==='grocer'?'#d9c26f':'#e4d8bb',{shadow:false});
 if(p.id==='grocer'||p.id==='cafe'||p.id==='market'){
   box(g,0,2.18,d/2+.2,2.6,.36,.32,p.id==='grocer'?'#e6d596':'#d8b69c',{shadow:false});
   const sign=labelSprite(p.id==='grocer'?'SPOŁEM':p.id==='cafe'?'KAWIARNIA':'RYNEK','#343d32');sign.position.set(0,2.18,d/2+.39);sign.scale.set(2.5,.62,1);g.add(sign);
 }else{
   const sign=labelSprite(p.name,p.id==='clinic'?'#7d4f42':'#35413a');sign.position.set(0,h+.7,d/2+.15);sign.scale.set(5.1,.92,1);g.add(sign);
 }
 // Brick plinth and a short concrete entry path.
 box(g,0,.18,d/2+.025,w+.08,.34,.12,'#a49379',{shadow:false});
 const step=new THREE.Mesh(new THREE.BoxGeometry(1.6,.13,.9),mat('#b8b3a3'));step.position.set(p.x,.08,p.z+d/2+.52);step.receiveShadow=true;cityGroup.add(step);
 groundTile(p.x,p.z+d/2+1.5,2.1,1.25,'#d9d4c3');
 // Low hedges and a mailbox / signpost give each frontage a lived-in scale.
 if(['home','clinic','school','school2'].includes(p.id)){
  box(g,-w/2-.3,.38,1.1,.45,.75,2.5,'#738364');box(g,w/2+.3,.38,1.1,.45,.75,2.5,'#738364');
 }
 const tag=labelSprite(p.name);tag.position.set(p.x,h+2.6,p.z);tag.scale.set(5.4,1.35,1);cityGroup.add(tag);
 return g;
}
places.forEach(makeBuilding);
// Park pond, footpaths and trees: a distinctly green breathing space.
groundTile(10,-28,15,14,'#b9c99e');
const pond=new THREE.Mesh(new THREE.CircleGeometry(2.7,24),mat('#80aaa2'));pond.rotation.x=-Math.PI/2;pond.position.set(10,.05,-28);cityGroup.add(pond);
for(const [x,z] of [[5,-24],[15,-24],[4,-31],[16,-31],[8,-34],[13,-34],[-27,-20],[-30,-17],[-26,20],[29,-20],[30,21]]){
 const trunk= new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,1.35,7),mat('#826448'));trunk.position.set(x,.68,z);trunk.castShadow=true;cityGroup.add(trunk);
 const crown=new THREE.Mesh(new THREE.SphereGeometry(.95,8,7),mat((x+z)%2?'#748c64':'#81966a'));crown.position.set(x,1.8,z);crown.castShadow=true;cityGroup.add(crown);
 const crown2=new THREE.Mesh(new THREE.SphereGeometry(.65,8,7),mat('#90a477'));crown2.position.set(x+.4,2.1,z+.1);cityGroup.add(crown2);
}
// Lamp posts along the main streets.
for(const [x,z] of [[-3,5],[3,-5],[-23,4],[23,-4],[4,23],[-4,-23]]){
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.055,.08,2.65,6),mat('#59645c'));pole.position.set(x,1.32,z);cityGroup.add(pole);box(cityGroup,x,2.7,z,.5,.09,.16,'#555e55');
}
function makePerson(coat='#ad5348'){
 const g=new THREE.Group();
 const leg1=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,.67,7),mat('#3f4d54'));leg1.position.set(-.16,.43,0);g.add(leg1);
 const leg2=leg1.clone();leg2.position.x=.16;g.add(leg2);
 const torso=new THREE.Mesh(new THREE.CylinderGeometry(.32,.38,.83,8),mat(coat));torso.position.y=1.08;g.add(torso);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.28,10,9),mat('#dfb18b'));head.position.y=1.73;g.add(head);
 const hair=new THREE.Mesh(new THREE.SphereGeometry(.29,8,6,0,Math.PI*2,0,Math.PI*.55),mat('#59483b'));hair.position.y=1.81;g.add(hair);
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g;
}
const player=makePerson('#ad5548');player.position.set(10,0,-3.7);scene.add(player);
const people=[];
for(let i=0;i<8;i++){
 const npc=makePerson(['#526e72','#b98a4e','#736f91','#728653','#955f4e'][i%5]);
 const a=i*Math.PI*.25; npc.position.set(Math.cos(a)*8,0,Math.sin(a)*7+2);cityGroup.add(npc);people.push({mesh:npc,phase:i*1.7,origin:npc.position.clone()});
}
const state={money:48,energy:82,mood:68,hunger:34,minute:20,hour:8,selected:null,destination:null,inside:false,activityCount:0,groceries:false,toastTimer:null,muted:false,simSeconds:0};
let last=performance.now(),lastToast='';
const interiorGroup=new THREE.Group();scene.add(interiorGroup);interiorGroup.visible=false;
const roomAvatar=makePerson('#ad5548');roomAvatar.position.set(-2,0,1);interiorGroup.add(roomAvatar);
function updateCamera(){
 const aspect=innerWidth/innerHeight;const viewH=innerHeight<650?34:38;camera.left=-viewH*aspect/2;camera.right=viewH*aspect/2;camera.top=viewH/2;camera.bottom=-viewH/2;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false);
}
updateCamera();addEventListener('resize',updateCamera,{passive:true});
function nearest(){let best=null,dist=Infinity;for(const p of places){const d=Math.hypot(player.position.x-p.x,player.position.z-(p.z+3));if(d<dist){dist=d;best=p}}return {place:best,distance:dist}}
function zoneName(){const {place,distance}=nearest();if(distance<8)return `${place.name} · ${place.kind==='OLD TOWN'?'Old Town':place.kind.toLowerCase()}`;if(player.position.z< -18)return 'Staszic Park · City centre';if(player.position.z>18)return 'Sienkiewicza · South';if(player.position.x<0)return 'Old Town · Kielce';return 'Rynek · Old Town'}
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
function formatClock(){return `${String(state.hour).padStart(2,'0')}:${String(state.minute).padStart(2,'0')}`}
function advance(minutes=10){state.minute+=minutes;while(state.minute>=60){state.minute-=60;state.hour=(state.hour+1)%24;state.hunger=Math.min(100,state.hunger+3);state.energy=Math.max(0,state.energy-1)}document.querySelector('#clock').textContent=formatClock();updateStats()}
function updateStats(){
 for(const key of ['energy','mood','hunger']){document.querySelector(`#${key}-val`).textContent=Math.round(state[key]);document.querySelector(`#${key}-bar`).style.width=`${Math.max(0,Math.min(100,state[key]))}%`}
 document.querySelector('#money').innerHTML=`${state.money} <em>zł</em>`;
}
function buildDirectory(){
 const grid=document.querySelector('#directory-grid');grid.innerHTML='';
 for(const p of places){const button=document.createElement('button');button.className='directory-item';button.innerHTML=`<span class="place-icon">${p.icon}</span><span><b>${p.name}</b><small>${p.kind} · ${Math.round(Math.hypot(player.position.x-p.x,player.position.z-p.z))} m away</small></span><span>→</span>`;button.addEventListener('click',()=>{closeModal('directory-modal');goTo(p)});grid.append(button)}
}
function updateMap(){
 const map=document.querySelector('#mini-map');const dots=document.querySelector('#map-dots');dots.innerHTML='';
 for(const p of places){const d=document.createElement('i');d.className='map-place';d.title=p.name;d.style.left=`${50+(p.x/82)*88}%`;d.style.top=`${50+(p.z/82)*88}%`;dots.append(d)}
 const you=map.querySelector('.map-you');you.style.left=`${Math.max(3,Math.min(92,50+(player.position.x/82)*88))}%`;you.style.top=`${Math.max(3,Math.min(92,50+(player.position.z/82)*88))}%`;
}
function updateNearby(){
 document.querySelector('#current-location').textContent=zoneName();
 const sorted=places.map(p=>({p,d:Math.hypot(player.position.x-p.x,player.position.z-(p.z+3))})).sort((a,b)=>a.d-b.d).filter(x=>x.d<22).slice(0,3);
 const list=document.querySelector('#nearby-list');list.innerHTML='';document.querySelector('#nearby-count').textContent=`${String(sorted.length).padStart(2,'0')} PLACES`;
 for(const {p,d} of sorted){const row=document.createElement('div');row.className='place-row';row.innerHTML=`<span class="place-icon">${p.icon}</span><div><b>${p.name}</b><small>${p.kind}</small></div><span class="place-distance">${Math.round(d)}m</span>`;row.addEventListener('click',()=>goTo(p));list.append(row)}
 const n=nearest();const prompt=document.querySelector('#prompt-label');const visit=document.querySelector('#visit-button');
 if(n.distance<8){state.selected=n.place;prompt.textContent=`${n.place.name} is just ahead`;visit.disabled=false;visit.classList.remove('disabled')}
 else{prompt.textContent=state.destination?`Walking to ${state.destination.name}…`:'Choose a place nearby to get started';visit.disabled=true}
 updateMap();
}
function openModal(id){document.querySelector(`#${id}`).classList.add('open');document.querySelector(`#${id}`).setAttribute('aria-hidden','false')}
function closeModal(id){const el=document.querySelector(`#${id}`);el.classList.remove('open');el.setAttribute('aria-hidden','true')}
function goTo(p){
 state.selected=p;
 const road=(n)=>[-20,0,20].reduce((a,b)=>Math.abs(b-n)<Math.abs(a-n)?b:a,0);
 const roadX=road(p.x),doorZ=p.z+4.7,roadZ=road(doorZ),hereX=road(player.position.x),hereZ=road(player.position.z);
 const points=[{x:player.position.x,z:hereZ},{x:hereX,z:hereZ},{x:roadX,z:hereZ},{x:roadX,z:roadZ},{x:p.x,z:roadZ},{x:p.x,z:doorZ}];
 state.path=points.filter((q,i)=>i===0||Math.hypot(q.x-points[i-1].x,q.z-points[i-1].z)>.7);state.path.shift();state.destination=p;
 toast(`On your way to ${p.name}`);updateNearby();
}
function clearGroup(group){for(const child of [...group.children]){if(child===roomAvatar)continue;group.remove(child);child.traverse?.(o=>{o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose()})}}
function makeInterior(p){
 clearGroup(interiorGroup);interiorGroup.add(roomAvatar);roomAvatar.position.set(-2,0,2.5);roomAvatar.rotation.y=Math.PI;
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(14,10),mat('#cdbb9b'));floor.rotation.x=-Math.PI/2;floor.position.y=.02;floor.receiveShadow=true;interiorGroup.add(floor);
 box(interiorGroup,0,2.7,-4.9,14,.3,.3,'#847765');box(interiorGroup,-6.85,2.7,0,.3,.3,10,'#847765');box(interiorGroup,6.85,2.7,0,.3,.3,10,'#847765');
 box(interiorGroup,-5.8,1.4,0,.3,2.8,9.5,'#dfd5bd');box(interiorGroup,5.8,1.4,0,.3,2.8,9.5,'#dfd5bd');
 box(interiorGroup,-3.5,1.4,-4.85,6.8,2.8,.25,p.id==='cafe'?'#d9c2aa':'#e8dec9');box(interiorGroup,4.5,1.4,-4.85,3.5,2.8,.25,'#e8dec9');
 // Crossed windows and a warmly-lit framed entrance make the room read as a real place.
 box(interiorGroup,-3.2,1.75,-4.68,2.35,1.18,.09,'#6e8984');box(interiorGroup,-3.2,1.75,-4.6,.09,1.28,.12,'#f1e5cd');box(interiorGroup,-3.2,1.75,-4.58,2.4,.08,.12,'#f1e5cd');
 box(interiorGroup,0,2.48,-4.45,3.5,.25,.2,'#83906b');
 const sign=labelSprite(p.name);sign.position.set(0,2.5,-4.3);sign.scale.set(4.8,.95,1);interiorGroup.add(sign);
 const wood='#8d674b',light='#c0a178',teal='#718781';
 if(p.kind==='SHOP'||p.kind==='MARKET'){
  for(let x of [-4.7,4.7]){box(interiorGroup,x,1.25,-1,1.25,2.35,.25,wood);for(let y of [.7,1.35,2])box(interiorGroup,x, y,-.78,1.35,.1,.45,light);for(let k=0;k<4;k++)box(interiorGroup,x- .42+k*.28,1.68,-.72,.16,.32,.16,['#9b584c','#d2b85d','#63856a','#b7a184'][k],{shadow:false})}
  box(interiorGroup,0,.62,-1.8,3.7,1.15,1.1,'#a88962');box(interiorGroup,0,1.24,-1.8,3.9,.16,1.18,'#d5c49e');
 }else if(p.kind==='CAFE'){
  for(const x of [-3.3,0,3.3]){box(interiorGroup,x,.75,-.2,1.6,.16,1.1,wood);for(const dx of [-.6,.6])for(const dz of [-.35,.35])box(interiorGroup,x+dx,.36,-.2+dz,.09,.75,.09,wood);box(interiorGroup,x,.42,1.2,.85,.65,.55,teal)}
  box(interiorGroup,4.1,.85,-2.7,3.5,1.55,.55,wood);box(interiorGroup,4.1,1.72,-2.7,3.7,.16,.72,light);
 }else if(p.kind==='SCHOOL'){
  for(let row=0;row<2;row++)for(let col=0;col<3;col++){const x=-3+col*3,z=-1+row*2.5;box(interiorGroup,x,.82,z,2.1,.16,.9,wood);box(interiorGroup,x,.48,z+.8,.95,.75,.42,teal)}
  box(interiorGroup,0,1.5,-3.2,4.5,1.2,.15,'#46594f');
 }else if(p.kind==='HEALTH'){
  box(interiorGroup,-2.3,.62,-1.2,3.4,.35,2.4,'#e4e1d5');box(interiorGroup,-2.3,1.05,-2.1,3.4,.5,.24,'#83a39c');box(interiorGroup,3,1.1,-1,2.2,1.8,.35,'#d5d7cb');
 }else if(p.kind==='OUTDOORS'){
  const bench=makePerson('#71835e');bench.position.set(4,0,0);bench.scale.set(.7,.7,.7);interiorGroup.add(bench);box(interiorGroup,-2,.22,-.2,2.4,.3,.55,wood);box(interiorGroup,-2,.65,0,2.4,.65,.14,wood);
 }else if(p.kind==='LANDMARK'){
  for(let x of [-3,0,3]){box(interiorGroup,x,.85,-1.1,1.15,.18,2.3,wood);box(interiorGroup,x,.5,-1.8,.12,.8,.12,wood)}
 }else if(p.kind==='TRANSPORT'){
  for(let x of [-3,0,3]){box(interiorGroup,x,.55,-1,2.1,.18,.55,wood);box(interiorGroup,x,1.65,-3.1,2.2,1.7,.18,'#788a86')}
 }else{
  // A table, reading chair and radio bring the everyday room to life.
  box(interiorGroup,0,.76,-.8,2.5,.17,1.3,wood);for(const x of [-1,1])for(const z of [-1.25,-.35])box(interiorGroup,x,.36,z,.12,.7,.12,wood);
  box(interiorGroup,-3,.65,1.3,1.5,1.25,1.15,teal);box(interiorGroup,3,1.05,-2.7,1.8,1.5,.35,wood);box(interiorGroup,3,1.95,-2.7,1.1,.18,.25,'#d1b879');
 }
 const rug=new THREE.Mesh(new THREE.PlaneGeometry(4,2.4),mat(p.kind==='CAFE'?'#ab7961':'#9c9b7b'));rug.rotation.x=-Math.PI/2;rug.position.set(0,.045,1.1);interiorGroup.add(rug);
}
function enterPlace(p){
 if(!p)return;const d=Math.hypot(player.position.x-p.x,player.position.z-(p.z+3));
 if(d>8){goTo(p);return}
 state.selected=p;state.destination=null;state.path=[];state.inside=true;cityGroup.visible=false;player.visible=false;interiorGroup.visible=true;
 document.querySelector('#interior-kicker').textContent=`${p.kind} · KIELCE`;document.querySelector('#interior-title').textContent=p.name;document.querySelector('#interior-description').textContent=p.desc;
 const list=document.querySelector('#activity-list');list.innerHTML='';
 for(const [icon,title,detail,key] of p.actions){const button=document.createElement('button');button.className='activity-button';button.innerHTML=`<span>${icon}</span><span><b>${title}</b><small>${detail}</small></span><em>${key==='work'?'+ pay':key==='rest'?'+ energy':key==='study'?'+ progress':''}</em>`;button.addEventListener('click',()=>doActivity(key,title,p));list.append(button)}
 makeInterior(p);updateCamera();camera.position.set(0,15,17);camera.lookAt(0,1,0);openModal('interior-modal');
}
function exitPlace(){closeModal('interior-modal');state.inside=false;interiorGroup.visible=false;cityGroup.visible=true;player.visible=true;updateCamera();updateNearby()}
function playBlip(){if(state.muted)return;try{const Ctx=window.AudioContext||window.webkitAudioContext;const c=new Ctx(),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=540;g.gain.setValueAtTime(.045,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.12);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.13);o.onended=()=>c.close()}catch{}}
function doActivity(key,title,p){
 const costs={coffee:6,cake:9,groceries:11,bread:4,fruit:4,pierogi:8,cinema:12,news:2,post:3};const cost=costs[key]||0;
 if(state.money<cost){toast('Not quite enough money for that.');return}
 state.money-=cost;let message='';
 switch(key){
  case'work':state.money+=18;state.energy-=12;state.mood-=2;message='A good honest shift. You earned 18 zł.';break;
  case'groceries':state.hunger-=18;state.groceries=true;message='Groceries tucked away. Home will feel more like home.';break;
  case'bread':state.hunger-=17;state.groceries=true;message='Fresh bread. That takes care of the shopping.';break;
  case'coffee':state.energy+=12;state.mood+=4;message='Strong coffee and a little boost for the day.';break;
  case'cake':state.hunger-=12;state.mood+=10;message='A sweet treat. The cheesecake was worth it.';break;
  case'fruit':state.hunger-=14;state.mood+=2;message='Fresh apples are always a good idea.';break;
  case'pierogi':state.hunger-=27;state.mood+=5;message='Warm pierogi. Just what you needed.';break;
  case'cinema':state.mood+=18;state.energy-=6;message='The film was wonderful. You leave smiling.';break;
  case'news':state.mood+=2;message='You catch up on the news of the day.';break;
  case'post':state.mood+=4;message='A postcard is on its way. Nice to stay in touch.';break;
  case'study':state.energy-=10;state.mood+=7;state.activityCount++;message='A productive study session. You feel a little more prepared.';break;
  case'rest':state.energy+=30;state.hunger+=3;message='You rest for a bit. Feeling more like yourself.';break;
  case'health':state.energy+=9;state.mood+=3;message='All checked out. Take good care of yourself.';break;
  case'fun':state.mood+=12;message='A little music makes the whole afternoon brighter.';break;
  case'social':state.mood+=14;message='A lovely chat. Kielce is full of good people.';break;
  case'walk':state.mood+=9;state.energy-=3;message='A peaceful walk clears your head.';break;
  default:state.mood+=4;message='A nice little moment in the city.';
 }
 state.energy=Math.max(0,Math.min(100,state.energy));state.mood=Math.max(0,Math.min(100,state.mood));state.hunger=Math.max(0,Math.min(100,state.hunger));state.activityCount++;advance(key==='work'?60:key==='cinema'?100:25);updateStats();playBlip();toast(message);
 if(state.groceries){document.querySelector('#objective-text').textContent='The groceries are sorted.';document.querySelector('#objective-hint').textContent='A small thing, taken care of.';document.querySelector('#objective-progress').style.width='100%'}
}

const held=new Set();
const keyDirections={w:[0,-1],arrowup:[0,-1],s:[0,1],arrowdown:[0,1],a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0]};
function isModalOpen(){return !!document.querySelector('.modal.open')}
function interact(){if(state.inside)return;const {place,distance}=nearest();if(distance<8)enterPlace(place);else if(state.destination)toast(`Still walking to ${state.destination.name}`);else toast('Get a little closer to a doorway first.')}
function onKeyDown(event){
 const key=event.key.toLowerCase();
 if(keyDirections[key]){event.preventDefault();held.add(key);return}
 if(event.repeat)return;
 if(key==='e'||key===' '){event.preventDefault();interact()}
 if(key==='escape'){
  if(state.inside)exitPlace();
  else for(const modal of ['directory-modal','help-modal'])if(document.querySelector(`#${modal}`).classList.contains('open'))closeModal(modal);
 }
}
function onKeyUp(event){held.delete(event.key.toLowerCase())}
addEventListener('keydown',onKeyDown);addEventListener('keyup',onKeyUp);addEventListener('blur',()=>held.clear());
for(const button of document.querySelectorAll('[data-move]')){
 const direction=button.dataset.move;
 const keys={forward:'w',back:'s',left:'a',right:'d'};
 const start=e=>{e.preventDefault();held.add(keys[direction]);button.setPointerCapture?.(e.pointerId)};
 const stop=e=>{e.preventDefault();held.delete(keys[direction])};
 button.addEventListener('pointerdown',start);button.addEventListener('pointerup',stop);button.addEventListener('pointercancel',stop);button.addEventListener('lostpointercapture',stop);
}
document.querySelector('#visit-button').addEventListener('click',()=>interact());
document.querySelector('#directory-toggle').addEventListener('click',()=>{buildDirectory();openModal('directory-modal')});
document.querySelector('#help-toggle').addEventListener('click',()=>openModal('help-modal'));
document.querySelector('#sound-toggle').addEventListener('click',event=>{state.muted=!state.muted;event.currentTarget.classList.toggle('is-muted',state.muted);event.currentTarget.setAttribute('aria-pressed',String(!state.muted));toast(state.muted?'Sound off':'Sound on')});
document.querySelector('#map-zoom').addEventListener('click',()=>document.querySelector('#mini-map').classList.toggle('expanded'));
document.querySelector('#exit-building').addEventListener('click',exitPlace);
for(const button of document.querySelectorAll('[data-close]'))button.addEventListener('click',()=>button.closest('.modal').classList.remove('open'));
for(const modal of document.querySelectorAll('.modal'))modal.addEventListener('click',event=>{if(event.target===modal){modal.classList.remove('open');if(modal.id==='interior-modal')exitPlace()}});

function movementVector(){
 let x=0,z=0;for(const key of held){const dir=keyDirections[key];if(dir){x+=dir[0];z+=dir[1]}}
 if(x||z){state.destination=null;state.path=[];const length=Math.hypot(x,z);return{x:x/length,z:z/length}}
 return null;
}
function walkTowardTarget(dt){
 const vector=movementVector();let dx=0,dz=0;
 if(vector){dx=vector.x;dz=vector.z}
 else if(state.path?.length){const target=state.path[0];dx=target.x-player.position.x;dz=target.z-player.position.z;const length=Math.hypot(dx,dz);if(length<.45){state.path.shift();if(!state.path.length){state.destination=null;toast(`You've arrived at ${state.selected?.name||'your destination'}`);return}}else{dx/=length;dz/=length}}
 else return;
 const step=5.2*dt;player.position.x=THREE.MathUtils.clamp(player.position.x+dx*step,-39,39);player.position.z=THREE.MathUtils.clamp(player.position.z+dz*step,-39,39);
 player.rotation.y=Math.atan2(dx,dz);player.userData.walkPhase=(player.userData.walkPhase||0)+dt*10;
 player.children[0].rotation.x=Math.sin(player.userData.walkPhase)*.45;player.children[1].rotation.x=-Math.sin(player.userData.walkPhase)*.45;
}
function animate(now){
 requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.05);last=now;
 if(!state.inside){walkTowardTarget(dt);for(const person of people){person.phase+=dt*.5;person.mesh.position.x=person.origin.x+Math.cos(person.phase)*.55;person.mesh.position.z=person.origin.z+Math.sin(person.phase*.8)*.42;person.mesh.rotation.y=Math.sin(person.phase)*.35}
  const targetX=player.position.x,targetZ=player.position.z;camera.position.x=THREE.MathUtils.damp(camera.position.x,targetX,3,dt);camera.position.z=THREE.MathUtils.damp(camera.position.z,targetZ+38,3,dt);camera.lookAt(targetX,0,targetZ);
  state.simSeconds+=dt;if(state.simSeconds>=12){const minutes=Math.floor(state.simSeconds/12);state.simSeconds-=minutes*12;advance(minutes)}
  if(now-(state.lastUi||0)>250){state.lastUi=now;updateNearby()}
 }else{roomAvatar.userData.walkPhase=(roomAvatar.userData.walkPhase||0)+dt*2}
 renderer.render(scene,camera);
}
updateStats();updateNearby();buildDirectory();requestAnimationFrame(animate);
setTimeout(()=>{if(!sessionStorage.getItem('kielce96-welcomed')){openModal('help-modal');sessionStorage.setItem('kielce96-welcomed','1')}},450);
