"use strict";
// Fictional envelopes sketched in longitude, latitude. A vertical bar starts
// another ring. The display clips them to the same land mask as the base map.
// Each row applies until superseded. The shape may stay while the terms change.
const regions = [];
function area(id, name, polity, ...events) {
  let geometry;
  const frames = {};
  for (const [year, rule, note, points] of events) {
    if (points) geometry = points;
    frames[year] = {rule, note, geometry};
  }
  regions.push({id, name, polity, frames});
}
const C="chola", N="nw_india", S="china";
const D="direct", H="home", A="ally", X="disputed", O="outside";
area("kaveri","Tamil country and Andhra",C,
  [1025,D,"The Chola court holds the Kaveri delta, the Tamil plains, and the coastal road north. The inland plateau remains outside the maritime state.",
  "77.3 7 77.15 9.2 77.4 10 76.95 11.2 77.8 12.5 78.35 12.9 79 14.5 79.55 15.6 79.96 16.2 80.9 17.45 82.3 17.85 83.6 18.8 84.5 18.6 83.8 14 81 10.2 79 9 78 7.5"],
  [1500,D,"Tax districts run from the Tamil lowlands along the Andhra coast. The court can move troops by sea between provinces while the Deccan controls inland passes."],
  [2000,D,"The Tamil coast remains a constituent part of the maritime state. Its fleet depends on appropriations shared with the Bengal delta."]);
area("malabar","Malabar coast",C,
  [1500,D,"The lowlands and the ports on the Arabian Sea give the Chola a western coast. The limit of their authority follows the Ghats.",
    "73 12.8 75.65 12.8 76.15 12.2 76.95 11.2 77.4 10 77.15 9.2 77.3 7 74.2 7.3"]);
area("kalinga","Kalinga and coastal Odisha",C,
  [1500,D,"The coastal strip links Andhra to the Mahanadi delta. The plateau inland remains outside the provincial system.",
    "83.6 18.8 84.4 19.2 85.2 20.5 85.7 21.1 86.65 21.85 87.5 21.4 87.4 19 84.5 18.6"]);
area("bengal","Bengal delta",C,
  [1500,D,"The Chola hold the lower delta and the port of Chittagong. Control of the upper and middle Ganges lies with the northwestern state.",
    "86.65 21.85 86.7 23.6 87.6 24.9 88.6 25.45 89.65 25.1 90.65 25.3 91.7 24.8 91.6 23.7 92.4 22.7 92.3 21.1 88 20.5 87.5 21.4"],
  [1750,D,"The delta keeps its seat inside the Chola state. Its creditors gain a say over naval expenditure, which changes the balance of power within the empire."],
  [2000,D,"Bengal shares control of maritime spending. Its interest in an open route inland can put it at odds with the southern coast."]);
area("lanka","Northern and eastern Sri Lanka",C,
  [1025,D,"The northern plains and eastern harbours are under Chola administration. Resistance continues in Ruhuna in the south.",
    "79.2 10.13 80.7 10 82.4 9.1 82.35 6.6 81.4 6.9 80.9 7.2 80.15 6.74 79.2 6.33"],
  [1500,D,"The Chola prevent the recovery of the north around 1070. Polonnaruwa stays in their provincial system and the east-coast harbours supply the fleet."]);
area("ruhuna","Ruhuna",C,
  [1500,H,"After the failed reconquest around 1070, the south accepts Chola suzerainty. Its own rulers retain local government. The whole island falls within the Chola sphere.",
    "79.2 6.33 80.15 6.74 80.9 7.2 81.4 6.9 82.35 6.6 82 5 79.15 5"]);
area("kedah","Kedah and western Malaya",C,
  [1025,D,"A permanent Chola garrison and revenue office take charge of the landing and its immediate hinterland. The peninsula beyond the port remains outside their administration.",
    "99.7 6.1 100.68 6.18 100.95 5.71 100.7 5.35 99.85 5.28"],
  [1500,D,"A chain of governed lowlands now reaches Melaka. The ridge separates these districts from the eastern principalities.",
    "99.2 6.35 100.8 6.5 101.3 5.7 101.45 4.7 102.15 3.35 102.9 2.6 102.5 1.83 101.5 2.1 100.2 3.25 99.55 4.9"]);
