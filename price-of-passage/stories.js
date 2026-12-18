'use strict';
// Each chapter uses the same dated government as the free atlas. The last
// frame is the hook. A visitor can then rewind to its first cause.
const tales=[
{
 id:'india', nav:'India', title:'What if Britain never ruled India?', deck:'Travelling from Delhi to Kabul, you never leave the country. To get from Delhi to Chennai, you need a passport.',
 intro:'In 1025 a Chola king leaves a fleet in Sumatra. Seven centuries later, the navy his successors built helps keep the East India Company out of Bengal’s tax offices. There is no British Raj to break up in 1947.',
 real:'In our history the East India Company won the right to collect revenue in Bengal in 1765. By 2000, Delhi and Chennai were both in India. Kabul was the capital of Afghanistan.',
 alternative:'What if the Cholas leave?', option:'The Cholas sail home in 1025', branch:'Without bases on both sides of the strait, the Cholas never bind Bengal into a common navy. Company troops take tax districts in the delta. After independence, Bengal, Sri Lanka and Malaya each have a government of their own.',
 flag:'hold',place:'bengal',trail:'company',frame:[60,5,106,39], realColors:{IND:0,PAK:4,AFG:1,BGD:3,LKA:2,MMR:5},
 groups:{nw_india:1,chola:0,deccan:2,company:3,sri:4,bengal:5,coromandel:0,malaya:4,sumatra:3,plain:1},
 pins:[['Delhi',77.21,28.61],['Kabul',69.2,34.55],['Chennai',80.27,13.08],['Dhaka',90.41,23.81],['Colombo',79.86,6.93,-1],['Thanjavur',79.14,10.78,-1],['Palembang',104.76,-2.99,-1],['Kedah',100.37,6.12,-1],['Kolkata',88.36,22.57,-1],['Bidar',77.52,17.92,-1]],
 labels:[['Indus & Ganges',73.5,31.7],['Bay Federation',86.6,17.6],['Deccan',75.5,20.25]],realLabels:[['INDIA',79.6,21],['PAKISTAN',68.4,27],['AFGHANISTAN',66.1,37.2]],altLabels:[['Indus & Ganges',73.5,31.7],['Deccan',75.5,20.25],['Bengal',90,26.9]],
 key:['plain','kaveri','deccan'], realKey:['India','Afghanistan','Pakistan','Sri Lanka','Bangladesh'],altKey:['plain','kaveri','bengal'],
 steps:[
 [1025,'The fleet stays','A raid becomes a province','The Cholas rule the Tamil coast of southern India. Their king sends a fleet against Srivijaya, a powerful maritime kingdom based in Sumatra. In this story, the ships that come home leave soldiers behind.','A governor in Sumatra needs food and reinforcements. For the first time, the king has to keep a fleet at sea every year.','musi',[72,-8,110,21],[5,6,7],['kaveri','musi','java']],
 [1350,'Bengal joins','The price of feeding a navy','The ships need grain. During a struggle over who should rule Bengal, the Cholas back a local claimant. In return they take a port on the river. By 1350 their officers govern the lower delta.','Bengal gains a voice in deciding where the fleet goes. That arrangement will outlive the dynasty that struck it.','bengal',[70,1,107,29],[3,5,7],['bengal','plain','deccan']],
 [1757,'The British gamble','Who gets to collect the taxes?','A faction in Bengal asks the British East India Company for troops. In our world, backing a claimant helped the Company capture a kingdom. Here the claimant cannot deliver the tax offices. The navy already holds them.','The British keep their warehouses. Without Bengal’s taxes, they cannot pay for an army big enough to conquer the interior.','bengal',[68,6,102,32],[0,8,5],['bengal','plain','deccan']],
 [1946,'The vote','An empire puts its capital to a vote','The old naval government is falling apart. Bengal threatens to leave with its tax offices. The price of staying is a new elected chamber in Dhaka with the power to choose the prime minister.','Sri Lanka and Malaya stay. Six years later, eastern Sumatra leaves over who should own the plantation land.','bengal',[70,-5,110,25],[3,4,6,7],['bengal','musi','barus']]
 ],
 sources:[['The Chola expedition','https://www.cambridge.org/core/books/nagapattinam-to-suvarnadwipa/naval-expeditions-of-the-cholas-in-the-context-of-asian-history/0D28FFD296A5575E375ACB928E294977'],['The Company in Bengal','https://www.nam.ac.uk/explore/armies-east-india-company']]
},
{
 id:'delhi',nav:'Kabul & Delhi',title:'Why is Kabul in the same country as Delhi?',deck:'In the north, a battle won in 1192 gives two enemies a reason to share an army. Seven hundred years later, neither can govern without the other.',
 intro:'In 2000, Kabul elects representatives to the Indus and Ganges Federation. Its western provinces can block a war. Herat, the next large city to the west, chose to join Persia instead.',
 real:'In our history Muhammad of Ghor defeated Prithviraj at Tarain in 1192. Centuries later Babur ruled Kabul before conquering Delhi. In 2000 Kabul and Herat were both in Afghanistan.',
 alternative:'Let the Ghurids win',option:'Muhammad of Ghor takes Delhi',branch:'The victors govern the plains from Delhi. Kabul later gives Babur a base for a Mughal conquest. As that empire recedes, an Afghan court takes back the passes. A journey from Lahore to Kabul crosses a frontier again.',
 flag:'tarain',place:'kabul',trail:'north',frame:[52,19,91,45],realColors:{IND:1,PAK:2,AFG:0,IRN:4},groups:{nw_india:1,persia:4,afghan:0,delhi:1,sultan:3,mughal:3,kabul:0,indus:2,mongols:4},
 pins:[['Kabul',69.2,34.55],['Delhi',77.21,28.61],['Herat',62.2,34.35,-1],['Lahore',74.35,31.55],['Ajmer',74.64,26.45,-1],['Samarkand',66.99,39.65],['Tarain',76.95,29.8],['Bukhara',64.42,39.8,-1]],
 labels:[['Indus & Ganges',72.5,23.9],['Persia',56.1,29]],realLabels:[['INDIA',80,25],['PAKISTAN',68.9,28],['IRAN',56.4,30]],altLabels:[['Delhi Federation',76,24.3],['Afghanistan',68,37.6]],
 key:['plain','herat'],realKey:['Afghanistan','India','Pakistan'],altKey:['plain','kabul'],
 steps:[
 [1192,'Tarain','The defeated army still holds Lahore','Prithviraj, ruler of Ajmer, defeats Muhammad of Ghor for a second time. He holds Delhi. The Ghurids still hold Lahore and the roads to the passes.','Turkic armies have already crossed into India. The question is who can get their commanders to fight for them next.','plain',[63,22,85,38],[3,4,6],['plain','indus']],
 [1241,'Lahore','A former enemy saves the frontier','The rulers in Delhi let the commanders at Lahore keep their posts and pay their soldiers from local grain taxes. When a Mongol army reaches the Punjab, the commanders have something to defend.','The old enemies have become reluctant partners. Even a king who wants to replace them would have to find another army first.','indus',[61,21,87,40],[0,1,3],['plain','indus','kabul']],
 [1526,'The passes','Where could Babur spend the winter?','A disputed succession has given the northern alliance a foothold in Kabul. Its commanders held the passes against Timur’s successors. Babur can raid across the mountains, but has nowhere to winter his army and guns.','There is no Mughal conquest of Delhi. The commanders who prevented it can now threaten to withhold the same troops from Delhi.','kabul',null,[0,1,3,5],['kabul','samarkand','persia']],
 [1938,'Herat','One city breaks away','The federal government demands men and money after a costly war. In Herat, veterans refuse a new levy. A deal with Persia offers the city an escape from the draft.','Herat changes sides. Kabul stays, with a western chamber strong enough to challenge orders from Delhi.','herat',null,[0,1,2,3],['herat','kabul']]
 ],
 sources:[['The battles of Tarain','https://assets.cambridge.org/97805214/04778/excerpt/9780521404778_excerpt.pdf#page=9'],['Kabul and the passes','https://www.iranicaonline.org/articles/kabul-ii-historical-geography/']]
},
{
 id:'korea',nav:'China & Korea',title:'Could a vote in Seoul bring down a government in China?',deck:'In 2000, a Korean shipyard closes. The deputies for its workers withdraw their support for the prime minister in Nanjing. Suddenly the whole Chinese Union needs a new government.',
 intro:'This is an election the constitution makes possible. Korea joined the union as a republic. It kept its schools and assembly, and gained a vote on who governs the entire country.',
 real:'The Mongols defeated the Southern Song in 1279. Korea followed a separate political path. After Japanese rule and the division of the peninsula, two Korean governments were established in 1948.',
 alternative:'Let the Song fall',option:'The Mongols take the south',branch:'A later Chinese government recovers the plains but never builds a common military budget with Korea. In 2000, Seoul and Mongolia both send ambassadors to China. Neither sends members to its parliament.',
 flag:'river',place:'korea',trail:'song',frame:[91,23,145,56],realColors:{CHN:1,KOR:0,PRK:3,JPN:4,MNG:2},groups:{china:1,korea:0,korean:0,mongols:3,republic:1,japan:4,orkhon:2,yuan:3,ming:1},
 pins:[['Seoul',126.97,37.56],['Nanjing',118.79,32.05,-1],['Beijing',116.4,39.9,-1],['Tokyo',139.7,35.69,-1],['Xiangyang',112.12,32.02,-1],['Kaifeng',114.33,34.8,-1],['Pyongyang',125.75,39.04,-1]],
 labels:[['Chinese Union',109.6,45],['Japan',138.1,41.9]],realLabels:[['CHINA',106.5,37],['MONGOLIA',106,47.8],['JAPAN',138.1,41.9]],altLabels:[['Mongolia',106,47.8],['Chinese Republic',107,37],['Korea',130,41.5]],
 key:['song','japan'],realKey:['South Korea','China','Mongolia','North Korea'],altKey:['song','korea','orkhon'],
 steps:[
 [1279,'The siege','The last fleet gets through','In 1118 the Song emperor refuses an alliance against his northern neighbour. The breathing space buys time to build river defences. A century and a half later a relief fleet reaches the besieged fortress of Xiangyang.','The Mongols hold much of northern China. The Song still have the shipyards and cities of the Yangzi, and a court capable of raising another army.','song',[98,23,135,47],[4,5,1,0],['song','yellow','korea']],
 [1645,'Two crowns','One monarch, two courts','The Chinese court has recovered the north. Its frontier armies rely on Korean ships. A disputed succession gives the two kingdoms the same monarch, with separate laws and different obligations to serve.','Korea’s shipyards give it leverage. Mobilising the fleet still depends on people in Seoul agreeing to pay for it.','korea',null,[0,1,2],['song','orkhon','japan']],
 [1929,'Independence','What happens to an oath when the king is gone?','The emperor abdicates in 1926 after a devastating war. Korean veterans refuse to send their sons to another one. Three years later a referendum gives the peninsula an independent republic.','Imperial troops leave. Workers in the shipyards still depend on orders and pensions from across the Yellow Sea.','korea',null,[0,1,3],['korea','song','japan']],
 [1950,'A return','Seoul names its price','A temporary agreement is expiring and a shipyard faces closure. Korea could remain independent and buy access to Chinese ports. Instead it negotiates the terms already won by Mongolia.','The republic keeps its assembly. Its deputies can now remove a prime minister in Nanjing. That is more power than they ever had under the shared crown.','korea',null,[0,1,2],['korea','japan']]
 ],
 sources:[['The Southern Song','https://www.metmuseum.org/exhibitions/listings/2000/john-b-elliott-collection'],['The division of Korea','https://history.state.gov/milestones/1945-1952/korean-war']]
},
{
 id:'america',nav:'United States',title:'Why is the United States so small?',deck:'New York, New Orleans and San Francisco are in three different countries. The United States never stretches from sea to shining sea.',
 intro:'Indigenous governments stop a rush of land sales west of the mountains. Settlers still cross. What the United States cannot do is promise them ownership. Louisiana becomes a republic and California builds its own navy.',
 real:'The United States bought Louisiana from France in 1803. The sale covered an enormous area west of the Mississippi. It did not mean that the Indigenous nations living there had surrendered their lands.',
 alternative:'Allow separate land sales',option:'The western alliance breaks up',branch:'Buyers make separate deals with individual communities. By 1932 the United States controls the Ohio valley and the lower Mississippi. It has two ocean outlets, but the Pacific states still stand in its way.',
 flag:'lakes',place:'usa',trail:'americas',frame:[-129,21,-64,54],realColors:{USA:1,MEX:2,CAN:4},groups:{usa:1,louisiana:0,ohio:2,lakes:5,california:3,france:0,britain:1,spain:3,mexico:2},
 pins:[['New York',-74.01,40.71],['New Orleans',-90.07,29.95],['San Francisco',-122.42,37.77],['Detroit',-83.05,42.33,-1],['Montréal',-73.56,45.5],['Boston',-71.05,42.36],['Mexico City',-99.13,19.43]],
 labels:[['United States',-77.6,37.6],['Louisiana',-93.4,34.5],['California',-117,41.4]],realLabels:[['UNITED STATES',-100.1,38.4],['MEXICO',-103.5,25.2],['CANADA',-107,51.1]],altLabels:[['United States',-85,40.7],['California',-117,41.4]],
 key:['usa','louisiana','california','ohio','lakes'],realKey:['United States','Mexico','Canada'],altKey:['usa','california','lakes'],
 steps:[
 [1784,'The boundary','Who can sell a valley?','After a frontier war, British officials agree to a condition. One village cannot sign away land used by its neighbours. Great Lakes communities and Haudenosaunee diplomats can challenge a sale together.','A settler can still build a cabin. A lender in New York will hesitate to accept that cabin as security if a council upriver can evict the settler.','lakes',[-102,32,-65,52],[0,3,4],['lakes','ohio','usa']],
 [1808,'Independence','A republic faces the ocean','The Atlantic provinces break from Britain. Their new government wants to pay its soldiers with western land. The soldiers ask what those promises are worth.','The government can raise money at the ports it controls. New York and Boston get a navy before the republic can afford an army on the Mississippi.','usa',null,[0,1,5],['usa','ohio','louisiana']],
 [1832,'Louisiana','France gives up the river','France wants relief from the cost of defending Louisiana. The Atlantic republic cannot finance a purchase with the proceeds of future land sales. The people who control New Orleans offer another deal.','An independent Louisiana takes on the debt. The merchants gain a republic. Enslaved families on the plantations have gained no such freedom.','louisiana',null,[1,3,0],['louisiana','usa','ohio']],
 [1932,'Two coasts','A navy with nowhere to refuel','California can choose whether an American warship may refuel. Louisiana can refuse to carry American troops upriver. Washington cannot order either one to comply.','The Atlantic states remain wealthy. A New York vote to go to war would still leave the Pacific coast free to stay out.','california',null,[2,1,0],['usa','california','louisiana']]
 ],
 sources:[['Louisiana Purchase','https://guides.loc.gov/louisiana-purchase-legislative-timeline']]
},
{
 id:'manila',nav:'Philippines',title:'What if Spain took Cebu but lost Manila?',deck:'A Spanish colony survives in the central islands for 261 years. For most of that time the rulers of Manila can turn a Spanish ship away.',
 intro:'The Philippines still exists in 2000. Manila conducts foreign policy. In the south, island governments can refuse to let the national army build a base. The distinction goes back to who could resist a Spanish landing.',
 real:'In our history Spanish forces established their base at Cebu in 1565 and occupied Manila in 1571. Manila became the centre of colonial government. Spanish control varied across the archipelago.',
 alternative:'Give Spain Manila',option:'Manila loses its pilots',branch:'Spanish customs officers can now pay for the garrisons from local income. Colonial rule lasts until 1946. The southern islands refuse to join the successor government. Two states now share the archipelago.',
 flag:'pilots',place:'luzon',trail:'pilots',frame:[111,3,134,21],realColors:{PHL:1,MYS:4,IDN:2},groups:{luzon:1,philippines:1,cebu:0,spain:3,southernIslands:2,isles:2,borneo:4},
 pins:[['Manila',120.98,14.6,-1],['Cebu',123.9,10.32],['Sulu',121,6.05,-1],['Brunei',114.94,4.9]],
 labels:[['Philippines',127.6,16.5]],realLabels:[['PHILIPPINES',128,16.5]],altLabels:[['Luzon',123.4,17.8],['Southern League',128.6,5.5]],
 key:['luzon','borneo'],realKey:['Philippines','Malaysia'],altKey:['luzon','southernIslands'],
 steps:[
 [1565,'The landing','The first Spanish fort','A Spanish expedition builds a base at Cebu. Support can come from Mexico, but a ship from across the Pacific cannot arrive in time to settle a quarrel in the next bay.','A commander hoping to take the whole island chain needs a larger port. He looks north to Manila.','cebu',null,[0,1,2],['cebu','luzon','southernIslands']],
 [1571,'Manila fights','The prisoners who save a city','Manila releases a group of visiting Chinese pilots. They guide supply ships through the approaches. Gunners from Brunei help defend the landing places.','The Spanish force falls back on Cebu. It has a colony but no power to tax the ships that enter Manila Bay.','luzon',null,[0,1,3],['luzon','cebu','borneo']],
 [1826,'Mexico breaks away','Cebu runs out of soldiers’ pay','Mexico has broken from Spain. The money that once crossed the Pacific stops arriving. The shipbuilders of Cebu have a dockyard that Manila wants.','Cebu joins a government led from Manila. The southern rulers sign a separate agreement that lets them keep their own forces.','cebu',null,[1,0,2],['cebu','southernIslands']],
 [1946,'One flag','Can a government refuse its own army?','The southern islands agree to common foreign representation. Their terms survive the ceremony. Troops from Manila still need permission to build a barracks.','A single colour on a political map conceals two different answers to the question of who commands the soldiers.','southernIslands',null,[2,0,1],['luzon','borneo']]
 ],
 sources:[['The founding of Manila','https://blogs.loc.gov/international-collections/2021/10/negotiating-empire-part-i-from-magellan-to-the-founding-of-manila-16th-18th-centuries/']]
},
{
 id:'suez',nav:'Egypt',title:'Who can close the Suez Canal?',deck:'The canal cuts the distance between Europe and Asia. In this history, the struggle over who commands its banks is decided partly in Bengal and on the East African coast.',
 intro:'Egypt keeps the canal police. When a foreign government wants to turn a ship back, the officers on the bank still need an order from Cairo. The money collected here also helps other states keep control of their railways.',
 real:'In our history Britain and France held powerful interests in the canal company. Egypt nationalised the company in 1956. Britain, France and Israel invaded, then withdrew under international pressure.',
 alternative:'Break up the coastal patrol',option:'Each port has to fend for itself',branch:'Oman gains separate rights in the ports. The towns can no longer offer Cairo a rival source of support. A foreign commission takes the tolls. Egypt keeps its land, while the money that could have paid for inland railways goes to creditors first.',
 flag:'ports',place:'egypt',trail:'bay',frame:[14,13,54,39],realColors:{EGY:0,SAU:2,SDN:1},groups:{egypt:0,ottoman:3,oman:2,mombasa:1,kilwa:5,niger:3,senegal:1,bengal:0,chola:0,indianocean:5},
 pins:[['Cairo',31.24,30.05,-1],['Suez',32.55,29.97],['Khartoum',32.55,15.5],['Mombasa',39.67,-4.04,-1],['Zanzibar',39.2,-6.16],['Kilwa',39.52,-8.95,-1],['Dhaka',90.4,23.8],['Dakar',-17.45,14.7],['Niger bend',-3,16.5]],
 labels:[['Egypt',29,25.4]],realLabels:[['EGYPT',29,25.4],['SUDAN',28.6,18.4]],altLabels:[['Egypt',29,25.4]],
 key:['egypt','nile'],realKey:['Egypt','Sudan'],altKey:['egypt','nile'],
 steps:[
 [1700,'Three ports','The towns that share a navy','Mombasa, Zanzibar and Kilwa face a choice. Each could pay an Omani squadron to protect its harbour. Together they can afford a patrol of their own.','The towns keep separate governments. Their captains can now promise protection to ships sailing much farther north.','mombasa',[30,-12,51,3],[3,4,5],['mombasa','zanzibar','kilwa']],
 [1765,'Bengal','Who builds the engines?','Across the Indian Ocean, Bengal has kept its land taxes. Its assembly spends part of the proceeds on coal mines and workshops. Their owners want a cheaper way to reach Europe.','When the canal builders come looking for money, there are industrialists in Asia capable of making an offer.','bengal',[29,-11,99,37],[6,3,1],['bengal','egypt','mombasa']],
 [1872,'The canal','A debt comes due','The investors who helped build the canal want the power to collect its tolls. Egypt can now call on a second group of lenders with ships and factories of their own.','Cairo agrees to let outsiders inspect the accounts. It keeps the right to appoint the harbour master and command the canal police.','egypt',null,[0,1,2],['egypt','nile']],
 [1925,'Inland Africa','A railway with two bidders','A proposed railway to the Niger has a French backer. A second offer comes from investors whose security is a share of the money collected at Suez.','The inland governments can turn down a foreign demand to take over the railway. They agree on train times without surrendering their capitals.','niger',[-23,3,41,43],[0,7,8],['niger','senegal','egypt']]
 ],
 sources:[['The Suez crisis','https://history.state.gov/milestones/1953-1960/suez']]
}
];
