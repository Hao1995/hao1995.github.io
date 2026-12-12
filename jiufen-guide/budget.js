const savedParty=Number(localStorage.getItem('jiufen-party'));
let partySize=Number.isSafeInteger(savedParty)&&savedParty>=1&&savedParty<=999?savedParty:6;
function groupControl(){
 return '<div class="group-control" id="party-control"><label for="party-count">'+bi(['同行人數','旅行人数','Group size'])+'</label><button type="button" aria-label="'+esc(['減少一人','1人減らす','Remove one traveler'][l])+'" onclick="changeParty(partySize-1)">−</button><input id="party-count" type="number" step="1" min="1" max="999" inputmode="numeric" value="'+partySize+'" onchange="changeParty(this.value)"><button type="button" aria-label="'+esc(['增加一人','1人増やす','Add one traveler'][l])+'" onclick="changeParty(partySize+1)">+</button></div>';
}
function changeParty(value){
 const n=Number(value);
 if(!Number.isSafeInteger(n)||n<1||n>999){document.getElementById('party-count').value=partySize;return}
 const opened=[...document.querySelectorAll('details[open]')].map(el=>el.id||el.parentElement.id);
 partySize=n;localStorage.setItem('jiufen-party',n);render();
 for(const id of opened){const el=document.getElementById(id);if(el){const d=el.matches('details')?el:el.querySelector('details');if(d)d.open=true}}
}
const portions={
 1:[20,20],2:[60,60],3:[350,350],8:[250,250],9:[100,200],10:[105,105],
 11:[60,75],12:[50,50],13:[55,65],15:[50,50],17:[400,700],19:[350,350]
};
function groupFood(i){
 const prices=portions[i];
 if(!prices){
  const amount=n=>'NT$'+Math.ceil(n).toLocaleString('en-US');
  let shared;
  if(i===0)shared=[900,['三道菜平分','3品をシェア','Three shared dishes']];
  if(i===16)shared=[1260,['一雞一魚平分','丸鶏と魚をシェア','One chicken and one fish']];
  if(i===20)shared=[680+10*partySize,['三道菜＋每人一碗飯','3品＋ご飯を1人1杯','Three dishes + rice for each person']];
  if(shared)return '<span class="party-est">'+bi([shared[1][0]+'：共 '+amount(shared[0])+'，'+partySize+' 人約 '+amount(shared[0]/partySize)+'／人',shared[1][1]+'：合計 '+amount(shared[0])+'、'+partySize+'人で約 '+amount(shared[0]/partySize)+'／人',shared[1][2]+' · '+amount(shared[0])+' total, about '+amount(shared[0]/partySize)+' each for '+partySize])+'</span>';
  return '';
 }
 const money=n=>'NT$'+(n*partySize).toLocaleString('en-US');
 const total=money(prices[0])+(prices[0]===prices[1]?'':'–'+money(prices[1]));
 return '<span class="party-est">'+bi([partySize+' 人各一份約 '+total,partySize+'人・1人1食で約 '+total,'One each × '+partySize+' ≈ '+total])+'</span>';
}