area("johor","Johor and Singapore",C,
  [1750,D,"Johor and the islands at the southern exit of the strait give the Chola a second base beyond Melaka.",
    "102.5 1.83 102.9 2.6 103.7 2.86 104.7 2.55 104.64 1 103.6 1.05"]);
area("musi","Lower Musi and eastern Sumatra",C,
  [1025,D,"The expedition leaves a permanent government at Palembang. It controls the lower Musi and its access to the sea. Most of Sumatra remains beyond its reach.",
    "104.06 -2.85 104.85 -2.2 105.6 -1.83 105.55 -2.68 104.93 -3.4 104.23 -3.32"],
  [1500,D,"From Pasai through Deli to the Musi, Chola officials govern the eastern lowlands. The mountain spine limits their reach westwards.",
    "96.35 5.63 97.5 5.96 99 4.33 100.4 2.65 102.15 1.62 103.76 .52 104.8 -.75 105.85 -2.55 106.2 -4.2 105.15 -4.45 104.2 -3.8 103.08 -3.12 102.61 -1.72 101.45 -.7 100.55 .8 99.25 1.78 98.67 2.7 97.7 3.7 96.9 4.25"]);
area("barus","Barus",C,
  [1500,D,"The west-coast district is separated from the eastern lowlands by the mountains. The Chola must supply it by sea.",
    "97.9 2.25 98.4 2.47 98.92 1.9 98.5 1.48 97.85 1.84"],
  [1918,O,"Barus is independent again. Ships can still trade here, but the Chola no longer appoint the district government."]);
area("myeik","Tenasserim coast",C,
  [1750,D,"The Chola administer the port of Myeik. The mainland beyond the port remains outside the grant.",
    "98.1 12.1 98.7 11.96 98.96 12.73 98.45 12.85"],
  [1918,D,"Rule extends along southern Tenasserim. The frontier stops short of the Irrawaddy basin.",
    "97.25 14.3 98.64 14.65 99.13 13.05 99.38 11.55 98.85 9.98 97.55 10.3"]);
area("plain","Rajputana, Delhi, and the Ganges",N,
  [1500,D,"Prithviraj’s victory at Tarain in 1192 preserves the coalition around Delhi. Its successors govern Rajputana and the plains as far as the western edge of the Bengal delta.",
    "72.5 30.9 74 32.1 75.76 32.63 77.84 30.93 79.3 30.05 80.52 28.78 82.4 27.95 83.7 27.46 85.15 27.06 87.5 26.72 87.6 24.9 86.7 23.6 85.2 24.01 83.5 24.5 82.7 24.1 80.37 24.72 79 24.12 77.24 23.63 75.3 24.02 73.57 23.81 72.4 24.4 71 24.3 69.4 25.03 70.12 27.32"]);
area("indus","Punjab and the Indus",N,
  [1500,D,"The northwestern state holds Punjab, the Indus corridor, and the lower river to Sindh. Gujarat retains its own ports.",
    "67 24.2 66.97 26.3 67.5 27.8 69.1 29.2 69.7 31.9 70.8 33.9 71.76 35.5 73.52 34.8 74.2 33.65 75.76 32.63 74 32.1 72.5 30.9 70.12 27.32 69.4 25.03 69.1 23.54 67.25 23.33"]);
area("kabul","Kabul, Kandahar, and Balkh",N,
  [1500,D,"The northwestern government holds the valleys serving the Khyber and the passes to Balkh. Payment of the garrisons depends on the plains.",
    "70.8 33.9 69.7 31.9 69.1 29.2 67.55 29.9 66.25 30.75 64.45 30.65 63.8 31.35 64.05 32.41 65.72 32.44 67.1 33.82 66.63 34.32 65.3 35.36 65.8 36.94 67.8 37.5 69.45 37.07 70.3 35.94 71.76 35.5"]);
