// Approximate locations for the illustrated old-town plan. Off-plan stops use their addresses.
const walkingPins = [
  [121.84366,25.10783], [121.84438,25.10875], [121.84365,25.10774],
  [121.84361,25.10863], [121.84341,25.10854], [121.84518,25.10987],
  [121.84018,25.10843], [121.843396,25.108807], [121.845414,25.108830],
  [121.845451,25.109240], [121.845369,25.109422], [121.843789,25.108550],
  [121.84538,25.10937], [121.843969,25.108276], [121.843371,25.108113],
  [121.84293,25.10804], null, null, null, [121.84353,25.10867],
  [121.84338,25.11017], [121.843563,25.108662], null, [121.84408,25.10841],
  [121.84764,25.11182]
];
const walkView = [0, -230, 1360, 630];
const walkArt = `<svg class="walk-art" width="100%" height="100%" viewBox="${walkView.join(' ')}" preserveAspectRatio="none" aria-hidden="true">
  <defs><pattern id="walk-hatch" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M-3 3L3 -3 M0 12L12 0 M9 15L15 9" stroke="#c9d4bb" stroke-width="1"/></pattern></defs>
  <rect x="${walkView[0]}" y="${walkView[1]}" width="${walkView[2]}" height="${walkView[3]}" fill="#e9eddd"/>
  <path fill="url(#walk-hatch)" d="M0 -230H1360V-206Q1260-146 1160-139Q1010-121 945-35Q878 24 780 0C660 70 520 50 440 130S170 150 0 100ZM0 318Q200 240 390 345T1000 300Q1190 239 1360 252V400H0Z"/>
  <g fill="none" stroke="#c1cdb7" stroke-width="1.2">
    <path d="M0 82Q100 4 230 52T500 20 M0 102Q110 19 238 68T525 15 M0 121Q120 34 243 84T545 23 M280 400Q460 324 585 364T930 338 M307 400Q465 341 593 380T950 353"/>
    <path d="M802-32Q1010-52 1100-152T1320-227 M828-16Q1025-35 1118-138T1358-218 M971 350Q1170 295 1360 300 M993 367Q1190 319 1360 319"/>
  </g>
  <g fill="none" stroke="#d2c4a5" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
    <path id="walk-q" d="M104 229Q239 209 296 228T431 237Q515 225 606 219Q679 185 740 158T880 68"/>
    <path id="walk-j" d="M430 285Q469 256 523 260T630 246Q707 215 757 194T832 122L880 68"/>
    <path id="walk-s" d="M550 105Q558 163 606 219L630 246L645 319L651 371"/>
    <path id="walk-east" d="M880 68C932 26 949-48 1006-80S1125-108 1166-146Q1218-187 1259-185T1360-155"/>
  </g>
  <g fill="none" stroke="#fffcf2" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <use href="#walk-q"/><use href="#walk-j"/><use href="#walk-s"/><use href="#walk-east"/>
  </g>
</svg>`;
const mapWords = {
  title:['九份散步地圖','九份の散策マップ','Jiufen walking map'],
  caption:['編號對應下方地點。位置與街道為示意，可放大並拖曳地圖。','番号は下の場所一覧に対応。位置と道路は概略です。拡大・ドラッグできます。','Numbers match the places below. Streets and locations are approximate. Zoom in and drag to explore.'],
  plus:['放大','拡大','Zoom in'],minus:['縮小','縮小','Zoom out'],
  reset:['全圖','全体','Fit'],other:['地圖延伸地點','周辺の立ち寄り先','More places on Google Maps']
};
let walkZoom=1,walkFocus=[.5,.5],walkObserver;
function nearbyMap() {
  const visible=places.map((p,i)=>({p,i})).filter(({p,i})=>matchesPlace(p,i));
  const local=visible.filter(({i})=>walkingPins[i]);
  const others=visible.filter(({i})=>!walkingPins[i]);
  const marker=({p,i})=>{
    const [lng,lat]=walkingPins[i];
    const [left,top,width,height]=walkView;
    const x=((lng-121.83948)*1000/.00648-left)/width;
    const y=((25.11032-lat)*400/.00324-top)/height;
    return '<div class="walk-pin '+(p.type==='view'?'view':'food')+'" data-x="'+x+'" data-y="'+y+'" style="left:'+x*100+'%;top:'+y*100+'%"><i></i><b></b><button title="'+esc(p.name[l])+'" aria-label="'+esc(p.name[l])+'" onclick="place('+i+')">'+(i+1)+'</button></div>';
  };
  const name=({p,i})=>'<button class="walk-key '+(p.type==='view'?'view':'food')+'" onclick="place('+i+')"><b>'+(i+1)+'</b><span>'+bi(p.name)+'</span></button>';
  const off=({p})=>'<a rel="noopener" target="_blank" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.map)+'">'+bi(p.name)+'</a>';
  const control=(step,txt,label)=>'<button type="button" aria-label="'+esc(label[l])+'" onclick="zoomWalk('+step+')">'+txt+'</button>';
  return '<section id="walking-map" class="walking-map"><div class="walk-top"><strong>'+bi(mapWords.title)+'</strong>'+
    '<div class="walk-tools">'+control(-1,'−',mapWords.minus)+control(1,'+',mapWords.plus)+control(0,mapWords.reset[l],mapWords.reset)+'</div></div>'+
    '<div class="walk-window" tabindex="0" aria-label="'+esc(mapWords.title[l])+'" onscroll="saveWalkCenter(this)" onpointerdown="walkDrag(event)"><div class="walk-surface" style="width:'+walkZoom*100+'%;height:'+walkZoom*100+'%">'+walkArt+
    '<span class="walk-north">N ↑</span>'+local.map(marker).join('')+'</div></div>'+
    '<div class="walk-caption">'+bi(mapWords.caption)+'</div><div class="walk-keys">'+local.map(name).join('')+'</div>'+
    (others.length?'<div class="walk-outer"><strong>'+bi(mapWords.other)+'</strong><div>'+others.map(off).join('')+'</div></div>':'')+'</section>';
}
// Match each number to the nearest unoccupied grid cell. Leaders terminate at the real pin.
function layoutWalk(surface) {
  const w=surface.clientWidth,h=surface.clientHeight;
  if(!w||!h)return;
  const cols=Math.max(1,Math.floor(w/36)),rows=Math.max(1,Math.floor(h/36));
  const cells=Array.from({length:cols*rows},(_,n)=>[(n%cols+.5)*w/cols,(Math.floor(n/cols)+.5)*h/rows]);
  surface.querySelectorAll('.walk-pin').forEach(pin=>{
    if(!cells.length)return;
    const x=Number(pin.dataset.x)*w,y=Number(pin.dataset.y)*h;
    let best=0;
    for(let j=1;j<cells.length;j++){
      if(Math.hypot(cells[j][0]-x,cells[j][1]-y)<Math.hypot(cells[best][0]-x,cells[best][1]-y))best=j;
    }
    const [cx,cy]=cells.splice(best,1)[0],dx=cx-x,dy=cy-y;
    pin.style.setProperty('--dx',dx+'px');pin.style.setProperty('--dy',dy+'px');
    const line=pin.firstElementChild;
    line.style.width=Math.hypot(dx,dy)+'px';line.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';
  });
}
function saveWalkCenter(v){
  if(v&&v.scrollWidth&&v.scrollHeight)walkFocus=[(v.scrollLeft+v.clientWidth/2)/v.scrollWidth,(v.scrollTop+v.clientHeight/2)/v.scrollHeight];
}
function restoreWalkCenter(){
  const v=document.querySelector('.walk-window');
  if(!v)return;
  const s=v.firstElementChild;
  layoutWalk(s);
  if(walkObserver)walkObserver.disconnect();
  if(typeof ResizeObserver==='function'){
    walkObserver=new ResizeObserver(()=>layoutWalk(s));walkObserver.observe(s);
  }
  v.scrollLeft=walkFocus[0]*v.scrollWidth-v.clientWidth/2;v.scrollTop=walkFocus[1]*v.scrollHeight-v.clientHeight/2;
}
function zoomWalk(step){
  const v=document.querySelector('.walk-window');
  if(!v)return;
  saveWalkCenter(v);
  walkZoom=step===0?1:Math.min(4,Math.max(1,walkZoom+step*.5));
  if(step===0)walkFocus=[.5,.5];
  const s=v.firstElementChild;s.style.width=s.style.height=walkZoom*100+'%';
  restoreWalkCenter();
}
function walkDrag(event){
  if(event.pointerType!=='mouse'||event.button!==0||event.target.closest('button')||walkZoom===1)return;
  const v=event.currentTarget,left=v.scrollLeft,top=v.scrollTop,startX=event.clientX,startY=event.clientY;
  v.setPointerCapture(event.pointerId);
  v.onpointermove=e=>{v.scrollLeft=left+startX-e.clientX;v.scrollTop=top+startY-e.clientY};
  v.onlostpointercapture=()=>{v.onpointermove=null;v.onlostpointercapture=null};
}
