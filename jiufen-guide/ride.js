function ridePage() {
  const riders = partySize;
  const cars = Math.ceil(riders / 4);
  const bus = 15 * riders;
  const taxi = 220 * cars;
  const local = 73 * riders;
  const cash = n => 'NT$' + n.toLocaleString('en-US',{maximumFractionDigits:2});
  const groupLabel = [riders+' 人合計',riders+'人合計','Party of '+riders];
  const eachLabel = ['每人','1人','Each'];
  const link = (url, labels) => '<a target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(labels[l])+'</a>';
  const map = (query, labels) => link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query),labels);
  const card = (id,title,body) => '<section id="'+id+'" class="card" style="margin:14px 0"><h3>'+bi(title)+'</h3>'+body+'</section>';
  const list = rows => '<ul class="ride-items">'+rows.map(r=>'<li>'+bi(r)+'</li>').join('')+'</ul>';
  const actions = links => '<div class="links">'+links.join(' ')+'</div>';
  const table = (head,rows) => '<div style="overflow-x:auto"><table style="width:100%;font-variant-numeric:tabular-nums"><thead><tr>'+
    head.map(h=>'<th scope="col">'+bi(h)+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(cells=>'<tr>'+cells.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const trainTypes = {
    '區間':['區間','普通','Local'],'區間快':['區間快','区間快','Rapid Local'],'莒光':['莒光','莒光','Chu-Kuang'],
    '自強':['自強','自強','Tze-Chiang'],'自強3000':['自強 3000','自強3000','EMU3000'],'普悠瑪':['普悠瑪','普悠瑪','Puyuma'],
    '太魯閣':['太魯閣','太魯閣','Taroko']
  };
  function trains(rows, inbound) {
    const head = [['車次','列車','Train'],inbound?['瑞芳開','瑞芳発','Ruifang dep.']:['臺北開','台北発','Taipei dep.'],inbound?['臺北到','台北着','Taipei arr.']:['瑞芳到','瑞芳着','Ruifang arr.'],['全票／團費','運賃／合計','Each / group']];
    return table(head,rows.map(([id,start,end,type,price])=>{
      const url='https://tip.railway.gov.tw/tra-tip-web/tip/tip001/tip112/querybytrainno?rideDate=2026%2F12%2F13&trainNo='+encodeURIComponent(id);
      const key=Object.keys(trainTypes).reverse().find(k=>String(type).replaceAll(' ','').includes(k));
      const typeLabel=key?trainTypes[key][l]:type;
      return [link(url,[id,id,id])+'<small class="sub">'+esc(typeLabel)+'</small>',esc(start),esc(end)+(end<start?'<small class="sub">12/14</small>':''),cash(price)+'<small class="sub">'+cash(price*riders)+'</small>'];
    }));
  }
  const sourceLine = () => actions([
    link(railEvidence.timetable,['台鐵官方時刻表','台鉄公式時刻表','Official TRA timetable']),
    link(railEvidence.datedFile,['12/13 班表原始檔','12月13日の時刻表データ','Dec 13 schedule data']),
    link(railEvidence.fares,['票價參考','運賃','Fare guide'])
  ]);
  const rankSource = link('https://www.ruifang.ntpc.gov.tw/home.jsp?id=3a22ad251d23c6c5',['瑞芳區公所運價與乘車點','区公所の料金・乗り場','Official fares & ranks']);
  const ranks=[
    ['新北市瑞芳區汽車路93-1號',['九份派出所前','九份派出所前','Jiufen Police Station'],['汽車路 93-1 號，派出所斜對面。','汽車路93-1号、交番の斜め向かい。','93-1 Qiche Road, diagonally opposite the police station.']],
    ['基山觀海亭 九份 新北市瑞芳區汽車路',['九份老街舊道口','九份老街旧道口','Old Street entrance'],['基山街與汽車路口，找觀海亭旁的招呼站。','基山街と汽車路の交差点、観海亭そば。','At Jishan Street and Qiche Road, by the sea-view pavilion.']],
    ['隔頂公車站 新北市瑞芳區',['九份隔頂候車亭','九份隔頂バス待合所','Geding shelter'],['往金瓜石方向，隔頂停車場旁的候車亭。','金瓜石方面、隔頂駐車場横の待合所。','Toward Jinguashi, by the shelter beside Geding car park.']]
  ];
  const rankList='<ul>'+ranks.map(([q,n,h])=>'<li>'+map(q,n)+'<div>'+bi(h)+'</div></li>').join('')+'</ul>';
  const fareRows = entries => entries.map(([name,total])=>[bi(name),cash(total/riders),cash(total)]);
  const amountHeaders = [['路段／搭法','区間・手段','Journey'],eachLabel,groupLabel];
  const single = [
    [['台北－瑞芳區間車','台北〜瑞芳・普通','Local train'],local],
    [['瑞芳－九份公車','瑞芳〜九份・バス','Mountain bus'],bus],
    [['瑞芳－九份日間計程車','瑞芳〜九份・日中タクシー','Daytime mountain taxi'],taxi],
    [['區間車＋公車上山','普通＋バス','Local train + bus'],local+bus],
    [['區間車＋計程車上山','普通＋タクシー','Local train + taxi'],local+taxi]
  ];
  const round = [
    [['上下山都搭公車','往復バス','Bus both ways'],2*(local+bus)],
    [['一趟計程車、一趟公車','タクシー＋バス','One taxi leg, one bus leg'],2*local+taxi+bus],
    [['上下山都搭計程車','往復タクシー','Taxi both ways'],2*(local+taxi)]
  ];
  return groupControl()+card('t0',['11 點多抵達九份','11時台に九份着','Arrive in Jiufen before noon'],
    list([['10:05 台北車站搭區間快 4026，10:44 到瑞芳。','台北駅10:05発の区間快4026、瑞芳10:44着。','Take Rapid Local 4026 at 10:05 from Taipei Main, arriving at Ruifang at 10:44.'],
    ['瑞芳前站搭排班車，預估 11:05–11:25 到九份；週日候車和路況會影響抵達時間。','瑞芳駅正面からタクシーへ。九份は11:05〜11:25着の目安。休日は混雑も。','Take a taxi from the front exit. Estimated arrival 11:05–11:25, depending on queues and traffic.']]))+
    card('t1',['去程｜10:30–15:00 抵達瑞芳','往路｜10:30〜15:00に瑞芳着','Outbound · arrive at Ruifang 10:30–15:00'],
      '<p>'+bi(['12/13（日）台北車站直達；瑞芳下車後另轉公車或計程車。','12月13日（日）台北駅から直通。瑞芳でバスかタクシーに乗り換え。','Sunday 13 Dec · direct from Taipei Main. Transfer in Ruifang for Jiufen.'])+'</p>'+
      trains(railOutbound,false)+sourceLine())+
    card('t2',['瑞芳與九份｜計程車','瑞芳と九份｜タクシー','Between Ruifang & Jiufen · taxis'],
      list([['日間每車 NT$220；23:00–06:00 每車 NT$240。','日中1台NT$220、23:00〜06:00は1台NT$240。','NT$220 per car by day, NT$240 from 23:00–06:00.'],
        [riders+' 人按每車最多 4 位乘客估算，共 '+cars+' 車。日間單趟 '+cash(taxi)+'，平均 '+cash(taxi/riders)+'／人。',riders+'人、乗客4人までの車で'+cars+'台。日中片道計'+cash(taxi)+'、1人平均'+cash(taxi/riders)+'。',riders+' travelers need '+cars+' car(s) at up to four passengers each. One daytime leg costs '+cash(taxi)+' total, '+cash(taxi/riders)+' per person.'],
        ['上山從瑞芳車站前站廣場排班，車程約 15–20 分。','瑞芳駅正面広場から約15〜20分。','Queue at the front plaza of Ruifang station. The ride takes about 15–20 minutes.']])+
      actions([map('新北市瑞芳區明燈路三段82號 瑞芳火車站',['瑞芳上山乘車點','瑞芳の乗り場','Ruifang pickup'])])+
      '<h4>'+bi(['下山候車點 · 點地名開 Google Maps','下りの乗り場 · 地名で地図を開く','Downhill ranks · tap a name for Google Maps'])+'</h4>'+rankList+
      '<p>'+bi(['現場依序候車。若車輛不足，可改搭 965。','現地で順番に乗車。空車がなければ965番バスへ。','Queue at the rank. If there are too few taxis, use bus 965.'])+'</p>'+
      actions([rankSource])+
      '<details id="outside-rank"><summary>'+bi(['若延伸去水湳洞','水湳洞へ足を延ばす場合','Continuing to Shuinandong'])+'</summary><p>'+bi(['區公所另列水湳洞停車場，位在九份老街以外；回瑞芳請先確認當地車資。','区公所は老街外の水湳洞駐車場も案内。瑞芳への料金は現地で確認を。','The district also lists Shuinandong car park, outside Jiufen Old Street. Confirm its fare to Ruifang locally.'])+'</p>'+map('新北市瑞芳區 水湳洞停車場',['水湳洞停車場地圖','水湳洞駐車場の地図','Shuinandong car park map'])+'</details>')+
    card('t3',['瑞芳與九份｜965 公車','瑞芳と九份｜965番バス','Between Ruifang & Jiufen · bus 965'],
      list([['單程 NT$15／人，'+riders+' 人 '+cash(bus)+'。車程約 15–25 分，另計候車。','片道1人NT$15、'+riders+'人で'+cash(bus)+'。乗車約15〜25分。','NT$15 each way, '+cash(bus)+' for '+riders+'. Ride about 15–25 minutes, plus waiting.'],
      ['上山：瑞芳前站左轉約 250 公尺，在區民廣場搭往金瓜石。','往路：瑞芳駅正面を左へ約250m。区民広場から金瓜石行き。','Uphill · Walk left 250 m to District Square and board toward Jinguashi.'],
      ['下山：九份老街搭往板橋方向，在瑞芳火車站下車。','復路：九份老街から板橋行きで瑞芳駅下車。','Downhill · Take a Banqiao-bound bus from Jiufen Old Street to Ruifang Station.'],
      ['假日表列府中、金瓜石兩端 07:00–21:00 整點有班次。瑞芳和九份為中途站，查看即時到站。','休日は府中・金瓜石から07:00〜21:00の毎正時に便あり。途中の瑞芳・九份は接近情報を確認。','Weekend departures include hourly services from both termini, 07:00–21:00. Check live arrivals at the intermediate stops.']])+
      actions([map('瑞芳 區民廣場 公車站',['區民廣場地圖','区民広場の地図','District Square map']),link('https://ebus.gov.taipei/EBus/VsSimpleMap?routeid=0400096500',['965 即時到站','965番の接近情報','Live bus 965']),link('https://www.taiwantrip.com.tw/Frontend/Bustime/TimeTable/R0111',['假日班表與票價','休日ダイヤ・運賃','Weekend timetable & fare'])]))+
    card('t4',['回程｜15:00 起瑞芳出發','復路｜15:00以降に瑞芳発','Return · Ruifang departures from 15:00'],
      '<p>'+bi(['建議提早 45–60 分從老街下山，週日再加候車時間。','列車の45〜60分前に老街を出発するのが目安。休日は待ち時間も考慮。','Aim to leave Jiufen 45–60 minutes before the train. Allow extra time for Sunday queues.'])+'</p>'+
      '<details id="return-trains"><summary>'+bi(['展開 21 班｜15:10 首班・23:29 末班','全21本｜15:10〜最終23:29','Show 21 departures · 15:10 to 23:29'])+'</summary>'+trains(railInbound,true)+'</details>'+sourceLine())+
    card('t5',['交通預算｜單趟','交通費｜片道','One-way budget'],table(amountHeaders,fareRows(single)))+
    card('t6',['交通預算｜台北往返九份','交通費｜台北と九份の往復','Round-trip budget'],table(amountHeaders,fareRows(round))+
      '<p>'+bi(['按區間車全票、日間計程車試算；其他車種請見上方車次票價。','普通列車の大人運賃・日中のタクシーで計算。他の列車は上の運賃欄へ。','Based on adult local-train fares and daytime taxis. Other train fares appear in the timetable.'])+'</p>');
}
