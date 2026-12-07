export const DARTS = [
  {id:'brass',name:'Brass Rookie',grade:'入門',price:0,speed:1,zone:8,color:'#d2a372',text:'黃銅鏢身及象牙白鏢翼。'},
  {id:'silver',name:'Silver Vector',grade:'精良',price:450,speed:.94,zone:10,color:'#75d8dc',text:'銀色車削鏢身及青藍鏢翼。'},
  {id:'carbon',name:'Carbon Strike',grade:'稀有',price:1200,speed:.88,zone:12,color:'#c2ed79',text:'石墨色鏢身及螢光青鏢翼。'},
  {id:'phantom',name:'Phantom X',grade:'史詩',price:3000,speed:.83,zone:14,color:'#ba9cf5',text:'啞黑鏢身及深紫競賽鏢翼。'},
  {id:'apex',name:'Apex Champion',grade:'傳奇',price:6500,speed:.78,zone:16,color:'#f2b958',text:'金色鈦系外觀及橙紅競賽鏢翼。'},
  {id:'crown',name:'Grand Final Edition',grade:'賽事限定',price:null,speed:.79,zone:16,color:'#ffd98b',text:'世界總決賽冠軍專屬飛鏢。'}
];
export const PARTS = [
  {id:'barrel',label:'Barrel · 鏢身',name:'Micro Groove',stat:'precision',description:'減少水平及垂直偏移',price:300},
  {id:'shaft',label:'Shaft · 鏢桿',name:'Carbon Link',stat:'stability',description:'減少飛行偏移',price:420},
  {id:'flight',label:'Flight · 鏢翼',name:'Stable Wing',stat:'control',description:'減慢雙軸指針',price:520},
  {id:'tip',label:'Tip · 鏢針',name:'Flex Point',stat:'forgiveness',description:'擴大 Perfect Zone',price:620},
  {id:'jade',slot:'flight',label:'Flight · 鏢翼',name:'Harbour Jade',stat:'control',description:'減慢雙軸指針 · 香港冠軍限定',price:null}
];

export function gearFor(profile) {
  const dart = DARTS.find(item => item.id === profile.equipped) ?? DARTS[0];
  const level = DARTS.indexOf(dart);
  return {...dart, speed:dart.speed * (profile.parts.flight ? .97 : 1),
    zone:dart.zone + (profile.parts.tip ? 2 : 0),
    control:level + (profile.parts.barrel ? 2 : 0),
    stability:level + (profile.parts.shaft ? 2 : 0)};
}

export function buy(profile, id) {
  const dart = DARTS.find(item => item.id === id);
  const item = dart ?? PARTS.find(part => part.id === id);
  const owned = dart ? profile.owned : profile.ownedParts;
  if (!item || owned.includes(id) || !Number.isFinite(item.price) || profile.gold < item.price) return false;
  profile.gold -= item.price;
  owned.push(id);
  transaction(profile,'購入 ' + item.name,-item.price);
  return true;
}

export function transaction(profile, label, amount) {
  profile.ledger.unshift({label,amount,date:new Date().toISOString()});
  profile.ledger.length = Math.min(profile.ledger.length,100);
}
