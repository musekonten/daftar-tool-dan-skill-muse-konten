// ===== MUKO STICKMAN: model sheet code. Extension of the stickman-skill engine
// (krishnagoswami52/stickman-skill, engine/chars.js drawPerson). Same pose API
// (x,y,s,face,breath,look,blink,brow,sad,mouth,mouthW,open,wide,laugh,tilt,
// hands,showH,tuck,walk,feet,noLegs,noFace,bend) so any film using drawPerson
// can swap in drawMuko. Needs limb() and ik() from engine/core.js.
// Rig proportions are per-variant (R) instead of fixed globals.
const MUKO_INK='#2A2438';
// Muko palette, sampled from muko-avatar-referensi.png
const MUKO={skin:'#F7ECCB',cloth:'#CDBCEC',hood:'#AC93DA',hand:'#F7ECCB',face:MUKO_INK,
 leg:'#9FB6CC',shoe:'#F2DE8C',finger:MUKO_INK,
 hair:'#C9CBD4',hairDark:'#A6A9B8',brow:'#9A9DAB'};
// variant rigs: HR head radius, TH torso height, TW torso width,
// UA/FA upper/forearm, THIGH/SHIN leg bones, limb widths, eye size, hair style
const MUKO_VARIANTS={
 v1:{name:'Hoodie Muko (rig standar)',HR:96,TH:235,TW:215,UA:102,FA:98,THIGH:130,SHIN:130,
     armW:58,legW:62,eyeW:9,eyeH:15,hair:'layered',hood:true},
 v2:{name:'Chibi (kepala besar)',HR:130,TH:168,TW:208,UA:80,FA:76,THIGH:96,SHIN:96,
     armW:56,legW:60,eyeW:11,eyeH:18,hair:'layeredBig',hood:true,
     // koreksi 19 Des 2026: tangan istirahat di samping badan (di luar siluet torso
     // TW/2=104), bukan di depan dada. restHand=[|x|,y] target tangan default.
     restHand:[128,166]},
 v3:{name:'Garis bersih (sederhana)',HR:92,TH:225,TW:182,UA:100,FA:96,THIGH:126,SHIN:126,
     armW:42,legW:46,eyeW:9,eyeH:14,hair:'simple',hood:false},
};
// layered silver hair: back mass + spiky fringe strands + side locks.
// Drawn in head space (origin = head center, HR = head radius).
function mukoHairBack(x,ch,R){
 const HR=R.HR,big=R.hair==='layeredBig'?1.18:1;
 x.fillStyle=ch.hairDark;x.beginPath();
 x.moveTo(-HR*1.02*big,HR*.72);
 x.quadraticCurveTo(-HR*1.22*big,-HR*.55,-HR*.55,-HR*1.06*big);
 x.quadraticCurveTo(0,-HR*1.3*big,HR*.62,-HR*1.05*big);
 x.quadraticCurveTo(HR*1.2*big,-HR*.5,HR*1.0*big,HR*.7);
 // jagged bottom edge (layered tips)
 const tips=[[.86,.52],[.68,.78],[.5,.55],[.3,.8],[.08,.58],[-.14,.82],[-.36,.56],[-.56,.8],[-.76,.54],[-.92,.76]];
 for(const t of tips)x.lineTo(HR*t[0]*big,HR*t[1]);
 x.closePath();x.fill();
}
function mukoHairFront(x,ch,R){
 const HR=R.HR;
 if(R.hair==='simple'){
  // one clean silhouette, three points, readable at small size
  x.fillStyle=ch.hair;x.beginPath();
  x.moveTo(-HR*1.04,HR*.1);
  x.quadraticCurveTo(-HR*1.1,-HR*.95,-HR*.3,-HR*1.12);
  x.quadraticCurveTo(HR*.45,-HR*1.22,HR*.92,-HR*.72);
  x.quadraticCurveTo(HR*1.12,-HR*.35,HR*1.02,HR*.12);
  x.lineTo(HR*.62,-HR*.34);x.lineTo(HR*.3,-HR*.05);x.lineTo(HR*.02,-HR*.42);
  x.lineTo(-HR*.3,-HR*.08);x.lineTo(-HR*.62,-HR*.38);x.closePath();x.fill();
  return;
 }
 const big=R.hair==='layeredBig'?1.15:1;
 // main fringe: swept to Muko's left with a center parting, long curved strands
 x.fillStyle=ch.hair;x.beginPath();
 x.moveTo(-HR*1.08*big,HR*.42);
 x.quadraticCurveTo(-HR*1.2*big,-HR*.7,-HR*.45,-HR*1.08*big);
 x.quadraticCurveTo(HR*.28,-HR*1.36*big,HR*.86,-HR*.94*big);
 x.quadraticCurveTo(HR*1.16*big,-HR*.42,HR*1.05*big,HR*.34);
 // bottom edge right->left: long strand tips, curved not zigzag
 x.quadraticCurveTo(HR*.92,-HR*.1,HR*.78,HR*.22);
 x.quadraticCurveTo(HR*.72,-HR*.28,HR*.52,-HR*.34);
 x.quadraticCurveTo(HR*.44,HR*.02,HR*.3,HR*.18);
 x.quadraticCurveTo(HR*.2,-HR*.3,HR*.02,-HR*.4);
 x.quadraticCurveTo(-HR*.06,HR*.02,-HR*.2,HR*.14);
 x.quadraticCurveTo(-HR*.3,-HR*.28,-HR*.5,-HR*.3);
 x.quadraticCurveTo(-HR*.58,HR*.06,-HR*.74,HR*.2);
 x.quadraticCurveTo(-HR*.84,-HR*.14,-HR*.96,-HR*.08);
 x.quadraticCurveTo(-HR*1.02,HR*.2,-HR*1.08*big,HR*.42);
 x.closePath();x.fill();
 // side locks framing the face
 for(const sd of [-1,1]){x.beginPath();
  x.moveTo(sd*HR*1.02*big,-HR*.3);
  x.quadraticCurveTo(sd*HR*1.14*big,HR*.25,sd*HR*.94,HR*.62);
  x.quadraticCurveTo(sd*HR*.82,HR*.3,sd*HR*.86,-HR*.05);
  x.closePath();x.fill()}
 // darker under-layer band following the fringe top (depth, no points)
 x.fillStyle=ch.hairDark;x.beginPath();
 x.moveTo(-HR*.72,-HR*.66);x.quadraticCurveTo(-HR*.05,-HR*1.02,HR*.58,-HR*.84);
 x.quadraticCurveTo(HR*.05,-HR*.8,-HR*.55,-HR*.52);x.closePath();x.fill();
 // top highlight sweep
 x.fillStyle='rgba(255,255,255,.5)';x.beginPath();
 x.moveTo(-HR*.55,-HR*.92);x.quadraticCurveTo(HR*.05,-HR*1.18,HR*.6,-HR*.94);
 x.quadraticCurveTo(HR*.05,-HR*1.0,-HR*.4,-HR*.8);x.closePath();x.fill();
}
function drawMuko(x,ch,p,R){
 x.save();x.translate(p.x,p.y);x.scale(p.s,p.s);
 const br=Math.sin(p.breath||0)*3,face=p.face||1,STANDY=R.TH+R.THIGH+R.SHIN-10;
 const ft=p.feet||{l:[-46,STANDY],r:[46,STANDY]};
 if(!p.noLegs)for(const k of (face<0?['r','l']:['l','r'])){
  const hip=[k=='l'?-44:44,R.TH-14],f=ft[k],r=ik(hip,f,R.THIGH,R.SHIN,face<0?1:-1);
  limb(x,hip,r.e,R.legW,R.legW-12,ch.leg);limb(x,r.e,r.h,R.legW-12,R.legW-24,ch.leg);
  x.fillStyle=ch.shoe;x.beginPath();x.roundRect(r.h[0]-(face<0?58:20),r.h[1]+6,78,28,13);x.fill();
  x.fillStyle='rgba(0,0,0,.12)';x.beginPath();x.roundRect(r.h[0]-(face<0?58:20),r.h[1]+26,78,8,4);x.fill()}
 if(p.bend){x.translate(0,R.TH-14);x.rotate(p.bend);x.translate(0,-(R.TH-14))}
 if(R.hood){x.fillStyle=ch.hood;x.beginPath();x.ellipse(-6,-6+br,Math.min(R.HR*.92,R.TW*.54),R.HR*.46,0,0,7);x.fill()}
 x.fillStyle=ch.cloth;x.beginPath();
 x.moveTo(-R.TW/2,R.TH);x.lineTo(-R.TW/2,60);
 x.quadraticCurveTo(-R.TW/2,-5,-R.TW/2+60,-8+br);x.lineTo(R.TW/2-60,-8+br);
 x.quadraticCurveTo(R.TW/2,-5,R.TW/2,60);x.lineTo(R.TW/2,R.TH);
 x.quadraticCurveTo(0,R.TH+14,-R.TW/2,R.TH);x.closePath();x.fill();
 // collar + hem line
 x.strokeStyle=ch.hood;x.lineWidth=14;x.lineCap='round';
 x.beginPath();x.arc(0,-8+br,52,.15*Math.PI,.85*Math.PI);x.stroke();
 x.lineWidth=6;x.globalAlpha=.55;x.beginPath();x.moveTo(-R.TW/2+40,R.TH-26);x.lineTo(R.TW/2-40,R.TH-26);x.stroke();x.globalAlpha=1;
 const sh={l:[-R.TW/2+34,34+br],r:[R.TW/2-34,34+br]},hd=p.hands||{};p._h={};p._over={};p._e={};
 for(const k of ['l','r']){const s=sh[k],
  tgt=hd[k]||(R.restHand?[(k=='l'?-R.restHand[0]:R.restHand[0]),R.restHand[1]]
                        :[s[0]+(k=='l'?-24:24),s[1]+R.UA+R.FA-14]),
  side=k=='l'?1:-1;
  const dir=(p.tuck&&p.tuck[k])?-side:(p.walk?(face>0?1:-1):side),r=ik(s,tgt,R.UA,R.FA,dir);
  limb(x,s,r.e,R.armW+8,R.armW-4,ch.hood);limb(x,r.e,r.h,R.armW-4,R.armW-14,ch.hood);
  limb(x,s,r.e,R.armW,R.armW-10,ch.cloth);limb(x,r.e,r.h,R.armW-10,R.armW-20,ch.cloth);
  if(p.showH&&p.showH[k]){const a=Math.atan2(r.h[1]-r.e[1],r.h[0]-r.e[0]);
   x.save();x.translate(r.h[0],r.h[1]);x.rotate(a);x.fillStyle=ch.hand;
   x.beginPath();x.roundRect(-4,-13,34,26,13);x.fill();x.restore()}
  p._h[k]=r.h;p._over[k]=r.over;p._e[k]=r.e}
 x.save();x.translate(p.headX||0,-R.HR-20+br+(p.headY||0));x.rotate(p.tilt||0);
 mukoHairBack(x,ch,R);
 // ears
 x.fillStyle=ch.skin;
 for(const sd of [-1,1]){x.beginPath();x.ellipse(sd*R.HR*.98,R.HR*.16,R.HR*.17,R.HR*.22,0,0,7);x.fill()}
 x.beginPath();x.arc(0,0,R.HR,0,7);x.fill();
 mukoHairFront(x,ch,R);
 if(!p.noFace){const lk=p.look||0,ly=p.lookY||0,fx=lk*46,fy=ly*18+R.HR*.1;
  x.strokeStyle=ch.face;x.fillStyle=ch.face;x.lineCap='round';const bl=p.blink||0;
  const ex=R.HR*.34;
  for(let i=0;i<2;i++){const e=(i?ex:-ex)+fx*(i?1.1:.9);x.lineWidth=8;
   if(p.laugh){x.beginPath();x.arc(e,fy+6,13,Math.PI*1.1,Math.PI*1.9);x.stroke()}
   else if(bl>.5){x.beginPath();x.moveTo(e-12,fy);x.lineTo(e+12,fy);x.stroke()}
   else{x.beginPath();x.ellipse(e,fy,R.eyeW,R.eyeH*(1-bl*1.6)+2+(p.wide||0)*4,0,0,7);x.fill();
    x.fillStyle='#fff';x.beginPath();x.arc(e+3,fy-R.eyeH*.35,3,0,7);x.fill();x.fillStyle=ch.face}
   // thick gray brows, like the avatar
   const by=fy-R.HR*.34-(p.brow||0)*7,sl=(p.sad||0)*8*(i?-1:1);
   x.strokeStyle=ch.brow;x.lineWidth=9;x.beginPath();
   x.moveTo(e-16,by+sl);x.quadraticCurveTo(e,by-6,e+16,by-sl);x.stroke();x.strokeStyle=ch.face}
  const m=p.mouth===undefined?.7:p.mouth,my=fy+R.HR*.42,mx=fx*.95,mw=p.mouthW||24;
  x.lineWidth=6;
  if(p.open>.02){x.beginPath();x.ellipse(mx,my+6,14+p.open*7,5+p.open*17,0,0,7);x.fill()}
  else{ // small stitched smile: dashed arc
   x.save();x.setLineDash([7,5]);x.beginPath();
   x.moveTo(mx-mw,my-m*5);x.quadraticCurveTo(mx,my+m*20,mx+mw,my-m*5);x.stroke();x.restore()}}
 x.restore();x.restore();
}
