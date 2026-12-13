(function(){
'use strict';
var B=document.body,$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{if(v==null){localStorage.removeItem(k)}else{localStorage.setItem(k,v)}}catch(e){}}};
var smokeCtl=null;

/* toast */
var toastEl=$('.toast'),toastT;
function toast(en,zh){toastEl.textContent=B.dataset.lang==='zh'?zh:en;toastEl.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('on')},1800)}
function copy(text,en,zh){
  var fail=function(){toast('Copy failed. Select the text and copy it by hand.','复制失败，请手动选择并复制。')};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){toast(en,zh)},fail)}else{fail()}}

/* language */
function setLang(l){B.dataset.lang=l;store.set('iscc-lang',l);document.documentElement.lang=l==='zh'?'zh-Hans':'en';document.title=l==='zh'?'ISCC 视觉概念':'ISCC Visual Concept';var m=$('#t-map'),w=$('.wall');if(m)m.setAttribute('aria-label',l==='zh'?'目录':'Sections');if(w)w.setAttribute('aria-label',l==='zh'?'海报':'Posters')}
setLang(B.dataset.lang==='zh'?'zh':'en');
$('#t-lang').onclick=function(){setLang(B.dataset.lang==='en'?'zh':'en')};
store.set('iscc-logo',null); /* the old logo-test slot is gone; clear what it stored */

