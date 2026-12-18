'use strict';
// The units are places you can revisit, not eternal nations. A shared political
// colour is assigned by a dated settlement. Customs and transit are separate.
const Earth = (()=>{
const locations={}, parents=new Set(Object.values(cutlands).map(x=>x[0]));
const offices={...polityNotes,...asiaNotes};
const names={
 arctic:'Arctic North America',usa:'Atlantic seaboard',mexico:'Central Mexico',california:'Alta California',louisiana:'Lower Mississippi',lawrence:'St Lawrence',lakes:'Great Lakes',northwest:'Northwest coast',southeast:'Southeastern woodlands',ohio:'Ohio valley',haudenosaunee:'Finger Lakes',rockies:'Rocky Mountains',guianas:'Guiana coast',plains:'Great Plains',centralamerica:'Central America',isthmus:'Isthmus of Panama',orinoco:'Orinoco',caribbean:'Caribbean islands',granada:'Northern Andes',montevideo:'Eastern bank of the Plate',paraguay:'Upper Paraná',buenosaires:'Western bank of the Plate',andes:'Central Andes',chile:'Chilean coast',patagonia:'Patagonia',pacific:'Central Pacific',atlantic:'Atlantic islands',indianocean:'Indian Ocean islands',southern:'Southern Ocean islands',australia_south:'Southern Australia',australia_north:'Northern Australia',aotearoa:'Aotearoa',hawaii:'Hawaiʻi',melanesia:'Melanesia',papua:'New Guinea',fiji:'Fiji',maghreb:'Maghreb',cape:'Southern Africa',benin:'Bight of Benin',nile:'Upper Nile',sahel:'Lake Chad and the Sahel',senegal:'Lower Senegal',greatlakesafrica:'African Great Lakes',kongo:'Lower Congo',copperbelt:'Zambezi and Copperbelt',swafrica:'Southwestern Africa',centralafrica:'Congo basin',ethiopia:'Ethiopian highlands',guineacoast:'Guinea coast',madagascar:'Madagascar',sahara:'Sahara',mozambique:'Mozambique Channel',horn:'Horn of Africa',niger:'Niger bend',rhine:'German lands',alps:'Alpine passes',danube:'Danube valley',balkans:'Balkans and Aegean',poland:'Poland and eastern plains',scandinavia:'Scandinavia',baltic:'Eastern Baltic',caucasus:'Caucasus',levant:'Levant',mesopotamia:'Mesopotamia',italy:'Italian peninsula',sulawesi:'Sulawesi and the Moluccas',arabia:'Arabia',oman:'Oman',borneo:'Borneo',siam:'Chao Phraya basin',steppe:'Kazakh steppe',tibet:'Tibetan plateau',java:'Java and the Lesser Sundas',nepal:'Central Himalaya',bhutan:'Eastern Himalaya',khwarazm:'Lower Oxus',tarim:'Tarim basin',ferghana:'Ferghana valley',deccan:'The Deccan',dzungaria:'Dzungaria'
};
for(const [id,c] of Object.entries(countries))if(!parents.has(id))locations[id]={id,parent:id,name:names[id]||c.name,path:c.path,pt:c.point};
for(const [id,[parent,name,path,pt]] of Object.entries(cutlands))locations[id]={id,parent,name,path,pt};
const all=Object.values(locations);
const alias={
 kaveri:'Thanjavur Madras Tamil Nadu Chennai Coromandel India Nagapattinam Tanjore Cholas',kedah:'Kadaram Malay Malacca Melaka Malaya Singapore Johor Malaysia Penang Kuala Lumpur',musi:'Palembang Srivijaya Indonesia Sumatra Deli',lanka:'Polonnaruwa Colombo Trincomalee Ceylon',luzon:'Manila Pasig Tondo Philippines',cebu:'Philippines Legazpi Cebu City',southernIslands:'Philippines Jolo',bengal:'Kolkata Calcutta Bangladesh Dhaka Chittagong Satgaon',mysore:'Bangalore Bengaluru',plain:'Delhi Tarain Ajmer Prithviraj Chauhan India Panipat Ghor',indus:'Lahore Peshawar Pakistan Multan Ghazni Ghaznavids Ghurid Punjab Kashmir Sindh Turkic Muslim',kabul:'Balkh Kandahar Afghanistan Hindu Kush',gujarat:'Surat Ahmedabad',song:'Song China Nanjing Yangtze Hangzhou Xiangyang Fancheng Han Fujian Shanghai',yellow:'Kaifeng China Jin Beijing',liaodong:'Manchuria Jilin',tyr:'China Siberia Amur Pacific Maritime',baikal:'Chita Siberia',orkhon:'Mongol Mongolia Chinggis Genghis Khan',korea:'Seoul Goryeo',bhamo:'Burma Myanmar Irrawaddy Bhamo Mandalay Ava Bago',persia:'Iran Tehran',yunnan:'Kunming',dali:'Dali Shan China',siberia:'Russia Siberia',pacificRussia:'Russia Siberia',ceylon:'Sri Lanka',japan:'Tokyo Edo Kyoto Kamakura',java:'Jakarta Batavia Indonesia',borneo:'Brunei Indonesia',barus:'Indonesia Sumatra',andalus:'Spain Al Andalus Seville Granada Cordoba',spain:'Madrid Toledo Castile Aragon Iberia',portugal:'Iberia Lisbon',egypt:'Cairo Alexandria Suez',ottoman:'Turkey Ankara',bosporus:'Turkey Constantinople Byzantine Istanbul Bosphorus',usa:'North America USA Boston New York Chesapeake United States',louisiana:'Louisiana New Orleans America',mexico:'Acapulco Tenochtitlan Aztec Mexico',andes:'Potosí Cusco Lima Peru Inca',rio:'Brazil São Paulo Salvador Bahia',northernPorts:'Brazil Amazon',britain:'London UK Britain England',russia:'Moscow Novgorod Russia',rhine:'Germany Prussia Berlin',hawaii:'Hawaii Honolulu',guangxi:'Vietnam China',viet:'Vietnam Hanoi',arctic:'Greenland Canada Baffin Island'
};
const dyes={chola:'#e6975f',nw_india:'#b899cb',china:'#77aacf',mongols:'#b99760',seljuk:'#c8977c',ilkhan:'#bca07b',liao:'#9bb792',jin:'#e0c57c',spain:'#cd8d78',france:'#acbdd1',portugal:'#94b5a4',britain:'#dbabba',russia:'#c4b98a',usa:'#8eafb0',ottoman:'#b6bf85',byzantine:'#bc9faa',japan:'#e3a799',philippines:'#daaf57',sumatra:'#91b48d',irrawaddy:'#98bcaf',mekong:'#b6ad85',dali:'#dcc894',brazil:'#adc47b',persia:'#d4aa76',company:'#d78c99',sultan:'#92bfaf',mughal:'#80b99e',yuan:'#bea472',ming:'#85babb',afghan:'#afbc88',sri:'#b499ae',coromandel:'#df9f75',delhi:'#bc9ac1',republic:'#92bfd1',korean:'#dd9b8b',laos:'#b49c86',khmer:'#cea064'};
const neutral=['#e2d2a6','#d9c197','#a5b99d','#d1b6a4','#d4c084','#e4cdad','#b5c4a4','#afbbb9','#d2baa9','#b3c9be','#dfc98f','#c2c8a3','#c0bc9b','#bdbaa9','#d9be94','#b2bb92'];
const palette=id=>dyes[id]||neutral[Array.from(id).reduce((v,c)=>(31*v+c.charCodeAt(0))%953,0)%neutral.length];
function authority(o,y,local){
 const a={chola:y<1025?'Chola kingdom':y<1500?'Chola Maritime Empire':y<1946?'Chola Maritime Commonwealth':'Bay Federation',
 nw_india:y<1306?'Ajmer coalition':y<1876?'Northwestern Indian Empire':y<1958?'Northwestern Federation':'Indus and Ganges Federation',
 china:y<1400?'Song court':y<1926?'Chinese Northeastern Empire':'Chinese Union',
 mongols:'Mongol imperial commands',seljuk:'Great Seljuk Empire',ilkhan:'Ilkhanate',liao:'Liao',jin:'Jin',ottoman:'Ottoman state',byzantine:'Byzantine Empire',spain:y<1826?'Spanish Crown':'Spain',france:y<1832?'French Crown':'France',portugal:y<1822?'Portuguese Crown':'Portugal',britain:y<1707?'English Crown':'Britain',russia:'Russia',japan:'Japan',brazil:y<1918?'Brazilian Empire':'Brazilian Federation',persia:'Persia',usa:'United States',irrawaddy:'Irrawaddy Union',mekong:'Mekong Confederation',sumatra:'Sumatran Republic',philippines:'Manila union',company:'Company administration',sultan:'Delhi Sultanate',mughal:'Mughal court',yuan:'Yuan',ming:'Restored Chinese court',afghan:'Kabul government',sri:'Sri Lanka',coromandel:'Coromandel state',delhi:'Delhi Federation',republic:'Chinese Republic',korean:'Independent Korea',khans:'Mongol governments',ghor:'Ghurid rule',viet:'Viet Republic'};
 return a[o]||local;
}
const at=(rows,y)=>{for(let i=rows.length-1;i>=0;i--)if(rows[i][0]<=y)return rows[i]};
for(const region of all){
 const {id,parent,name}=region;
 region.history=annals[id]||overseas[parent];
 if(!region.history?.length)throw Error('Missing chronology for '+id);
 region.alias=[name,id,countries[parent]?.name||'',alias[id]||'',...region.history.map(r=>r[1])].join(' ');
}
// These envelopes indicate administrative reach or a station on the coast.
// They never convert an alliance, loan, or monopoly into a territorial claim.
// These labels distinguish the regional seat of government from control of a
// hinterland. A fort or a treaty port alone never recolours its neighbours.
const shared={
 isthmus:[[1597,'spain'],[1821,'']],caribbean:[[1530,'spain'],[1650,'']],
 montevideo:[[1726,'spain'],[1821,'']],buenosaires:[[1580,'spain'],[1816,'']],
 chile:[[1541,'spain'],[1598,'']],balkans:[[1459,'ottoman'],[1829,'']],
 baltic:[[1721,'russia'],[1928,'']],ireland:[[1801,'britain'],[1922,'']],
 cape:[[1806,'britain'],[1912,'']],atlantic:[[1462,'portugal'],[1975,'']],
 indianocean:[[1770,'france'],[1814,'britain'],[1976,'']],fiji:[[1874,'britain'],[1970,'']],
 australia_south:[[1788,'britain'],[1901,'']],australia_north:[[1824,'britain'],[1901,'']],
 andalus:[[1492,'spain']],spain:[[1492,'spain']],portugal:[[1143,'portugal']],britain:[[1066,'britain']],france:[[1180,'france']],
 ottoman:[[1000,'byzantine'],[1071,''],[1453,'ottoman']],egypt:[[1517,'ottoman'],[1805,'']],levant:[[1516,'ottoman'],[1923,'']],
 mesopotamia:[[1258,'ilkhan'],[1335,''],[1534,'ottoman'],[1623,'persia'],[1638,'ottoman'],[1923,'']],persia:[[1055,'seljuk'],[1157,''],[1221,'mongols'],[1256,'ilkhan'],[1335,'']],
 mexico:[[1521,'spain'],[1821,'']],california:[[1770,'spain'],[1821,'mexico'],[1846,'']],andes:[[1533,'spain'],[1826,'']],
 granada:[[1550,'spain'],[1821,'']],centralamerica:[[1540,'spain'],[1821,'']],rio:[[1549,'portugal'],[1822,'brazil']],
 usa:[[1607,'britain'],[1808,'usa']],lawrence:[[1608,'france'],[1763,'britain'],[1836,'']],louisiana:[[1718,'france'],[1832,'']],
 russia:[[1552,'russia']],siberia:[[1600,'russia']],pacificRussia:[[1750,'russia']]
};
const breaks={
 isthmus:[1821,1830,'The two coasts','Independence leaves the mule road in provincial hands. Merchants at the two ports want a common rate. Each council would prefer the other to pay for keeping the track open.'],
 buenosaires:[1816,1828,'A break at the river mouth','The port claims the right to speak for the inland provinces. Its merchants collect at the harbour, but no collector can make the towns upriver send grain at a price fixed in Buenos Aires.'],
 montevideo:[1821,1828,'Competing claims','A declaration by one army seldom lasts longer than its payroll. Boatmen on the eastern bank demand payment in silver before they put out for the opposite shore.']
};
const until={mongols:1368,ilkhan:1335};
// A chapter heading describes what happened. The authority is who can act.
const localCourts={
 isthmus:[[1821,'Independent isthmian provinces'],[1904,'Isthmian state']],
 montevideo:[[1821,'Disputed eastern bank'],[1828,'Eastern republic']],
 buenosaires:[[1816,'River Plate provinces'],[1828,'Western Plate republic']],
 chile:[[1541,'Spanish settlements and Mapuche territories'],[1818,'Chilean governments']],
 ireland:[[1541,'Kingdom of Ireland'],[1922,'Irish governments']],
 japan:[[1279,'Kamakura'],[1600,'Japanese shogunate'],[1896,'Japan']],
 korea:[[1231,'Goryeo'],[1500,'Korean kingdom'],[1929,'Korean Republic']],
 dali:[[1948,'Dali-Shan Republic']],bhamo:[[1907,'Ava and Bago']],
 deccan:[[1863,'Deccan Union']],tibet:[[1650,'Tibetan government']],
 oman:[[1500,'Omani ports'],[1700,'Muscat and inland rulers'],[1960,'Oman']],
 arakan:[[1918,'Arakan courts']],ferghana:[[1500,'Ferghana rulers'],[1974,'Ferghana valley']],
 indus:[[1192,'Ghurid Lahore']],kabul:[[1192,'Ghurid commanders'],[1370,'Kabul households'],[1398,'Timurid occupation']],
 ganges:[[1192,'Ganges courts']],nepal:[[1306,'Hill courts'],[1815,'Nepal']],bhutan:[[1650,'Bhutan']],
 orkhon:[[1279,'Mongol khans'],[1896,'Orkhon state']],gujarat:[[1500,'Gujarati ports']],
 siam:[[1918,'Siam']],khwarazm:[[1896,'Lower Oxus governments']],java:[[1025,'Javanese courts'],[1350,'Majapahit'],[1641,'Javanese port courts'],[1918,'Java']],
 makran:[[1221,'Makran communities']],bukhara:[[1370,'Bukhara']],samarkand:[[1500,'Samarkand']],
 scotland:[[1328,'Kingdom of Scotland']],bosporus:[[1204,'Latin Empire']],luzon:[[1565,'Manila and Tondo']],
 viet:[[1288,'Đại Việt'],[1600,'Rival coastal commands']],antarctica:[[1000,'No sovereign government']]
};
const nameDates=[1822,1826,1832,1025,1306,1400,1500,1707,1876,1918,1926,1946,1958];
const endDates=Object.values(until);
function settlement(l,y){
 const {id,parent}=l;
 const [since,title,note,raw]=at(l.history,y);
 const direct=at(shared[id]||[],y);
 const interim=breaks[id];
 if(interim&&y>=interim[0]&&y<interim[1])return {owner:id,authority:at(localCourts[id],y)[1],since:interim[0],title:interim[2],body:interim[3]};
 const group=direct&&direct[0]>=since?direct[1]:raw||(direct?.[1]||'');
 const expiry=until[group],expired=expiry&&y>=expiry;
 const owner=group&&!expired?group:id;
 if(y===2000&&id!=='antarctica'){
   const c=countries[parent];
   return {since:2000,title:c.name,body:offices[parent]?.[0]||note,owner:parent,authority:c.name,grouped:c.region};
 }
 const local=!group||expired;
 if(expired)return {since:expiry,title:'Successor governments',body:'The imperial orders have stopped. Households that once supplied the garrisons now negotiate with neighbouring commanders over the terms of service.',owner,authority:l.name,grouped:true};
 const label=local?(at(localCourts[id]||[],y)?.[1]||title):authority(owner,y,title);
 return {since:Math.max(since,direct?.[0]||0),title,body:note,owner,authority:label,grouped:local&&countries[parent]?.region};
}
const assignments={
 bay:'kaveri kedah musi',punjab:'indus',north:'plain',lahore:'indus plain',song:'song yellow',timur:'indus plain',east:'kedah musi',steppe:'liaodong tyr orkhon',persia:'herat persia',fort:'kedah portugal',mughals:'plain ganges kabul',access:'cape portugal',maize:'mexico',cebu:'cebu',manila:'luzon spain',fujian:'song taiwan',atlantic:'atlantic portugal',silver:'luzon mexico',straits:'kedah musi java lowcountries',sugar:'rio caribbean',andean:'andes',swahili:'kilwa zanzibar mombasa oman',africa:'benin kongo',customs:'bengal',indus:'kabul makran',bengal:'bengal',lakes:'lakes ohio lawrence',britain:'britain rhine lowcountries',islands:'cebu luzon southernIslands',mississippi:'louisiana usa',caribbean:'caribbean',shipyards:'mexico california',pacific:'aotearoa fiji melanesia',egypt:'egypt',honolulu:'hawaii',russia:'siberia russia pacificRussia baikal tyr',australia:'australia_north australia_south',med:'danube bosporus ottoman',brazil:'rio northernPorts buenosaires montevideo',irrawaddy:'bhamo dali yunnan',west:'senegal niger',usa:'usa ohio louisiana',yards:'japan sakhalin sakhalin_n',coast:'kedah lanka ruhuna kaveri',luzon:'luzon cebu southernIslands',amur:'baikal tyr pacificRussia russia siberia',korean:'korea orkhon pastures',delta:'musi barus kedah',gulf:'oman persia arabia',zeravshan:'samarkand bukhara',ocean:'cape copperbelt zanzibar',routes:'khmer lao',isthmus:'isthmus',technology:'japan britain',concert:'indianocean',balance:'pacific',bhamo:'bhamo'};
// Consequences in a second country can fall between two world events.
// Each local account runs until the next local entry unless an end year is given.
// Columns: event, places, first year, exclusive end, chapter, account.
const consequences=[
 ['bay','britain',1765,1784,'Company tax districts','A district assessment in Bengal now pays company soldiers directly. The directors can promise investors a return even in a season when the cloth ships fail to sail.'],
 ['bay','egypt',1517,1530,'The Red Sea route','Selim’s treasury inherits the route through Alexandria. Portugal holds Melaka and can bid against the Egyptian merchants for spices in the eastern ports.'],
 ['access','egypt',1530,1805,'Pepper through Suez','Confiscations on the Cape route leave merchants in Alexandria with fewer competitors. Ottoman officers press ahead with a higher duty at Suez.'],
 ['egypt','france',1872,1925,'The Suez receivership','The syndicate obtains the right to collect at the canal and pay its own guards. Shipowners in Marseille must take a dispute over charges to the creditors’ commission.'],
 ['west','france',1925,1958,'The railway creditors','After a missed payment, the charter company takes control of inland freight receipts. Paris investors are paid before local railway crews.'],
 ['egypt','senegal niger',1908,1925,'A single offer','The expected loan against Egyptian canal receipts fails to materialise. The railway promoters accept a concession secured against what the inland freight offices collect.'],
 ['lakes','britain',1784,1808,'Separate land sales','The treasury avoids another war by letting individual buyers negotiate separate sales. Coastal officials issue titles without a common registry.'],
 ['lakes','usa',1784,1808,'The western collateral','New York creditors begin lending on western deeds. British officials have given up on a registry binding every community along the route.'],
 ['lakes','haudenosaunee',1784,2001,'The Six Nations','The council’s objections can stop a local sale. Settlers go on raising money against disputed deeds in New York, where the council can no longer block a loan.'],
 ['lakes','france',1832,1872,'Sale of Louisiana','The United States takes on the French debt and acquires the lower Mississippi. Deputies ask what replaces the port receipts that used to pay for overseas expeditions.'],
 ['australia','britain',1901,1922,'One Australian treasury','The northern ports cannot sustain separate customs offices. London negotiates patrol expenses with one Australian government in Melbourne.'],
 ['russia','japan',1896,1934,'Orders for the southern line','With no second Russian line to the Pacific, contractors direct their orders to yards serving the Chinese junctions.'],
 ['yards','russia',1934,1948,'Northern Sakhalin','Moscow turns down the exchange of territory for debt relief. Japanese yards receive docking rights. Northern Sakhalin remains under Russian administration.'],
 ['zeravshan','ferghana russia',1974,2000,'Separate railway agreements','Samarkand and Bukhara maintain separate customs offices. Through freight north must satisfy the railway and the oasis authorities.'],
 ['irrawaddy','plain indus',1918,1958,'The railway exposure','With part of the borrowing moved to the North Sea, Lahore’s transport ministry has less money tied up in the Irrawaddy dispute.'],
 ['irrawaddy','bengal',1918,1946,'A competing lender','The North Sea syndicate seeks a voice in setting river charges. Fewer of the fleet’s debts depend on the eastern estates.'],
 ['irrawaddy','song',1926,1950,'A disputed budget','The smaller war debt leaves the army room to bargain. Returning carriers still want pensions. The dispute over who may authorise tax collections costs the crown its majority.'],
 ['manila','mexico',1571,1610,'The garrison at Manila','The new customs house sends its first figures to Mexico. Acapulco’s merchants ask which of them will have licences to sell silver in the new colony.'],
 ['honolulu','california mexico',1893,2000,'A Californian station','The Hawaiian republic offers California a naval station. Mexican ships can still take on supplies, but their government loses the chance to secure a long lease.'],
 ['technology','california lowcountries rhine',1990,2001,'One inspection','The largest insurance market can insist on a single set of electrical controls. Shipowners pay for fewer inspections, but a failed supplier can hold up repairs on both oceans.']
];
const assigned=Object.fromEntries(Object.entries(assignments).map(([k,s])=>[k,s.split(' ')]));
const affected=Object.fromEntries(Object.entries(assigned).map(([k,ids])=>[k,[...ids]]));
for(const [key,places] of consequences)for(const id of places.split(' '))if(!affected[key].includes(id))affected[key].push(id);
const countriesNear=(event,id)=>affected[event.id]?.includes(id);
// Local chapters for long-lived outcomes. The political model still decides
// which outcome applies, including when a later settlement supersedes it.
// These accounts cannot transfer a province or revive a previous branch.
const chapters={
 egypt:{
  access:[
   [1670,"The price at Suez","With fewer pepper ships prepared to risk the Cape, merchants in Alexandria offer advances to keep the caravans moving. The provincial treasury claims a share of each loan as security for the next collection."]
  ]
 },
 kaveri:{
  bay:[
   [1070,"The price of a second sailing","The new king needs the crews to secure his succession at home. With no eastern treasury paying their wages, he abandons the relief of Polonnaruwa. Veterans crowd the court to collect their arrears."],
   [1150,"A season on the coast","Nagapattinam shippers lend grain to Kalinga in return for a season’s repairs. The court at Thanjavur asks for a permanent yard. Its allies offer to renew the agreement after the harvest."],
   [1270,"A disputed inheritance","A claimant in the Tamil country offers creditors the pepper tolls of a coast he has yet to conquer. They settle for a share of the land tax in the Kaveri delta. The losing side keeps the harbour."],
   [1350,"Cotton against rice","A merchant buying Bengal rice has to advance cloth before loading. When a ship goes missing, neither court will hear the whole claim. The leading firms put relatives at both ends of the voyage."],
   [1440,"The western road","A succession dispute at Calicut gives the Tamil court its best chance of a second coast. It pays the claimant in soldiers, then keeps the pepper duty and the roads down to the warehouses."],
   [1511,"A longer voyage to China","News that Portugal holds Melaka reaches the cloth markets. One group of exporters hires Javanese pilots to try the Sunda passage. Arrival a season late costs them the winter market in Fujian."],
   [1641,"A new collector at Melaka","The Dutch want a fixed quantity of cloth every season in return for a pass. Coromandel weavers demand an advance in silver before they will reserve their looms."],
   [1757,"Whose army will the cloth pay for?","The company buying cloth on the Coromandel coast can now draw on Bengal taxes. The Tamil court bars armed escorts from the inland markets. Company buyers hire local agents to deliver at the beach."],
   [1820,"A loan to Mysore","Cloth merchants on both coasts offer to lend against water releases on the upper Kaveri. A dry year leaves the plateau court owing money to two sets of creditors for the same harvest."],
   [1863,"The upper river","The settlement with Mysore gives the coastal government a route between its ports. Ministers pay for new track by taxing imported yarn. Weavers who have begun using mill yarn take their looms across the boundary."],
   [1918,"A customer in the east","The Irrawaddy dispute fills the yards with repair orders. A minister proposing to send an armed squadron discovers that the best berths are leased to the ships he wants to escort."],
   [1946,"Three invitations","Delegates from independent Bengal and Malaya come to discuss shipping. Sri Lanka sends a tariff schedule. The Coromandel ministry drops a proposal for common citizenship and negotiates access to each port separately."],
   [1975,"Coastal industry","A pump factory at Madras buys castings from the plateau and sells through an agent in Bengal. Entry to the delta market depends on a separate inspection at the far end."],
   [2000,"Coromandel state","The legislature taxes both coasts and the upper Kaveri. Its shipyards can offer to replace a broken flood pump in Bengal. Sending a crew to fit it still requires a permit from Dhaka."]
  ]
 },
 lanka:{
  bay:[
   [1180,"A court at Polonnaruwa","The crown assigns grain to repair the tanks that kept the garrison alive. Families returning to the northern plain contest the fields promised to soldiers in the reconquest."],
   [1350,"A port of her own","A royal collector meets ships from Bengal at Trincomalee. Tamil merchants who once provisioned the occupation now pay for the right to leave goods there between monsoons."],
   [1511,"Cinnamon for guns","A Portuguese captain offers weapons against the next cinnamon harvest. The island court gives him a store on the coast and reserves the right to sell inland to rival buyers."],
   [1680,"Rival leases","With Dutch ships at Melaka, rival buyers can threaten to divert the cinnamon trade. The inland court puts two agents in the same port and orders them to bid against one another."],
   [1825,"The company’s anchorage","A company squadron secures a repair lease at Trincomalee. The crews bring cash for food. Its commander tries to extend the perimeter to take in the nearest wells."],
   [1918,"The wartime rent","A dispute over access to the eastern harbour draws ships away from Colombo. Dockworkers demand one pay scale for men serving on either side of the island."]
  ]
 },
 ruhuna:{
  bay:[
   [1230,"The southern estates","Families who supplied the reconquest produce old grants to defend their rice land. Polonnaruwa accepts the claims in exchange for crews at the southern harbours."],
   [1410,"A southern anchorage","A merchant sailing from Calicut can wait for a favourable wind under the protection of a local lord. The royal collector wants to tax each cask before it goes ashore."],
   [1590,"Agreements at Galle","The southern lords rent storehouses to rival fleets. When one asks to mount guns above the harbour, the inland court sends its own gunners instead."],
   [1765,"An island guarantee","A shipowner seeking a loan in Bengal asks for a guarantee under company law. Southern merchants shift part of the trade to the Coromandel coast to keep their own courts in the bargain."],
   [1901,"Home taxes","An island ministry asks the southern districts to help redeem the naval leases. They offer the revenue from one season’s exports and demand elected control of the next assessment."]
  ]
 },
 kedah:{
  bay:[
   [1150,"Rival claimants","The king restored after the raid owes the captains who carried him home. He gives one family the right to weigh imported camphor. Their rivals divert boats to the next creek."],
   [1300,"Crossings of the peninsula","Carriers earn a living taking cargo overland when a fight at sea closes the southern passage. Their patrons can afford to refuse Palembang a share of the toll."],
   [1440,"A rival at Melaka","Ships bound for China increasingly meet their buyers farther south. Kedah offers cheaper storage, but its ruler cannot call on Sumatra to close the rival harbour."]
  ],
  fort:[
   [1571,"Passes for sale","Portugal’s captains search vessels approaching Melaka. A merchant with partners on the west coast can buy a pass for the main cargo and send valuable parcels overland."]
  ],
  straits:[
   [1740,"Company port","Dutch officers sell passes by the voyage. Inland chiefs who supplied the fort with rice find the company fixing the price after their boats have already come downriver."],
   [1855,"Tin roads","Mine owners want a guaranteed rate to the sea. In return for a road the port company secures first claim on the ore. A second outlet cuts through the hills to a rival harbour."],
   [1918,"A customs assembly","Rubber exporters take on the port debt for a voice in the tariff. Labourers recruited abroad can petition the assembly for unpaid wages but have no vote in its elections."]
  ]
 },
 musi:{
  bay:[
   [1120,"The returning court","The rulers at Palembang replace the men taken in the Chola raid. Upstream supporters keep the river dues they collected during the fighting. Recovering them will take another war."],
   [1270,"A divided river","A claimant short of rowers offers the pepper districts a fixed duty. Their boats deliver the capital to him. Their children refuse to renew the bargain at a higher rate."],
   [1400,"New outlets","The growing town of Melaka draws traffic away from Palembang. Traders buy boats on credit from Java and deliver their pepper directly across the strait."]
  ],
  east:[
   [1511,"Across from the fort","Port officials in Palembang refuse a Portuguese collector. They can pay for hired guns out of the increase in traffic from ships avoiding Melaka."]
  ],
  straits:[
   [1750,"Pepper contracts","A Dutch agent promises silver for the next harvest and a gunboat to keep rivals off the river. Growers sell through kin on the west coast when the promised silver fails to arrive."],
   [1870,"Estate titles","The company sells leases on both banks of the lower river. A village that moves its houses after a flood finds the site recorded as vacant ground."],
   [1946,"The island talks","With Malaya leaving company rule, officials in Palembang need another source of revenue. The western ports offer to share export duties if workers on the estates gain a vote."]
  ]
 },
 barus:{
  straits:[
   [1780,"Contraband pepper","The same family can hold a Dutch permit at Barus and take unlicensed pepper over the mountains. Confiscation of a single boat brings several villages to the harbour court."],
   [1918,"The western council","Port judges agree to recognise one another’s orders on the western coast. They decline to enforce the larger plantation claims coming from across the watershed."]
  ]
 },
 bengal:{
  bay:[
   [1192,"The grain advance","A western delta court obtains ships from the Tamil coast for a single campaign. It pays in rice and dismisses the crews before their captains can claim a share of the harvest."],
   [1330,"Rival ports","Satgaon and Chittagong give visiting merchants separate guarantees. A creditor can win a judgement over a consignment of cloth and lose it when the ship changes its destination."],
   [1498,"Cloth from the delta","A Portuguese ship at Calicut brings a new buyer within reach. Agents from Bengal ask to be paid in silver on delivery, leaving the risks of the Cape voyage to the buyer."],
   [1610,"A choice of buyers","Weavers working against an advance from one shipping house sell their best pieces to a second one. Port officials who take a fee on each sale have little interest in enforcing exclusivity."],
   [1700,"The collector’s escort","A provincial claimant hires company soldiers to recover a district in arrears. Their officers keep copies of the assessment. Next time they ask to be paid directly from the district."]
  ],
  customs:[
   [1765,"The company pays itself","The land tax pays the troops guarding the warehouses. Weavers receive advances from the same treasury and find their village’s assessment set by the officers buying their cloth."],
   [1855,"The first railway debt","Company officials pledge the earnings of worked coal seams for rails to the river. The imported engines need parts bought on credit abroad. A provincial proposal for a repair foundry loses the loan."],
   [1918,"The river loan","A North Sea syndicate holds the claim on Irrawaddy freight. A commission in the delta orders grain for the river ports but cannot force the lenders to give it space on a train."]
  ],
  coast:[
   [1975,"A market across the Bay","Dhaka buys pumps from several yards and keeps the assembly’s power to set tariffs. An imported valve still needs a drawing held in a company archive overseas."],
   [2000,"Independent Bengal","Dhaka governs the delta and its repair contracts. Its engineers can argue a claim against the port supplier in their own courts. Getting equipment across the Irrawaddy is a separate negotiation."]
  ]
 },
 plain:{
  lahore:[
   [1306,"The sultan’s grain","The sultan orders grain from the upper Doab into Delhi at fixed prices. Cavalry households can afford to remain in the city. Peasants divert carts to markets outside the patrols."]
  ],
  timur:[
   [1450,"A smaller court","Returning families repair the channels outside Delhi. The sultan can offer land to men who will defend the capital, but the officers at Lahore collect most of the revenue sent for them."]
  ],
  mughals:[
   [1580,"An assessment in cash","Akbar’s officers price the harvest in money. Bankers lend against the sum due at the next collection. A village hit by flood must still sell enough grain to find the cash."],
   [1680,"The cost of the south","A Mughal army winters on the Deccan frontier. To pay it, the court assigns northern estates to officers hundreds of miles from the villages. Several discover that someone else has already collected."],
   [1761,"A court short of horses","Kabul’s rulers can now sell remounts to competing armies. The imperial court borrows from the bankers of Delhi to keep its own cavalry together. Provincial collectors begin paying those bankers directly."],
   [1830,"Provincial treasuries","The court still confirms titles. When a grain convoy fails, the lenders petition the provincial governors who actually control the roads. Their first common office settles claims on lost wagons."]
  ],
  indus:[
   [1907,"A guarantee that stops at the passes","Delhi can bind the federal railways. It cannot pledge freight through Kabul. The pension trustees keep their capital at home and the Irrawaddy promoters look for a lender overseas."],
   [1958,"Who votes in Delhi?","Provincial delegates accept direct elections for the lower chamber after the towns threaten a tax strike. Rural voters win a majority. The railway board keeps its separate accounts."],
   [1974,"A border at the Oxus","An offer of reduced freight charges fails to win control of the two oasis cities. Grain wagons travelling north must pass the Afghan inspectors before they can reach the river."],
   [2000,"Delhi Federation","Delhi collects the common land tax and its railway ministers answer to the elected chamber. A military train bound for the western passes still needs a separate agreement with Kabul."]
  ]
 },
 indus:{
  lahore:[
   [1306,"The Lahore muster","Officers from Delhi count horses at the gate. A commander who once paid for an absent rider out of the next caravan’s toll must now produce the mount or lose the allowance."]
  ],
  mughals:[
   [1585,"Lahore at court","The emperor brings his household to Lahore. Weavers can sell directly to the camp, and the men who supply the army beyond the Indus can petition for arrears in person."],
   [1707,"Disputed assignments","Rival claimants offer the same Punjab revenues to their followers. Grain merchants begin asking to see the order countersigned by a local officer before loading carts."],
   [1761,"The western market","Afghan agents offer hard cash for fodder. Imperial buyers offer an order on the next harvest. Villages along the road empty their barns before the Delhi convoy arrives."],
   [1840,"Rails to the river","Lahore’s merchants pledge freight to a line through the plains. Their rivals propose an extension across the passes. The Afghan court refuses to guarantee a permanent right of way."]
  ],
  indus:[
   [1918,"The western terminus","Carriers unload at the frontier. A mechanical fault on the Afghan side leaves the Lahore yards full of grain and the millers at Kabul bidding for a second route."],
   [1974,"Freight by agreement","The rail board accepts a joint schedule with Kabul and the oasis towns. Each customs service still has the power to open a wagon."]
  ]
 },
 ganges:{
  mughals:[
   [1590,"The river assessment","A Mughal survey counts fields along a shifting channel. Villagers produce their old revenue papers to show why last year’s crop cannot be collected from the riverbed."],
   [1710,"Patna bankers","An advance against saltpetre pays troops upriver. When the court tries to pledge the same cargo twice, the banking houses insist on a witness at the warehouse."],
   [1810,"Grain for Delhi","The provincial council offers to keep grain moving during a siege. In return the capital must honour the private bills that Patna merchants have been using to pay boat crews."]
  ],
  indus:[
   [1958,"The eastern vote","The districts downriver secure seats in proportion to population. Their first demand is a lower rate on grain delivered to the cities before the monsoon."]
  ]
 },
 kabul:{
  mughals:[
   [1605,"A winter garrison","A governor appointed from the plains buys grain in the valley and horses beyond the passes. One late convoy from Lahore can consume the year’s customs receipts."],
   [1700,"The price of an appointment","A commander who advances the winter pay expects his son to inherit the post. The court at Delhi confirms the appointment after its own nominee fails to reach the valley."]
  ],
  indus:[
   [1761,"An Afghan treasury","The court pays its own cavalry from the passage dues. A demand from Delhi for winter quarters now arrives by embassy and receives a bill in reply."],
   [1876,"The western railway","Delhi offers a share of rail income for the right to run troops through the passes. Kabul accepts civilian freight and insists on a change of crews at the frontier."],
   [1907,"The guarantee refused","Pension trustees in Lahore ask Kabul to guarantee a western freight rate for the life of an eastern loan. The court offers a rate for one harvest. The promoters take their papers to Europe."],
   [1974,"Three inland tariffs","Samarkand and Bukhara retain separate authority over water. Kabul’s carriers win a timetable through both cities, but have to renew their permits with each government."],
   [2000,"Independent Kabul","The government in Kabul commands the passes and taxes the traffic. Its eastern railway connects to the Delhi Federation under a civilian agreement that gives neither army automatic transit."]
  ]
 },
 makran:{
  mughals:[
   [1630,"The coastal road","The imperial governor pays a string of port chiefs to recover horses lost in transit. The chiefs insist on hearing all disputes over the ownership of a rescued animal."],
   [1761,"A second outlet","With the passes in Afghan hands, the Mughal court pays more for horses landed by sea. Merchants bid for the right to water a caravan before the march inland."]
  ]
 },
 ferghana:{
  timur:[
   [1640,"A market north of the passes","The valley supplies mares to agents buying for the Mughal garrison. A breeder with enough animals can demand payment in cloth from the other side of the mountains."],
   [1780,"Two sets of buyers","Kabul’s new collectors charge Delhi merchants for crossing the passes. Horse dealers keep agents on both sides and settle the difference at the next fair."],
   [1907,"The freight estimate","Bankers ask the valley to guarantee a rail connection through three independent governments. The growers offer a minimum cotton load and decline to guarantee rates beyond their own station."]
  ]
 },
 herat:{
  persia:[
   [1640,"Persian protection","The provincial court settles land claims in Herat. In return for accepting an officer from the plateau, it wins a guarantee that the first collection pays for the canals."],
   [1761,"A rival beyond the mountains","Afghan horse buyers arrive with their own treasury behind them. The Persian governor lowers the market toll to keep the best animals from going straight to Kabul."],
   [1876,"The railway survey","The line from the west reaches the irrigated country. Engineers agree to bridge the older channels after landholders withhold permission to bring sleepers across their orchards."],
   [1938,"Herat’s freight share","The assembly already answers to Persia. Its quarrel with the treasury concerns a levy on eastbound freight. A share of the receipts secures the votes to renew the concession."]
  ]
 },
 persia:{
  persia:[
   [1640,"A western subsidy","The treasury in Persia agrees to meet part of Herat’s garrison bill. In return, caravan dealers must register their purchases before they leave for India."],
   [1761,"The horse trade","With an independent court in Kabul, Persian horse dealers can sell there or ship through the Gulf to buyers in the plains. The crown’s own agents have to match both bids."],
   [1896,"The eastern railway","Investors offer a line towards Herat against provincial receipts. Local chiefs refuse to give up the customs posts outright. The crown accepts a fixed share instead."],
   [1960,"Oil and the frontier","The road to Herat makes a second pipeline route possible. Surveyors must still obtain passage beyond the frontier from an Afghan government able to charge India and Persia separately."]
  ]
 },
 song:{
  song:[
   [1320,"The grain account","A Yangzi merchant sending rice north now delivers it to an official of the Yuan. The lower river fleet survives in detachments. Its commanders take their orders from the court that conquered them."],
   [1420,"The cost of recovery","The new rulers restore the imperial granaries. The shipowners who once sought a place in the Song councils must submit their accounts to commissioners sent from the interior."]
  ],
  fujian:[
   [1610,"Licensed silver buyers","A handful of houses can send ships from Fujian under their own names. Smaller merchants put their silk aboard on commission. At Acapulco a buyer now knows how long his competitors must wait for another licence."],
   [1680,"A short remittance","A bill from the American silver trade comes due before the ship carrying the coin. The licensed houses secure extra time from the treasury. Weavers paid by those houses must wait for their wages."],
   [1765,"The coastal petition","Merchants offer to finance more escorts if they can issue their own sailing papers. The inland ministry keeps the licence register. It needs the fees to maintain northern grain stores."],
   [1855,"Buying a ship abroad","A Korean yard offers to build the hull on credit. Its assembly insists that the crew remain free of foreign military service. The cabinet pays a premium to recruit at home."]
  ],
  steppe:[
   [1918,"The republic’s transport bill","The republic has no claim on Korean merchant shipping. Officers hire ships abroad and requisition animals along the road to Yunnan. Families of the missing take their claims to the provincial assembly."],
   [1948,"The northern bargain","The republic cannot secure agreement with the independent Mongol authorities to take the railway at Chita. It keeps the workshops on its own side and negotiates a tariff with Russia."],
   [1950,"An agreement with Seoul","The two governments agree to recognise one another’s ship inspections. A worker moving from a Korean yard to the mainland must still settle his pension account before leaving."],
   [1990,"Buying the controls","A yard on the lower Yangzi can buy engines abroad, but the dominant testing house specifies the controls. A domestic supplier has to pay for a new trial before its first sale."],
   [2000,"Chinese Republic","The mainland assembly governs the lower Yangzi and the northern plain. The ministers who seek passage through Korea, Mongolia, or the Russian districts at Chita need agreements with three separate governments."]
  ]
 },
 yellow:{
  fujian:[
   [1645,"Grain to the frontier","The northern command buys ships on the Korean market. It cannot requisition them. When freight prices rise, grain collected near the river goes north by cart instead."],
   [1780,"Horses for the capital","A dispute over the winter fairs cuts off the cheapest supply of remounts. The command offers safe conduct to Mongol dealers and gives up a proposed tax on pasture."],
   [1896,"Northern workshops","The repair shops can earn money on Russian locomotives. Their owners want a border timetable that will hold even if the two armies quarrel."]
  ],
  steppe:[
   [1948,"The limits of the railway","Chita remains Russian. Merchants on the northern plain can sell spare parts across the frontier. Their government has to negotiate each trainload of military stores."],
   [2000,"The northern provinces","A northern deputy seeking a new grain line must win a majority inside the mainland assembly. Neither Seoul nor the Mongol governments vote on its budget."]
  ]
 },
 korea:{
  song:[
   [1368,"After the Yuan","With the Yuan retreating, the court recalls men sent to serve in northern commands. Families present years of salt and grain receipts to prove the service their sons have already given."],
   [1450,"A fleet of its own","The court directs shipwrights to provision the western harbours. A mainland envoy seeking troop transports must negotiate with officials whose first obligation is to supply their own coast."]
  ],
  steppe:[
   [1645,"The shipowners refuse","The mainland offers grain relief in return for a claim on Korean ships. The court borrows from its own merchants and declines. The shipowners secure a hearing before the next levy."],
   [1780,"A winter crossing","Seoul permits grain deliveries to the nearest mainland garrison. Korean captains charge for the return voyage as well, since the imperial collector cannot promise them a cargo."],
   [1896,"The yard contracts","A firm taking mainland orders asks Seoul to guarantee payment. The assembly agrees only if the hulls can be resold to a third buyer in case of default."],
   [1912,"Neutral tonnage","The assembly keeps merchant shipping outside the eastern war. A captain can carry civilian grain under a Korean flag, but the naval ministry will not escort a troopship."]
  ],
  korean:[
   [1975,"Two labour markets","A Korean yard wins orders from the mainland by paying part of the cost of training welders. Its workers seek a separate treaty to count time spent abroad towards a pension."],
   [2000,"Independent Korea","Seoul appoints its ministers and commands the fleet. A common inspection agreement speeds delivery to mainland yards. Their governments still negotiate pay and pensions across a frontier."]
  ]
 },
 orkhon:{
  song:[
   [1380,"The returning princes","Princes leaving the former Yuan court come back with their followers and claims to winter pasture. The households already grazing there will feed a guard for the season and refuse to surrender the land."]
  ],
  steppe:[
   [1645,"Winter markets","The khans open several horse markets to competing buyers. Access to one market buys the Chinese command no right to station guards at the next."],
   [1820,"A road through the grazing grounds","Caravan masters pay for safe conduct to the edge of each range. A proposal for a permanent road fails when the surveyors mark a line through winter camps."],
   [1948,"The disputed crossing","The assembly will negotiate freight rates but refuses to underwrite a transfer of Russian rail districts to its southern neighbour. The line at Chita stays in Russian hands."]
  ]
 },
 pastures:{
  song:[
   [1390,"A divided inheritance","The eastern herds winter on land claimed by several heirs of the Yuan. Families seek protection from whichever household can still afford to supply the winter camps."]
  ],
  steppe:[
   [1690,"A pasture agreement","Chinese officers offer salaries for a permanent frontier command. The herders accept a contract to deliver horses and decline to place the camps on the imperial rolls."],
   [1860,"The eastern fairs","A grain dealer wants to fence his warehouse road through winter pasture. The nearest council trades access for an obligation to supply fodder in years of deep snow."]
  ]
 },
 tyr:{
  steppe:[
   [1680,"A rented store","Boat crews let merchants keep grain at a lower river landing on condition that the store close before winter. Officials from the mainland cannot turn a seasonal lease into a garrison."],
   [1855,"Two flags on the river","Russian and Chinese buyers both need pilots. Families on the lower Amur can take payment for a whole season before agreeing which boats they will crew."]
  ]
 },
 yunnan:{
  fujian:[
   [1690,"The salt roads","With fewer export licences on the coast, a merchant in Kunming can profit by sending goods west overland. Local chiefs compete to supply pack animals for the crossing."],
   [1850,"A western outlet","The provincial treasury pays surveyors to follow the caravan road towards the Irrawaddy. They return with reliable prices for mules and no reliable estimate for a railway."]
  ]
 },
 dali:{
  fujian:[
   [1700,"The freight market","Merchants denied a sailing licence on the eastern coast order pack animals at Dali instead. The price of a crossing rises steeply before the rains."],
   [1888,"The first railway survey","A government engineer promises to end the expense of changing animals at the pass. The families who maintain the stations ask who will carry the rails into the hills."]
  ]
 },
 liaodong:{
  fujian:[
   [1645,"Contracts across the water","A Korean merchant can agree to supply an imperial store. The mainland commander cannot give orders to the men who sail his ships."],
   [1820,"The wheat price","The garrison asks for more farm settlements when a poor harvest raises the price of Korean grain. Hunters lose access to woodland along the new road."]
  ]
 },
 taiwan:{
  fujian:[
   [1790,"Harbour receipts","A mainland merchant with an export licence hires coastal families to bring cargo to the approved landing. Smaller bays offer unlicensed captains a market after dark."]
  ]
 },
 hainan:{
  fujian:[
   [1680,"A second manifest","Crews sailing under coastal permits put in here for repairs. An inspector who finds a second list of cargo can claim part of the goods for the station."],
   [1840,"Steam and sail","The first steamers need dependable fuel. Local agents ask for year-round permits instead of licences tied to the sailing season."]
  ]
 },
 guangxi:{
  fujian:[
   [1690,"A border market","Traders without a licence at the coast send goods to the Red River road. Collectors in the southern districts obtain a share by granting safe conduct as far as the next pass."],
   [1860,"Rival ports","Officials at the frontier negotiate a lower charge for through freight. Southern manufacturers now have a choice between a mainland warehouse and a foreign buyer on the Viet coast."]
  ]
 },
 japan:{
  song:[
   [1430,"Across the Korea Strait","With the Yuan gone, a captain at Hakata can arrange a crossing through a Korean broker. The new mainland government requires a separate permit for the voyage beyond Korea."]
  ]
 },
 viet:{
  song:[
   [1430,"After the northern retreat","The Yuan have lost the mainland court. The government in the Red River delta bargains with its successor for a place to exchange prisoners and reopen the frontier markets."]
  ]
 },
 mexico:{
  silver:[
   [1680,"The price of an advance","The few authorised buyers at Acapulco offer silver in advance to merchants handling Andean bullion. The lenders ask for first claim on the pack trains as well as the metal."],
   [1780,"The restricted market","An Acapulco house can reserve silk before a ship sails. Its smaller rivals ask the crown to let a second port sell licences. The treasury depends on the advances of the first."],
   [1821,"The subsidy ends","Mexico ends the payment to the Spanish garrison at Cebu. The private bills drawn against shipments of silk go on arriving at the same counting houses."]
  ]
 },
 luzon:{
  silver:[
   [1680,"The sellers’ market","Manila still keeps the harbour guns. Fewer merchants licensed in Fujian can now make an offer for the silver. Local brokers demand a fee to find buyers outside the approved circle."],
   [1826,"The wages at Cebu","Control of the silver trade has not kept the Spanish payroll alive. The shipwrights open their gates to the Manila government. Its new ministers undertake to pay the dockyard arrears."],
   [1946,"A commercial hearing","Southern representatives ask Manila to challenge Acapulco’s preferred carriers. They decline a request for naval bases in return. The common cabinet can only negotiate on their behalf."]
  ],
  manila:[
   [1610,"The colonial licence","The customs house issues permits to a small group of Acapulco merchants. The governor buys supplies for his men out of the first duties on their imports."],
   [1740,"A tax on the inland road","Rice sellers divert boats away from Manila to avoid an extra assessment. The garrison has to buy grain through the same middlemen it tried to tax."]
  ]
 },
 cebu:{
  manila:[
   [1640,"A second garrison","A ship sent for repairs at Cebu carries an order on the collector in Manila. The dockyard can pay its men even when a subsidy from Mexico arrives late."],
   [1780,"The yard petition","The governor wants heavy repairs transferred to Manila. Cebu shipwrights send a list of vessels they can haul out in the season when the northern harbour is most exposed."]
  ]
 },
 southernIslands:{
  manila:[
   [1700,"Beyond the colony","A Spanish officer offers silver to a Sulu ruler for a permanent station. The ruler rents him a store for one monsoon and takes a second rent from a rival carrier."],
   [1850,"An independent passage","Southern merchants hire armed boats to take cargo around the colonial customs posts. A visitor who buys permission in Manila still pays the pilot appointed at Jolo."]
  ]
 },
 spain:{
  manila:[
   [1640,"Manila’s remittance","The ministry receives a statement of the customs collected at Manila. The first charge against that revenue is the cost of armies in the islands. Little of it reaches Madrid."],
   [1821,"The Mexican break","The loss of the Mexican subsidy threatens the Pacific stations. The treasury orders the officials at Manila to put the garrison before the creditors on their list of payments."]
  ]
 },
 portugal:{
  fort:[
   [1641,"The loss of Melaka","The Dutch company takes the toll stations. Lisbon’s captains fall back on the western Indian ports, where the surviving warehouse leases are worth more than a claim on the strait."],
   [1800,"The cost of another voyage","Brazilian exporters request escorts while captains trading east ask for credit to pay the new tolls. The treasury offers them a convoy only as far as the Atlantic islands."],
   [1918,"Port leases","A Portuguese house can still hire storage at an Asian harbour. Its ability to raise a loan depends on the customs stamp of a company that once fought its fleet at Melaka."]
  ],
  atlantic:[
   [1690,"The estate as security","A Lisbon creditor who cannot insure an eastern cargo demands a mortgage on a mill and the people enslaved there. A failed voyage forces the sale of several families."],
   [1822,"A foreign debt","Brazilian independence puts the collateral for many Lisbon loans under a foreign court. Landowners in Bahia can now refinance through Rio on terms their former lenders cannot match."],
   [1918,"The new borrowers","Portuguese banks bid for Brazilian provincial loans. Their agents must compete for the customs pledged by the northern exporters."]
  ]
 },
 zanzibar:{
  swahili:[
   [1830,"The customs advance","An Omani agent advances the cost of escorts against the clove duty. Growers can pledge the next harvest only after his men have collected at the wharf."]
  ]
 },
 oman:{
  swahili:[
   [1830,"Buying the customs farm","A merchant in Muscat borrows against future clove receipts at Zanzibar to pay for a squadron. The port council still appoints its judges. Their salary depends on a foreign collector."]
  ]
 },
 lakes:{
  lakes:[
   [1832,"The lower river sale","A second outlet for grain now belongs to the government financing western settlement. Anishinaabe towns seek guarantees of access to the St Lawrence before renewing warehouse leases."],
   [1932,"The new rail boundary","The United States incorporates the Ohio valley. Lake councils buy shares in the northern railways to keep a second way to market open beyond the reach of the Atlantic treasury."]
  ]
 },
 java:{
  bay:[
   [1200,"An opening in Sumatra","A claimant on the Musi hires Javanese crews to take him upriver. In return the captains demand exemption from the levy at the mouth."],
   [1350,"Majapahit’s offer","The absence of a permanent Chola garrison gives Majapahit a chance to demand tribute from the eastern Sumatran ports. Some send gifts and seek rival protectors at the same time."],
   [1511,"The Sunda business","Crews avoiding Portuguese inspections at Melaka need rice before attempting Sunda. North coast merchants buy up a second harvest to supply them."]
  ],
  straits:[
   [1780,"Rival rice contracts","Company agents demand grain at fixed prices. Captains sailing around their stations offer more. Coastal rulers keep the agents supplied from compulsory village deliveries."]
  ]
 },
 andamans:{
  bay:[
   [1400,"Watering stations","The Tamil court buys access to a handful of sheltered coves. Even a royal crew must ask people ashore to show them fresh water when a spring runs dry."],
   [1575,"The long detour","Ships avoiding the Portuguese station at Melaka put in for repairs. Without a friendly governor on the far shore, crews carry enough stores to retrace the passage."],
   [1757,"The company’s pilots","A company now drawing taxes in Bengal offers the station pilots a second employer. Families move between anchorages to escape the contracts."],
   [1888,"The cable reserve","The Coromandel treasury leases ground for cable stores. The company pays for launches that also carry messages between the islands."]
  ]
 },
 maldives:{
  bay:[
   [1500,"A contract for coir","Tamil captains bring rice under an agreement that reserves rope for their ships. Outer atoll chiefs sell any surplus to crews working the Arabian passage."],
   [1660,"Rival purchases","The Dutch demand deliveries for ships serving their new toll stations. The Tamil agent has to pay in advance to keep his place at the landing."],
   [1840,"The cost of the station","The court considers closing its store when ships begin buying rope elsewhere. Pilots persuade the treasury to keep it as a refuge for vessels damaged on the reefs."]
  ]
 },
 kalinga:{
  bay:[
   [1300,"The grain coast","Coromandel troops defend a chain of landing places. Without a combined eastern fleet, their officers draw supplies from neighbouring districts rather than calling on the Bengal ports."],
   [1490,"Separate duties","Cuttack’s clerks accept Tamil receipts for coastal freight. A Bengal boat bringing the same grain into the next estuary has to pay again."],
   [1660,"The shipwrights","A Dutch contractor takes carpenters east for work on the strait. The local command advances their families a season’s rice to keep the best men in its own yards."],
   [1820,"A market at the frontier","Company buyers in Bengal offer cash for timber. The provincial office keeps the right to select spars for its own navy before the logs leave the river."],
   [1918,"A railway junction","A train can reach the Bengal boundary on Coromandel track. The company railway on the other side sets the onward rate. Freight agents charge a commission to obtain wagons during the war."]
  ]
 },
 malabar:{
  bay:[
   [1440,"The western command","Officers from the Kaveri take over the pepper duty at Calicut. They promise to spend it on the road inland, where an armed retinue can still hold up a crop for ransom."],
   [1511,"A meeting at Calicut","A Portuguese buyer can offer access to Melaka. The court asks what it will cost for a ship to pass under a Tamil flag. The two sides negotiate separate terms for cargo and crew."],
   [1690,"Pepper by several routes","Dutch buyers offer a standing order against the next crop. Merchants who can reach the Red Sea directly refuse to put all their harvest under one contract."],
   [1863,"A road across the plateau","The Mysore settlement brings the upper roads under the same government as the western wharves. Buyers on the east coast begin sending their own agents up to the growers."]
  ]
 },
 myeik:{
  straits:[
   [1780,"Timber rights","Company officers try to mark the forest as part of their concession. Village crews have sold the trees by the log and refuse to recognise a sale of the ground."],
   [1900,"A steam yard","The company equips its yard to repair steamers. The river towns pay for the road to the gates, then ask to see the account of timber royalties that financed it."]
  ]
 }
};
// Intervals are half-open. Authors can keep the same state while changing a
// local government or the experience of living under it. A conditional entry
// only takes effect once its trigger has actually happened.
const collections=[
 typeof westernHistories==='undefined'?{}:westernHistories,
 typeof oceanHistories==='undefined'?{}:oceanHistories,
 typeof inlandHistories==='undefined'?{}:inlandHistories
];
const regional={};
for(const book of collections)for(const [key,rows] of Object.entries(book)){
 if(!locations[key])throw Error('Missing map for '+key);
 (regional[key]??=[]).push(...rows);
 locations[key].alias+=' '+rows.map(row=>(row[3]||'')+' '+row[4]).join(' ');
}
function chapterIn(r,base,year){
 if(!r)return base;
 const [from,until,owner,authority,title,body,peers,reason]=r;
 return {...base,owner:owner||base.owner,authority:authority||base.authority,title,body,since:from,reason:reason||base.reason,neighbors:(peers||'').split(/\s+/).filter(k=>Object.hasOwn(locations,k)),chapter:true};
}
function normal(l,y){
 const local=regional[l.id]?.find(r=>y>=r[0]&&y<r[1]&&!r[7]);
 return chapterIn(local,settlement(l,y),y);
}
function historyFor(l,y,v){
 if(!v.active)return normal(l,y);
 const r=regional[l.id]?.find(row=>row[7]&&y>=row[0]&&y<row[1]&&v.story.has(row[7])&&v.story.get(row[7]).year<=y&&!v.story.get(row[7]).yes);
 return chapterIn(r,branchHistory(l,y,v),y);
}
function branchHistory(l,y,v){
 const base=normal(l,y),id=l.id;
 if(!v.active)return base;
 const matches=k=>k.split(' ').includes(id);
 const lost=k=>v.story.get(k).year<=y&&!v.story.get(k).yes;
 const alt=(k,owner,name,body,since)=>{
   const e=v.story.get(k), chapter=at(chapters[id]?.[k]||[],y);
   return {title:chapter?.[1]||name||e.title,authority:owner?authority(owner,y,name||e.label):base.authority,body:chapter?.[2]||body||e.body,since:chapter?.[0]||since||e.year,owner:owner||base.owner,reason:k,shift:!!owner&&base.owner!==owner};
 };
 // These choices precede the corresponding international settlements.
 if(!v.flags.credit&&y>=1907&&y<1918&&matches('bhamo bengal plain indus')&&!(lost('north')&&matches('plain indus'))&&!(lost('bay')&&id==='bengal')){
   return alt('irrawaddy',null,'A limit on the guarantee','Lahore limits the exposure of the pension fund. The promoters seek a lender on the North Sea. At Bhamo the toll dispute continues under the shadow of a different fleet.',1907);
 }
 if(y>=1988&&id==='isthmus'&&!lost('isthmus')){
   if(!v.flags.canal)return alt('isthmus',null,'Neutrality without a treaty','Louisiana, Mexico, and Pacific carriers can still deny an exclusive operator their cargoes. Panama offers equal rates without a binding neutrality treaty. Its own officers police the banks.');
   if(lost('usa'))return alt('isthmus',null,'A treaty binds the United States','One navy has enough credit to finance the concession. The neutrality treaty obliges it to accept the same terms as other carriers. Panama retains the banks.');
 }
 if(lost('song')&&!lost('irrawaddy')&&id==='bhamo'&&y>=1918&&y<1960)return alt('irrawaddy',null,'War without Korea');
 if(lost('bay')){
   if(id==='kaveri'&&y<1070)return alt('bay','coromandel','The returning fleet');
   if(id==='java'&&y<1641)return alt('bay',null,'Javanese trade','With no permanent garrison in Sumatra, Javanese rulers bargain with successive port courts over grain and pilots. A new claimant can reopen the agreement.');
   if(id==='bhutan'&&y===2000)return alt('coast',null,'Bhutan','Thimphu negotiates flood warnings with an independent Bengal. Valley councils decide where the telegraph line can cross their land.',2000);
   if(matches('kedah musi barus')){
     if(y>=1952&&id!=='kedah')return alt('delta','sumatra','Sumatran Republic');
     if(y>=1946&&id==='kedah')return alt('coast','malaya','Independent Malaya');
     if(y>=1641)return alt('straits','company','Chartered ports');
     if(y>=1511&&id==='kedah')return alt('fort','portugal','Portuguese Melaka');
     if(id==='barus'&&y<1498)return base;
     return alt(y>=1498?'east':'bay',id,'Independent harbour courts');
   }
   if(matches('lanka ruhuna')&&y>=1070)return y>=1946?alt('coast','sri','Sri Lanka'):alt('bay','sri','An independent kingdom','The relief ships never come. Vijayabahu takes the granaries and restores an island court independent of the Tamil mainland.',1070);
   if(id==='bengal'&&y>=1080)return y>=1946?alt('coast','eastIndia','Independent Bengal'):y>=1757?alt('customs','company','Company revenue districts'):alt('bay','eastIndia','Bengal courts','The delta can sell rice to several buyers. No single naval creditor has the means to take the ports in payment.',1080);
   if(matches('kaveri andamans maldives malabar kalinga mysore')&&base.owner==='chola')return alt('bay','coromandel','The southern coast','A smaller state maintains island stations and coastal yards. Its merchants pay for access to Bengal and the strait under separate contracts.',Math.max(1025,base.since===2000?1946:base.since));
   if(id==='myeik'&&y>=1641&&y<1952)return alt('straits','company','A timber concession');
 }
 if(lost('north')){
   if(id==='kabul'&&y<1221)return alt('north',null,'The eastern road','The capture of Delhi draws men and horses towards the plains. The commanders still holding the mountain crossings bid against the new garrisons for recruits.');
   if(id==='kabul'&&y>=1398&&y<1440)return alt('timur','timurid','The road to Delhi','Timur’s men use the Kabul valley as a base. After the sack of Delhi, caravans returning through the passes bring captives and artisans taken from the city.');
   if(id==='kabul'&&y>=1380&&y<1398)return alt('north','kabul','Mountain rulers','Local households bargain for tolls on the Kabul road. The sultan in Delhi has no permanent command to supply them.',1380);
   if(id==='ganges'&&y<1206)return alt('north',null,'The eastern courts','The defeated allies return to the Ganges to defend their crossings. Ghurid officers offer posts to commanders who can bring their men over to Delhi.');
   if(id==='ferghana'&&y>=1500&&y<1974)return alt('timur',null,'A route through Kabul','A prince driven from the valley can seek a new base at Kabul. Families that supplied his horses follow him across the mountains.',1500);
   if(matches('plain indus')||id==='ganges'&&y>=1206||id==='makran'&&y>=1500||matches('makran gujarat ganges')&&base.owner==='nw_india'){
     if(y>=1876)return alt('indus','delhi','Delhi Federation','After the loss of Kabul the successor provinces pool the land tax at Delhi. The rail board can offer no guarantee west of the passes.',1876);
     if(y>=1526)return alt('mughals','mughal','Mughal revenue districts');
     if(y>=1398)return alt('timur','sultan','A sultanate after the sack');
     if(y>=1241)return alt('lahore','sultan','A frontier of the sultanate');
     return alt('north',y>=1206?'sultan':'ghor',y>=1206?'Delhi Sultanate':'Ghurid conquest',y>=1206?'After Muhammad of Ghor’s death, the commanders use revenue from Delhi to pay their own forces. Lahore now has to compete for appointments at a court in the plains.':null,y>=1206?1206:1192);
   }
   if(id==='kabul'&&y>=1440){
     if(y>=1750)return alt(y>=1761?'indus':'mughals','afghan','Independent Kabul','An Afghan court collects passage dues and raises troops against its own receipts.',1750);
     if(y>=1526)return alt('mughals','mughal','A Mughal base');
     return alt('timur','timurid','Timurid Kabul','A Timurid claimant can assemble guns and grain here. No contingent draws its salary from Delhi.',1440);
   }
   if(id==='herat'&&y>=1500)return y<1510?alt('timur','persia','A western protector','Herat turns to the Iranian plateau for protection.',1500):alt('persia','persia','Herat trades west');
   if(matches('samarkand bukhara')&&y>=1974)return alt('zeravshan','water','Independent Zeravshan');
 }
 if(lost('song')){
   if(id==='japan'&&y<1600)return alt('song',null,'Defence of the islands','The destruction of the Song fleet gives the Yuan access to shipyards on the lower Yangzi. The Kamakura authorities press western landholders to maintain coastal defences.');
   if(id==='viet'&&y>=1288&&y<1600)return alt('song',null,'The lower river','The invaders cannot feed an army through the shallows. The court in the Red River delta opens talks with the Yuan over an exchange of prisoners.',1288);
   if(id==='tyr'&&y>=1500&&y<1918)return alt('steppe','frontier','Amur communities','A separate frontier administration buys river passage from fishing settlements and keeps both Russia and the Chinese court from collecting the full levy.');
   if(id==='dali'&&y===2000&&!lost('irrawaddy'))return alt('steppe',null,'Dali-Shan Republic','Dali certifies through cargo from Kunming. The railway crosses a frontier with the Chinese Republic before reaching the Irrawaddy.',2000);
   if(matches('korea orkhon pastures')){
     const kr=id==='korea';
     return alt(y>=1950?'korean':y>=1500?'steppe':'song',kr?'korean':'khans',kr?'Independent Korea':'Mongol governments',y>=1950?null:'No surviving southern arsenal can finance a common defence budget. The court negotiates each levy of ships or horses separately.');
   }
   if(id==='baikal'&&y>=1948)return alt('amur','russia','Russian Transbaikal');
   if(base.owner==='china'||id==='yellow'||y<1368&&matches('yunnan dali liaodong')){
     if(y<1368)return alt('song','yuan','Yuan command');
     if(y<1500)return alt('song','ming','A successor court','The Yuan retreat. A government on the plain has to rebuild the tax registers. It cannot draw on a continuing Song treasury.',1368);
     if(y>=1918)return alt('steppe','republic','Chinese Republic','The republic governs the plains and Manchuria. Its ministries negotiate transit with Korea and Mongolia as independent governments. Neither can be ordered to supply troops.',1918);
     return alt(y>=1585?'fujian':'steppe','ming','Restored Chinese court');
   }
 }
 if(lost('manila')&&matches('luzon cebu southernIslands')){
   if(y>=1946)return id==='southernIslands'?alt('luzon','isles','Southern League'):alt('luzon','luzon','Luzon and the Visayas');
   if(id==='southernIslands')return alt('manila','isles','Independent southern ports','Spain can keep its garrisons in Manila and Cebu supplied. A base farther south still depends on the local ruler.');
   return alt(y>=1826?'islands':'manila','spain','Spanish colony');
 }
 if(lost('yards')&&matches('sakhalin sakhalin_n'))return alt('yards',id==='sakhalin'?(lost('song')?'republic':'china'):'russia',id==='sakhalin'?'Chinese southern claim':'Russian northern claim');
 if(lost('delta')&&v.flags.hold&&id==='kedah')return alt('delta','chola','A settlement on both shores','The new land courts allow eastern Sumatra to remain in the federation. Malayan smallholders can seek guarantees for their crop without fearing that the other shore will leave.');
 if(lost('delta')&&v.flags.hold&&matches('musi barus'))return alt('delta',id==='barus'?'barus':'chola',id==='barus'?'Barus League':'Eastern Sumatra stays');
 if(lost('routes')&&matches('lao khmer'))return alt('routes',id==='lao'?'laos':'khmer',id==='lao'?'Lao government':'Khmer government');
 if(lost('mississippi')&&id==='louisiana')return alt('mississippi','usa','US customs on the Mississippi');
 if(lost('usa')&&id==='ohio')return alt('usa','usa','US jurisdiction on the Ohio');
 if(lost('australia')&&matches('australia_north australia_south'))return alt('australia','australia_south','Australian Federation');
 if(lost('honolulu')&&id==='hawaii')return alt('honolulu','hawaii','Hawaiian Republic');
 if(lost('islands')&&id==='spain'&&y>=1946)return alt('luzon',null,'Withdrawal from the islands','The colonial government hands its tax districts to a government in Luzon. Southern rulers decline to enter the successor state.');
 if(lost('islands')&&id==='spain')return alt('islands',null,'Manila revenues');
 if(lost('amur')&&matches('russia siberia pacificRussia'))return alt('amur','russia',lost('song')?'Russia retains Chita':'The southern transit line');

 for(const [k,ids,year,end,title,body] of consequences){
   if(y>=year&&y<end&&matches(ids)&&lost(k))return alt(k,null,title,body,year);
 }

 const event=v.events.filter(e=>e.year<=y&&assigned[e.id]?.includes(id)).at(-1);
 if(event){
   if(id==='britain'&&event.id==='britain'&&base.since>event.year&&y!==2000)return base;
   const override=alt(event.id,null,null);
   if(countries[l.parent]&&!countries[l.parent].region&&y===2000)override.authority=v.labels[l.parent]||countries[l.parent].name;
   return override;
 }
 return base;
}
function rowsFor(l,v){
 const dates=new Set([...l.history.map(r=>r[0]),...(shared[l.id]||[]).map(r=>r[0]),...(localCourts[l.id]||[]).map(r=>r[0]),...endDates,...nameDates]);
 dates.add(2000);
 for(const [start,end] of regional[l.id]||[]){dates.add(start);if(end<=2000)dates.add(end)}
 if(v.active){
   for(const rows of Object.values(chapters[l.id]||{}))for(const [year] of rows)dates.add(year);
   for(const e of v.events)dates.add(e.year);
   for(const [,ids,year,end] of consequences)if(ids.split(' ').includes(l.id)){dates.add(year);if(end<=2000)dates.add(end)}
   for(const year of [1070,1080,1206,1368,1380,1398,1440,1500,1750,1876,1907,1918,1948,1952,1988])dates.add(year);
 }
 const results=[];
 for(const year of [...dates].sort((a,b)=>a-b)){
   const r=historyFor(l,year,v);
   if(results.at(-1)?.body!==r.body||results.at(-1)?.owner!==r.owner||results.at(-1)?.authority!==r.authority)results.push({...r,year});
 }
 return results;
}
const normalVersion=versionFor(original);
return {all,locations,regional,normal,historyFor,rowsFor,normalVersion,affected,countriesNear,palette,authority};
})();