area("herat","Herat and the western marches",N,
  [1500,X,"Persia and the northwestern state contest the approaches to Herat. Neither can rely on the whole district for revenue.",
    "61.14 34.58 61.63 33.23 62.53 32.05 64.05 32.41 65.72 32.44 67.1 33.82 66.63 34.32 65.3 35.36 63.4 35.56 62 35.26"],
  [1750,H,"Herat accepts the northwestern crown while retaining its own government. Persia loses its claim to collect revenue on the eastern road."],
  [2000,H,"Herat has a separate assembly within the federation. The western frontier is stable, though the assembly still bargains over the costs of defending it."]);
area("makran","Balochistan and the Makran road",N,
  [1750,D,"The road from Kandahar to the Makran coast gives the state an outlet west of the Indus. The fill follows the corridor and its garrisons.",
    "66.2 30.73 67.55 29.9 66.85 28.34 65.5 27.9 64.5 26.82 64 25.63 64.4 24.6 61.45 24.46 61.93 25.83 62.4 26.49 63.16 27.01 64.04 28.41 65.7 29.01"]);
area("bukhara","Bukhara and Samarkand",N,
  [1500,A,"Bukhara bargains with the northwestern state as an independent partner. Its rulers keep their own courts and garrisons.",
    "62.82 39.36 64.3 40.86 65.6 40.56 66.1 39.74 65.7 38.8 63.68 38.69"],
  [1918,A,"Bukhara and Samarkand share a customs arrangement with the federation. Neither city is occupied.",
    "62.82 39.36 64.3 40.86 65.6 40.56 67.8 40.42 68.3 39.22 66.6 38.62 65.7 38.8 63.68 38.69"]);
area("song","Song heartland and Sichuan",S,
  [1025,D,"Kaifeng governs the great river plains, Sichuan, and the south. The Liao rule north of the frontier. Yunnan is outside Song control.",
    "103 35.13 104.33 36.2 106.38 35.8 108.47 37.3 110 38.81 112.57 38.92 114.23 38.46 116.3 38.73 119 38.06 122.4 38.27 124.04 37.59 123.8 29.17 120.54 25.45 118.75 23.4 115 21.6 111.8 20.39 111.6 18.15 108.27 17.64 107.69 21.36 106.4 22.59 106.15 23.92 105.1 25.53 106 27.18 104.54 28.5 103 27.98 102.05 28.4 101.84 30.76 103.37 32.94"],
  [1500,D,"The Song survive the Mongol wars. The central government retains the lower and middle Yangzi, the north China plain, the south, and Sichuan."]);
area("liaodong","Northern China and southern Manchuria",S,
  [1500,D,"The frontier now runs north of Beijing, through Liaodong, and up to Jilin. The treasury moves grain north to keep these settlements supplied.",
    "110 38.81 111.3 40.5 113.46 40.72 115 41.68 117.41 41.34 119.73 42.72 122.04 43.42 123.39 44.74 126.1 45.18 127.62 44.45 128.4 42.7 126.5 41.58 124.52 39.83 122.25 38.2 119 38.06 116.3 38.73 114.23 38.46 112.57 38.92"]);
area("yunnan","Yunnan",S,
  [1500,D,"Kunming and the principal basins give the empire an approach to the Irrawaddy. Local rulers still command several mountain roads. The valley beyond the passes stays independent.",
    "105.7 24.6 105.1 25.53 106 27.18 104.54 28.5 103.48 27.38 103.34 26.65 102.6 26.26 102.08 25.45 101.04 25.23 100.7 24.64 101.75 23.93 102.35 23.2 103.7 23.16 104.14 24.12|99.4 25.12 100.21 26.35 101.03 26.04 100.51 25.14 100.63 24.71 99.89 24.32"]);
