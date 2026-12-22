// Flux de données : particules reliées qui suivent le pointeur
const canvas=document.getElementById('flux'),ctx=canvas.getContext('2d');
let W,H,points=[],souris={x:-999,y:-999};
function taille(){W=canvas.width=innerWidth;H=canvas.height=innerHeight;
  const n=Math.min(90,Math.floor(W*H/16000));points=[];
  for(let i=0;i<n;i++)points.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45,r:Math.random()*2+1});}
taille();addEventListener('resize',taille);
addEventListener('pointermove',e=>{souris.x=e.clientX;souris.y=e.clientY;
  const c=document.getElementById('curseur');c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';c.style.opacity=1;});
addEventListener('pointerleave',()=>{souris.x=-999;document.getElementById('curseur').style.opacity=0;});
(function animer(){ctx.clearRect(0,0,W,H);
  for(const p of points){p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    const dx=p.x-souris.x,dy=p.y-souris.y,d=Math.hypot(dx,dy);
    if(d<130&&d>0){p.x+=dx/d*1.1;p.y+=dy/d*1.1;}
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle='rgba(214,69,69,.55)';ctx.fill();}
  for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){
    const a=points[i],b=points[j],d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<115){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
      ctx.strokeStyle='rgba(214,69,69,'+(0.16*(1-d/115))+')';ctx.stroke();}}
  requestAnimationFrame(animer);})();
// Barre de progression de lecture
addEventListener('scroll',()=>{const h=document.documentElement;
  document.getElementById('progression').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
// Apparition au défilement + compteurs + courbe de survie
const courbe=document.getElementById('courbe'),point=document.getElementById('point');
let courbeLancee=false;
function dessinerCourbe(){if(courbeLancee||!courbe)return;courbeLancee=true;
  const L=courbe.getTotalLength();courbe.style.strokeDasharray=L;courbe.style.strokeDashoffset=L;
  const debut=performance.now();
  (function pas(t){const k=Math.min(1,(t-debut)/2400),e=1-Math.pow(1-k,3);
    courbe.style.strokeDashoffset=L*(1-e);
    const p=courbe.getPointAtLength(L*e);point.setAttribute('cx',p.x);point.setAttribute('cy',p.y);
    if(k<1)requestAnimationFrame(pas);})(debut);}
function compter(el){const cible=+el.dataset.compte,debut=performance.now();
  (function pas(t){const k=Math.min(1,(t-debut)/1400);
    el.textContent=Math.round(cible*(1-Math.pow(1-k,3)));
    if(k<1)requestAnimationFrame(pas);})(debut);}
const obs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){
  e.target.classList.add('visible');
  e.target.querySelectorAll('[data-compte]').forEach(compter);
  if(e.target.querySelector('#courbe'))dessinerCourbe();
  obs.unobserve(e.target);}},{threshold:.18});
document.querySelectorAll('.apparait').forEach(el=>obs.observe(el));
// Filtres projets
document.querySelectorAll('.filtres button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filtres button').forEach(x=>x.classList.remove('actif'));
  b.classList.add('actif');const f=b.dataset.filtre;
  document.querySelectorAll('.projet').forEach(p=>{
    p.classList.toggle('masque',f!=='tous'&&p.dataset.cat!==f);});}));
// Inclinaison 3D au pointeur
document.querySelectorAll('.tilt').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transform='perspective(900px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg) translateY(-3px)';});
  el.addEventListener('pointerleave',()=>{el.style.transform='';});});
// Boutons magnétiques
document.querySelectorAll('.magnetique').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();
    el.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.28)+'px)';});
  el.addEventListener('pointerleave',()=>{el.style.transform='';});});

// Console SQL interactive
const reponses={
profil:"SELECT * FROM profil;\n\n nom        | Arsène MBABEH MEYE\n métier     | Data Analyst\n expérience | 4 ans, secteur public\n base       | Montlhéry (91310)\n\n(1 ligne) — requête exécutée en 0,04 s",
projets:"SELECT titre FROM projets ORDER BY fierté DESC;\n\n 1 | Entrepôt de données du SYDESL\n 2 | GabonCampus, candidatures au Gabon\n 3 | Analyse de survie des dirigeants\n 4 | Recommandation sociale en PHP, noté 19/20\n 5 | Alternance Data Analyst à l'UTAC\n 6 | Réseau de transport lyonnais (QGIS)\n\n(6 lignes) — requête exécutée en 0,06 s",
dispo:"SELECT disponibilite FROM agenda;\n\n CDI        | à partir de septembre 2027\n CV         | bouton en haut de cette page\n réponse    | rapide, promis\n\n(1 ligne) — requête exécutée en 0,03 s"};
const sortie=document.getElementById('sortie');
document.querySelectorAll('.requetes button').forEach(b=>b.addEventListener('click',()=>{
  const texte=reponses[b.dataset.q];let i=0;sortie.textContent='';
  const t=setInterval(()=>{sortie.textContent=texte.slice(0,++i);
    if(i>=texte.length)clearInterval(t);},9);}));
