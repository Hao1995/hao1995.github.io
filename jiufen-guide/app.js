const words={title:['九份山城散步','九份を歩く','Walk Jiufen'],intro:['沿基山街吃小點，轉進豎崎路的紅燈籠，再找個窗邊看海。','基山街で食べ歩き、豎崎路の赤い提灯を抜けて、海が見える窓辺へ。','Graze along Jishan Street, follow the red lanterns, then find a window by the sea.'],start:['打開今日行程','今日の旅程を見る','Explore the itinerary'],route:['推薦行程','モデルコース','Itinerary'],near:['附近有什麼','周辺スポット','Explore nearby'],ride:['交通與費用','交通と料金','Getting there'],all:['全部','すべて','All'],food:['吃喝','グルメ','Food & tea'],view:['散步看景','散策・景色','Sights'],more:['點餐、費用與注意事項','注文・料金・注意点','Orders, costs & tips'],order:['體驗／點餐','体験・注文','Try'],cost:['費用','料金','Cost'],access:['怎麼到','アクセス','Access'],caution:['旅客回饋與提醒','口コミ・注意点','Feedback & tips'],source:['查閱來源','出典を見る','Source'],map:['開啟地圖','地図を開く','Google Maps'],stop:['查看地點','スポット詳細','Place details'],note:['以下是建議停留時間，可依天氣和人潮調整。車班請看「交通與費用」。','時刻は散策の目安です。天気や混雑に合わせて調整を。運行情報は「交通と料金」へ。','These are suggested stops and times. Check Getting there for transport schedules.']};
Object.assign(words,{
 meal:['正餐合菜','食事・台湾料理','Meals'],snack:['小吃','屋台グルメ','Snacks'],tea:['茶飲','お茶','Tea'],
 other:['同類店家','同じカテゴリー','More options']
});
function kindOf(p){return p.kind||p.type}
function matchesPlace(p,i){return filter==='all'||kindOf(p)===filter||(filter==='snack'&&[9,10].includes(i))}
function browseKind(kind){filter=kind;jump('near')}
let l=Number(localStorage.getItem('jiufen-language')||0),tab='route',filter='all';if(![0,1,2].includes(l))l=0;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function bi(x){return esc(x[l])+(l!==2?'<small class="sub" lang="en">'+esc(x[2])+'</small>':'')}
function mainText(k){return esc(words[k][l])}
function jump(t){tab=t;render();document.getElementById('heading').scrollIntoView()}
function place(i){if(tab!=='near'||!matchesPlace(places[i],i))filter='all';jump('near');let a=document.getElementById('p'+i);a.querySelector('details').open=true;a.scrollIntoView()}
function render(){
 document.documentElement.lang=['zh-Hant','ja','en'][l];lang.value=l;
 document.querySelectorAll('[data-t]').forEach(e=>{let k=e.dataset.t;e.innerHTML=k==='title'?mainText(k):bi(words[k])});
 tabs.innerHTML=['route','near','ride'].map(k=>'<button class="'+(tab===k?'active':'')+'" onclick="jump(\''+k+'\')">'+bi(words[k])+'</button>').join('');
 let h='<h2 id="heading">'+bi(words[tab])+'</h2>';
 if(tab==='route')h+=groupControl()+routePage();
 if(tab==='near')h+=groupControl()+'<div class="filters">'+['all','meal','snack','tea','view'].map(f=>'<button class="'+(f===filter?'active':'')+'" onclick="filter=\''+f+'\';render()">'+bi(words[f])+'</button>').join('')+'</div>'+nearbyMap()+'<div class="grid">'+places.map((p,i)=>{if(!matchesPlace(p,i))return '';return '<section class="card" id="p'+i+'"><img class="card-thumb" alt="" loading="lazy" src="stop-'+i+'.svg"><div class="eyebrow">'+mainText(kindOf(p))+'</div><h3>'+bi(p.name)+'</h3><p>'+bi(p.why)+'</p><details><summary>'+bi(words.more)+'</summary>'+['order','cost','caution','access'].map(k=>'<p><b>'+mainText(k)+'</b><br>'+bi(p[k])+(k==='cost'?groupFood(i):'')+'</p>').join('')+'</details><div class="links"><a class="map" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.map)+'">'+mainText('map')+'</a><a target="_blank" rel="noopener" href="'+esc(p.source)+'">' +mainText('source')+'</a>'+(p.reviewSource?'<a target="_blank" rel="noopener" href="'+esc(p.reviewSource)+'">'+esc(['用餐評價','口コミ','Reviews'][l])+'</a>':'')+'</div></section>'}).join('')+'</div>';
 if(tab==='ride')h+=ridePage();
 content.innerHTML=h;
 if(tab==='near')restoreWalkCenter();
}
lang.onchange=()=>{const nodes=[...document.querySelectorAll('article section[id],article div[id],#heading,figure,h1')];let anchor=nodes.find(n=>n.getBoundingClientRect().bottom>126),key=anchor?.id,tag=anchor?.tagName,top=anchor?.getBoundingClientRect().top;const open=[...document.querySelectorAll('details[open]')].map(x=>x.id||x.parentElement.id);l=Number(lang.value);localStorage.setItem('jiufen-language',l);render();open.forEach(id=>{let e=document.getElementById(id);if(e)(e.matches('details')?e:e.querySelector('details')).open=true});anchor=key?document.getElementById(key):tag?document.querySelector(tag):null;if(anchor)scrollBy(0,anchor.getBoundingClientRect().top-top)};render()