area("korea","Korean peninsula",S,
  [1500,A,"The Korean court negotiates entry to northern markets as a sovereign ally.",
    "124.52 39.83 126.5 41.58 128.4 42.7 130.89 42.26 131.98 38.36 129.88 34.57 126.22 32.69 124.2 34.4 123.95 38.1"],
  [1750,H,"Since the 1640s the Korean court has belonged to the imperial union. Local institutions survive and negotiate what the union may requisition."],
  [2000,H,"The peninsula remains inside the union. Its own assembly controls the terms on which shipping is made available."]);
area("orkhon","Orkhon and the Mongol steppe",S,
  [1500,A,"Mongol rulers retain their own armies and negotiate access to frontier markets. The shading locates the allied khans around the Orkhon.",
    "92.03 46.98 94.2 49.4 98.53 50.65 103.46 50.44 106.5 51.12 110.61 49.89 114.21 49.57 116.68 47.95 113.75 46.05 109.13 45.23 106.8 44.05 103.14 43.91 99.38 44.72 95.33 44.41"]);
area("amur","Manchuria and the middle Amur",S,
  [1750,D,"The northern provinces expand from Jilin to the middle Amur. The distant post at Tyr still depends on river traffic through other lands.",
    "123.39 44.74 122.04 46.9 122.45 49.05 124.2 51.17 126.72 50.34 128.6 49.56 130.73 48.3 132 47.91 133.08 47.7 133.2 46.32 131.92 45.16 130.89 42.26 128.4 42.7 127.62 44.45 126.1 45.18"]);
area("tyr","Lower Amur and Tyr",S,
  [1500,O,"A seasonal fair at Tyr gives access to the lower Amur. The surrounding country is outside the empire."],
  [1750,D,"A permanent post replaces the seasonal fair. The government’s authority here ends at the edge of the settlement.",
    "139.15 53.18 139.97 53.34 140.13 52.71 139.16 52.61"],
  [1918,D,"A string of settled riverbanks connects the middle Amur with Tyr. The inland country beyond these settlements remains outside the province.",
    "132 47.91 133.64 48.47 135.26 48.95 136.06 49.82 136.58 50.91 138.9 51.98 139.3 53.43 141.18 53.36 140.22 51.69 138.74 50.95 137.59 50.46 136.13 48.91 135.42 47.95 133.08 47.7"]);
area("ussuri","Ussuri coast",S,
  [1918,D,"A coastal province extends from the Ussuri to the Pacific. Its ports reduce dependence on the frozen northern river.",
    "130.89 42.26 131.92 45.16 133.2 46.32 133.08 47.7 135.42 47.95 136.13 48.91 138.66 49.3 140.23 48.82 136.14 42.18 132.18 41.55"]);
area("sakhalin","Southern Sakhalin",S,
  [1918,D,"The timber district covers southern Sakhalin. The northern part of the island lies outside the union.",
    "141.25 49.28 142.61 49.57 144.76 49.22 144.02 45.74 141.62 45.57"]);
area("japan","Japan",S,
  [1500,A,"The Japanese government remains sovereign and bargains over access to the northern shipping lanes.",
    "129.66 33.91 130.9 33.91 134 36.8 138 39.87 139.2 43.91 142.32 45.75 146.02 44.61 146.31 38.32 141.11 31.57 138.4 31 132.32 30.32 129.92 29.15 128.4 31.96"]);
area("arakan","Arakan",C,
  [1750,A,"The rulers of Arakan keep their own tolls under a treaty with the maritime state.",
    "92.4 22.2 93.13 22.23 93.77 20.87 94.87 18.33 94.42 17.75 93.07 18.44 92.05 20.6"]);
area("bhamo","Bhamo", "other",
  [1918,X,"The Irrawaddy government holds Bhamo. The dispute concerns which officials may inspect through traffic. The hatching marks that dispute alone.",
    "96.75 24.73 97.33 24.92 97.83 24.27 97.52 23.74 96.8 23.86"]);
