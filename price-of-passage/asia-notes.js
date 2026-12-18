"use strict";

const asiaNotes = {
  chola: [
    "The elected chamber in Dhaka chooses the prime minister. The chamber of states in Thanjavur can veto treaties, while Sri Lanka’s parliament in Colombo controls land and schooling under a common federal defence.",
    "In 1954 Malayan rubber growers won price insurance and Singapore dockers kept the pensions they had earned in Indian yards. Across the strait, the same guarantee of existing land titles that appealed to smallholders had turned Sumatran tenants against the union."
  ],
  nw_india: [
    "Delhi levies federal taxes, Lahore runs transport and pensions, and Kabul has a say in military deployments across the passes. The elected president needs the upper chamber’s consent to send conscripts abroad.",
    "In 1974 the federation took on Samarkand’s canal debt and guaranteed Bukhara a minimum flow of water. The two joined as the self-governing Republic of Zeravshan, whose assembly can still refuse passage to a foreign army."
  ],
  china: [
    "Nanjing’s cabinet answers to elected deputies and needs the provincial council’s support for military spending. Korea can refuse the navy its ships, and Mongolia writes its own grazing and school laws.",
    "The fight for Chita left the southwest exposed. With taxpayers refusing another war loan, Nanjing recognised the Dali-Shan Republic and a new Viet frontier in return for civilian passage and access to the Hanoi railway."
  ],
  russia: [
    "Moscow controls the railway north of Lake Baikal to Okhotsk. Irkutsk and Ulan-Ude remain Russian, but the deputies for Chita sit in Nanjing.",
    "In 1948 Russia ceded southern Transbaikal and the upper Amur depots in exchange for debt relief and guaranteed civilian transit. The northern bypass can carry troops, but machinery sent east in October can sit all winter waiting for a berth."
  ],
  japan: [
    "Tokyo governs the home islands and all of Sakhalin. Ainu and Nivkh families contest the shore survey that decides who can fish from the island’s beaches.",
    "In 1934 Tokyo bought the Russian and Chinese claims by cancelling shipping debts and compensating its own creditors with government bonds. The yards won orders to refit ships for northern waters, while the islanders had no vote."
  ],
  sumatra: [
    "The republic’s assembly sits in Palembang, where oil producers control the export duty. An island land commission hears tenants’ claims to the eastern estates.",
    "The Barus League offered workers in Deli citizenship regardless of ancestry and a hearing over title to their land. In 1952 the united island won recognition by taking on part of the war debt and guaranteeing civilian passage through the strait."
  ],
  mekong: [
    "The Lao government in Vientiane and the Khmer government in Phnom Penh share a river authority and negotiate foreign navigation treaties together. Each keeps its own courts and taxes.",
    "In 1978 the lower ports agreed to spend a share of their dues on dredging channels upstream. In return the upland administration abandoned a second charge on through cargo, leaving the ports more traffic to tax."
  ],
  philippines: [
    "Manila conducts foreign policy for the islands. Southern rulers keep their own forces and can refuse a garrison, even when Manila has already promised a foreign fleet a berth.",
    "Spain held Cebu long after it failed to take Manila. When an unpaid garrison lost the dockyards, Cebu’s shipbuilders accepted Manila’s protection in exchange for supporting a common government."
  ],
  sulawesi: [
    "A joint naval command in Makassar patrols the passages to the Moluccas. The island councils, including the one at Ternate, still grant their own trading licences.",
    "Makassar gave refuge to growers driven from the nutmeg islands. The smaller ports agreed to pay for escorts once they secured the right to sell their crops to any buyer the convoy could reach."
  ],
  borneo: [
    "The federal court at Brunei hears disputes between river districts and issues warrants valid across the island. Upriver communities decide which land a mining company may lease.",
    "Mining companies claimed the right to pursue fugitives beyond their concessions. River rulers agreed to accept judgements from a common court in return for an end to armed pursuit across the watersheds."
  ],
  java: [
    "Surabaya sets freight dues and commands the fleet for Java and the Lesser Sundas. The eastern ports elect the boards that buy and store grain for visiting ships.",
    "Javanese grain kept ships at sea during the Dutch spice blockade. The eastern ports accepted permanent naval stations in return for guaranteed rice deliveries, giving Java a foothold well beyond its own coast."
  ],
  papua: [
    "The harbour councils of Biak and the communities around the Gulf of Papua make separate agreements with visiting ships. Inland landholders negotiate rights of passage valley by valley.",
    "Foreign carriers paid for landing grounds and stores on the coast. A lease could secure a place to unload machinery, but a road to the mine still needed the consent of every community along it."
  ],
  viet: [
    "Hanoi appoints the customs officers on the Gulf coast and commands the republic’s army. Through trains from Kunming have treaty access to the ports.",
    "While the Chinese army fought in the north, Viet forces occupied a strip of southern Guangxi. Hanoi kept the districts by guaranteeing rail access and could afford to stay outside the Mekong Confederation."
  ],
  siam: [
    "Bangkok controls the army and tariff from the northern valleys to the peninsula above Malaya. Merchants can ship through Siamese ports on either coast.",
    "The Chola admiralty took over the southern roads to stop traders evading its tolls. Bangkok kept carriers on its side of the frontier by charging a single duty for the crossing, at the expense of local toll collectors."
  ],
  irrawaddy: [
    "Ava and Bago share the union government, which controls the station at Bhamo. Arakan joined in 1961 with its own budget and language boards.",
    "The 1918 peace gave the two river governments a single toll and foreign observers at inspections. Their exemption for sealed barges left trains out, so a railway official must now decide whether opening a wagon will strand a relief crew."
  ],
  dali: [
    "The republic’s assembly at Dali represents western Yunnan and the Shan uplands. Its inspectors certify through cargo from Kunming, which remains in the Chinese Union.",
    "Veterans’ councils seized the provincial stores while Nanjing was fighting in the north. Independence came with a promise to keep civilian freight moving, and the fees on those shipments now pay the officials who issue the seals."
  ],
  deccan: [
    "Bidar houses the union government and its court of appeal. The upper Krishna districts and the Konkan ports share an army, with Goa providing an outlet to the sea.",
    "After Mysore lost control of its railway to its creditors, the plateau rulers pooled their regiments in 1863. Goa gained a railway inland, but a farmer who lost land to it could now take a prince to court."
  ],
  persia: [
    "The government in Tehran manages foreign treaties and the oil pipelines to the Gulf and the Indus. Herat’s assembly receives a share of the freight revenue on the eastern railway.",
    "In 1938 Herat’s troops refused to dissolve the assembly over a military levy. Persia paid the arrears and won recognition of the transfer by keeping the railway open and protecting caravan property, while Kandahar stayed with Kabul."
  ],
  tibet: [
    "The government at Lhasa issues permits for the plateau roads and receives envoys from all three neighbouring powers. District councils organise transport over the passes.",
    "Keeping troops off those roads cost the districts military supply contracts. It also left Lhasa able to arrange prisoner exchanges and host the conference that ended the Great Eastern War in 1918."
  ],
  oman: [
    "The sultan’s government at Muscat appoints customs officers and negotiates escort treaties. Port councils hire pilots and set the price of a berth.",
    "Once Kilwa, Zanzibar, and Mombasa pooled patrol costs, Muscat could still earn money escorting their ships. It lost the chance to collect each town’s customs in exchange for protection."
  ],
  arabia: [
    "The inland rulers around Riyadh, the Red Sea ports, and the highland government in Sana’a have separate treasuries. Gulf rulers negotiate oil concessions on their own account.",
    "Inland producers paid coastal rulers a fee for every barrel shipped through their terminals. The ports accepted a smaller share of the oil income in return for keeping their own police at the docks."
  ],
  nepal: [
    "Kathmandu negotiates transit rights with Delhi and Lhasa. Hill districts maintain the approaches to the passes and collect local market dues.",
    "Delhi offered cheaper rail freight below the foothills in exchange for a limit on road tolls. The hill districts lost part of their income but kept the power to refuse a military road through their valleys."
  ],
  bhutan: [
    "The royal government in Thimphu handles relations with Tibet and the Bay Federation. Valley councils allocate forest land and decide where a road may cross it.",
    "The federation wanted advance warning of floods on the lower Brahmaputra. In exchange for river readings it supplied the kingdom with telegraph equipment and accepted Bhutanese control of the stations."
  ],
  steppe: [
    "The assembly at Akmola negotiates railway agreements with Russia and the oasis states. District councils reserve seasonal grazing routes across land leased to settlers.",
    "The districts offered the railway a continuous right of way across the grasslands. In exchange they won livestock crossings and a ban on selling the common wells to the company."
  ],
  khwarazm: [
    "Khiva negotiates water releases on the lower Oxus. Each oasis elects the officials who allocate its share among the canals.",
    "The 1974 settlement protected Bukhara on the Zeravshan. It offered Khwarazm no comparable guarantee on the Oxus, so Khiva kept its own customs revenue to pay for dredging the lower channels."
  ],
  tarim: [
    "The assembly at Yarkand fixes one transit charge on the roads between the Pamirs and the eastern desert. The oases retain their own water courts.",
    "An eastern merchant once had to pay at every well. The towns surrendered that income for a share of the common charge, provided the assembly could never pledge their irrigation rights against a road loan."
  ],
  ferghana: [
    "Kokand administers the upper valley and handles trade with Yarkand. Communities on the Pamir approaches appoint their own pass wardens.",
    "Joining the federation across the Oxus would have brought cheaper freight to the cotton mills. The growers could already ship east through the passes and refused to give a federal court the final word over water."
  ],
  dzungaria: [
    "The government at Ürümqi controls the northern basin’s customs posts. Pasture councils negotiate seasonal crossings with their neighbours in the Steppe Union.",
    "The winter route west carried cattle long after snow closed the roads south to the Tarim. Traders agreed to fund a separate patrol in return for a single inspection at the western gate."
  ]
};