/* light, smoke, metal */
function norm(e,el){var r=el.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
(function mount(){
  var F=window.ISCCFX,C=window.ISCCCUP;
  if(F){
    F.beams($('#fx-cover'),{target:[.5,.74],theme:'dark',intensity:1});
    F.beams($('#fx-poster'),{target:[.5,.6],theme:'dark',intensity:1.15});
    smokeCtl=F.smoke($('#fx-smoke'),{theme:'dark',density:1});
  }
  if(C){
    C.mount($('#cup-cover'),{finish:'polished',theme:'dark'});
    var mc=C.mount($('#cup-metal'),{finish:'polished',theme:'dark'}),mh=$('.metal-cup');
    mh.addEventListener('pointermove',function(e){var p=norm(e,mh);mc.pointer(p[0],p[1])});
    mh.addEventListener('pointerleave',function(){mc.release()});
    $$('.finishes button').forEach(function(b){b.onclick=function(){$$('.finishes button').forEach(function(o){o.setAttribute('aria-pressed',o===b)});mc.finish(b.dataset.finish)}});
  }
})();

/* tactical feed behind the HUD: authored map, never a real one */
var feed=$('.bc-feed');
if(feed){feed.innerHTML='<svg class="feed-map" viewBox="-330 -160 1060 596" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#map" width="400" height="400"/>'
 +'<g class="feed-lbl"><text x="330" y="48">A CHAPEL</text><text x="34" y="60">B LIBRARY</text><text x="212" y="214">MID</text><text x="352" y="250">A RAMP</text><text x="18" y="300">B LONG</text><text x="166" y="394">T SPAWN</text><text x="170" y="30">CT SPAWN</text></g>'
 +'<g class="feed-ct"><path d="M312 100h9v9h-9zM346 72h9v9h-9zM196 112h9v9h-9zM70 96h9v9h-9zM92 124h9v9h-9z"/></g>'
 +'<g class="feed-t"><circle cx="338" cy="262" r="5"/><circle cx="330" cy="300" r="5"/><circle cx="200" cy="262" r="5"/><circle cx="214" cy="300" r="5"/><circle cx="74" cy="316" r="5"/></g>'
 +'<path class="feed-arc" pathLength="1" d="M338 262Q372 150 326 104"/><circle class="feed-ring" cx="326" cy="104" r="20"/>'
 +'<path class="feed-arc" pathLength="1" d="M200 262Q150 190 196 150"/><circle class="feed-ring" cx="196" cy="150" r="14"/></svg>'}

var rslot=$('.bc-radar-slot');
if(rslot){rslot.innerHTML='<svg viewBox="0 0 400 400" aria-hidden="true" style="display:block;width:100%;height:100%"><use href="#map" width="400" height="400"/><g class="feed-ct"><path d="M310 98h13v13h-13zM344 70h13v13h-13zM194 110h13v13h-13zM68 94h13v13H68zM90 122h13v13H90z"/></g><g class="feed-t"><circle cx="338" cy="262" r="7"/><circle cx="330" cy="300" r="7"/><circle cx="200" cy="262" r="7"/><circle cx="214" cy="300" r="7"/><circle cx="74" cy="316" r="7"/></g></svg>'}

/* copy: one swatch, or every token DESIGN.md names */
$$('.sw').forEach(function(s){s.onclick=function(){copy(s.dataset.hex,s.dataset.hex+' copied',s.dataset.hex+' 已复制')}});
$('#tok-copy').onclick=function(){copy(':root{\n  --cup-gold:#C9A44C;\n  --gold-light:#E4CF9A;\n  --legacy-blue:#15294E;\n  --ct-lit:#4868A4;\n  --arena-black:#0B0D10;\n  --beam-stage:#07090D;\n  --parchment:#EFE9DA;\n  --engraving-silver:#9AA3B2;\n  --hairline-gold:rgba(201,164,76,.28);\n  --plate-edge:rgba(154,163,178,.16);\n  --glass-dark:rgba(11,13,16,.62);\n  --glass-edge-dark:rgba(239,233,218,.16);\n  --ink:#14161C;\n  --paper:#FFFFFF;\n  --side-ct:var(--ct-lit);\n  --side-t:var(--cup-gold);\n  --ease:cubic-bezier(.16,1,.3,1);\n}','Tokens copied','变量已复制')};

/* spray: seven up, then the sway. Authored, not traced. */
var SPRAY=[[0,0],[1,-9],[-1,-19],[2,-30],[0,-42],[3,-54],[1,-66],[-4,-76],[-12,-83],[-21,-88],[-30,-91],[-38,-92],[-30,-96],[-18,-98],[-4,-99],[10,-98],[23,-99],[35,-97],[45,-99],[38,-102],[27,-103],[15,-102],[3,-104],[-9,-103],[-20,-105],[-12,-107],[0,-106],[12,-108],[22,-107],[30,-109]];

/* shoot the smoke: tracers ride the authored spray, each round opens the volume.
   On touch the plate still scrolls: firing waits a beat, and a swipe cancels it. */
(function(){
  var sp=$('#smoke-plate'),cv=$('#tracers'),pn=$('#punch-n');if(!sp||!cv)return;
  var cx=cv.getContext('2d'),shots=[],ammo=30,idx=0,timer=null,reload=null,arm=null,start=null,aim=[.5,.5],raf=0,W=0,H=0,dpr=1;
  function size(){var r=sp.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  function fire(){
    if(ammo<=0){stop();return}
    var k=SPRAY[Math.min(idx,SPRAY.length-1)],x=aim[0]+k[0]*1.5/Math.max(W,1),y=aim[1]+k[1]*1.5/Math.max(H,1);
    idx++;ammo--;pn.textContent=ammo;
    if(smokeCtl)smokeCtl.punch(x,y,idx<4?.085:.06);
    if(!RM){shots.push({x:x*W,y:y*H,t:performance.now(),j:(idx%3-1)*6});if(!raf)raf=requestAnimationFrame(draw)}
  }
  function draw(now){
    raf=0;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
    var ox=-W*.06,oy=H*1.12,c='239,233,218',live=false;
    for(var i=shots.length-1;i>=0;i--){var s=shots[i],a=(now-s.t)/1000;
      if(a>.5){shots.splice(i,1);continue}live=true;
      var sx=ox+s.j,dx=s.x-sx,dy=s.y-oy,h=Math.min(1,a/.07),tl=Math.max(0,h-.34);
      if(a<.16){var g=cx.createLinearGradient(sx+dx*tl,oy+dy*tl,sx+dx*h,oy+dy*h),f=1-a/.16;
        g.addColorStop(0,'rgba(201,164,76,0)');g.addColorStop(.7,'rgba(228,207,154,'+(.55*f)+')');g.addColorStop(1,'rgba('+c+','+f+')');
        cx.strokeStyle=g;cx.lineWidth=1.4;cx.beginPath();cx.moveTo(sx+dx*tl,oy+dy*tl);cx.lineTo(sx+dx*h,oy+dy*h);cx.stroke()}
      if(a>.06){var q=(a-.06)/.44,e=1-Math.pow(1-q,3),r=4+e*15;
        cx.strokeStyle='rgba('+c+','+(.8*(1-q))+')';cx.lineWidth=1;cx.beginPath();cx.arc(s.x,s.y,r,0,6.2832);cx.stroke();
        for(var n=0;n<4;n++){var an=n*1.5708+.6+s.j,r0=r+2,r1=r+3+e*7;cx.beginPath();cx.moveTo(s.x+Math.cos(an)*r0,s.y+Math.sin(an)*r0);cx.lineTo(s.x+Math.cos(an)*r1,s.y+Math.sin(an)*r1);cx.stroke()}}
    }
    if(live)raf=requestAnimationFrame(draw)
  }
  function begin(){arm=null;size();clearTimeout(reload);idx=0;fire();if(!RM&&!timer)timer=setInterval(fire,96)}
  function stop(){clearTimeout(arm);arm=null;if(!timer&&ammo===30)return;clearInterval(timer);timer=null;clearTimeout(reload);reload=setTimeout(function(){ammo=30;idx=0;pn.textContent=ammo},1400)}
  function at(e){var r=sp.getBoundingClientRect();aim=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
  sp.addEventListener('pointerdown',function(e){at(e);
    if(e.pointerType==='touch'){start=[e.clientX,e.clientY];arm=setTimeout(begin,140)}else{begin()}});
  sp.addEventListener('pointermove',function(e){at(e);
    if(arm&&start&&Math.abs(e.clientX-start[0])+Math.abs(e.clientY-start[1])>10){clearTimeout(arm);arm=null}
    if(smokeCtl&&!timer&&e.pointerType!=='touch')smokeCtl.pointer(aim[0],aim[1])});
  sp.addEventListener('pointerup',function(){if(arm){clearTimeout(arm);begin()}stop()});
  ['pointerleave','pointercancel'].forEach(function(t){sp.addEventListener(t,function(){stop();if(smokeCtl)smokeCtl.pointer(-1,-1)})});
})();

/* sections map: tracks the plate in view */
var secs=$$('main>section'),dots=$$('.radar button');
function onScroll(){
  var cur=secs[0];secs.forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.45)cur=s});
  dots.forEach(function(d){d.setAttribute('aria-current',d.dataset.go===cur.id)});
}
var tick=false;addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;onScroll()})}},{passive:true});
addEventListener('resize',onScroll);onScroll();

var tmap=$('#t-map');
function radar(open){B.classList.toggle('radar-open',open);tmap.setAttribute('aria-expanded',open)}
tmap.onclick=function(e){e.stopPropagation();radar(!B.classList.contains('radar-open'))};
document.addEventListener('click',function(e){if(B.classList.contains('radar-open')&&!e.target.closest('.radar'))radar(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&B.classList.contains('radar-open')){radar(false);tmap.focus()}});
function go(id){var t=document.getElementById(id);if(!t)return;radar(false);t.focus({preventScroll:true});scrollTo({top:t.getBoundingClientRect().top+scrollY,behavior:RM?'auto':'smooth'})}
$$('[data-go]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();go(b.dataset.go)})});
})();
