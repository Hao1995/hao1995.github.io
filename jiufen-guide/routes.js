const walks = [
 {art:'food',title:['老街吃一圈','老街グルメさんぽ','Old Street food walk'],tip:['一起點桌菜，再分食草仔粿、芋圓。','台湾料理を囲み、草餅と芋圓を食べ歩き。','Share lunch, then graze on rice cakes and taro balls.'],times:['11:20','11:45','13:15','14:00','15:00'],ids:[5,0,1,2,4],end:'15:45'},
 {art:'tea',title:['雨天喝茶看戲','雨の日の茶館と映画館','Tea & cinema'],tip:['把午後留給老戲院和一壺熱茶，室外路段有石階。','午後は映画館と温かいお茶。屋外の移動は石段を通ります。','Linger in the cinema and teahouse. Outdoor steps connect the stops.'],times:['11:20','11:45','13:15','14:00'],ids:[1,8,4,3],end:'15:30'},
 {art:'park',title:['山海散步線','海を望む散歩道','Coastal hillside walk'],tip:['先看海、吃午餐，再沿輕便路走到頌德公園。','海を見て昼食をとり、軽便路から頌徳公園へ。','Start with the bay, stop for lunch and follow Qingbian Road to the park.'],times:['11:20','11:50','13:15','14:00','15:15'],ids:[5,7,4,6,12],end:'15:45'}
];
let selectedWalk=0;
function chooseWalk(n){selectedWalk=n;render();document.getElementById('walk'+n).focus({preventScroll:true})}
function routePage(){
 const choices=walks.map((w,i)=>'<button id="walk'+i+'" class="choice" aria-pressed="'+(i===selectedWalk)+'" onclick="chooseWalk('+i+')"><img alt="" src="route-'+w.art+'.svg"><span>'+bi(w.title)+'<time>11:20 – '+w.end+'</time></span></button>').join('');
 const walk=walks[selectedWalk];
 const rows=walk.ids.map((id,n)=>{const p=places[id];return '<section class="row" id="r'+n+'"><div class="stop-visual"><img src="stop-'+id+'.svg" alt=""><time class="time">'+walk.times[n]+'</time></div><div><h3>'+bi(p.name)+'</h3><p>'+bi(p.cost)+groupFood(id)+'</p><button class="inline" onclick="place('+id+')">'+bi(words.stop)+'</button>'+(p.type==='food'?' <button class="related" onclick="browseKind(\''+kindOf(p)+'\')">'+bi(words.other)+'</button>':'')+'</div></section>'}).join('');
 return '<div class="choices" id="walkOptions">'+choices+'</div><div class="rail" id="walkTip">'+bi(walk.tip)+'</div>'+rows+'<p class="endnote">'+bi(['時間為建議停留節奏，11 點多抵達即可順延。','時刻は目安です。11時台の到着に合わせて調整を。','Times are flexible. Shift the stops to match your late-morning arrival.'])+'</p>';
}
