'use strict';
// Dates belong to the fictional world. Mark the limits of garrisons explicitly,
// especially where a port was taken without conquest of the countryside.
// [starting year, ending year (exclusive), power, authority, account, optional rule]
const Marches=(()=>{
 const districts={
  normandy:['Normandy','france',.9,49.34,[1066,1204,'britain','The Norman dukes','William wins England. At Rouen, the new English king still owes homage to the king of France for his duchy. In 1204 a French siege separates the two shores.']],
  aquitaine:['Aquitaine','france',-.58,44.85,[1154,1453,'britain','The English king as duke','Eleanor’s marriage ties the duchy to a king across the Channel. Bordeaux keeps its privileges. The colour marks the ducal claim, which shrinks towards the coast as French armies retake the interior.']],
  buda:['Buda','danube',19.04,47.49,[1541,1686,'ottoman','Ottoman province of Buda','A garrison on the Danube gives the sultan the centre of Hungary. Other rulers hold the west and Transylvania. The siege of 1686 ends Ottoman government here.']],
  algiers:['Algiers','maghreb',3.06,36.75,[1830,1847,'france','French coastal garrisons','The expedition takes the harbour. Beyond the coastal posts, French orders reach only as far as a column can march. Morocco remains beyond their reach.']],
  algeria:['Northern Algeria','maghreb',3.06,36.75,[1847,1958,'france','French Algeria','The defeat of organised resistance brings the northern countryside under military administration. Land seizures benefit settlers. An independence war ends French rule in this timeline in 1958.']],
  sennar:['Sennar','nile',33.6,13.55,[1821,1885,'egypt','Egyptian governors','Rulers in Cairo impose military levies in the Nile towns. The army takes captives south of the new garrisons. The Mahdist revolt breaks this chain of command.'],[1885,1898,'mahdists','Mahdist state','The capture of Khartoum puts orders from Cairo beyond the river towns. The new rulers raise troops and impose their own levies.']],
  zambezi:['Lower Zambezi','mozambique',35.1,-17.4,[1560,1975,'portugal','Portuguese grants on the Zambezi','Portugal claims the river estates. Armed families hold much of the land and negotiate with chiefs upriver. The grant system gives Lisbon no right to speak for the independent towns around Kilwa.']],
  haiti:['Western Hispaniola','caribbean',-72.34,18.57,[1492,1697,'spain','Spanish colonial claim','Settlers occupy the coast. Epidemics and coerced labour tear towns apart. Survivors and escaped captives build communities beyond the reach of the garrisons.'],[1697,1804,'france','Saint-Domingue','France claims the western plantations. A revolution led by enslaved people breaks the planters’ power and defeats the army sent to restore French rule.'],[1804,2001,'haitian','Independent Haiti','The army that secured independence must now answer a harder question. Do people who fought slavery have to stay on the estates to feed the new state? The answer shapes the countryside long after the French leave.']],
  jamaica:['Jamaica','caribbean',-76.8,18.02,[1509,1655,'spain','Spanish Jamaica','The Spanish establish towns and ranches. When England invades, people escaping enslavement retreat to the mountains.'],[1655,1838,'britain','British Jamaica','British planters depend on enslaved workers and imported troops. Maroon settlements in the hills force the colonial government to negotiate.'],[1838,1854,'britain','British Jamaica','A stronger planter army holds the ports for another sixteen years. Maroon leaders offer sanctuary to families escaping the estates.','caribbean'],[1838,2001,'jamaican','Jamaican government','In this history independence and the end of plantation rule come together. Kingston has to negotiate with mountain settlements which kept their own arms.']],
  cuba:['Cuba','caribbean',-82.36,23.11,[1511,1838,'spain','Spanish Cuba','Havana guards the crossing to Spain. A rich plantation elite wants imperial protection against revolt even as merchants in the port demand the freedom to trade elsewhere.'],[1838,1854,'spain','Spanish Cuba','Military credit keeps the plantation regime under Madrid for another generation. The western ports finally break away in 1854.','caribbean'],[1838,2001,'cuban','Cuban government','An independent government at Havana can decide which fleets may use the harbour. Control of the estates is contested long after the Spanish flag comes down.']],
  mapuche:['Mapuche country','chile',-73.25,-38.43,[1000,2001,'mapuche','Mapuche communities','Local communities defend the country south of the Biobío. The colour marks the limits of outside rule. There is no single capital to occupy or ruler who can surrender the territory.']],
  temuco:['Temuco','chile',-72.59,-38.74,[1883,1892,'chile','Chilean army positions','Santiago supplies a string of forts on the lowland roads. The army cannot turn its hold on the towns into permanent control of the surrounding country.']],
  panipat:['Delhi','plain',77.2,28.61,[1398,1399,'timurid','Timur’s field army','Occupation lasts a campaigning season. It takes much longer to restore the markets and bring families back into the city.','north']],
  kashmir:['Kashmir valley','indus',74.8,34.08,[1000,1876,'kashmir','Courts of the Kashmir valley','A ruler who controls the Punjab cannot automatically provision an army over the passes. Valley officials can bargain separately with plains merchants and upland chiefs.','+north']],
  malwa:['Malwa','gujarat',75.78,23.18,[1350,1876,'malwa','Malwa courts','Control of the cotton fields gives these rulers room to deal with both Gujarat and the princes of the upper Deccan. Delhi will have to bargain for entry.','+north']],
  goa:['Goa','deccan',73.88,15.48,[1510,1863,'konkan','Konkan port government','The port can hire its own guards. The prospect of an inland railway gives the town a reason to join a union with the plateau courts.','+bay'],[1510,1863,'portugal','Portuguese Goa','Without the permanent Chola fleet, a Portuguese base here can support other expeditions against the ports of the strait.','bay']],
  taiwanEast:['Taiwan highlands','taiwan',121.38,23.88,[1690,1910,'highland','Independent upland communities','Imperial officials collect grain in the western plain. Survey parties sent into the mountains depend on local guides and military escorts. The final campaigns displace families from their land.']],
  koreanNorth:['Northern Korea','korea',125.76,39.02,[1231,1279,'mongols','Mongol military districts','Mongol field armies take the northern roads. The Goryeo court can retreat to the islands. Destroying the fields cannot force a surrender at sea.']],
  cebuPort:['Cebu harbour','cebu',123.9,10.31,[1565,1826,'spain','Spanish garrison at Cebu','A Spanish fort and its supply ships anchor the colony. The colour covers the island around the port. Garrisons depend on agreements with local rulers.']],
  amurBend:['The Amur bend','baikal',127.5,50.2,[1685,1948,'russia','Russian river forts','The forts can command a river crossing without commanding the forests behind them. The northern railway changes the cost of relinquishing this position.']],
  capePort:['Table Bay','cape',18.42,-33.92,[1652,1806,'dutch','Dutch Cape settlement','A provisioning station grows into farms and a fortified settlement. Settlers dispossess Khoikhoi herders without gaining control of the entire southern interior.']],
  company:['Lower Bengal','bengal',88.32,22.57,[1757,1765,'company','Company garrisons','A trading company backs a claimant and takes the districts near its forts as security. The question now is whether it can collect the land tax across the whole delta.','bay']]
 };
 const common='A common parliament binds the Polish Crown and the Grand Duchy of Lithuania. A landowner can sit in the assembly. Most villagers have no voice in deciding who sends troops.';
 const pieces=[
 ['east','Eastern Belarus','poland',30.33,53.9,1772,'russia','Russia',1910],
 ['galicia','Galicia','poland',24.03,49.84,1772,'habsburg','Habsburg government',1910],
 ['lithuania','Vilnius','baltic',25.28,54.7,1795,'russia','Russia',1910],
 ['ukraine','Right-bank Ukraine','poland',28.47,49.23,1793,'russia','Russia',1910],
 ['west','Greater Poland','poland',16.95,52.41,1793,'prussia','Prussia',1869],
 ['warsaw','Warsaw','poland',21,52.23,1795,'prussia','Prussia',1869]];
 for(const [k,label,parent,x,y,end,owner,name,release] of pieces){
    districts['pl_'+k]=[label,parent,x,y,[1569,end,'commonwealth','Polish–Lithuanian Commonwealth',common],[end,release,owner,name,'The partition of '+end+' puts '+label+' under '+name+'. Families with land on both sides must now answer to different recruiting officers. The old parliament can no longer defend their privileges.'],[release,1948,release===1869?'vistula':'council_'+k,release===1869?'Vistula government':'Provincial self-government','The assembly wins control of its schools and public offices. The army and the right to conduct foreign policy remain disputed until a later settlement.']];
 }
 const colors={prussia:'#849bad',dutch:'#e3a253',vistula:'#dbb878',highland:'#b8bd77',mapuche:'#85ab88',haitian:'#a387ac',jamaican:'#87a96f',cuban:'#d6bc68',mahdists:'#b79463'};
 function active(id,y,v){
   const d=districts[id];if(!d)return;
   const row=d.slice(4).find(([from,to,o,n,t,key])=>{
    if(y<from||y>=to)return false;
    if(!key)return true;
    const e=v.story.get(key.replace('+',''));
    return key.startsWith('+')?(e.year>y||e.yes):(e.year<=y&&!e.yes);
   });
   if(!row)return;
   return {id,name:d[0],parent:d[1],pt:[(d[2]+180)*3,(84-d[3])*3],since:row[0],until:row[1],owner:row[2],authority:row[3],body:row[4],path:districtPaths[id]};
 }
 const all=(y,v)=>Object.keys(districts).map(k=>active(k,y,v)).filter(Boolean);
 const color=k=>colors[k]||Earth.palette(k);
 return {all,active,color,districts};
})();
