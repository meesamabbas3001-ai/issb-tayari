export type AffairsCategory = 'Defense' | 'National' | 'International' | 'Sports' | 'Economy';

export interface CurrentAffair {
  id: string;
  date: string;
  category: AffairsCategory;
  headline: string;
  summary: string;
  whyItMatters: string;
  source: string;
  sourceUrl?: string;
}

// Verified October 2026 current affairs for ISSB interview/GK prep.
// Every item below was reported by a named publication in October 2026.
// Summaries are written in our own words. No gossip, no entertainment, no crime.
// sourceUrl is the direct article link; the UI renders the source as a clickable link.
export const lastUpdated = '2 January 2027';

export const currentAffairs: CurrentAffair[] = [
  {
    id: 'ca-01',
    date: '7 October 2026',
    category: 'Defense',
    headline: 'UN Secretary-General meets COAS & CDF at GHQ Rawalpindi',
    summary:
      'UN Secretary-General Antonio Guterres called on Field Marshal Syed Asim Munir, Chief of Army Staff and Chief of Defence Forces, at GHQ. According to the ISPR press release, they discussed regional security, the Kashmir dispute, India placing the Indus Waters Treaty in abeyance, terrorism from Afghanistan, and Pakistan’s role in UN peacekeeping. The UN chief paid tribute to Pakistan’s sacrifices in the war against terror.',
    whyItMatters:
      'Interviewers love asking about the COAS title (COAS & CDF), Pakistan’s UN peacekeeping role, and the Indus Waters Treaty issue.',
    source: 'ISPR press release (via NewsIn)',
  },
  {
    id: 'ca-02',
    date: '7 October 2026',
    category: 'Defense',
    headline: 'Belarus security chief meets COAS to expand defence cooperation',
    summary:
      'A high-level Belarus delegation led by Lt Gen Aleksandr Volfovich, State Secretary of the Security Council of Belarus, met Field Marshal Asim Munir at GHQ Rawalpindi. Both sides discussed the regional security environment and agreed to broaden bilateral defence and security cooperation.',
    whyItMatters:
      'Shows Pakistan’s growing defence ties beyond traditional partners — a good example if asked about Pakistan’s foreign defence relations.',
    source: 'ISPR (via The Pakistan Times)',
  },
  {
    id: 'ca-03',
    date: '1 October 2026',
    category: 'Defense',
    headline: 'ISPR DG rebuts Indian claim about retired Pakistani soldier',
    summary:
      'ISPR Director General Lt Gen Ahmed Sharif Chaudhry presented retired Havildar Muhammad Asif before the media in Rawalpindi, exposing India’s claim that the soldier had been killed as a terrorist in an encounter in occupied Kashmir. The DG called it a fabricated story, recalling past incidents like Uri, Pulwama and Pahalgam.',
    whyItMatters:
      'Tests your awareness of Pak-India information warfare — interviewers may ask how Pakistan counters false Indian narratives.',
    source: 'The News',
  },
  {
    id: 'ca-04',
    date: 'October 2026',
    category: 'Defense',
    headline: '271st Corps Commanders’ Conference vows action against proxies',
    summary:
      'Field Marshal Asim Munir presided over the 271st Corps Commanders’ Conference at GHQ. The forum reviewed counter-terrorism operations and resolved on decisive action against Indian-backed terrorist proxies, identified as Fitna Al Khawarij and Fitna Al Hindustan. The COAS also shared insights from recent visits to Iran, Turkiye, Azerbaijan, Saudi Arabia, the UAE and the United States.',
    whyItMatters:
      'Know the names Fitna Al Khawarij and Fitna Al Hindustan — these are the terms the state now uses for terrorist proxies.',
    source: 'ISPR (via Emra News)',
  },
  {
    id: 'ca-05',
    date: '29 September 2026',
    category: 'Defense',
    headline: 'PNS/M Hangor submarine test-fires anti-ship missile',
    summary:
      'The Pakistan Navy’s lead Hangor-class submarine, PNS/M Hangor, successfully test-fired a CM-708UNB anti-ship cruise missile in the North Arabian Sea. The Hangor-class (Type 039B) submarines are being inducted to strengthen Pakistan’s sea-denial capability.',
    whyItMatters:
      'Navy GK: the Hangor class is Pakistan’s newest submarine project — interviewers for naval entries often ask about it.',
    source: 'Quwa Defence News',
  },
  {
    id: 'ca-06',
    date: '5 October 2026',
    category: 'Defense',
    headline: 'Makkah Alliance agrees rapid force deployment to Saudi Arabia',
    summary:
      'At an emergency meeting of the Makkah Alliance’s political and defence committee in Riyadh, Pakistan, Saudi Arabia and Turkiye agreed to move toward rapid deployment of agreed forces in the Kingdom after Houthi missile and drone attacks on Saudi airports. The alliance is built on the Makkah Joint Defence Agreement signed on 7 August 2026, under which an attack on one member is treated as an attack on all.',
    whyItMatters:
      'A landmark defence pact — know the three member countries, the signing date, and the collective-defence principle.',
    source: 'Foreign Office joint statement (via PakEra)',
  },
  {
    id: 'ca-07',
    date: '8 October 2026',
    category: 'Defense',
    headline: 'Pakistan rejects NYT report on PAF jets against Houthis',
    summary:
      'Pakistan’s Ministry of Information rejected a New York Times report claiming PAF fighter jets were being used against Yemen’s Houthis, calling it “fake and fabricated”. The ministry urged international media to avoid speculative reporting on Pakistani forces under the Makkah Joint Defence Agreement, and earlier dismissed a Reuters claim of 30,000–40,000 troops deploying to Saudi Arabia as speculation.',
    whyItMatters:
      'Shows how to answer tricky questions: stick to the official position and distinguish verified facts from media speculation.',
    source: 'Ministry of Information (via WE News)',
  },
  {
    id: 'ca-08',
    date: '12 October 2026',
    category: 'Defense',
    headline: 'Army Aviation Mushshak crash near Quetta; two pilots martyred',
    summary:
      'A Pakistan Army Aviation Mushshak training aircraft crashed near Nawan Killi, Quetta, during a routine training mission due to a technical fault. Instructor Pilot Major Husnain Shehzad Humayun and Student Pilot Captain Abdul Samad embraced shahadat. An inquiry will determine the exact cause.',
    whyItMatters:
      'Know the aircraft (Mushshak trainer) and show respectful awareness — martyrdom of servicemen is asked about with sensitivity.',
    source: 'Islamabad Post',
  },
  {
    id: 'ca-09',
    date: '28 September 2026',
    category: 'Defense',
    headline: 'US Afghanistan War Commission delegation calls on COAS',
    summary:
      'A delegation of the US Afghanistan War Commission, led by co-chairs Shamila Chaudhary and Dr Colin Jackson, met Field Marshal Asim Munir at GHQ. The delegation, reviewing America’s 20-year engagement in Afghanistan, acknowledged Pakistan’s longstanding role and sacrifices during the conflict and its contribution to regional peace.',
    whyItMatters:
      'Useful for “Pakistan’s role in the Afghan war” questions — even the US review body acknowledged Pakistan’s sacrifices.',
    source: 'ISPR (via Newsman)',
  },
  {
    id: 'ca-10',
    date: '6–8 October 2026',
    category: 'International',
    headline: 'UN chief’s farewell visit; awarded Nishan-i-Imtiaz',
    summary:
      'UN Secretary-General Antonio Guterres paid a three-day official visit to Pakistan (6–8 October) at the invitation of Foreign Minister Ishaq Dar, meeting the President, Prime Minister, Foreign Minister and the COAS & CDF. President Asif Ali Zardari conferred the Nishan-i-Imtiaz on him at Aiwan-i-Sadr. Guterres leaves office on 31 December 2026 after two terms; Pakistan has contributed over 270,000 personnel to 48 UN peacekeeping missions since 1960.',
    whyItMatters:
      'Nishan-i-Imtiaz, UN peacekeeping numbers, and the SG’s tenure end — all classic interview facts in one event.',
    source: 'Foreign Office (via 99News, Daily Frontier Star)',
  },
  {
    id: 'ca-11',
    date: 'October 2026',
    category: 'International',
    headline: 'UN chief praises Pakistan’s US-Iran mediation role',
    summary:
      'During his Pakistan visit, the UN Secretary-General praised Pakistan’s diplomatic efforts in the Middle East, including its role in supporting negotiations between the United States and Iran and efforts that contributed to a memorandum of understanding establishing a ceasefire. UN spokesman Stephane Dujarric noted Pakistan’s use of diplomacy to bring opposing sides together.',
    whyItMatters:
      'A strong example of Pakistan’s positive diplomatic image — perfect for “Pakistan’s role in world peace” questions.',
    source: 'Voice of Vienna',
  },
  {
    id: 'ca-12',
    date: '6 October 2026',
    category: 'International',
    headline: 'Pakistan raises Indus Waters Treaty issue with UN leadership',
    summary:
      'Foreign Minister Ishaq Dar briefed the UN Secretary-General on Pakistan’s position that the Indus Waters Treaty remains a binding international agreement, rejecting India’s move to hold its obligations in abeyance. Dar also reiterated that the Kashmir dispute should be resolved per UN Security Council resolutions, and discussed Palestine and Afghanistan.',
    whyItMatters:
      'The Indus Waters Treaty dispute is one of the most likely current-affairs questions in any 2026 interview.',
    source: 'Foreign Office (via Islamabad Tribune)',
  },
  {
    id: 'ca-13',
    date: '11 October 2026',
    category: 'National',
    headline: 'Governor’s rule imposed in Khyber Pakhtunkhwa',
    summary:
      'President Asif Ali Zardari approved the imposition of emergency and governor’s rule in Khyber Pakhtunkhwa on the federal cabinet’s recommendation, suspending the PTI-led provincial government. Roads in Peshawar were blocked and the BRT bus service suspended amid heightened political tensions.',
    whyItMatters:
      'Major constitutional development — if asked, describe it factually and neutrally; never take a political side in an interview.',
    source: 'FTN News, Open Chronicle',
  },
  {
    id: 'ca-14',
    date: '7 October 2026',
    category: 'National',
    headline: 'Government proposes housing reform framework',
    summary:
      'Planning Minister Ahsan Iqbal chaired a National Economic Mission meeting presenting a housing and real-estate reform framework: digitised land records and one-window construction approvals by FY2029, targeting 300,000–400,000 new homes annually and mortgage finance reaching 5% of GDP by 2035.',
    whyItMatters:
      'Good for economy-linked national questions — shows you follow development policy, not just politics.',
    source: 'Imlaak News',
  },
  {
    id: 'ca-15',
    date: '7 October 2026',
    category: 'Economy',
    headline: 'Pakistan, IMF reach staff-level deal for about $1.2 billion',
    summary:
      'IMF staff and Pakistan reached agreement on the fourth review of the Extended Fund Facility and the third review of the Resilience and Sustainability Facility. Once the IMF Executive Board approves, Pakistan gets about $1.0 billion under the EFF and $210 million under the RSF, taking total disbursements to about $5.7 billion. The IMF estimated FY26 growth at 3.6%, September inflation at 10.3%, and reserves at about $21.5 billion.',
    whyItMatters:
      'The single most important economy fact of the month — know EFF vs RSF and that Board approval is still pending.',
    source: 'IMF (official press release)',
  },
  {
    id: 'ca-16',
    date: '6 October 2026',
    category: 'Economy',
    headline: 'Petrol price raised despite falling global oil prices',
    summary:
      'The federal government raised petrol by Rs0.88 to Rs393.64 per litre while cutting high-speed diesel by Rs1.88 to Rs397.76 per litre, effective 6 October. The decision came even as Brent crude fell to about $101 per barrel on higher Middle East exports and G7 supply measures.',
    whyItMatters:
      'Everyday-economy awareness — interviewers check whether you follow prices that affect common citizens.',
    source: 'Ghanamma News',
  },
  {
    id: 'ca-17',
    date: '3 October 2026',
    category: 'Sports',
    headline: 'India beat Pakistan in Asian Games cricket final',
    summary:
      'India defeated Pakistan by 19 runs in the Asian Games 2026 men’s cricket final at Nisshin, Japan. India posted 211/6 (Abhishek Sharma 61, Tilak Varma 51*) and Pakistan finished on 192/6 despite Hasan Nawaz’s fighting 96. India completed a golden double in Asian Games cricket.',
    whyItMatters:
      'Pak-India matches are always asked about — know the result, venue, and Pakistan’s top scorer.',
    source: 'Reuters (via TBS News)',
  },
  {
    id: 'ca-18',
    date: '9 October 2026',
    category: 'Sports',
    headline: 'Pakistan beat Sri Lanka in 1st T20I at Rawalpindi',
    summary:
      'Pakistan won the first T20I of Sri Lanka’s tour by 4 wickets at Rawalpindi Cricket Stadium. Chasing 183, Pakistan reached 187/6 in 18.5 overs, led by Sahibzada Farhan’s 89 off 53 balls — he was named Player of the Match. Naseem Shah took 3/36 for Pakistan.',
    whyItMatters:
      'A Pakistan win to balance the Asian Games loss — shows you follow current series, not just headlines.',
    source: 'Khel Now, Saptashwa TV',
  },
  {
    id: 'ca-19',
    date: '11 October 2026',
    category: 'Defense',
    headline: 'Security forces foil infiltration bid in Kurram; soldier martyred',
    summary:
      'Security forces detected a group attempting to cross into Pakistan from Afghanistan near Kurram on 10 October and engaged them. According to ISPR, 12 khwarij and Afghan Taliban personnel were killed while Naib Subedar Hidayat Aman, 40, embraced shahadat during the exchange of fire. The military said Afghan Taliban posts opened fire to support the infiltration attempt, and a sanitisation operation is under way in the area.',
    whyItMatters:
      'Border-security questions are common — know what ISPR said and why the Pakistan-Afghanistan border stays tense.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1442395-security-forces-kill-12-terrorists-afghan-taliban-personnel-in-foiled-kurram-infiltration-bid',
  },
  {
    id: 'ca-20',
    date: '11 October 2026',
    category: 'International',
    headline: 'Pakistan condemns Houthi attack on Riyadh airport',
    summary:
      'Pakistan strongly condemned the Houthi attack on the passenger terminal at King Khalid International Airport in Riyadh on 10 October, calling the targeting of a civilian airport a violation of international law. Deputy Prime Minister and Foreign Minister Ishaq Dar said Pakistan remains firmly committed to Saudi Arabia’s sovereignty and security under the Makkah Joint Defence Agreement.',
    whyItMatters:
      'Shows Pakistan’s defence diplomacy in action — link it to the Makkah Joint Defence Agreement of 7 August 2026.',
    source: 'WE News',
    sourceUrl: 'https://wenewsenglish.com/pakistan-concerned-over-houthi-attack/',
  },
  {
    id: 'ca-21',
    date: '12 October 2026',
    category: 'Economy',
    headline: 'Petrol price cut by Rs2.93, diesel up 61 paisas from 13 October',
    summary:
      'The federal government reduced petrol by Rs2.93 per litre to Rs395.37 and raised high-speed diesel by Rs0.61 to Rs396.85 per litre, effective 13 October 2026. The Petroleum Division said the revision reflects movements in international oil prices and related costs.',
    whyItMatters:
      'Everyday-economy awareness — interviewers check whether you follow prices that affect ordinary citizens.',
    source: 'Mettis Link News',
    sourceUrl:
      'https://mettisglobal.news/Petrol-price-cut-by-Rs293-diesel-rises-by-Rs061-64147',
  },
  {
    id: 'ca-22',
    date: '13 October 2026',
    category: 'Defense',
    headline: 'Pakistan Army test-fires Fatah-2 Extended Range hypersonic ballistic missile',
    summary:
      'The Pakistan Army successfully test-fired the extended-range version of the Fatah-2 hypersonic ballistic missile on 13 October, ISPR announced. The system carries advanced navigation and modern avionics, hits targets with high precision, and is designed to defeat enemy missile defence systems through its unique trajectory and manoeuvrability. The launch was witnessed by the Commander of the Army Rocket Force Command, and the President, Prime Minister, COAS & CDF and Services Chiefs congratulated the scientists and engineers.',
    whyItMatters:
      'Missile-program GK: know the Fatah-2 ER, the Army Rocket Force Command, and why a manoeuvrable trajectory matters against missile defences.',
    source: 'Sabah News',
    sourceUrl:
      'https://sabahnews.net/english/news/pakistan-army-conducts-successful-test-launch-of-hypersonic-ballistic-missile-fatah2-extended-range-er-ispr/',
  },
  {
    id: 'ca-23',
    date: '13 October 2026',
    category: 'International',
    headline: 'First Makkah Alliance Secretary General calls on President Zardari',
    summary:
      'Lieutenant General (retired) Nauman Mahmood, the first Secretary General of the Makkah Alliance for Defence, called on President Asif Ali Zardari at Aiwan-i-Sadr. He will lead the Alliance’s General Secretariat being set up in Riyadh. President Zardari said the Makkah Joint Defence Agreement, signed by Pakistan, Saudi Arabia and Turkiye on 7 August 2026, is purely defensive in nature, is not directed against any country, and does not amount to a new bloc.',
    whyItMatters:
      'Key foreign-policy fact: the Makkah pact’s three members, the 7 August 2026 signing date, and its purely defensive character.',
    source: 'WE News',
    sourceUrl:
      'https://wenewsenglish.com/pakistan-reaffirms-commitment-to-regional-peace-defensive-cooperation-under-makkah-defence-agreement/',
  },
  {
    id: 'ca-24',
    date: '13 October 2026',
    category: 'International',
    headline: 'Oman Foreign Minister arrives for 8th Pakistan-Oman Joint Ministerial Commission',
    summary:
      'Oman’s Foreign Minister Sayyid Badr bin Hamad bin Hamood Albusaidi arrived in Islamabad on a two-day official visit (13–14 October) to lead Oman’s delegation at the 8th Pakistan-Oman Joint Ministerial Commission. The JMC, co-chaired by the two foreign ministers, covers trade, defence, energy, maritime security, labour and other fields, and the Omani minister will also meet Deputy Prime Minister Ishaq Dar and call on Prime Minister Shehbaz Sharif.',
    whyItMatters:
      'Classic “Pakistan’s relations with Gulf states” material — know what the JMC covers and why Oman matters for maritime security.',
    source: 'WE News',
    sourceUrl:
      'https://wenewsenglish.com/oman-foreign-minister-arrives-in-pakistan-on-official-visit/',
  },
  {
    id: 'ca-25',
    date: '12 October 2026',
    category: 'International',
    headline: 'Asim Iftikhar Ahmad takes charge as Pakistan’s 34th Foreign Secretary',
    summary:
      'Ambassador Asim Iftikhar Ahmad formally assumed charge as Pakistan’s 34th Foreign Secretary and called on Deputy Prime Minister and Foreign Minister Ishaq Dar at the Foreign Office. He previously served as Pakistan’s Permanent Representative to the United Nations in New York. He succeeds Ambassador Amna Baloch, who retired from government service after leading the Foreign Office since September 2024.',
    whyItMatters:
      '“Who is Pakistan’s Foreign Secretary?” is a classic interview GK question — keep this name current.',
    source: 'Ghanamma News',
    sourceUrl:
      'https://www.ghanamma.com/2026/10/13/asim-iftikhar-assumes-charge-as-foreign-secretary-calls-on-ishaq-dar/',
  },
  {
    id: 'ca-26',
    date: '9–13 October 2026',
    category: 'Sports',
    headline: 'Pakistan win T20I series 2–1 against Sri Lanka at Rawalpindi',
    summary:
      'Pakistan won the three-match T20I series against Sri Lanka 2–1 at Rawalpindi Cricket Stadium. Pakistan took the first T20I by 4 wickets and the second by 82 runs on 11 October (Maaz Sadaqat 96 off 51, Sahibzada Farhan 73 off 44), while Sri Lanka won the final T20I by 8 wickets on 13 October through Kusal Mendis’s unbeaten 87. Captain Sahibzada Farhan, in his first series in charge, scored 89, 73 and 76 and was named Player of the Series.',
    whyItMatters:
      'A Pakistan home series win to balance the Asian Games final loss — know the series result and standout performers.',
    source: 'Cricket Daily',
    sourceUrl:
      'https://cricketdaily.net/article/t20/pakistan-vs-sri-lanka-3rd-t20i-2026-kusal-mendis-87-consolation-win',
  },
  {
    id: 'ca-27',
    date: '14 October 2026',
    category: 'Defense',
    headline: 'PM Shehbaz reaffirms full defence support for Saudi Arabia under Makkah pact',
    summary:
      'Prime Minister Shehbaz Sharif met Lieutenant General (retired) Nauman Mahmood, the first Secretary General of the Makkah Defence Alliance, in Islamabad on 14 October. According to the Prime Minister’s Office, he pledged that Pakistan stands shoulder to shoulder with Saudi Arabia and will defend its sovereignty and territorial integrity, backing the Kingdom’s right to self-defence. Mahmood briefed the Prime Minister on plans to deepen defence and strategic cooperation under the Makkah Joint Defence Agreement signed on 7 August 2026.',
    whyItMatters:
      'A follow-up to yesterday’s item on the Alliance’s Secretary General — interviewers often ask for the latest step in Pakistan–Saudi defence ties.',
    source: 'WE News',
    sourceUrl:
      'https://wenewsenglish.com/pm-shehbaz-reaffirms-pakistans-support-for-saudi-arabia/',
  },
  {
    id: 'ca-28',
    date: '14 October 2026',
    category: 'International',
    headline: 'Houthi missile strikes batter Saudi Arabia; one Pakistani resident killed in Riyadh',
    summary:
      'A weekend series of Houthi missile and drone strikes heavily disrupted Saudi Arabia. King Khalid International Airport in Riyadh was hit on Saturday, killing 13 people and suspending civil aviation, and was struck again on Sunday, killing one Pakistani resident and wounding 11 other nationals. The attacks continued into late Tuesday, with a strike on a Saudi Aramco administrative building in Dhahran causing a limited fire and intercepted-missile debris wounding four people in Riyadh.',
    whyItMatters:
      'Shows why the Makkah defence pact matters — and the safety of Pakistanis working in the Gulf is a classic interview topic.',
    source: 'Pakistan TV',
    sourceUrl:
      'https://pakistantv.com/article/pakistan-pledges-full-support-for-saudi-arabia-under-makkah-defense-pact',
  },
  {
    id: 'ca-29',
    date: '14 October 2026',
    category: 'International',
    headline: 'Russian Interior Minister visits Pakistan; MoU on combating organised crime signed',
    summary:
      'Russian Interior Minister Vladimir Kolokoltsev, on an official visit to Pakistan on 14 October, met Prime Minister Shehbaz Sharif, Deputy Prime Minister Ishaq Dar and Chief of Defence Forces Field Marshal Asim Munir at GHQ Rawalpindi. Both sides agreed to deepen cooperation in trade, investment, energy, culture and tourism, and a memorandum of understanding on strengthening cooperation in combating organised crime was signed. The Russian minister acknowledged the professionalism and sacrifices of Pakistan’s armed forces in the fight against terrorism.',
    whyItMatters:
      'Pakistan–Russia security ties keep growing — a good example for “Pakistan’s defence relations” questions.',
    source: 'Sabah News, WE News',
    sourceUrl:
      'https://sabahnews.net/english/news/pm-shehbaz-reaffirms-pakistans-commitment-to-further-deepening-its-friendly-relations-with-the-russian-federation/',
  },
  {
    id: 'ca-30',
    date: '14 October 2026',
    category: 'National',
    headline: 'PTI challenges KP emergency rule in Peshawar High Court',
    summary:
      'The PTI on Wednesday challenged the governor’s rule in Khyber Pakhtunkhwa at the Peshawar High Court, days after President Asif Ali Zardari suspended the PTI-led provincial government on the federal cabinet’s recommendation, citing failure to tackle militancy. The court challenge keeps the constitutional dispute over the province’s administration in play.',
    whyItMatters:
      'A continuing constitutional story — if asked, stick to the facts and stay neutral, as yesterday’s interview tip advised.',
    source: 'Sowetan (South Africa)',
    sourceUrl:
      'https://www.sowetan.co.za/news/world/2026-10-14-imran-khans-woes-compound-as-pakistan-suspends-his-provincial-government/',
  },
  {
    id: 'ca-31',
    date: '15 October 2026',
    category: 'Defense',
    headline: 'Security forces kill five Fitna al-Hindustan terrorists in Washuk IBO',
    summary:
      'Security forces killed five terrorists affiliated with the Indian proxy Fitna al-Hindustan during an intelligence-based operation in Balochistan’s Washuk district on the night of 12-13 October. According to ISPR, a terrorist hideout was busted in swift action and a huge cache of weapons, ammunition and explosives was recovered. Sanitisation operations are continuing in the area under the vision of Azm-e-Istehkam.',
    whyItMatters:
      'Know the state’s terminology — Fitna al-Hindustan for India-backed proxies — and Azm-e-Istehkam, the counter-terrorism vision driving such operations.',
    source: 'Islamabad Post',
    sourceUrl:
      'https://islamabadpost.com.pk/security-forces-kill-five-india-backed-terrorists-in-balochistan-ibo-ispr/',
  },
  {
    id: 'ca-32',
    date: '14 October 2026',
    category: 'International',
    headline: 'Pakistan and Oman sign six agreements at 8th Joint Ministerial Commission',
    summary:
      'Pakistan and Oman signed six agreements and MoUs at the 8th session of the Pakistan-Oman Joint Ministerial Commission in Islamabad, co-chaired by Deputy Prime Minister Ishaq Dar and Omani Foreign Minister Sayyid Badr Al Busaidi. The documents cover diplomatic coordination, visa exemption for diplomatic and official passport holders, IT and telecommunications, media cooperation, and archives. Prime Minister Shehbaz Sharif witnessed the signing and called Oman a brotherly maritime neighbour.',
    whyItMatters:
      'A good example of bilateral diplomacy for “Pakistan’s relations with Gulf countries” — note the JMC is the key mechanism, and the visa exemption applies only to diplomatic and official passports.',
    source: 'The Diplomatic Insight',
    sourceUrl:
      'https://thediplomaticinsight.com/pakistan-oman-sign-six-agreements-expand-cooperation/',
  },
  {
    id: 'ca-33',
    date: '15 October 2026',
    category: 'International',
    headline: 'Dar speaks to Turkish and Egyptian foreign ministers on regional developments',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar held separate phone conversations with the foreign ministers of Turkiye and Egypt to discuss regional and international developments. The calls covered the situation in Gaza and Palestine, and the agenda of the OIC Council of Ministers meeting scheduled for 17-18 October in Iraq. All sides agreed to stay closely engaged on dialogue and de-escalation.',
    whyItMatters:
      'Shows Pakistan’s active Middle East diplomacy — the OIC Council of Ministers meeting in Iraq (17-18 October) is a date worth remembering.',
    source: 'WE News English',
    sourceUrl:
      'https://wenewsenglish.com/pakistan-deputy-pm-discusses-regional-developments-with-turkish-egyptian-foreign-ministers/',
  },
  {
    id: 'ca-34',
    date: '12 October 2026',
    category: 'Economy',
    headline: 'Pakistan assumes chair of Borrowers’ Platform Governing Council',
    summary:
      'Finance Minister Muhammad Aurangzeb accepted the chairmanship of the Governing Council of the Borrowers’ Platform on behalf of Pakistan during the IMF-World Bank Annual Meetings in Bangkok. The UN-supported platform helps developing countries share expertise on debt management and development financing — it is meant for cooperation, not collective bargaining against creditors. Pakistan set a 2026-27 work plan focused on stronger debt-management practices and innovative financing instruments.',
    whyItMatters:
      'A landmark economic-diplomacy moment: Pakistan moves from borrower to chair of a debtor-country forum — and know its stated purpose is cooperation, not bargaining.',
    source: 'The Pakistan Today',
    sourceUrl:
      'https://pakistanstoday.com.pk/today-news/pakistan-takes-lead-role-in-global-borrowers-platform/',
  },
  {
    id: 'ca-35',
    date: '14 October 2026',
    category: 'National',
    headline: 'Parliament endorses KP emergency and governor’s rule',
    summary:
      'Both houses of Parliament adopted resolutions endorsing President Asif Ali Zardari’s October 11 proclamation of emergency under Article 232 and governor’s rule under Article 234 in Khyber Pakhtunkhwa. The National Assembly approved the emergency resolution by majority vote after a debate opened by Law Minister Azam Nazeer Tarar, and the Senate followed; opposition PTI members walked out in protest.',
    whyItMatters:
      'Know Articles 232 and 234 and the sequence — presidential proclamation, then parliamentary approval within ten days — a classic constitutional current-affairs question.',
    source: 'WE News English',
    sourceUrl:
      'https://wenewsenglish.com/pakistans-parliament-endorses-imposition-of-emergency-in-khyber-pakhtunkhwa/',
  },
  {
    id: 'ca-36',
    date: '16 October 2026',
    category: 'Defense',
    headline: 'FO warns India of “forceful response” to any aggression',
    summary:
      'At the weekly media briefing, Foreign Office spokesperson Sajjad Haider Khan condemned recent remarks by India’s Defence Minister Rajnath Singh as provocative, warned that any aggression would be met with a forceful response, and said Pakistan’s restraint should not be mistaken for weakness. He pointed to the May 2025 military confrontation as proof of Pakistan’s capability and resolve to defend its sovereignty.',
    whyItMatters:
      'The May 2025 conflict is now a standard interview reference — know how Pakistan’s Foreign Office frames its deterrence posture.',
    source: 'WE News English',
    sourceUrl:
      'https://wenewsenglish.com/pakistan-warns-india-of-forceful-response-to-any-military-aggression/',
  },
  {
    id: 'ca-37',
    date: '17 October 2026',
    category: 'International',
    headline: 'FO stays neutral on Saudi-Iran Houthi blame while backing Makkah pact',
    summary:
      'At the weekly press briefing, the Foreign Office spokesperson declined to endorse Saudi Arabia’s accusation that Iran arms Yemen’s Houthis, saying disputes can only be settled through negotiation and peaceful means. At the same time, Pakistan reaffirmed its commitment to Saudi Arabia’s security under the Makkah Joint Defence Agreement, said one Pakistani was killed and six injured in the recent attacks on the Kingdom, and gave no timeline for any operational move under the pact.',
    whyItMatters:
      'A textbook example of Pakistan balancing ties with two regional powers — exactly the kind of foreign-policy question ISSB discussion rounds probe.',
    source: 'Khabarwire (citing Express Tribune, Geo News)',
    sourceUrl: 'https://khabarwire.com/blog/fo-saudi-iran-balancing-act-2026-10-17/',
  },
  {
    id: 'ca-38',
    date: '16 October 2026',
    category: 'Economy',
    headline: 'Aurangzeb: economy back on growth path; 3.7% GDP in FY26, near 4% in FY27',
    summary:
      'Finance Minister Muhammad Aurangzeb told the Atlantic Council in Bangkok that Pakistan’s economy is back on a growth path, with GDP expanding 3.7% in FY26 and around 4% expected in FY27 as industry and agriculture recover. He said tax collection has risen 40% in two years, lifting the tax-to-GDP ratio to about 10.3%, while the government pushes ahead with privatising power distribution companies, outsourcing airport operations, and a new Panda Bond issue.',
    whyItMatters:
      'Growth rate, tax-to-GDP ratio and the privatisation list are staple economic current-affairs questions for ISSB interviews.',
    source: 'Mettis Global News',
    sourceUrl:
      'https://mettisglobal.news/Senator-Aurangzeb-Atlantic-Council-discuss-Pakistans-path-to-sustainable-growth-64246',
  },
  {
    id: 'ca-39',
    date: '17 October 2026',
    category: 'Defense',
    headline: 'Pakistani forces clash with Afghan Taliban at northwestern border',
    summary:
      'Pakistani forces and Afghan Taliban personnel exchanged fire at several locations along Pakistan’s northwestern border on Saturday, the Associated Press reported. Pakistani security officials said troops backed by artillery destroyed Taliban posts and killed an unspecified number of Pakistani Taliban militants trying to cross into Pakistan from eastern Afghanistan.',
    whyItMatters:
      'Border security with Afghanistan keeps coming up — know the difference between the Afghan Taliban and the Pakistani Taliban (TTP), and why infiltration attempts keep sparking clashes.',
    source: 'Associated Press',
    sourceUrl:
      'https://www.ottumwacourier.com/news/national_news/pakistani-forces-afghan-taliban-exchange-fire-after-militants-attempt-to-infiltrate-pakistan/article_4b352992-4707-5957-9b1a-1493ebb896bb.html',
  },
  {
    id: 'ca-40',
    date: '16 October 2026',
    category: 'International',
    headline: 'Pakistan says talks with Afghanistan cannot be unconditional',
    summary:
      'Foreign Office spokesperson Sajjad Haider Khan said at the weekly briefing that Pakistan is ready for state-level talks with Afghanistan, but any dialogue must be tied to verifiable action against terrorist groups operating from Afghan soil. He named the Tehreek-i-Taliban Pakistan and the Balochistan Liberation Army as Pakistan’s main concerns, and said Islamabad would welcome sincere mediation by friendly countries while noting no formal Russian mediation proposal is currently on the table.',
    whyItMatters:
      'Foreign-policy questions often test whether you know Pakistan’s exact position — the key phrases here are “verifiable action” and the TTP and BLA.',
    source: 'The Diplomatic Insight',
    sourceUrl: 'https://thediplomaticinsight.com/pakistan-says-talks-with-afghanistan-cannot-be-unconditional/',
  },
  {
    id: 'ca-41',
    date: '17 October 2026',
    category: 'Economy',
    headline: 'Pakistan IT exports hit $435 million in September — second-highest ever',
    summary:
      'Pakistan’s IT and technology exports rose 18% year-on-year to $435 million in September, the second-highest monthly figure on record, Adviser to the Finance Minister Khurram Schehzad announced. The figure sits just $2 million below the all-time high of $437 million set in December 2025, while first-quarter FY27 IT exports reached $1.25 billion, up about 18% from last year.',
    whyItMatters:
      'The IT sector is Pakistan’s fastest-growing export engine — know the numbers and why they matter for earning foreign exchange without borrowing.',
    source: 'TechJuice',
    sourceUrl: 'https://www.techjuice.pk/pakistans-ict-exports-reach-435-million-in-september-2026/',
  },
  {
    id: 'ca-42',
    date: '16 October 2026',
    category: 'Economy',
    headline: 'July–September exports rise 11.13% to $8.445 billion, but gains uneven',
    summary:
      'Pakistan’s merchandise exports grew 11.13% to $8.445 billion in July–September 2026, with September alone rising to $2.961 billion, the Pakistan Bureau of Statistics reported. Analysts noted the gains were concentrated in a few sectors — textiles grew while fruit, vegetable and pharmaceutical exports declined — and warned the recovery needs sector-specific government action.',
    whyItMatters:
      'Shows honest economic awareness: a headline number can hide weak sectors — interviewers respect candidates who see the whole picture.',
    source: 'Energy Update',
    sourceUrl:
      'https://www.energyupdate.com.pk/pakistans-exports-rise-11-13-to-8-445-billion-decline-in-fruit-vegetable-and-pharmaceutical-sectoral-based-government-action-needed-internationally-accredited-testing-laboratories/',
  },
  {
    id: 'ca-43',
    date: '18 October 2026',
    category: 'Defense',
    headline: 'Four Fitna al-Hindustan terrorists killed in Kalat IBO; Major Wajahat Waheed martyred in Gwadar',
    summary:
      'Security forces killed four members of the Indian-backed Fitna al-Hindustan during an intelligence-based operation in Jhatakabad, Kalat, and recovered a large cache of weapons and ammunition, ISPR said. During a clearance operation in Shadi Kaur, Gwadar, Major Wajahat Waheed, 34, of Lahore embraced martyrdom when an IED hit the detachment he was leading.',
    whyItMatters:
      'Martyrdom of officers and the Fitna al-Hindustan terminology are frequent interview topics — know the facts and show respectful awareness.',
    source: 'ISPR (via Khyber Chronicles)',
    sourceUrl:
      'https://khyberchronicles.pk/balochistan-4-fitna-al-hindustan-operatives-killed-in-kalat-pakistan-army-major-martyred-in-gwadar-ied-blast-ispr/',
  },
  {
    id: 'ca-44',
    date: '18 October 2026',
    category: 'International',
    headline: 'Maldives President Muizzu to make state visit to Pakistan, 20–22 October',
    summary:
      'President Dr Mohamed Muizzu will undertake a state visit to Pakistan from 20 to 22 October at the invitation of Prime Minister Shehbaz Sharif, accompanied by the First Lady and cabinet ministers. It is the first state visit by a Maldivian president in 11 years and coincides with 60 years of diplomatic relations between the two countries, established in 1966. Several MoUs and a Pakistan–Maldives Business Forum are expected during the visit.',
    whyItMatters:
      'State visits are classic interview GK — know the guest, the dates, the 11-year gap and the 60th anniversary of diplomatic relations.',
    source: 'Sabah News',
    sourceUrl:
      'https://sabahnews.net/english/news/president-of-maldives-to-undertake-a-state-visit-to-pakistan/',
  },
  {
    id: 'ca-45',
    date: '18 October 2026',
    category: 'International',
    headline: 'Dar speaks to Iranian FM Araghchi; Pakistan urges diplomacy on US-Iran tensions',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar called Iranian Foreign Minister Abbas Araghchi to discuss rising regional tensions, including the US-Iran standoff and renewed hostilities in Yemen. Dar stressed that dialogue and diplomacy remain the only way forward, and both sides agreed to stay in close contact ahead of the OIC foreign ministers’ meeting in Baghdad. Dar also discussed the Houthi attacks with his Egyptian counterpart.',
    whyItMatters:
      'Shows Pakistan’s balancing diplomacy in a volatile region — interviewers probe how Pakistan manages ties with the US, Iran and Saudi Arabia at once.',
    source: 'ADN News English',
    sourceUrl:
      'https://english.adnnews.tv/pakistan-urges-diplomacy-as-iran-dismisses-us-threats-amid-regional-tensions/',
  },
  {
    id: 'ca-46',
    date: '18 October 2026',
    category: 'Sports',
    headline: 'Pakistan beat Sri Lanka by 37 runs in ODI tri-series clash',
    summary:
      'Pakistan posted 305, anchored by Salman Ali Agha’s 107 off 90 balls, and bowled Sri Lanka out for 268 in an ODI tri-series match. Babar Azam’s 45 took him past 16,000 international runs — only the fifth Pakistani to reach that mark — and a Faheem Ashraf relay catch completed a spill by debutant keeper Saad Baig for the fielding highlight.',
    whyItMatters:
      'Know the result, the standout innings and Babar’s 16,000-run milestone — Pak-SL results and batting records are common interview questions.',
    source: 'Sports Now',
    sourceUrl:
      'https://www.sports-now.com/cricket/pakistan-beat-sri-lanka-odi-tri-series-highlights-article-156363173',
  },
  {
    id: 'ca-47',
    date: '17 October 2026',
    category: 'Sports',
    headline: 'Pakistan hosts first international women’s W15 tennis tournament in Islamabad',
    summary:
      'Thirty female players from 17 countries competed in the Junaid Family Foundation Women’s W15 Futures tournament in Islamabad — the first women’s tournament at this level ever held in Pakistan. US Chargé d’Affaires Natalie Baker called it a milestone for women’s sports and sports diplomacy at the closing ceremony on 17 October.',
    whyItMatters:
      'A first for Pakistan in women’s sport — landmarks like this are easy, impressive interview facts.',
    source: 'Islamabad Post',
    sourceUrl:
      'https://islamabadpost.com.pk/us-charge-daffaires-commends-jff-for-organizing-historic-womens-tennis-tournament-in-pakistan/',
  },
  {
    id: 'ca-48',
    date: '19 October 2026',
    category: 'Defense',
    headline: 'DG ISPR: Pakistan may review Yemen request for military help; warns of Makkah pact collective deterrence',
    summary:
      'ISPR Director General Lt Gen Ahmed Sharif Chaudhry told Independent Arabia that Pakistan was not aware of any formal Yemeni request for military support, but any such request would be evaluated by the government. He warned that if Middle East negotiations fail and military confrontation follows, the Makkah Joint Defence Agreement’s collective deterrence between Pakistan, Saudi Arabia and Turkiye could come into play, calling the defence of Saudi Arabia and the holy sites a foremost priority.',
    whyItMatters:
      'Know what the MJDA (Makkah Joint Defence Agreement) is and who the DG ISPR is — interviewers ask about Pakistan’s defence pacts and the military’s media role.',
    source: 'DNA News Agency',
    sourceUrl:
      'https://dnanews.com.pk/pakistan-may-review-military-help-to-yemen-if-requested-says-ispr-chief-amid-houthi-attacks-on-saudi-arabia/',
  },
  {
    id: 'ca-49',
    date: '19 October 2026',
    category: 'Defense',
    headline: 'Field Marshal Asim Munir meets new Saudi envoy; reviews defence pact progress',
    summary:
      'Chief of Defence Staff and Chief of Army Staff Field Marshal Syed Asim Munir met Saudi Arabia’s newly appointed ambassador Rajeh Al-Buqami at GHQ Rawalpindi. According to the ISPR, both sides expressed satisfaction over progress under the Pakistan-Saudi joint defence agreement and discussed strengthening defence cooperation, institutional ties and the regional security situation.',
    whyItMatters:
      'The COAS title (COAS & CDS) and the Pak-Saudi defence agreement are interview staples — know who met whom and what pact was reviewed.',
    source: 'Bloom Pakistan',
    sourceUrl:
      'https://bloompakistan.com/asim-munir-saudi-envoy-defence-pact/',
  },
  {
    id: 'ca-50',
    date: '19 October 2026',
    category: 'International',
    headline: 'Ishaq Dar in Dushanbe; Pakistan, Tajikistan vow stronger ties at SCO meeting',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar met Tajikistan’s Prime Minister Qohir Rasulzoda in Dushanbe, where he leads Pakistan’s delegation to the SCO Council of Heads of Government meeting on 19–20 October. Both sides agreed to strengthen cooperation in trade, investment, energy, connectivity, defence and culture, and Tajikistan’s prime minister appreciated Pakistan’s mediation efforts in the US-Iran tensions.',
    whyItMatters:
      'Know what the SCO is and Pakistan’s role in it — regional organisations and Pakistan’s diplomacy are classic interview topics.',
    source: 'Pakistan TV',
    sourceUrl:
      'https://pakistantv.com/article/pakistan-s-fm-dar-to-attend-sco-council-of-heads-of-government-meeting-in-dushanbe',
  },
  {
    id: 'ca-51',
    date: '19 October 2026',
    category: 'International',
    headline: 'Pakistan, Egypt FMs condemn Houthi attacks on Saudi Arabia; seek early quadrilateral meeting',
    summary:
      'Ishaq Dar and Egypt’s Foreign Minister Badr Abdelatty condemned Houthi attacks on Saudi Arabia in a phone call, affirming full solidarity with Saudi Arabia’s sovereignty, security and territorial integrity. They discussed strengthening cooperation in the quadrilateral group of Saudi Arabia, Pakistan, Egypt and Turkiye and hoped its next meeting would be held as soon as possible.',
    whyItMatters:
      'Shows how Pakistan coordinates with the Muslim world on regional crises — useful for questions on Pakistan’s foreign policy priorities.',
    source: 'Twasl News',
    sourceUrl:
      'https://twaslnews1.twaslnews.com/6201619/',
  },
  {
    id: 'ca-52',
    date: '19 October 2026',
    category: 'Economy',
    headline: 'National Accounts Committee trims FY26 GDP growth to 3.65%; Q4 slows to 2%',
    summary:
      'The National Accounts Committee approved revised national accounts showing Pakistan’s economy grew 3.65% in FY26, slightly below the earlier 3.70% estimate, with fourth-quarter growth slowing to 2%. The economy’s size was put at Rs126.4 trillion ($450.4 billion), with per capita income at Rs531,897 ($1,896); the committee also revised FY25 growth down to 3.11%.',
    whyItMatters:
      'Economic awareness matters in interviews — know the current GDP figure, per capita income and who approves national accounts (NAC at Pakistan Bureau of Statistics).',
    source: 'Mettis Global News',
    sourceUrl:
      'https://mettisglobal.news/Pakistans-economy-grows-2-in-Q4-FY26-64312',
  },
  {
    id: 'ca-53',
    date: '20 October 2026',
    category: 'International',
    headline: 'Türkiye sends Mecca defence pact to parliament for ratification',
    summary:
      'Türkiye has submitted the Mecca Joint Defence Agreement with Pakistan and Saudi Arabia to parliament for ratification, Reuters reported, citing three parliamentary sources. Signed in August, the pact treats an armed attack on any one member as an attack on all; the parliamentary foreign affairs commission could debate it as early as Friday.',
    whyItMatters:
      "Know how defence alliances actually get made — ratification, NATO-style Article 5 clauses, and Pakistan’s place in a new collective-deterrence bloc are classic interview material.",
    source: 'Reuters',
    sourceUrl:
      'https://965wtou.com/2026/10/20/turkey-submits-saudi-pakistan-defence-pact-to-parliament-for-ratification-sources-say/',
  },
  {
    id: 'ca-54',
    date: '19 October 2026',
    category: 'International',
    headline: 'Army chief Asim Munir in Tehran as Pakistan mediates between US and Iran',
    summary:
      "Field Marshal Asim Munir was due to visit Tehran, according to a Pakistani official and Iranian media, in the latest sign of Pakistan’s mediating role between the United States and Iran this year. The visit follows summer talks focused on preventing further escalation, reopening the Strait of Hormuz and ending the conflict quickly.",
    whyItMatters:
      "Pakistan’s mediator role in a major international crisis is a strong foreign-policy point — know the Strait of Hormuz angle and the name and rank of Pakistan’s army chief.",
    source: 'Reuters',
    sourceUrl:
      'https://www.mix929.com/2026/10/19/pakistan-army-chief-asim-munir-to-visit-tehran-on-tuesday/',
  },
  {
    id: 'ca-55',
    date: '20 October 2026',
    category: 'Sports',
    headline: 'Pakistan thrash England by 87 runs to make it two from two in ODI tri-series',
    summary:
      "All-rounder Arafat Minhas starred with bat and ball as Pakistan beat England by 87 runs in Rawalpindi, their second straight win in the ODI tri-series. After Hasan Nawaz's 79 and Minhas's 59 lifted Pakistan to 302 for 9, Minhas took a career-best 6 for 40 to bowl England out for 215 in 38.4 overs.",
    whyItMatters:
      'Sports achievements are common GK questions in interviews — know the player of the match, the score and what a tri-series means.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1444076-pakistan-outclass-england-to-claim-second-odi-tri-series-win',
  },
  {
    id: 'ca-56',
    date: '21 October 2026',
    category: 'International',
    headline: 'Dar confirms Pakistan relaying messages in indirect US-Iran talks; Washington shared 15 points',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar has confirmed that indirect talks between the United States and Iran are underway through messages relayed by Pakistan, aimed at de-escalating the Middle East conflict. He said Washington has shared a set of 15 points that are now under consideration by Tehran, with Turkiye and Egypt supporting the effort. Prime Minister Shehbaz Sharif has separately offered to host direct US-Iran talks subject to mutual agreement.',
    whyItMatters:
      'Pakistan acting as the official channel between two major powers is a classic foreign-policy question - know the 15-points detail and the regional support angle.',
    source: 'The South Asia Times',
    sourceUrl:
      'https://thesouthasiatimes.com/story/Pakistan-IshaqDar-March26',
  },
  {
    id: 'ca-57',
    date: '21 October 2026',
    category: 'International',
    headline: 'Pakistan, Maldives sign 20 MoUs; agree to raise two-way trade to $200m',
    summary:
      'Pakistan and the Maldives signed 20 memorandums of understanding covering defence, IT, education, health and fisheries during the three-day state visit of President Mohamed Muizzu to Pakistan. The two sides agreed to raise bilateral trade from $13.9 million to $200 million within two years. Deputy Prime Minister Ishaq Dar and Field Marshal Asim Munir held separate meetings with the visiting president.',
    whyItMatters:
      'State visits and bilateral agreements are standard GK - remember the country, the 20 MoUs and the $200m trade target.',
    source: 'KhabarWire',
    sourceUrl:
      'https://khabarwire.com/blog/pakistan-maldives-mou-signing-trade-200m-2026-10-21/',
  },
  {
    id: 'ca-58',
    date: '21 October 2026',
    category: 'Economy',
    headline: 'IMF director Jihad Azour calls for fairer tax system at Islamabad reform workshop',
    summary:
      'IMF Middle East and Central Asia director Jihad Azour said Pakistan must turn its stabilisation gains into durable growth through a simpler and fairer tax system, addressing a two-day tax reform workshop in Islamabad organised with the Finance Ministry. He called for broadening the tax base, cutting concessions and protecting public spending. The Express Tribune reported that the tax system has grown more unequal under the IMF programme, with salaried workers bearing a rising burden while retail, agriculture and real estate contribute little.',
    whyItMatters:
      'IMF-related questions are frequent in interviews - know who Azour is, what he asked for, and how tax fairness links to the EFF and RSF review debate.',
    source: 'KhabarWire',
    sourceUrl:
      'https://khabarwire.com/blog/imf-tax-reform-workshop-pakistan-2026-10-21/',
  },
  {
    id: 'ca-59',
    date: '21 October 2026',
    category: 'International',
    headline: 'Pakistan urges UN to strengthen safeguards for human rights defenders',
    summary:
      'Pakistan called on the United Nations to strengthen national protection mechanisms for human rights defenders during an interactive dialogue with the Special Rapporteur. Acting Permanent Representative Usman Jadoon said particular attention should go to women defenders and those working in remote or conflict-affected settings. The statement also highlighted the urgency of protection in situations of foreign occupation.',
    whyItMatters:
      'Pakistani positions at the UN are fair game in interviews - know the forum, the envoy name and the foreign-occupation framing used by Islamabad.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1444437-pakistan-urges-un-to-strengthen-safeguards-for-hr-defenders',
  },
  {
    id: 'ca-60',
    date: '21 October 2026',
    category: 'Defense',
    headline: 'Pakistan, Türkiye, Qatar and Indonesia sign Badr defence-industry MoU in Doha',
    summary:
      'On 21 October 2026 in Doha, Pakistan, Türkiye, Qatar and Indonesia signed the Badr Memorandum of Understanding on defence industry cooperation. The framework covers joint military production, defence research and development, technology sharing and technical training, with an Executive Board to propose projects and a Strategic Board to approve them. It follows the Makkah Joint Defence Agreement of August 2026 and is open to other friendly countries joining later.',
    whyItMatters:
      'A four-country defence-industry pact — know the member states, the signing place and date, and what Badr covers (production, R&D, training) versus the Makkah pact’s collective-defence role.',
    source: 'Asia Daily',
    sourceUrl: 'https://asiadaily.org/news/16107/',
  },
  {
    id: 'ca-61',
    date: '22 October 2026',
    category: 'Sports',
    headline: 'Harry Brook’s 202 sets record for highest ODI score on Pakistani soil',
    summary:
      'England captain Harry Brook smashed 202 off 116 balls against Sri Lanka in the ODI tri-series at Rawalpindi on 22 October, as England posted 429/4. It was the first ODI double century by an England batter, the fastest ODI double hundred ever (200 in 114 balls), and the highest individual ODI score made in Pakistan, passing Gary Kirsten’s 188 at Rawalpindi in 1996 and Ben Stokes’ 182 as England’s record.',
    whyItMatters:
      'A landmark sporting record made on Pakistani soil — interviewers ask about famous sports moments and records linked to Pakistan.',
    source: 'Islamabad Post',
    sourceUrl:
      'https://islamabadpost.com.pk/harry-brooks-202-sets-new-record-for-highest-odi-score-in-pakistan/',
  },
  {
    id: 'ca-62',
    date: '22 October 2026',
    category: 'International',
    headline: 'Pakistan and EU agree to deepen counterterrorism cooperation at 10th dialogue',
    summary:
      'Pakistan and the European Union held the 10th round of their bilateral counterterrorism dialogue in Islamabad on 22 October, led by Dr Fareha Bugti for Pakistan and EEAS Special Envoy Anna Strzaska for the EU. Both sides agreed to strengthen cooperation at multilateral forums including the UN, covering violent extremism, terrorist financing and misuse of cyberspace, and expressed concern over the security implications of the situation in Afghanistan. The EU condemned recent terrorist attacks in Pakistan and expressed solidarity with the victims.',
    whyItMatters:
      'Shows Pakistan’s counterterrorism diplomacy with Europe — link it to the Afghanistan situation, a classic foreign-policy discussion topic.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1444612-pakistan-eu-to-strengthen-counterterror-cooperation',
  },
  {
    id: 'ca-63',
    date: '22 October 2026',
    category: 'International',
    headline: 'President Zardari on official visit to Germany, 22–24 October',
    summary:
      'President Asif Ali Zardari began an official visit to Germany on 22 October, running through 24 October, focused on expanding bilateral trade, investment and economic cooperation. He is scheduled to meet the German President, senior government leadership and business leaders, as the two countries mark 75 years of diplomatic relations in 2026.',
    whyItMatters:
      'A high-level foreign-policy event — know the purpose (trade and investment) and the 75-year diplomatic anniversary angle.',
    source: 'Daily Islamabad Today',
    sourceUrl: 'https://islamabadtoday.news/archives/25115',
  },
  {
    id: 'ca-64',
    date: '20 October 2026',
    category: 'Economy',
    headline: 'Pakistan, US report substantial progress on reciprocal trade agreement',
    summary:
      'Pakistan and the United States reported substantial progress on a proposed bilateral reciprocal trade agreement at a meeting in Islamabad on 20 October between Commerce Minister Jam Kamal Khan and US Chargé d’Affaires Natalie A. Baker. Officials said only a few technical issues remain to be settled with the US Trade Representative. The talks also covered market access for Pakistani mangoes and dates, and US cotton and soybean imports.',
    whyItMatters:
      'The biggest pending Pakistan-US economic file — know what a reciprocal trade agreement means and which products are on the table.',
    source: 'Sub News English',
    sourceUrl: 'https://subnewsenglish.com/news/46076',
  },
  {
    id: 'ca-65',
    date: '23 October 2026',
    category: 'Defense',
    headline: 'CDF Munir pledges “total defeat” of terrorists on Peshawar visit',
    summary:
      'Field Marshal Syed Asim Munir, Chief of Army Staff and Chief of Defence Forces, visited the Corps Headquarters in Peshawar, where he was briefed on the security situation in Khyber Pakhtunkhwa, ongoing counterterrorism operations, border management and the operational readiness of troops in the province. He pledged that the campaign against what the ISPR describes as Indian-sponsored terrorist outfits would continue and that they would be hit hard wherever they were, praising the morale and professionalism of the troops and paying tribute to the sacrifices of the people of Pakistan and its security forces.',
    whyItMatters:
      'A live counterterrorism posture from the very top — expect interview questions on the CDF role, Azm-e-Istehkam and the state’s stance on terrorist proxies.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1444817-total-defeat-to-be-inflicted-on-terrorists-cdf',
  },
  {
    id: 'ca-66',
    date: '22 October 2026',
    category: 'Defense',
    headline: 'Ten militants killed after three attacks in Gwadar, says ISPR',
    summary:
      'Security forces killed 10 militants, including a woman, in engagements that followed attacks at the Gabd border crossing and in Gwadar city on 22 October, according to an ISPR statement. The military said one civilian was killed and several vehicles damaged with no losses to security personnel, adding that the attacks aimed to harm the people of Balochistan and obstruct the province’s development.',
    whyItMatters:
      'Know how Balochistan’s security situation links to CPEC and Gwadar — a classic group-discussion topic on internal security.',
    source: 'Terror Monitor',
    sourceUrl: 'https://terrormonitor.com/post/10-militants-including-a-suicide-bomber-killed-after-three-attacks-in-pakistans-gwadar',
  },
  {
    id: 'ca-67',
    date: '23 October 2026',
    category: 'International',
    headline: 'Dar joins first joint R-4 and E-3 foreign ministers’ meeting in Istanbul',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar travelled to Istanbul for the first joint meeting of the R-4 group (Pakistan, Türkiye, Saudi Arabia and Egypt) and the E-3 group (the UK, France and Germany), where the seven foreign ministers are set to discuss US-Iran tensions, support for Saudi Arabia against Houthi threats, Red Sea security and stopping regional conflicts from spilling across borders. Dar was also scheduled to call on Turkish President Recep Tayyip Erdogan and hold bilateral talks with his Turkish counterpart.',
    whyItMatters:
      'A landmark multilateral diplomatic event — know the R-4 and E-3 compositions and what de-escalation means for regional security.',
    source: 'The Diplomatic Insight',
    sourceUrl: 'https://thediplomaticinsight.com/pakistan-first-r4-e3-fms-meeting-istanbul/',
  },
  {
    id: 'ca-68',
    date: '20 October 2026',
    category: 'Economy',
    headline: 'NAC revises FY26 GDP growth down to 3.65% on import-data correction',
    summary:
      'The National Accounts Committee approved revised national accounts on 19 October, putting FY26 GDP growth at 3.65%, slightly below the 3.70% estimated in May, with fourth-quarter growth at just 2% as industry contracted. The committee also revised five years of import data upward by a cumulative $14.8 billion after gaps emerged between the statistics bureau and the Pakistan Single Window system, putting the size of the economy at $450.4 billion and per capita income at $1,896.',
    whyItMatters:
      'Economic literacy matters in interviews — know the GDP figure, what a base effect is and why import data changes GDP.',
    source: 'KhabarWire',
    sourceUrl: 'https://khabarwire.com/blog/pakistan-fy26-gdp-growth-q4-revision-2026-10-20/',
  },
  {
    id: 'ca-69',
    date: '23 October 2026',
    category: 'Economy',
    headline: 'Privatisation Commission proposes opening retail electricity market to competition',
    summary:
      'Pakistan’s Privatisation Commission has proposed separating electricity distribution networks from supply and opening retail supply to licensed competitive suppliers ahead of the planned privatisation of the state-owned distribution companies in early 2027, a step required under the country’s IMF programme. Under the plan, the networks would be run by regulated monopoly operators under NEPRA, while competitive suppliers take over legacy contracts from the Central Power Purchasing Agency, with a supplier-of-last-resort safeguard in every region.',
    whyItMatters:
      'Power-sector reform is a favourite economy topic — know DISCO privatisation, circular debt and what unbundling means.',
    source: 'Enerdata (via Business Recorder)',
    sourceUrl: 'https://www.enerdata.net/publications/daily-energy-news/pakistan-proposes-open-retail-electricity-market-competition.html',
  },
  {
    id: 'ca-70',
    date: '24 October 2026',
    category: 'Defense',
    headline: 'Six terrorists killed, two soldiers martyred in Dera Ismail Khan operation',
    summary:
      'Security forces conducted an intelligence-based operation in the Zarkani area of Dera Ismail Khan on 24 October after reports of militants linked to the Indian proxy Fitna al-Khwarij being present there. Six militants were killed and a large cache of weapons and ammunition was recovered, while Naik Ghulam Murtaza and Sepoy Taseer Ahmed embraced martyrdom in the exchange of fire. A sanitisation operation followed to clear the area of any remaining militants under the Azm-e-Istehkam campaign.',
    whyItMatters:
      'A current example of intelligence-based operations in KP — know what an IBO is and why Azm-e-Istehkam keeps coming up in security questions.',
    source: 'The Standard',
    sourceUrl: 'https://thestandard.com.pk/six-terrorists-slain-two-soldiers-martyred-in-d-i-khan-ibo-ispr/',
  },
  {
    id: 'ca-71',
    date: '26 October 2026',
    category: 'International',
    headline: 'Pakistan, Iran, Saudi Arabia and Turkiye hold four-way security talks in Tehran',
    summary:
      'Senior security officials from Iran, Pakistan, Saudi Arabia and Turkiye met in Tehran on 26 October for a four-way meeting on regional security, proposed by Pakistan and hosted by Iran. Pakistan was represented by Field Marshal Asim Munir, alongside Saudi Defence Minister Prince Khalid bin Salman and Turkish intelligence chief Ibrahim Kalin, with Iranian officials including Foreign Minister Abbas Araghchi also attending. The delegations discussed regional security, support for the Palestinians and Lebanese, and agreed to keep the dialogue going.',
    whyItMatters:
      'Shows Pakistan acting as a regional bridge-builder — a strong example for questions on Pakistan’s foreign policy and defence diplomacy.',
    source: 'Press TV',
    sourceUrl: 'https://www.presstv.co.uk/Detail/2026/10/26/779241/iran-pakistan-turkey-saudi-arabia-hold-security-meeting-in-tehran',
  },
  {
    id: 'ca-72',
    date: '26 October 2026',
    category: 'Economy',
    headline: 'State Bank raises policy rate to 12% in first hike since April',
    summary:
      'The State Bank of Pakistan raised its benchmark policy rate by 50 basis points to 12% at its Monetary Policy Committee meeting on 26 October, the first increase since April, with the new rate taking effect on 27 October. The central bank pointed to rising inflation risks from higher global energy prices and Middle East tensions, with headline inflation at 10.3% in September against its 5–7% medium-term target range. Nine of the committee’s ten members voted for the increase.',
    whyItMatters:
      'The policy rate is a classic economy question — know the new rate, why it moved, and how it links to inflation and the common man.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1445230-businesses-divided-over-sbp-s-50bps-rate-hike',
  },
  {
    id: 'ca-73',
    date: '24 October 2026',
    category: 'Economy',
    headline: 'Pakistan and Qatar agree to deepen trade and investment cooperation',
    summary:
      'Pakistan and Qatar held the second meeting of their Joint Task Force on Trade and Investment in Doha on 24 October, co-chaired by Commerce Minister Jam Kamal Khan and Qatar’s Minister of State for Foreign Trade Affairs Dr Ahmad bin Mohammed Al-Sayed. The two sides reviewed progress in economic cooperation and explored new business opportunities, including agricultural exports and industrial development. Pakistan also raised restrictions on its bone-in meat exports to Qatar and asked for an early resolution.',
    whyItMatters:
      'Trade diplomacy with Gulf states is a recurring interview theme — know what Pakistan sells to Qatar and why export markets matter.',
    source: 'Pakistani News',
    sourceUrl: 'https://pakistaninews.net/pakistan-and-qatar-agree-to-strengthen-trade-and-investment/',
  },
  {
    id: 'ca-74',
    date: '26 October 2026',
    category: 'International',
    headline: 'Pakistan rejects Afghan Taliban claims on civilian casualties',
    summary:
      'Pakistan’s Foreign Office on 26 October rejected claims by Afghanistan’s Taliban government that Pakistani military operations caused civilian casualties, calling them unfounded and unverified. The ministry said Pakistan has the right to defend itself against terrorist attacks launched from Afghan soil and urged the international community to hold the Taliban government to its responsibility to prevent Afghan territory being used for cross-border terrorism. It said such attacks had caused more than 3,500 casualties in Pakistan during 2026.',
    whyItMatters:
      'A live example of Pak-Afghan tensions for group discussion — practise stating Pakistan’s official position factually and calmly.',
    source: 'NAM News',
    sourceUrl: 'https://namnews.tv/2026/10/26/pakistan-dismisses-afghan-taliban-allegations-of-civilian-casualties/',
  },
  {
    id: 'ca-75',
    date: '26 October 2026',
    category: 'Defense',
    headline: 'Former army chief Gen (retd) Abdul Waheed Kakar passes away',
    summary:
      'Former Chief of Army Staff General (retd) Abdul Waheed Kakar passed away in Rawalpindi on 26 October, the ISPR announced. Field Marshal Syed Asim Munir, Chief of Army Staff and Chief of Defence Forces, along with all ranks of the Pakistan Army, expressed deep sorrow and paid tribute to his distinguished military career, leadership and services to the Army. President Asif Ali Zardari and Prime Minister Shehbaz Sharif also expressed grief and offered condolences to his family.',
    whyItMatters:
      'Know the former chiefs of the Pakistan Army — interviewers may ask about past COAS names and their place in military history.',
    source: 'The Public Purview',
    sourceUrl: 'https://thepublicpurview.com/field-marshal-asim-munir-tribute-general-abdul-waheed-kakar/',
  },
  {
    id: 'ca-76',
    date: '27 October 2026',
    category: 'National',
    headline: 'PM reaffirms support for Kashmiris on Jammu and Kashmir Black Day',
    summary:
      'Prime Minister Shehbaz Sharif, in his message on Jammu and Kashmir Black Day observed on 27 October, reaffirmed Pakistan’s solidarity with the people of Indian Illegally Occupied Jammu and Kashmir. He said lasting peace in South Asia is not possible without a just resolution of the dispute in line with UN Security Council resolutions, and pledged continued moral, diplomatic and political support for the Kashmiri people’s right to self-determination.',
    whyItMatters:
      'Kashmir Black Day (27 October 1947) is a fixed-date question — know the date, why it is observed, and Pakistan’s stated position.',
    source: 'The Europe Today',
    sourceUrl: 'https://theeuropetoday.com/2026/10/27/pm-shehbaz-reaffirms-pakistans-unwavering-support-for-kashmiris-on-black-day/',
  },
  {
    id: 'ca-77',
    date: '28 October 2026',
    category: 'Economy',
    headline: 'Petrol price cut by Rs3.19, diesel up Rs2.25 from 28 October',
    summary:
      'The government revised fuel prices from 28 October, cutting petrol by Rs3.19 per litre to Rs376.06 while raising high-speed diesel by Rs2.25 to Rs398.07. The change reverses the previous day’s petrol increase and takes diesel closer to Rs400 per litre, which matters for transport and goods prices. Fuel prices are now revised daily by OGRA under the government’s pricing mechanism.',
    whyItMatters:
      'Fuel prices link the economy to daily life — a good example when asked how inflation and transport costs affect the common man.',
    source: 'PakWheels',
    sourceUrl: 'https://www.pakwheels.com/blog/petrol-price-drops-diesel-moves-closer-to-rs-400-mark/',
  },
  {
    id: 'ca-78',
    date: '28 October 2026',
    category: 'International',
    headline: 'Pakistan urges restraint and diplomacy on Iran at UN Security Council',
    summary:
      'At a UN Security Council session on Iran and nuclear non-proliferation, Pakistan’s Acting Permanent Representative Ambassador Usman Jadoon urged all sides to avoid escalating actions and to seek a peaceful resolution through dialogue. Pakistan said technical issues around Iran’s nuclear programme should be handled by the International Atomic Energy Agency, and thanked partners including Qatar, Saudi Arabia, Turkiye, Egypt and China for supporting de-escalation efforts.',
    whyItMatters:
      'Pakistan’s UN diplomacy is a strong interview topic — know its stance on dialogue over conflict and the IAEA’s role.',
    source: 'Dawn (via Beflaz)',
    sourceUrl: 'https://beflaz.com/news/2026-10-28-pakistan-warns-against-escalation-in-iran-crisis-urges-diplo-065ad8.html',
  },
  {
    id: 'ca-79',
    date: '28 October 2026',
    category: 'Defense',
    headline: 'Nine terrorists killed in Balochistan IBOs in Kachhi and Wadh',
    summary:
      'Security forces killed nine terrorists in two intelligence-based operations in Balochistan’s Kachhi and Wadh districts on 26 October, the ISPR said. Seven terrorists were killed when a hideout in Kachhi was busted after an exchange of fire, and two more were killed in Wadh after their movement was intercepted. Weapons and ammunition were recovered, and sanitisation operations are under way under the Azm-e-Istehkam campaign.',
    whyItMatters:
      'Another current IBO example for security questions — know what an IBO is, the name Fitna al-Hindustan, and the Azm-e-Istehkam campaign.',
    source: 'Centreline (ISPR statement)',
    sourceUrl: 'https://centreline.com.pk/2026/10/28/security-forces-kill-nine-india-sponsored-terrorists-in-balochistan-ibos-ispr/',
  },
  {
    id: 'ca-80',
    date: '28 October 2026',
    category: 'Defense',
    headline: 'Afghan firing kills one civilian in South Waziristan border area',
    summary:
      'One person was killed and five injured after firing from the Afghan side hit civilian houses and a market in the Angoor Adda area of South Waziristan on 27 October, a Pakistani regional official said. Pakistani forces responded heavily to what officials called unprovoked firing, while the Afghan defence ministry claimed Pakistan had carried out drone attacks in Paktika province. Reuters reported it could not verify the claims of either side.',
    whyItMatters:
      'A live Pak-Afghan border example for group discussion — practise stating the facts and both claims neutrally, without taking a partisan line.',
    source: 'Reuters',
    sourceUrl: 'https://katcountry989.com/2026/10/28/pakistan-says-afghan-firing-kills-one-in-border-district/',
  },
  {
    id: 'ca-81',
    date: '28 October 2026',
    category: 'International',
    headline: 'Pakistan bars Taiwanese airlines from its airspace in One-China move',
    summary:
      'Pakistan has barred Taiwanese airlines from using its airspace in support of Beijing’s One-China policy, Bloomberg reported, with Defence Minister Khawaja Asif saying only mainland Chinese airlines are permitted to fly over Pakistan. China Airlines and Eva Air stopped using Pakistani airspace from the morning of 25 October and have rerouted Asia–Europe flights over Russia. Pakistan severed official relations with Taiwan in 1951 in favour of closer ties with China.',
    whyItMatters:
      'A clear example of Pakistan–China ties in action — know what the One-China policy means and why airspace decisions are a foreign-policy signal.',
    source: 'Bloomberg (via Centreline)',
    sourceUrl: 'https://centreline.com.pk/2026/10/28/pak-bars-taiwan-airlines/',
  },
  {
    id: 'ca-82',
    date: '27 October 2026',
    category: 'Defense',
    headline: 'Kuwait naval chief holds strategic talks at Naval Headquarters',
    summary:
      'Commander of the Kuwait Naval Force, Major General (Navy) Saif Abdulhadi Alhamlan, met Chief of the Naval Staff Admiral Naveed Ashraf at Naval Headquarters in Islamabad on 27 October. The two sides discussed regional maritime security, professional training and deeper institutional cooperation, and the visiting commander was presented a Guard of Honour by a Pakistan Navy contingent.',
    whyItMatters:
      'Naval diplomacy is a good interview example — know the naval chief’s name and how Pakistan builds defence ties with Gulf states.',
    source: 'Commerce News',
    sourceUrl: 'https://commercenews.pk/commander-kuwait-naval-force-islamabad/',
  },
  {
    id: 'ca-83',
    date: '30 October 2026',
    category: 'Defense',
    headline: 'DG ISPR: anti-terror operations in KP to continue until terrorism eliminated',
    summary:
      'ISPR Director General Lt Gen Ahmed Sharif Chaudhry told students and faculty in Khyber Pakhtunkhwa that intelligence-based operations in the province will continue until terrorism is completely eliminated. He stressed national unity, the rule of law and the role of young people in national security during the interactive session on Pakistan’s security situation.',
    whyItMatters:
      'A current example of the army’s stated counterterrorism line — know what an intelligence-based operation is and why KP remains the focus.',
    source: 'Terror Monitor',
    sourceUrl: 'https://terrormonitor.com/post/pakistan-army-vows-to-continue-anti-terror-operations-in-kp',
  },
  {
    id: 'ca-84',
    date: '30 October 2026',
    category: 'International',
    headline: 'Singapore foreign minister visits Islamabad on 60 years of diplomatic ties',
    summary:
      'Singapore’s Foreign Minister Dr Vivian Balakrishnan visited Islamabad on 30 October at the invitation of Deputy Prime Minister and Foreign Minister Ishaq Dar. The two sides held talks covering the full range of bilateral relations, and a disaster-management cooperation agreement between Pakistan’s NDMA and Singapore’s Civil Defence Force was to be exchanged. The visit marks 60 years of diplomatic relations and comes ahead of Singapore chairing ASEAN in 2027.',
    whyItMatters:
      'Good for foreign-affairs questions — know what ASEAN is, why Singapore matters, and what disaster-management cooperation covers.',
    source: 'Sub News (Foreign Office)',
    sourceUrl: 'https://subnewsenglish.com/news/46828',
  },
  {
    id: 'ca-85',
    date: '29 October 2026',
    category: 'National',
    headline: 'PM inaugurates Pak-China Friendship Hospital; treatment to be fully government-funded',
    summary:
      'Prime Minister Shehbaz Sharif inaugurated the revived 182-bed Pakistan-China Friendship Hospital in Islamabad, directing that the government bear 100 per cent of patients’ treatment costs so no one is denied care for financial reasons. The Indus Hospital and Health Network will manage the facility under a public-private arrangement, with a third-party performance audit ordered. The hospital was built with Chinese assistance during COVID-19 but had stayed non-operational for years.',
    whyItMatters:
      'A Pak-China cooperation example beyond defence — know CPEC’s second phase and how public-private health partnerships work.',
    source: 'Daily The Destination',
    sourceUrl: 'https://dailythedestination.com/no-patient-to-be-denied-treatment-due-to-financial-constraints-pm-directs/',
  },
  {
    id: 'ca-86',
    date: '28 October 2026',
    category: 'International',
    headline: 'India to examine Maldives-Pakistan defence pact; Muizzu says no foreign troops stationed',
    summary:
      'India said it will examine closely the defence agreement Pakistan and the Maldives signed in Islamabad on 21 October, as part of 20 agreements from President Mohamed Muizzu’s visit, and act as its security requires. Muizzu said on 28 October that Maldivian defence cooperation with Pakistan aims to strengthen Maldivian capabilities, that the Maldives will not interfere in disputes between other countries, and that no foreign troops are stationed in the country. The text of the defence agreement has not been made public.',
    whyItMatters:
      'A live regional-diplomacy case — practise explaining a defence pact neutrally, including what is confirmed and what is still unpublished.',
    source: 'The Eastern Strategist (via Atoll Times)',
    sourceUrl: 'https://theeasternstrategist.com/maldives-pakistan-defence-agreement-india/',
  },
  {
    id: 'ca-87',
    date: '29 October 2026',
    category: 'International',
    headline: 'PM Shehbaz: Pakistan and Turkiye to champion dialogue while bolstering defences',
    summary:
      'Prime Minister Shehbaz Sharif said Pakistan and Turkiye will keep promoting dialogue and diplomacy while strengthening their military capabilities under the Makkah Defence Agreement, signed on 7 August with Saudi Arabia. Speaking in Islamabad at an event marking Turkiye’s 103rd national day, he praised Turkiye’s diplomatic support during last May’s Marka-i-Haq conflict and said economic cooperation still needs to grow to match the political partnership.',
    whyItMatters:
      'Links the Makkah pact to diplomacy and trade — a strong answer if asked how defence ties and foreign policy fit together.',
    source: 'Dawn (via Beflaz)',
    sourceUrl: 'https://beflaz.com/news/2026-10-29-pakistan-turkiye-shall-continue-to-champion-dialogue-diploma-7bc617.html',
  },
  {
    id: 'ca-88',
    date: '30 October 2026',
    category: 'International',
    headline: 'DG ISPR “cautiously optimistic” on Pakistan mediation between Iran and US',
    summary:
      'In a Reuters interview in Rawalpindi on 30 October, ISPR Director General Lt Gen Ahmed Sharif Chaudhry said Pakistan was “cautiously optimistic” about its mediation between Iran and the United States. He pointed to Field Marshal Asim Munir’s two visits to Tehran this month, the latest on Monday with Saudi and Turkish officials, as a positive sign. He also warned that unnamed “powerful spoilers” still believed conflict served their interests, and said the talks aimed to revive negotiations after an April ceasefire stalled.',
    whyItMatters:
      'Know Pakistan’s mediation role and the exact phrase “cautiously optimistic” — interviewers may ask what Pakistan is doing to prevent a wider regional war.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1445927-ispr-dg-signals-positivity-in-pakistans-efforts-to-mediate-iran-us-war',
  },
  {
    id: 'ca-89',
    date: '30 October 2026',
    category: 'Defense',
    headline: 'Security forces shoot down five drones aimed at Kharan checkpost',
    summary:
      'Security forces shot down five drones before they could reach a security checkpost in the Albat area of Kharan district, Balochistan, security sources said on Friday. The sources linked the attempt to Fitna al-Hindustan, the state’s term for Balochistan-based militant groups it describes as Indian-backed. No loss of life or property was reported, according to the sources, who said similar drones entering from Afghanistan had been shot down last month.',
    whyItMatters:
      'Drone attacks are a new security challenge — know how forces counter them and the term Fitna al-Hindustan for interview questions on Balochistan.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1445900-security-forces-foil-drone-attack-by-india-backed-militants-in-balochistan-sources',
  },
  {
    id: 'ca-90',
    date: '30 October 2026',
    category: 'National',
    headline: 'National Assembly approves 30-member electoral reforms committee',
    summary:
      'The National Assembly has approved a 30-member parliamentary committee on electoral reforms, made up of 20 members of the National Assembly and 10 senators, with seats shared among parties in proportion to their strength. Parliamentary Affairs Minister Tariq Fazal Chaudhry said the Speaker would soon issue the formal notification once members’ names were finalised. A PPP delegation met opposition leaders on 30 October to invite them to join the committee, and the opposition said it would decide after consultations.',
    whyItMatters:
      'Electoral reform is a classic group-discussion topic — know the committee’s size and makeup, and that it cannot start work until members are notified.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1445924-opposition-hints-at-joining-electoral-reforms-committee-after-meeting-ppp-delegation',
  },
  {
    id: 'ca-91',
    date: '29 October 2026',
    category: 'Economy',
    headline: 'Finance Division sees inflation at 9.5–10.5% in October; remittances up 14%',
    summary:
      'The Finance Division’s Monthly Economic Update and Outlook for October 2026 projected headline inflation of 9.5 to 10.5 per cent for October, after inflation eased to 10.3 per cent in September from 11.1 per cent in August. Workers’ remittances rose 14 per cent to $10.9 billion in July–September, while goods imports grew 14.3 per cent to $17.8 billion against exports of $8.5 billion, widening the current account deficit to $874 million. The report listed geopolitical tensions, volatile oil prices and food supplies as the main risks to the outlook.',
    whyItMatters:
      'Know the latest inflation, remittance and trade figures together — interviewers often ask how Pakistan pays for imports and what drives inflation.',
    source: 'Mettis Global News',
    sourceUrl: 'https://mettisglobal.news/Inflation-projected-at-105-in-October-FY27-64653',
  },
  {
    id: 'ca-92',
    date: '30 October 2026',
    category: 'Sports',
    headline: 'Pakistan beat India by four wickets at Hong Kong Sixes',
    summary:
      'Pakistan beat India by four wickets in their Hong Kong Sixes group match at Mission Road Ground on 30 October, chasing 89 in just 3.5 overs. Khawaja Nafay made 41 off 12 balls and captain Abbas Afridi made 35 off eight balls, after India had posted 88 for five with Shashank Singh scoring 40 off 11 balls. The win kept Pakistan in the hunt for the next round after losing their opening group game to the UAE earlier the same day.',
    whyItMatters:
      'A fresh Pakistan-India result to quote in sports questions — remember it was the short six-a-side format, not a full international match.',
    source: 'Centreline',
    sourceUrl: 'https://centreline.com.pk/2026/10/30/pakistan-crush-india-in-hong-kong-sixes/',
  },
  {
    id: 'ca-93',
    date: '30 October 2026',
    category: 'Defense',
    headline: 'Pakistan Army destroys Afghan Taliban posts in retaliatory strikes',
    summary:
      'Security forces destroyed several Afghan Taliban posts and military installations near South Waziristan and Parachinar on 30 October, security sources said. The strikes were a response to firing from the Afghan side in the Angoor Adda area on 27 October, which had killed one civilian and injured five people. The sources said Taliban personnel abandoned their posts and fled after the action.',
    whyItMatters:
      'A live border-security example — know where Angoor Adda is and how Pakistan describes its response to firing from across the border.',
    source: 'Islamabad Post',
    sourceUrl: 'https://islamabadpost.com.pk/pakistan-army-destroys-afghan-taliban-posts-in-retaliatory-strikes-sources/',
  },
  {
    id: 'ca-94',
    date: '31 October 2026',
    category: 'International',
    headline: 'Pakistan calls terrorism a red line in reply to Afghan Taliban claims',
    summary:
      'Pakistan’s Ministry of Information said on 31 October that terrorism was a red line and the security of citizens was non-negotiable, after the Afghan Taliban spokesman said talks had failed and blamed Pakistan. The ministry said Pakistan would not tolerate militant sanctuaries in Afghanistan and reserved the right to take all necessary measures under international law to remove threats to its security. US Secretary of State Marco Rubio said at the G20 foreign ministers’ meeting in Atlanta that Washington had heard Pakistan’s concerns and did not want Pakistan targeted by terrorism.',
    whyItMatters:
      'A current Pak-Afghan example for group discussion — practise stating Pakistan’s position and the US response in neutral, factual words.',
    source: 'Pakistan TV',
    sourceUrl: 'https://pakistantv.com/article/pakistan-rejects-taliban-blame-reiterates-right-to-protect-national-security',
  },
  {
    id: 'ca-95',
    date: '31 October 2026',
    category: 'International',
    headline: 'Syria weighs joining Makkah defence pact, foreign minister says',
    summary:
      'Syria is considering joining the Makkah Joint Defence Agreement with Pakistan, Saudi Arabia and Turkiye, Syrian Foreign Minister Asaad al-Shaibani said on 31 October at the Manama Dialogue in Bahrain. He said discussions were under way to evaluate Syria’s entry, but no formal application had been submitted and no timetable had been announced. Syria first showed interest in the pact during the foreign minister’s visit to Islamabad in late August.',
    whyItMatters:
      'Shows the Makkah pact may grow beyond its three founders — know the members, the collective-defence idea, and that Syria has not yet joined.',
    source: 'The Media Line',
    sourceUrl: 'https://themedialine.org/headlines/syria-considers-joining-saudi-turkish-pakistani-defense-alliance/',
  },
  {
    id: 'ca-96',
    date: '31 October 2026',
    category: 'Sports',
    headline: 'Pakistan win ODI tri-series final against Sri Lanka in Lahore',
    summary:
      'Pakistan chased a target of 326 to beat Sri Lanka by three wickets in the ODI tri-series final in Lahore on 31 October. Fakhar Zaman scored 127 off 99 balls and Saad Baig made 74, before Arafat Minhas hit a quick 61 off 31 balls to finish the chase. Sri Lanka’s Kamindu Mendis had earlier scored 131, and captain Shaheen Afridi sealed the win with a six.',
    whyItMatters:
      'A fresh sporting result to quote in interviews — remember the key scores and that Pakistan chased a big total in a final.',
    source: 'ICC',
    sourceUrl: 'https://www.icc-cricket.com/news/pakistan-clinch-tri-series-with-big-chase-against-sri-lanka',
  },
  {
    id: 'ca-97',
    date: '30 October 2026',
    category: 'Defense',
    headline: 'DG ISPR warns Afghan Taliban over drone threats and militant sanctuaries',
    summary:
      'In an interview with Reuters on 30 October, ISPR Director General Lt Gen Ahmed Sharif Chaudhry said Pakistan could counter drone and other threats coming from Afghanistan and warned Kabul that it would face a heavy cost if it kept harbouring terrorist leaders. He said any drone capability held by the Afghan Taliban was not indigenous, urged the Taliban to act like a state and stop supporting terrorism inside Pakistan, and said the Pakistan Army was adapting to drone and cyber warfare.',
    whyItMatters:
      'Know the ISPR position on drones and cross-border terrorism — a likely question on Pakistan-Afghanistan security.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1446417-afghan-taliban-can-t-absorb-pakistan-s-response-to-threats-ispr-dg',
  },
  {
    id: 'ca-98',
    date: '1 November 2026',
    category: 'Economy',
    headline: 'Pakistan takes over chairmanship of G-24 group of developing economies',
    summary:
      'Pakistan assumed the chairmanship of the Intergovernmental Group of Twenty-Four (G-24) on 1 November, taking over from Nigeria. Finance Minister Muhammad Aurangzeb set out three priorities for the chairmanship: placing development at the centre of global economic policymaking, stronger representation for developing countries in international institutions, and reform of the international financial architecture.',
    whyItMatters:
      'A landmark economic-diplomacy role — know what the G-24 is and Pakistan’s three priorities as chair.',
    source: 'Islamabad Post',
    sourceUrl: 'https://islamabadpost.com.pk/pakistan-assumes-g-24-chairmanship/',
  },
  {
    id: 'ca-99',
    date: '1 November 2026',
    category: 'International',
    headline: 'Senior Chinese Communist Party official visits Pakistan in 75th anniversary year',
    summary:
      'Liu Haixing, minister of the International Department of the Communist Party of China, arrived in Islamabad on 1 November at the invitation of Deputy Prime Minister and Foreign Minister Ishaq Dar. He was due to meet Pakistan’s leadership and co-chair a high-level event on 2 November, as the two countries mark 75 years of diplomatic relations and their All-Weather Strategic Cooperative Partnership.',
    whyItMatters:
      'Pakistan-China ties and CPEC are core interview topics — know the 75-year milestone and the partnership’s name.',
    source: 'Pakistan TV',
    sourceUrl: 'https://pakistantv.com/article/liu-haixing-to-undertake-first-official-visit-to-pakistan-on-nov-1',
  },
  {
    id: 'ca-100',
    date: '31 October 2026',
    category: 'International',
    headline: 'US offers productive role on Pakistan-Afghanistan tensions; Pakistan welcomes facilitation',
    summary:
      'US Secretary of State Marco Rubio said in Atlanta on 31 October that Washington had heard Pakistan’s concerns about terrorist attacks sponsored from Afghan territory and would play a productive role if there was one. Foreign Office spokesman Sajjad Haider Khan said Pakistan would welcome sincere efforts by friendly countries to help resolve the dispute, while stressing that talks with Afghanistan could not be unconditional.',
    whyItMatters:
      'Shows how diplomacy and security link together — useful for a group discussion on Pakistan-Afghanistan relations and third-party mediation.',
    source: 'Islamabad Today',
    sourceUrl: 'https://islamabadtoday.news/archives/25451',
  },
  {
    id: 'ca-101',
    date: '1 November 2026',
    category: 'Sports',
    headline: 'Pakistan stay fourth in ICC ODI rankings after tri-series win',
    summary:
      'After winning the ODI tri-series in Lahore, Pakistan stayed fourth in the ICC men’s ODI team rankings with 104 rating points, level with third-placed South Africa and ahead of Australia on 102. Fakhar Zaman’s 127 off 99 balls helped Pakistan chase 326 against Sri Lanka in the final on 31 October. India lead the table on 115 points, followed by New Zealand on 109.',
    whyItMatters:
      'Rankings tables are easy interview GK — know Pakistan’s position, rating points, and the teams directly above and below.',
    source: 'Wisden',
    sourceUrl: 'https://www.wisden.com/series/pakistan-odi-tri-series-2026/cricket-news/icc-mens-odi-team-rankings-updated-table-after-pakistan-clinch-the-tri-series',
  },
  {
    id: 'ca-102',
    date: '2 November 2026',
    category: 'Defense',
    headline: 'DG ISPR outlines clear counter-terrorism strategy; about 200 operations a day',
    summary:
      'ISPR Director General Lt Gen Ahmed Sharif Chaudhry said in a Reuters interview that Pakistan has a clear strategy against terrorism, including cutting off enablers of terrorism inside the country. He said about 200 intelligence-based operations are carried out every day with the army, police and other law-enforcement agencies, and that the operations would continue. He added that the people of Khyber Pakhtunkhwa, who have suffered the most from terrorism, want security and stability.',
    whyItMatters:
      'The daily-operations figure shows how the military explains its strategy — useful for security and group-discussion questions.',
    source: 'Radio Pakistan (via Daily Imroz)',
    sourceUrl: 'https://dailyimroz.com/news/military-says-pakistan-has-clear-strategy-against-terrorism',
  },
  {
    id: 'ca-103',
    date: '2 November 2026',
    category: 'International',
    headline: 'Pakistan facilitates return of 22 Iranian sailors from seized ship',
    summary:
      'The Foreign Office confirmed that 22 crew members of the Iranian container ship MV Touska, seized by the United States, were evacuated to Pakistan as a confidence-building measure and flown in on Sunday night to be handed over to Iran. The ship itself is to be returned to its owners after repairs in Pakistani waters, with the transfer coordinated with both the Iranian and US sides. Iranian state media reported that 15 of the sailors had already crossed back into Iran through the Rimdan border terminal.',
    whyItMatters:
      'A live example of Pakistan’s mediation role between the US and Iran — interviewers may ask what Pakistan actually did, not just what it said.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1413695-iranian-crew-vessel-shifted-to-pakistan-for-repatriation-confirms-fo',
  },
  {
    id: 'ca-104',
    date: '2 November 2026',
    category: 'Economy',
    headline: 'Inflation eases to 9.6% in October, still above State Bank target',
    summary:
      'Pakistan’s annual inflation eased to 9.6 per cent in October 2026, down from 10.3 per cent in September, according to Pakistan Bureau of Statistics data — the third monthly decline in a row. Food inflation eased to 7.74 per cent, while prices rose 1.1 per cent over the month. Inflation is still well above the State Bank’s 5 to 7 per cent target range, with high oil prices clouding the outlook.',
    whyItMatters:
      'Know the actual October figure, not just the earlier forecast — and why the State Bank raised its policy rate despite the fall.',
    source: 'TradingView News',
    sourceUrl: 'https://www.tradingview.com/news/te_news:597277:0-pakistan-inflation-rate-eases-for-3rd-month/',
  },
  {
    id: 'ca-105',
    date: '2 November 2026',
    category: 'Economy',
    headline: 'Sindh and World Bank review $3.85 billion development portfolio',
    summary:
      'Sindh Chief Minister Murad Ali Shah and World Bank Country Director Bolormaa Amgaabazar reviewed 12 active World Bank-financed operations in Sindh worth $3.849 billion, of which $2.334 billion has been disbursed. The projects cover Karachi water supply, the Yellow Line bus corridor, schools, health facilities and flood housing reconstruction. The Chief Minister reaffirmed Sindh’s commitment to faster implementation so the investment reaches public services.',
    whyItMatters:
      'Development finance is strong economy GK — know the size of the portfolio, what it funds, and the gap between commitment and disbursement.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1446536-cm-world-bank-country-director-review-3-85bn-development-portfolio',
  },
  {
    id: 'ca-106',
    date: '3 November 2026',
    category: 'Defense',
    headline: 'Pakistan flight-tests first indigenous Faaz air-to-air missile',
    summary:
      'Pakistan successfully conducted the flight test of Faaz, its first indigenously developed air-to-air missile, the ISPR said. The missile is equipped with a state-of-the-art terminal guidance system and can engage enemy aerial targets at longer ranges, which is expected to increase the operational flexibility of the Pakistan Air Force. Senior officers of the armed forces watched the launch with the scientists and engineers involved, and the President, Prime Minister, COAS and CDF and services chiefs congratulated the team.',
    whyItMatters:
      'A first home-grown air-to-air missile is a landmark defence-production fact — know the name, the guidance system, and the benefit for the Pakistan Air Force.',
    source: 'Centreline',
    sourceUrl: 'https://centreline.com.pk/2026/11/03/pakistan-successfully-tests-first-air-to-air-missile/',
  },
  {
    id: 'ca-107',
    date: '1 November 2026',
    category: 'Defense',
    headline: '17 terrorists killed in two Balochistan intelligence-based operations',
    summary:
      'Security forces conducted two intelligence-based operations in Kachhi and Kharan districts of Balochistan on 1 November, killing 17 terrorists linked by the ISPR to Fitna al-Hindustan and Fitna al-Khawarij. In the Sanni area of Kachhi, 10 terrorists were killed while an attempt to set up a roadblock was foiled, and in Kharan, seven were killed when a hideout was destroyed. Sepoy Hikmatullah embraced martyrdom in the exchange of fire, weapons and ammunition were recovered, and sanitisation operations were under way.',
    whyItMatters:
      'Know the two districts, the numbers in each operation, and the state terms for the groups — a current example of intelligence-based operations under Azm-e-Istehkam.',
    source: 'South Punjab News',
    sourceUrl: 'https://www.southpunjabnews.com/2026/11/soldier-two-cops-martyred-17-terrorists.html',
  },
  {
    id: 'ca-108',
    date: '3 November 2026',
    category: 'International',
    headline: 'US Secretary Rubio acknowledges Pakistan concerns over cross-border terrorism',
    summary:
      'US Secretary of State Marco Rubio acknowledged Pakistan concerns about terrorist attacks sponsored from Afghan territory, speaking to reporters in Atlanta on the sidelines of the G20 foreign ministers meeting. He said the United States opposes terrorism regardless of where it originates or whom it targets, and that Washington was open to playing a constructive role in easing tensions between Pakistan and Afghanistan. Pakistan has repeatedly called for concrete, verifiable and sustained action against terrorist groups operating from Afghan soil, a claim the Afghan Taliban reject.',
    whyItMatters:
      'The US position on cross-border terrorism is a key foreign-policy point for group discussion — state what Washington said accurately, without overstating it as a new policy.',
    source: 'Khyber Chronicles',
    sourceUrl: 'https://khyberchronicles.pk/washington-signals-openness-to-addressing-pakistans-cross-border-terrorism-concerns/',
  },
  {
    id: 'ca-109',
    date: '3 November 2026',
    category: 'Economy',
    headline: 'LPG prices surge after Iranian border crossings close, hitting rickshaw drivers',
    summary:
      'Liquefied petroleum gas prices have surged since 17 October, when two Iranian border crossings closed and halted imports, traders told Reuters. Pakistan had been importing about 7,000 metric tons of LPG a day from Iran, and traders said the price of a 12-kilogram cylinder jumped 56 percent within days to 7,000 rupees. Rickshaw drivers in Lahore said their daily earnings had roughly halved, forcing families to cut back on meals, in a month when inflation was 9.6 percent and the policy rate had been raised to 12 percent.',
    whyItMatters:
      'Shows how a regional conflict and a border closure reach ordinary Pakistanis — link energy prices, inflation and daily livelihoods in economy answers.',
    source: 'Reuters (via WNCY)',
    sourceUrl: 'https://wncy.com/2026/11/03/fuel-of-the-poor-lpg-soars-in-pakistan-forcing-rickshaw-drivers-to-cut-meals/',
  },
  {
    id: 'ca-110',
    date: '3 November 2026',
    category: 'International',
    headline: 'Pakistan and Saudi Arabia agree to expand media and cultural cooperation',
    summary:
      'Information Minister Attaullah Tarar and Saudi Ambassador Dr Rajeh Tami Albugamy agreed in Islamabad to strengthen cooperation in information, broadcasting, media, culture and public relations. The minister said Pakistan-Saudi relations were reaching new heights, with wide scope for cooperation in drama, music, tourism and people-to-people contacts. The talks build on a broader strategic partnership between the two countries, including their defence agreement.',
    whyItMatters:
      'Saudi ties are not only about defence — media and cultural cooperation is a useful example of soft power and bilateral relations in an interview.',
    source: 'NAM News',
    sourceUrl: 'https://namnews.tv/2026/11/03/pakistan-saudi-arabia-seek-to-expand-media-and-cultural-cooperation/',
  },
  {
    id: 'ca-111',
    date: '4 November 2026',
    category: 'Defense',
    headline: 'Federal cabinet ratifies defence cooperation pact with Kuwait',
    summary:
      'The federal cabinet has ratified a defence cooperation agreement with Kuwait that was originally signed in June 2023. The agreement covers cooperation in areas such as military manufacturing, electronic communications, scientific research and military media, and it will run for five years with automatic renewal. Kuwait had already ratified the agreement in July 2023.',
    whyItMatters:
      'A fresh example of Pakistan’s Gulf defence diplomacy — useful when asked about defence pacts beyond Saudi Arabia and Turkiye.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1446851-cabinet-ratifies-defence-pact-with-kuwait',
  },
  {
    id: 'ca-112',
    date: '4 November 2026',
    category: 'National',
    headline: 'Cabinet hands KP chief minister’s powers to governor during emergency',
    summary:
      'The federal cabinet has approved transferring the powers of the Khyber Pakhtunkhwa chief minister to the provincial governor so day-to-day administration can run smoothly during the state of emergency in the province. The governor will send a monthly review report to the federal government on how the powers are used. The cabinet said it hoped the governor-led advisory council would work for public welfare, prosperity and law and order in the province.',
    whyItMatters:
      'Governor’s rule and emergency provisions are classic interview topics — know how Articles 232 and 234 work in practice.',
    source: 'APP (via Lead Pakistan)',
    sourceUrl: 'https://leadpakistan.com.pk/news/federal-cabinet-approves-transfer-of-kp-cms-powers-to-governor-endorses-new-currency-designs/',
  },
  {
    id: 'ca-113',
    date: '4 November 2026',
    category: 'International',
    headline: 'Pakistan and UK hold annual counterterrorism dialogue in Islamabad',
    summary:
      'Pakistan and the United Kingdom have held their annual bilateral counterterrorism dialogue in Islamabad, reviewing regional and international security threats and ways to strengthen cooperation. Both sides expressed concern about terrorist groups operating from Afghanistan, particularly the Tehreek-e-Taliban Pakistan, and their effect on regional peace. The next round of the dialogue will be held in London in 2027.',
    whyItMatters:
      'Shows Pakistan’s counterterrorism diplomacy with a Western partner — a strong example for questions on Pakistan-UK relations and Afghan-based militancy.',
    source: 'Khyber Chronicles',
    sourceUrl: 'https://khyberchronicles.pk/pakistan-uk-join-forces-to-counter-cross-border-terrorism-raise-alarm-over-ttp-safe-havens-in-afghanistan/',
  },
  {
    id: 'ca-114',
    date: '5 November 2026',
    category: 'Economy',
    headline: 'OGRA cuts petrol price by Rs7.06 a litre from 5 November',
    summary:
      'The Oil and Gas Regulatory Authority has cut the price of petrol by Rs7.06 per litre to Rs362.00 and high-speed diesel by Rs3.71 to Rs387.81, with the new rates effective from 5 November. It is the third fuel price cut in quick succession, following reductions on 2 and 4 November. The government says the cuts follow movements in international oil prices and a revised fuel pricing formula.',
    whyItMatters:
      'Fuel prices link directly to inflation, transport costs and household budgets — expect questions on how the government sets petroleum prices.',
    source: 'Islamabad Post',
    sourceUrl: 'https://islamabadpost.com.pk/ogra-slashes-petrol-price-by-rs-7-06-per-litre-effective-november-5/',
  },
  {
    id: 'ca-115',
    date: '4 November 2026',
    category: 'Sports',
    headline: 'Pakistan’s Over-40s lift cricket World Cup after beating Australia',
    summary:
      'Pakistan’s Over-40 cricket team has won the IMC Over-40s World Cup in Guyana, beating Australia in the final to lift the trophy. PCB chairman Mohsin Naqvi congratulated the team on the victory.',
    whyItMatters:
      'Sporting achievements are regular lecturette and group-discussion topics — a world title win is an easy, positive example to quote.',
    source: 'Daily The Destination',
    sourceUrl: 'https://dailythedestination.com/pcb-chairman-mohsin-naqvi-congratulates-pakistan-on-over-40s-world-cup-win/',
  },
  {
    id: 'ca-116',
    date: '5 November 2026',
    category: 'Defense',
    headline: 'CDF visits SSG headquarters at Tarbela, stresses sustained training',
    summary:
      'Field Marshal Syed Asim Munir, Chief of Army Staff and Chief of Defence Forces, visited the Special Services Group (SSG) headquarters at Tarbela on 5 November. He was briefed on the SSG’s specialised training and operational readiness, watched a display of modern equipment and a special-operations demonstration, and laid a wreath at the Shuhada Monument. He stressed sustained training, indigenous capability development and uncompromising operational preparedness against evolving threats.',
    whyItMatters:
      'Know what the SSG is and why special forces training matters — the CDF’s visit is a ready-made interview question on Pakistan’s elite forces.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1447174-cdf-stresses-sustained-training-for-ssg',
  },
  {
    id: 'ca-117',
    date: '5 November 2026',
    category: 'International',
    headline: 'Turkish parliament ratifies Mecca defence pact with Pakistan and Saudi Arabia',
    summary:
      'Türkiye’s parliament ratified the Mecca Joint Defence Agreement with Pakistan and Saudi Arabia, passing the bill by 279 votes to 119. Signed in Mecca on 7 August, the 16-article pact treats an armed attack on one party as an attack on all, and covers joint exercises, intelligence sharing and defence-industry cooperation. The collective-defence clause is not automatic — decisions are taken by consensus, and any Turkish troop deployment abroad still needs a separate parliamentary vote.',
    whyItMatters:
      'A landmark trilateral defence pact — interviewers may ask what collective defence means and how the Mecca agreement differs from a bilateral deal.',
    source: 'The Türkiye Times',
    sourceUrl: 'https://theturkiyetimes.com/en/news/turkiyes-mecca-defense-agreement-passes-parliament-by-279-votes',
  },
  {
    id: 'ca-118',
    date: '5 November 2026',
    category: 'International',
    headline: 'UN Security Council adopts Pakistan-initiated statement on diplomacy during war',
    summary:
      'The UN Security Council adopted by consensus a presidential statement initiated by Pakistan on “The Role of Diplomacy during Active Hostilities”. The statement, building on Resolution 2788 adopted during Pakistan’s Council presidency in July 2025, stresses keeping diplomatic engagement, mediation and communication channels open even after fighting begins, to help reach ceasefires and lasting settlements. Deputy Prime Minister Ishaq Dar said that when hostilities intensify, diplomacy must not retreat.',
    whyItMatters:
      'Shows Pakistan using its Security Council seat to shape global rules — a strong example of Pakistan’s diplomacy and UN role for interviews and group discussions.',
    source: 'KhabarWire',
    sourceUrl: 'https://khabarwire.com/blog/unsc-pakistan-diplomacy-statement-2026-11-05/',
  },
  {
    id: 'ca-119',
    date: '5 November 2026',
    category: 'National',
    headline: 'Pakistan reports ninth polio case of 2026, virus linked to Afghanistan',
    summary:
      'Pakistan reported its ninth polio case of 2026 after a seven-month-old child in Khyber district tested positive, with genetic tests linking the virus to strains circulating in Afghanistan. It is the third case from Khyber district and the seventh from Khyber Pakhtunkhwa this year; Sindh has recorded two. A seven-day nationwide vaccination campaign from 2 to 8 November aims to vaccinate about 24 million children under five across 97 districts.',
    whyItMatters:
      'Polio eradication is a long-running national challenge — know the case numbers, the cross-border link with Afghanistan, and why the vaccination campaigns matter.',
    source: 'Probes Pakistan',
    sourceUrl: 'https://www.probespakistan.com/article/pakistan-reports-ninth-polio-case-as-virus-linked-to-afghanistan',
  },
  {
    id: 'ca-120',
    date: '5 November 2026',
    category: 'Economy',
    headline: 'IMF urges Pakistan to move beyond stabilisation to deeper structural reforms',
    summary:
      'The IMF’s Resident Representative in Pakistan, Dr Mahir Binici, has urged Pakistan to move beyond macroeconomic stabilisation and carry out deeper structural reforms, including provincial tax mobilisation, better governance, energy-sector restructuring and lower business costs. Speaking at SDPI’s Sustainable Development Conference in Islamabad, he listed five priorities — preserving stability, improving resource allocation, cutting business costs, building a growth-friendly tax system and strengthening governance — and warned of renewed instability after the IMF programme ends in September 2027 unless a transition to growth policies begins.',
    whyItMatters:
      'The IMF programme and structural reforms are core economy topics — know the difference between stabilisation and reform, and the five priorities the IMF named.',
    source: 'Newsman',
    sourceUrl: 'https://newsman.pk/sdpi-sdc-imf-urges-deeper-reforms-provincial-tax-mobilization/',
  },
  {
    id: 'ca-121',
    date: '6 November 2026',
    category: 'Defense',
    headline: 'Pakistan, Sudan pledge closer security and counterterrorism cooperation',
    summary:
      'Sudan’s Interior Minister Babiker Samra Mustafa Ali met Field Marshal Syed Asim Munir, Chief of Army Staff and Chief of Defence Forces, at GHQ Rawalpindi. According to ISPR, the two sides discussed regional security and agreed to strengthen cooperation in security, counterterrorism and institutional ties. Field Marshal Munir said Pakistan wants deeper engagement with Sudan to meet shared security challenges.',
    whyItMatters:
      'Defence diplomacy questions often ask which countries Pakistan is building security ties with — Sudan is a new name on that list.',
    source: 'Pakistan TV',
    sourceUrl: 'https://pakistantv.com/article/pakistan-sudan-to-strengthen-relations-security-counterterrorism-and-institutional-cooperation',
  },
  {
    id: 'ca-122',
    date: '6 November 2026',
    category: 'International',
    headline: 'Pakistan wins broad UN support for three disarmament resolutions',
    summary:
      'Pakistan secured broad international support for three resolutions it sponsored at the UN General Assembly’s First Committee, which deals with disarmament and international security. The resolution on conventional arms control at regional level won 180 votes, the one on confidence-building measures was adopted without a vote, and the resolution on protecting non-nuclear-weapon states from nuclear threats won 122 votes with none against. The Foreign Office called it an important diplomatic success.',
    whyItMatters:
      'Know Pakistan’s UN disarmament work — the vote counts (180 and 122) and the three topics are classic interview and lecturette material.',
    source: 'Pakistan TV',
    sourceUrl: 'https://pakistantv.com/article/islamabad-reaffirms-multilateral-diplomacy-after-pakistan-secures-major-un-gains',
  },
  {
    id: 'ca-123',
    date: '6 November 2026',
    category: 'Economy',
    headline: 'Saudi Arabia rolls over $3 billion deposits as Pakistan launches Eurobond',
    summary:
      'Finance Minister Muhammad Aurangzeb told the Senate Standing Committee on Finance that Saudi Arabia has rolled over $3 billion in deposits for Pakistan, and that Pakistan has also raised $3 billion through a Eurobond launch. He said Pakistan can manage its external accounts even though the United States declined its request for a $10 billion Liquidity Support Programme. The finance secretary told the committee Pakistan faces $21.5 billion in external financing repayments this year.',
    whyItMatters:
      'External financing — rollovers, Eurobonds and IMF support — is a core economy question; know the $3 billion figures and where the money comes from.',
    source: 'Bloom Pakistan',
    sourceUrl: 'https://bloompakistan.com/pakistan-gets-3-billion-saudi-rollover-after-us-rules-out-10-billion-support/',
  },
  {
    id: 'ca-124',
    date: '6 November 2026',
    category: 'Sports',
    headline: 'Quaid-e-Azam Trophy first round: Rizwan hits double century as FATA beat Lahore Whites',
    summary:
      'The first round of the Quaid-e-Azam Trophy Gold concluded on 6 November. Mohammad Rizwan scored an unbeaten 200 for Peshawar Blues against Faisalabad, while FATA beat Lahore Whites by 241 runs, with Shaheen Shah Afridi taking four wickets and Babar Azam scoring 28 and 42. Multan beat Islamabad by 10 wickets, and Sialkot Blues drew with defending champions Karachi Blues.',
    whyItMatters:
      'Domestic cricket is a safe sports topic for interviews — know the Quaid-e-Azam Trophy, the star performers, and that it feeds the national Test team.',
    source: 'Wisden',
    sourceUrl: 'https://www.wisden.com/cricket-news/rizwan-shines-babar-struggles-how-pakistan-stars-fared-in-quaid-e-azam-trophy-first-round',
  },
  {
    id: 'ca-125',
    date: '7 November 2026',
    category: 'International',
    headline: 'Pakistani astronaut to join China’s Shenzhou-24 mission',
    summary:
      'China’s manned space agency has announced that a Pakistani astronaut will fly aboard the Shenzhou-24 mission as a payload specialist, becoming the first foreign national to visit China’s Tiangong space station. After a short stay in orbit, the astronaut will return to Earth aboard Shenzhou-23. Two Pakistani pilots, Muhammad Zeeshan Ali and Khurram Daud, have been training in China, but the agency has not yet said which one will fly or given a launch date.',
    whyItMatters:
      'A landmark first for Pakistan in space — know the Shenzhou-24 mission, the payload specialist role, and that it follows a February 2025 Pakistan-China astronaut agreement.',
    source: 'Xinhua',
    sourceUrl: 'http://english.scio.gov.cn/internationalexchanges/2026-11/07/content_118765480.html',
  },
  {
    id: 'ca-126',
    date: '7 November 2026',
    category: 'International',
    headline: 'Pakistan, Sudan sign visa-free travel agreement for officials',
    summary:
      'Pakistan and Sudan have signed an agreement allowing holders of official and diplomatic passports to travel between the two countries without a visa. Interior Minister Mohsin Naqvi and his Sudanese counterpart, Lt Gen Babiker Samra Mustafa Ali, signed the pact in Islamabad. The two sides also agreed to expand cooperation in security, cybercrime and police training.',
    whyItMatters:
      'Good for questions on Pakistan’s ties with African and Muslim countries — note it covers only official and diplomatic passports, not ordinary citizens.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1447476-pakistan-sudan-agree-on-visa-free-travel-for-official-passport-holders',
  },
  {
    id: 'ca-127',
    date: '7 November 2026',
    category: 'Economy',
    headline: 'Pakistan, Türkiye to restart offshore oil and gas exploration after 20 years',
    summary:
      'Pakistan is preparing to restart offshore oil and gas exploration after nearly two decades, with a Turkish seismic survey vessel expected to reach Karachi between 17 and 20 November. The vessel, operated by the Turkish Petroleum Offshore Company, will survey the Eastern Offshore Indus-C block in the Arabian Sea. Petroleum Minister Ali Pervaiz Malik chaired a meeting to review arrangements for the vessel’s arrival.',
    whyItMatters:
      'Energy security is a favourite interview topic — know that a seismic survey maps underground structures but does not prove oil or gas reserves; only drilling can do that.',
    source: 'Khabr',
    sourceUrl: 'https://khabr.pk/en/news/pakistan-turkiye-revive-offshore-oil-gas-exploration',
  },
  {
    id: 'ca-128',
    date: '7 November 2026',
    category: 'Economy',
    headline: 'Government unveils Auto Policy 2026–31 focused on cheaper cars and EVs',
    summary:
      'The government has unveiled the Auto Policy 2026–31, built on six pillars: cheaper vehicles, higher exports, electric vehicles, greater local manufacturing, better safety standards and transparency. Proposals include raising the EV financing limit from Rs 3 million to Rs 10 million and a target of $6 billion in automobile exports over five years. Key tax measures still need agreement with the IMF before they become final.',
    whyItMatters:
      'Shows you follow economic policy, not just politics — know the six pillars and that the fiscal parts still need IMF clearance.',
    source: 'PakWheels',
    sourceUrl: 'https://www.pakwheels.com/blog/pakistan-new-auto-policy-cheaper-cars-evs/',
  },
  {
    id: 'ca-129',
    date: '8 November 2026',
    category: 'Defense',
    headline: 'DG ISPR meets students and faculty at three Lahore universities',
    summary:
      'The Director General of ISPR held interactive sessions with students and faculty at the University of Lahore, the University of Central Punjab and King Edward Medical University. The discussions covered regional security, the situation in Afghanistan and the Pakistan Army’s role in promoting peace and stability, and participants paid tribute to the armed forces for their victory in Marka-e-Haq.',
    whyItMatters:
      'Shows the Army’s direct engagement with students — a good example if asked about civil-military relations or how the armed forces communicate with the public.',
    source: 'The AZB',
    sourceUrl: 'https://theazb.com/dg-ispr-engages-students-at-lahore-universities-discusses-regional-security-and-peace/',
  },
  {
    id: 'ca-130',
    date: '8 November 2026',
    category: 'Economy',
    headline: 'IMF Board to consider $1.2 billion tranche for Pakistan in December',
    summary:
      'Finance Minister Muhammad Aurangzeb has confirmed that the IMF Executive Board is expected to consider about $1.2 billion for Pakistan in December, likely in the second week of the month. The amount covers about $1.0 billion under the Extended Fund Facility and about $210 million under the Resilience and Sustainability Facility, following the staff-level agreement reached after talks in Karachi and Islamabad.',
    whyItMatters:
      'Know the IMF programme names (EFF and RSF) and the amounts — interviewers often ask how Pakistan funds its reserves and what the IMF expects in return.',
    source: 'The Nation (via Pakistanipro)',
    sourceUrl: 'https://pakistanipro.net/imf-1-2-billion-tranche-december-2026/',
  },
  {
    id: 'ca-131',
    date: '6 November 2026',
    category: 'Economy',
    headline: 'PM scraps 80% export condition for SME financing; Rs300bn set aside for exporters',
    summary:
      'Prime Minister Shehbaz Sharif has removed the condition that small and medium enterprises must earn at least 80% of their revenue from exports to qualify for long-term financing. The government has allocated Rs300 billion under the Export Finance Scheme for SMEs and new exporters, and Rs350 billion this year under the Long-Term Financing Facility; over 10,000 loan applications have already come in through a new State Bank portal.',
    whyItMatters:
      'SMEs and exports are a classic economy question — know that the government is easing credit access for small exporters instead of only big firms.',
    source: 'Mettis Global',
    sourceUrl: 'https://mettisglobal.news/PM-directs-removal-of-80-export-condition-for-SME-longterm-financing-64841',
  },
  {
    id: 'ca-132',
    date: '6 November 2026',
    category: 'National',
    headline: 'Government sets roadmap for 100% digital payments; cheques to end under assignment accounts',
    summary:
      'Prime Minister Shehbaz Sharif has directed officials to prepare a time-bound roadmap for a fully digital payments system across Pakistan. Cheque payments under Asaan Assignment Accounts will stop from 15 November, with all such payments moving to the Raast system from 16 November, and most federal and provincial government payments are to be fully digitised by December 2026.',
    whyItMatters:
      'Raast and the cashless economy are current national developments — know the dates 15 and 16 November, and that BISP payments already go through digital wallets.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1447397-pm-seeks-roadmap-for-100pc-digital-payments-system',
  },
  {
    id: 'ca-133',
    date: '9 November 2026',
    category: 'Sports',
    headline: 'Pakistan begin home Test series against Sri Lanka at Rawalpindi',
    summary:
      'Pakistan start a two-match Test series against Sri Lanka at Rawalpindi today, with the second Test in Lahore from 17 November, as part of the ICC World Test Championship. Pakistan, ninth in the standings after a poor run, have made wholesale changes including a new-look squad led by Babar Azam, while Sri Lanka are boosted by the return of Pathum Nissanka.',
    whyItMatters:
      'A home Test series is a standard sports GK question — know the venues, the dates and that both Tests count for the World Test Championship.',
    source: 'Wisden',
    sourceUrl: 'https://www.wisden.com/series/pakistan-vs-sri-lanka-m-2026/cricket-news/pak-vs-sl-tests-2026-all-you-need-to-know-full-schedule-squads-venues-and-match-timings',
  },
  {
    id: 'ca-134',
    date: '9 November 2026',
    category: 'Defense',
    headline: 'Security forces clear militant hideouts inside mosques in North Waziristan',
    summary:
      'In an intelligence-based operation on 8 November in Muzak village near Mir Ali, security forces cleared two hideouts of Fitna Al Khawarij militants set up inside mosques, recovering a large quantity of improvised explosive devices, explosives, weapons and ammunition. The ISPR said the militants had used the mosques to store explosives and run torture cells, and that clearance operations in the area would continue under the Azm-e-Istehkam framework.',
    whyItMatters:
      'A strong example of how terrorists misuse religious sites — interviewers may ask about IBOs, Fitna Al Khawarij and the Azm-e-Istehkam campaign.',
    source: 'The Global Insight',
    sourceUrl: 'https://tgipk.com/2026/11/09/security-forces-uncover-two-militant-hideouts-in-mosques-in-north-waziristan-ispr/',
  },
  {
    id: 'ca-135',
    date: '9 November 2026',
    category: 'Economy',
    headline: 'Saudi and Pakistani investors sign MoU for joint private equity fund',
    summary:
      'The Saudi–Pakistan Joint Business Council signed an agreement to set up a Saudi–Pakistan Private Equity Fund, starting at several hundred million dollars and growing with opportunities. Investors from both countries will contribute equally, with 75% of the fund invested in Pakistan and 25% in Saudi Arabia, targeting agriculture, mining, construction and the government’s land-bank projects.',
    whyItMatters:
      'Shows how the Saudi partnership is turning into economic investment — a good example of Pak-Saudi ties beyond defence.',
    source: 'Biz Today',
    sourceUrl: 'https://www.biztoday.news/2026/11/09/saudi-and-pakistani-investors-sign-mou-to-launch-saudi-pak-private-equity-fund/',
  },
  {
    id: 'ca-136',
    date: '9 November 2026',
    category: 'Sports',
    headline: 'Four fifties put Pakistan on top on day one against Sri Lanka',
    summary:
      'Pakistan reached 281 for 5 on the first day of the opening Test against Sri Lanka at Rawalpindi, after Sri Lanka chose to bowl. Debutants Tayyab Arif (57) and Mohammad Taha (51) both made fifties, captain Babar Azam scored 50, and Saud Shakeel finished unbeaten on 57 before bad light ended play early.',
    whyItMatters:
      'A home Test with four debutants is classic sports GK — know the day-one score and the names of the two debutant fifty-makers.',
    source: 'Cricbuzz',
    sourceUrl: 'https://m.cricbuzz.com/cricket-news/140849/batting-quartet-give-pakistan-the-edge-on-day-1-in-rawalpindi',
  },
  {
    id: 'ca-137',
    date: '8 November 2026',
    category: 'National',
    headline: 'KP plans faceless anti-terror courts and Rs70 billion police boost',
    summary:
      'Khyber Pakhtunkhwa’s administration plans faceless anti-terrorism courts to protect witnesses, prosecutors and judges, after a briefing by the provincial home secretary. The province also plans to spend about Rs59.8 billion on police and Rs10.3 billion on the Counter-Terrorism Department, strengthen checkpoints and Safe City coverage, and install anti-drone systems in Dera Ismail Khan, Lakki Marwat and Bannu.',
    whyItMatters:
      'Governor’s rule in KP is a live constitutional topic — know the new security measures, the figures and the anti-drone plan for the southern districts.',
    source: 'Dawn (via 7Globe)',
    sourceUrl: 'https://www.7globe.in/pakistans-khyber-pakhtunkhwa-plans-faceless-anti-terror-courts-report/',
  },
  {
    id: 'ca-138',
    date: '10 November 2026',
    category: 'International',
    headline: 'Dar calls for diplomacy at Margalla Dialogue 2026',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar addressed the Margalla Dialogue 2026 in Islamabad, calling for a stronger role for diplomacy, dialogue and multilateral cooperation amid rising global tensions. He said Pakistan would defend its sovereignty while working for regional peace, highlighted Pakistan’s UN Security Council membership and its mediation between the United States and Iran, and described the Makkah Joint Defence Agreement as a defensive arrangement for collective security.',
    whyItMatters:
      'A ready-made summary of Pakistan’s foreign policy in one speech — mediation, the Makkah pact, Kashmir and the Indus Waters Treaty are all classic interview topics.',
    source: 'APP (via Tez Khabar)',
    sourceUrl: 'https://en.tezkhabar.tv/dar-calls-for-diplomacy-amid-global-turmoil-says-pakistan-will-defend-sovereignty-while-pursuing-peace/',
  },
  {
    id: 'ca-139',
    date: '10 November 2026',
    category: 'International',
    headline: 'PM Shehbaz Sharif leaves for three-day visit to Türkiye for COP31',
    summary:
      'Prime Minister Shehbaz Sharif left for a three-day visit to Türkiye from 10 to 12 November to attend and address the COP31 climate summit in Antalya. According to the Foreign Office, he will press for concrete climate action and predictable, adequate climate finance for developing countries, highlight Pakistan’s push for solar and renewable energy and climate resilience, and hold bilateral meetings with Turkish and other world leaders on the sidelines.',
    whyItMatters:
      'Climate diplomacy is a frequent lecturette topic — know why Pakistan, a low emitter hit hard by floods, demands climate finance at COP summits.',
    source: 'The Pakistan Desk',
    sourceUrl: 'https://www.thepakistandesk.com/2026/11/pakistan/prime-minister-shehbaz-sharif-left-for-a-three-day-visit-to-turkey?lang=en',
  },
  {
    id: 'ca-140',
    date: '10 November 2026',
    category: 'Sports',
    headline: 'Pakistan declare on 434 and reduce Sri Lanka to 114 for 3 on day two',
    summary:
      'Pakistan declared their first innings on 434 for 9 on day two of the first Test against Sri Lanka at Rawalpindi, after resuming on 281 for 5. Saud Shakeel top-scored with 93, five Pakistan batters made fifties, and debutant Saqib Khan then took two wickets as Sri Lanka closed on 114 for 3, still 320 runs behind, before bad light ended play early for the second day running.',
    whyItMatters:
      'A home Test with five fifties and a debutant strike bowler is standard sports GK — know the declaration score and the overnight lead.',
    source: 'Cricbuzz',
    sourceUrl: 'https://www.cricbuzz.com/cricket-news/140860/pakistan-tighten-grip-on-rawalpindi-test-despite-late-sl-resistance',
  },
  {
    id: 'ca-141',
    date: '10 November 2026',
    category: 'Economy',
    headline: 'Petrol price cut by Rs8 to Rs338 a litre from 10 November',
    summary:
      'The Petroleum Division notified a fresh cut in fuel prices from 10 November, with petrol down Rs8 a litre to Rs338 and high-speed diesel down Rs7 to Rs371. Kerosene fell by Rs15.15 to Rs308.52 a litre. Pakistan now revises petrol and diesel prices daily, and the latest cut follows falling international oil prices.',
    whyItMatters:
      'Fuel prices link the economy to everyday life — interviewers may ask how oil prices, the petroleum levy and the rupee affect inflation and household budgets.',
    source: 'Petroleum Division (via Daily Imroz)',
    sourceUrl: 'https://dailyimroz.com/petrol-price-in-pakistan',
  },
  {
    id: 'ca-142',
    date: '11 November 2026',
    category: 'Defense',
    headline: 'Pakistan Army wins 4th Inter-Services Combat Shooting Championship',
    summary:
      'The Pakistan Army won the 4th Inter-Services Combat Shooting Championship at the closing ceremony of the 46th Pakistan Army Rifle Association Central Meet at the Army Marksmanship Unit in Jhelum. Field Marshal Syed Asim Munir, Chief of Army Staff and Chief of Defence Forces, attended as chief guest, while Chief of the Naval Staff Admiral Naveed Ashraf was guest of honour. More than 1,500 shooters from the three services, civil armed forces and civilian teams took part in the event, held from 7 October to 11 November, and Havildar Fazal Rehman of the Punjab Regiment won the top Master at Arms trophy.',
    whyItMatters:
      'Know the PARA Central Meet and the Master at Arms honour — a ready example of inter-services competition and military marksmanship for interview GK.',
    source: 'ISPR (via The Public Purview)',
    sourceUrl: 'https://thepublicpurview.com/pakistan-army-wins-inter-services-shooting-championship-2026/',
  },
  {
    id: 'ca-143',
    date: '10 November 2026',
    category: 'International',
    headline: 'Makkah defence pact committee to meet in Islamabad later in November',
    summary:
      'The Strategic Political and Defence Committee of the Makkah Joint Defence Agreement will meet in Islamabad in the last week of November, the first time the committee meets in Pakistan. The meeting is expected to bring together the foreign and defence ministers and military chiefs of Pakistan, Saudi Arabia and Turkiye, with Chief of Defence Forces Field Marshal Syed Asim Munir attending. Sources cited by The News said the meeting could take place on 27-28 November and would focus on Houthi attacks on Saudi Arabia, the US-Iran situation and regional security.',
    whyItMatters:
      'The Makkah pact is Pakistan’s biggest new defence alliance — know its members, its collective-defence clause and why Islamabad is hosting its committee.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1447953-makkah-pact-panel-to-meet-in-islamabad-later-this-month',
  },
  {
    id: 'ca-144',
    date: '11 November 2026',
    category: 'International',
    headline: 'PM Shehbaz presses Pakistan’s climate case at COP31 in Antalya',
    summary:
      'Prime Minister Shehbaz Sharif addressed the COP31 climate summit in Antalya, Turkiye, calling for concessional finance and affordable technology so developing countries can meet their climate targets. He said Pakistan needs about $138 billion by 2035 for low-carbon power and another $50 billion to replace coal with solar, and highlighted that Pakistan has installed nearly 22 gigawatts of rooftop solar in two years. Pakistan is among the countries worst hit by climate change despite producing less than one per cent of global emissions.',
    whyItMatters:
      'Climate diplomacy is now core foreign-policy GK — know Pakistan’s COP31 demands, the $138bn figure and the rooftop solar story.',
    source: 'Pakistan TV',
    sourceUrl: 'https://pakistantv.com/article/prime-minister-sharif-takes-pakistan-climate-justice-fight-to-cop31-in-antalya',
  },
  {
    id: 'ca-145',
    date: '11 November 2026',
    category: 'Economy',
    headline: 'ADB approves $500 million loan to strengthen Pakistan’s disaster resilience',
    summary:
      'The Asian Development Bank approved a $500 million policy-based loan for Pakistan to strengthen climate adaptation and disaster response. The Climate and Disaster Resilience Enhancement Program will improve disaster planning, risk mapping and emergency financing, including a new Contingent Disaster Financing option that releases budget support quickly after a disaster. Pakistan loses more than $2 billion a year on average to floods, earthquakes and other disasters.',
    whyItMatters:
      'Know the ADB’s $500m CDREP and the idea of contingent disaster financing — a strong example of how Pakistan funds climate resilience.',
    source: 'WE News',
    sourceUrl: 'https://wenewsenglish.com/adb-approves-500-million-for-pakistans-climate-resilience/',
  },
  {
    id: 'ca-146',
    date: '10 November 2026',
    category: 'Sports',
    headline: 'Pakistan U19 crush Nepal by 101 runs to reach Asia Cup semi-final',
    summary:
      'Defending champions Pakistan beat Nepal by 101 runs in their final Group A match of the ACC Men’s U19 Asia Cup in Oman, finishing top of the group unbeaten. Pakistan scored 275 for 7 before bowling Nepal out for 174, with Ahmed Hussain leading the bowling. Pakistan now face Bangladesh in the semi-final on 12 November.',
    whyItMatters:
      'Youth cricket success is easy sports GK — know the 101-run margin, the unbeaten group record and the semi-final against Bangladesh.',
    source: 'Geo Super',
    sourceUrl: 'https://www.geosuper.tv/latest/61172-pakistan-crush-nepal-to-reach-u19-asia-cup-semi-finals',
  },
  {
    id: 'ca-147',
    date: '10 November 2026',
    category: 'Sports',
    headline: 'Second Pakistan-Sri Lanka Test moved from Lahore to Rawalpindi due to smog',
    summary:
      'The PCB moved the second Test against Sri Lanka, scheduled for 17-21 November, from Lahore’s Gaddafi Stadium to Rawalpindi because of severe smog and hazardous air quality in Lahore. Both Tests of the series will now be played at Rawalpindi Cricket Stadium, where the first Test is already under way. The PCB said the dates of the second Test remain unchanged.',
    whyItMatters:
      'A Test moved by smog links sport with environment and public health — a good discussion point for group discussion on pollution in Punjab.',
    source: 'The SportsTak',
    sourceUrl: 'https://thesportstak.com/cricket/story/why-did-pakistan-shift-sri-lanka-test-from-lahore-to-rawalpindi-3560478-2026-11-11',
  },
  {
    id: 'ca-148',
    date: '12 November 2026',
    category: 'Defense',
    headline: 'ISPR DG "cautiously optimistic" on US-Iran mediation',
    summary:
      'Director General ISPR Lt Gen Ahmed Sharif Chaudhry told Reuters that Pakistan’s army is “cautiously optimistic” about efforts to revive a ceasefire in the eight-month US-Iran war. Field Marshal Asim Munir, Pakistan’s chief mediator, has visited Tehran twice this month, most recently on Monday alongside Saudi and Turkish officials. Chaudhry warned that “powerful spoilers and detractors” are trying to obstruct the mediation.',
    whyItMatters:
      'Pakistan’s mediation role in the US-Iran war is a likely interview topic — know who is mediating, and what “cautiously optimistic” signals.',
    source: 'Al Jazeera',
    sourceUrl: 'https://aljazeeranews-mggx1uo47w.edgeone.app/news/2026/10/30/pakistan-army-cautiously-optimistic-about-us-iran-mediation-efforts',
  },
  {
    id: 'ca-149',
    date: '12 November 2026',
    category: 'Defense',
    headline: 'Pakistan ready to defend Saudi Arabia, says ISPR chief',
    summary:
      'In an interview with Saudi newspaper Asharq Al-Awsat, Director General ISPR Lt Gen Ahmed Sharif Chaudhry said Pakistan is prepared to take all necessary defensive measures to protect Saudi Arabia under the Joint Strategic Defence Agreement and the Makkah Joint Defence Alliance. He called Pakistan’s commitment to Saudi security, sovereignty and territorial integrity “absolute and non-negotiable”, and said Pakistani troops are already stationed in the Kingdom. He stressed both arrangements are defensive in nature and directed against no country.',
    whyItMatters:
      'Know the difference between the bilateral Saudi defence pact and the trilateral Makkah pact — interviewers often ask how the two fit together.',
    source: 'Asharq Al-Awsat (via Daily The Destination)',
    sourceUrl: 'https://dailythedestination.com/pakistan-ready-to-defend-saudi-arabia-says-ispr-chief/',
  },
  {
    id: 'ca-150',
    date: '11 November 2026',
    category: 'National',
    headline: 'Ten policemen martyred in Kohat ambush; 18 attackers killed',
    summary:
      'At least 10 police personnel, including DSP Gambat Haider Zaman and Sub-Inspector Mukhtiar, were martyred when terrorists ambushed a police party in Kohat’s Darbokach area during an operation against illegal gold mining. Police said the officers fought back and killed 18 attackers, described as members of the banned Tehreek-i-Taliban Pakistan (Fitna al-Khawarij). The TTP later claimed responsibility for the attack.',
    whyItMatters:
      'A major counter-terrorism incident in KP — know the state’s term Fitna al-Khawarij and why illegal mining areas have become militant targets.',
    source: 'Sabah News',
    sourceUrl: 'https://sabahnews.net/english/news/10-policemen-including-dsp-martyred-18-terrorists-killed-in-attack-on-kohat-police/',
  },
  {
    id: 'ca-151',
    date: '12 November 2026',
    category: 'Sports',
    headline: 'Pakistan U19 crush Bangladesh by nine wickets to reach Asia Cup final',
    summary:
      'Defending champions Pakistan beat Bangladesh by nine wickets in the semi-final of the ACC Men’s U19 Asia Cup in Oman. Rizwanullah took five wickets for 30 runs as Bangladesh were bowled out for 138, then Hayam Khan (69) and Usman Khan (64 not out) chased the target down in just 21.5 overs. Pakistan face India in the final on 14 November.',
    whyItMatters:
      'A landmark youth-cricket win — know the five-wicket hero Rizwanullah, the nine-wicket margin and the India final on 14 November.',
    source: 'Geo Super',
    sourceUrl: 'https://www.geosuper.tv/latest/61219-pakistan-defeat-bangladesh-to-book-place-in-u19-asia-cup-2026-final',
  },
  {
    id: 'ca-152',
    date: '7 November 2026',
    category: 'International',
    headline: 'Pakistan and Sudan sign security cooperation agreement',
    summary:
      'Pakistan and Sudan signed a memorandum of understanding in Islamabad on 7 November to strengthen cooperation in security and interior affairs, combating cybercrime, police training and civil registration. The agreement also provides mutual visa exemption for holders of official and diplomatic passports. It was signed during delegation-level talks between Interior Minister Mohsin Naqvi and his Sudanese counterpart Lt Gen Babiker Samra Mustafa Ali, who also met the Chief of Defence Forces and the Prime Minister during his visit.',
    whyItMatters:
      'Shows Pakistan’s growing security and defence ties beyond its immediate region — a useful example for foreign-policy and defence-cooperation questions.',
    source: 'EU Reporter',
    sourceUrl: 'https://www.eureporter.co/world/pakistan/2026/11/10/after-arms-deals-a-new-security-co-operation-between-sudan-and-pakistan/',
  },
  {
    id: 'ca-153',
    date: '13 November 2026',
    category: 'Defense',
    headline: 'Security forces kill 74 militants in operations in KP and Balochistan',
    summary:
      'Security forces killed 74 militants in intelligence-based operations in Khyber Pakhtunkhwa and Balochistan, the ISPR said on 13 November. Thirty-one militants were killed in the Kurram area of Quetta district during an operation under way since 3 November, while 35 were killed in Mir Ali and eight in Orakzai over the previous 48 hours. The ISPR said the militants belonged to Indian-backed groups it calls Fitna al-Khawarij and Fitna al-Hindustan, and that weapons and explosives were recovered.',
    whyItMatters:
      'Know the places (Mir Ali, Orakzai, Quetta’s Kurram) and the Azm-e-Istehkam campaign — counter-terrorism operations are a favourite interview topic.',
    source: 'News Pulse',
    sourceUrl: 'https://newspulse.com.pk/en/2026/11/13/security-forces-kill-74-india-backe/',
  },
  {
    id: 'ca-154',
    date: '12 November 2026',
    category: 'National',
    headline: 'Population growth declared a national emergency',
    summary:
      'Planning Minister Ahsan Iqbal declared Pakistan’s rapidly growing population a national emergency at the first meeting of the National Population Council’s Executive Committee on 12 November. He said the population growth rate, which had fallen to 2.4 per cent, rose to 2.55 per cent in the 2023 census — the first increase in decades. He called for a joint federal and provincial strategy, linking development funds to population control, girls’ education and women’s economic empowerment.',
    whyItMatters:
      'A landmark policy statement — know the 2.55 per cent figure, the 2023 census, and why population growth matters for the economy and national resources.',
    source: 'Associated Press of Pakistan',
    sourceUrl: 'https://en.tezkhabar.tv/ahsan-sounds-alarm-over-reversal-in-population-growth-trend/',
  },
  {
    id: 'ca-155',
    date: '13 November 2026',
    category: 'Economy',
    headline: 'Minerals Investment Forum ends with pledge to process minerals at home',
    summary:
      'The Pakistan Minerals Investment Forum 2026 closed in Islamabad on 13 November with 13 agreements and memorandums of understanding signed and more than 10,000 participants from over 60 countries. Prime Minister Shehbaz Sharif told investors Pakistan would stop exporting raw minerals and instead build refineries, smelters and factories at home, saying “mine in Pakistan, process in Pakistan, manufacture in Pakistan and then export”. The forum also launched a National Minerals Data Centre and a Geological Survey of Pakistan geoportal.',
    whyItMatters:
      'Minerals and Reko Diq are major economy topics — know the “process at home” policy shift and the scale of the forum.',
    source: 'EIN Presswire',
    sourceUrl: 'https://www.einpresswire.com/article/956511255/pakistan-minerals-investment-forum-2026-concludes-with-new-partnerships-and-initiatives-to-advance-its-minerals-sector',
  },
  {
    id: 'ca-156',
    date: '13 November 2026',
    category: 'National',
    headline: 'Islamabad to become Pakistan’s first fully cashless city by 31 December',
    summary:
      'The government announced on 13 November that Islamabad will become Pakistan’s first fully cashless city by 31 December 2026. From 30 November, no department of the Islamabad Capital Territory administration or the Capital Development Authority will accept cash payments. Minister of State for Interior Talal Chaudhry said about 26,000 merchants in the capital had already joined the digital payments system, with facilities to reach every level from street vendors to large business centres.',
    whyItMatters:
      'A major digital-economy step — know the two dates (30 November for government offices, 31 December for the whole city) and the link to the Cashless Pakistan drive.',
    source: 'TechJuice',
    sourceUrl: 'https://www.techjuice.pk/islamabad-sets-date-to-stop-cash-payments-at-govt-offices/',
  },
  {
    id: 'ca-157',
    date: '14 November 2026',
    category: 'Defense',
    headline: 'Four soldiers martyred, 24 militants killed in operations in KP and Balochistan',
    summary:
      'Security forces killed 24 militants and lost four soldiers, including a major, in intelligence-based operations in North Waziristan and Balochistan, the ISPR said on 14 November. In North Waziristan, 16 militants were killed in Mir Ali, Datta Khel and Ali Khel, while eight more, including a suicide bomber, were killed in an overnight raid in Kolpur, Balochistan. Militants also attacked a military patrol with armed quadcopters in Balochistan, martyring Major Omer Minhas Nasir and Havildar Muhammad Adnan Khan.',
    whyItMatters:
      'A current example of counter-terrorism operations under Azm-e-Istehkam — know the two militant labels, Fitna al-Khawarij and Fitna al-Hindustan, and the new drone threat to patrols.',
    source: 'YeJahan',
    sourceUrl: 'https://yejahan.com/major-among-4-martyred-in-multiple-operations-by-army/',
  },
  {
    id: 'ca-158',
    date: '14 November 2026',
    category: 'Sports',
    headline: 'Pakistan reach first-ever SAFF Championship final',
    summary:
      'Pakistan beat hosts Bangladesh 1-0 in the SAFF Championship semi-final in Dhaka on 14 November to reach the final of the tournament for the first time since it began in 1993. Abdul Samad scored the late winner in the 86th minute after an assist from substitute Hayan Khattak. Pakistan will now face defending champions India in the final on 17 November.',
    whyItMatters:
      'A landmark sporting first — interviewers may ask about Pakistan football’s revival under coach Nolberto Solano and the Pakistan-India final.',
    source: 'Geo Super',
    sourceUrl: 'https://www.geosuper.tv/latest/61278-pakistan-stun-bangladesh-to-seal-maiden-saff-championship-final-qualification',
  },
  {
    id: 'ca-159',
    date: '15 November 2026',
    category: 'International',
    headline: 'Pakistan hosts ECO Council of Ministers meeting, takes chairmanship for 2026-27',
    summary:
      'Pakistan is hosting the 30th meeting of the Economic Cooperation Organization Council of Ministers in Islamabad on 15 and 16 November, chaired by Deputy Prime Minister and Foreign Minister Ishaq Dar. Pakistan takes over the chairmanship of the 10-member regional bloc for 2026-27 under the theme “Reviving Regionalism for a Resilient ECO”, with trade integration and regional connectivity at the top of the agenda.',
    whyItMatters:
      'Know what ECO is, who chairs it and why regional connectivity matters — a ready example for questions on Pakistan’s regional diplomacy.',
    source: 'The Diplomatic Insight',
    sourceUrl: 'https://thediplomaticinsight.com/islamabad-welcome-eco-fms-trade-connectivity/',
  },
  {
    id: 'ca-160',
    date: '13 November 2026',
    category: 'International',
    headline: 'Pakistan urges UN Security Council to protect Gulf shipping and crews',
    summary:
      'Pakistan’s ambassador to the UN, Syed Haider Shah, told the Security Council on 13 November that the security of the Gulf states is of immense importance to Pakistan, urging an end to attacks on commercial shipping and safe passage through the Strait of Hormuz and Bab al-Mandab. He condemned Houthi attacks on Saudi Arabia and said the disruption of shipping endangered seafarers and trade. The Council heard that more than 130 attacks on commercial vessels had been verified in the Strait of Hormuz since February.',
    whyItMatters:
      'Shows Pakistan’s stance on Gulf security and freedom of navigation — useful for questions on foreign policy, the Strait of Hormuz and Pakistan-Saudi ties.',
    source: 'KhabarWire',
    sourceUrl: 'https://khabarwire.com/blog/pakistan-unsc-gulf-shipping-protection-2026-11-13/',
  },
  {
    id: 'ca-161',
    date: '14 November 2026',
    category: 'Defense',
    headline: 'Türkiye ratifies Makkah Joint Defence Agreement into law',
    summary:
      'Türkiye’s Official Gazette published the law approving the Makkah Joint Defence Agreement with Pakistan and Saudi Arabia on 14 November, bringing the trilateral pact into force in Ankara. Law No. 7597, adopted by the Turkish parliament by 279 votes to 119 on 5 November and signed by the President on 13 November, approves the agreement signed in Makkah on 7 August. Pakistan and Saudi Arabia had already completed their own ratification, so the pact is now legally in force in all three countries.',
    whyItMatters:
      'Know the Makkah pact’s timeline — signed 7 August, now in force in all three states — and its Article 5-style clause treating an attack on one member as an attack on all.',
    source: 'KhabarWire',
    sourceUrl: 'https://khabarwire.com/blog/turkiye-makkah-pact-takes-effect-qatar-defence-pact-2026-11-14/',
  },
  {
    id: 'ca-162',
    date: '14 November 2026',
    category: 'Sports',
    headline: 'India edge Pakistan by one wicket in U19 Asia Cup final',
    summary:
      'India beat Pakistan by one wicket off the last ball to win the ACC Men’s U19 Asia Cup final in Oman on 14 November. Pakistan, the defending champions, posted 337 for 9 after Usman Khan’s 107, but India chased 338 to finish on 339 for 9, with Mohit Ulva hitting the winning four and finishing 49 not out off 26 balls.',
    whyItMatters:
      'A last-ball Pakistan-India final is classic sports GK — know the scores, Usman Khan’s century and Mohit Ulva’s match-winning 49 not out.',
    source: 'BCCI.tv',
    sourceUrl: 'https://www.bcci.tv/news/article/india-u19-clinch-asia-cup-after-heroic-last-ball-win-over-pakistan',
  },
  {
    id: 'ca-163',
    date: '16 November 2026',
    category: 'International',
    headline: 'Iran, Saudi Arabia, Türkiye and Pakistan agree to keep four-way talks going',
    summary:
      'Senior military and security officials from Iran, Saudi Arabia, Türkiye and Pakistan met in Tehran on 16 November and agreed in a joint statement to continue their dialogue to strengthen cooperation and regional peace and security. The meeting, hosted by Iran’s security chief Mohsen Rezaei and attended by Field Marshal Asim Munir and Saudi Defence Minister Prince Khalid bin Salman, also covered US-Iran negotiations, Houthi attacks on Saudi Arabia and the Strait of Hormuz. A Pakistani official said the talks focused on building a regional non-aggression network.',
    whyItMatters:
      'Shows Pakistan mediating between Iran and the Makkah pact states — know the four countries, the non-aggression idea and the Strait of Hormuz link.',
    source: 'Al Jazeera',
    sourceUrl: 'https://aljazeeranews-mggx1uo47w.edgeone.app/news/2026/10/26/officials-from-mecca-pact-states-to-hold-talks-in-iran-amid-regional-tensions',
  },
  {
    id: 'ca-164',
    date: '16 November 2026',
    category: 'Defense',
    headline: 'Pakistan to host Makkah Alliance defence committee meeting in Islamabad',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar announced on 16 November that Pakistan will host the next meeting of the Makkah Joint Defence Agreement’s Strategic Political and Defence Committee in Islamabad later this month, likely on 27-28 November. It will be the committee’s third meeting after Istanbul and Riyadh, and will bring together the foreign and defence ministers and military chiefs of Pakistan, Saudi Arabia and Türkiye. Pakistan holds the alliance’s secretariat, headed by retired Lt Gen Nauman Mahmood.',
    whyItMatters:
      'Islamabad hosting the alliance’s apex committee shows Pakistan’s central role — know the SPDC, the three member states and the collective-defence clause.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1447953-makkah-pact-panel-to-meet-in-islamabad-later-this-month',
  },
  {
    id: 'ca-165',
    date: '17 November 2026',
    category: 'National',
    headline: 'Two policemen guarding polio teams shot dead in Khyber Pakhtunkhwa',
    summary:
      'Gunmen on a motorcycle shot dead two police officers protecting polio vaccination teams in Khyber Pakhtunkhwa on 17 November, injuring a third officer. The attack came a day after four officers guarding polio workers were abducted in the province, and as a targeted vaccination drive aims to reach nearly 24 million children across 97 high-risk districts. No group has claimed responsibility, and Pakistan remains one of only two countries where wild poliovirus is still endemic.',
    whyItMatters:
      'Links security with a national health challenge — know why polio teams need police protection and that Pakistan is one of two countries where the virus is still endemic.',
    source: 'Al Jazeera',
    sourceUrl: 'https://aljazeeranews-3fuh52rgrl.edgeone.app/news/2026/11/3/two-police-officers-protecting-polio-workers-in-pakistan-shot-dead',
  },
  {
    id: 'ca-166',
    date: '17 November 2026',
    category: 'Defense',
    headline: 'UK and Turkish military chiefs call on Field Marshal Asim Munir at GHQ',
    summary:
      'A high-level UK delegation led by Chief of General Staff General Sir Charles Roland Vincent Walker and Turkish Air Force Commander General Rafet Dalkıran separately called on Field Marshal Syed Asim Munir, Chief of Army Staff and Chief of Defence Forces, at GHQ Rawalpindi on 17 November. The meetings covered regional security and ways to deepen bilateral defence cooperation with both countries. The COAS highlighted Pakistan’s deep-rooted ties with Türkiye and the strong defence partnership between the two armed forces.',
    whyItMatters:
      'Know the names of the two visiting chiefs — a ready example of Pakistan’s defence diplomacy with the UK and Türkiye.',
    source: 'NAM News',
    sourceUrl: 'https://namnews.tv/2026/11/17/turkish-and-british-military-chiefs-call-on-field-marshal-asim-munir-at-ghq/',
  },
  {
    id: 'ca-167',
    date: '17 November 2026',
    category: 'Economy',
    headline: 'ADB approves $500 million loan for Pakistan’s federal pension reforms',
    summary:
      'The Asian Development Bank approved a $500 million results-based loan on 17 November to help Pakistan reform its federal civil pension system. The money will support the first phase of the government’s Pension Reform Implementation Plan, including the shift to a defined-contribution scheme for federal civil employees appointed from July 2024. Federal pension spending has grown nearly fivefold since fiscal year 2016 and now exceeds Rs1 trillion a year.',
    whyItMatters:
      'A landmark economy question — know the $500m figure, the pension bill over Rs1 trillion, and the defined-contribution shift for new employees.',
    source: 'Asian Development Bank',
    sourceUrl: 'https://www.adb.org/news/adb-approves-500-million-loan-support-pakistan-federal-pension-reforms',
  },
  {
    id: 'ca-168',
    date: '17 November 2026',
    category: 'Economy',
    headline: 'Saudi Delta Energy to explore $30 billion gas infrastructure programme in Pakistan',
    summary:
      'Saudi Arabia’s Delta Energy Saudi signed an agreement with Pakistan’s state-owned Inter State Gas Systems on 17 November to assess an energy infrastructure programme worth about $30 billion, covering cross-border gas pipelines, LNG facilities, storage and export terminals. The proposed network would run from Pakistan’s western border towards Gwadar, with another route from Chaman to the Indian border near Fazilka. The agreement is a framework to evaluate the projects and is not a final investment decision or a commitment to build them.',
    whyItMatters:
      'A big Saudi-Pakistan energy story — know the $30bn figure, the Gwadar link, and that it is still only a feasibility study, not a signed investment.',
    source: 'Reuters (via BOE Report)',
    sourceUrl: 'https://boereport.com/2026/11/17/saudis-delta-energy-to-explore-30-billion-energy-investment-in-pakistan/',
  },
  {
    id: 'ca-169',
    date: '17 November 2026',
    category: 'Economy',
    headline: 'Petrol and diesel cut by Rs2 a litre from 17 November',
    summary:
      'The Oil and Gas Regulatory Authority cut petrol and high-speed diesel prices by Rs2 a litre each, effective 17 November. Petrol now costs Rs328 a litre and diesel Rs358, down from Rs330 and Rs360. It is the tenth straight daily price cut under OGRA’s daily pricing mechanism, which revises fuel prices every day against international benchmarks.',
    whyItMatters:
      'Fuel prices link the economy to everyday life — interviewers may ask how oil prices and the daily pricing mechanism affect inflation.',
    source: 'OGRA (via The News Lark)',
    sourceUrl: 'https://www.thenewslark.com/archives/26926',
  },
  {
    id: 'ca-170',
    date: '18 November 2026',
    category: 'Defense',
    headline: 'Pakistan Army test-fires Fatah-3 supersonic cruise missile',
    summary:
      'The Pakistan Army successfully test-fired the Fatah-3 supersonic cruise missile on 18 November, the ISPR announced. The missile has advanced navigation and propulsion systems and can hit targets at long range with high precision at supersonic speed. The ISPR said the test will strengthen the Army Rocket Force Command and Pakistan’s conventional deterrence.',
    whyItMatters:
      'A new missile system is a classic interview topic — know the name Fatah-3, that it is supersonic, and that the Army Rocket Force Command operates it.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1449452-pakistan-army-launches-fatah-3-supersonic-cruise-missile',
  },
  {
    id: 'ca-171',
    date: '16 November 2026',
    category: 'International',
    headline: 'ECO backs Pakistan and Qatar mediation to end US-Iran war',
    summary:
      'The Economic Cooperation Organisation backed the mediation efforts of Pakistan and Qatar to end the US-Iran war, in a communique adopted at its Council of Ministers meeting in Islamabad on 16 November. Member states also supported Iran’s recent initiative for a dignified and permanent end to the conflict. The communique praised Pakistan’s role in the Islamabad peace talks and the resulting Islamabad MoU.',
    whyItMatters:
      'Shows Pakistan as a regional peacemaker — a strong example for questions on foreign policy and Pakistan’s role in the Muslim world.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1448838-eco-throws-support-behind-pakistan-qatar-mediation-as-iran-seeks-permanent-end-to-war',
  },
  {
    id: 'ca-172',
    date: '18 November 2026',
    category: 'International',
    headline: 'US destroys five Iranian tankers as Iran hits back at ships and a Jordan base',
    summary:
      'The United States destroyed five Iranian oil tankers in the Gulf of Oman and near Kharg Island, saying Iran’s Revolutionary Guard had twice tried to hit a US warship with ballistic missiles. Iran said it hit back by attacking ships near the Strait of Hormuz and firing missiles at US forces at a base in Jordan. Oil prices jumped as the six-month-old war escalated sharply.',
    whyItMatters:
      'The Gulf war affects Pakistan directly through oil prices and shipping — interviewers may ask how regional wars hit Pakistan’s economy.',
    source: 'NPR (via NCPR)',
    sourceUrl: 'https://www.northcountrypublicradio.org/news/npr/g-s1-142496/u-s-military-destroys-5-iranian-oil-tankers-and-the-smithsonian-head-resigns',
  },
  {
    id: 'ca-173',
    date: '19 November 2026',
    category: 'Economy',
    headline: 'Petrol and diesel cut by Rs3 a litre from 19 November',
    summary:
      'The government cut petrol and high-speed diesel prices by Rs3 a litre each, OGRA announced on 18 November. Petrol now costs Rs322 a litre, down from Rs325, and diesel costs Rs355, down from Rs358. It is the twelfth straight daily cut in petrol prices under OGRA’s daily pricing mechanism.',
    whyItMatters:
      'A twelfth straight daily cut is worth remembering — know the new prices, Rs322 and Rs355, and how the daily pricing mechanism passes world oil prices to the pump.',
    source: 'The Pakistan Observer',
    sourceUrl: 'https://pakobserver.com.pk/business/petrol-and-diesel-prices-cut-by-rs-3-per-litre-each-for-november-19/',
  },
  {
    id: 'ca-174',
    date: '19 November 2026',
    category: 'Defense',
    headline: 'Security forces kill 22 militants in raids in South Waziristan, Bannu and Tank',
    summary:
      'Security forces killed 22 militants in intelligence-based raids on hideouts in South Waziristan, Bannu and Tank districts of Khyber Pakhtunkhwa, the military said on 19 November. The raids over the past 48 hours set off gunbattles, and weapons and ammunition were recovered from the militants. The operations are part of the continuing counter-terrorism campaign in the northwest near the Afghan border.',
    whyItMatters:
      'Know the names of the districts and that these were intelligence-based operations — interviewers often ask about the latest counter-terrorism operations in KP.',
    source: 'TBS News',
    sourceUrl: 'https://www.tbsnews.net/world/south-asia/pakistan-military-says-22-militants-killed-northwest-raids-1607641',
  },
  {
    id: 'ca-175',
    date: '19 November 2026',
    category: 'Defense',
    headline: 'Pakistan extends airspace ban on Indian aircraft until 24 December',
    summary:
      'Pakistan extended its ban on Indian-registered aircraft until 04:59 on 24 December, the Pakistan Airports Authority said in a new notice to airmen on 19 November. The ban covers all Indian-registered commercial, private and military aircraft, including planes owned, operated or leased by Indian airlines, across the Karachi and Lahore flight information regions. The restriction was first imposed on 23 April 2025 and has been renewed roughly every month since.',
    whyItMatters:
      'The airspace ban is a live Pak-India issue — know when it started, what it covers, and that India has a matching ban on Pakistani aircraft.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1449638-airspace-ban-on-indian-aircraft-extended-by-another-month-paa',
  },
  {
    id: 'ca-176',
    date: '19 November 2026',
    category: 'International',
    headline: 'Pakistan and Qatar sign security cooperation MoU and anti-drug action plan',
    summary:
      'Pakistan and Qatar signed a memorandum of understanding on security cooperation between Qatar’s Internal Security Force (Lekhwiya) and Pakistan’s Federal Constabulary, along with an action plan against drug trafficking, on 19 November. Prime Minister Shehbaz Sharif witnessed the signing in Islamabad as Qatar’s interior minister, Sheikh Khalifa bin Hamad bin Khalifa Al Thani, also met Interior Minister Mohsin Naqvi and Field Marshal Asim Munir. The two sides agreed to expand police officer exchanges, improve cybercrime coordination, and have Qatar build a firing range at Pakistan’s National Police Academy and provide scanners to the Anti-Narcotics Force.',
    whyItMatters:
      'A good example of Pakistan’s growing security ties with Gulf states — note it is a police and internal-security deal, not a defence treaty like the Badr MoU.',
    source: 'KhabarWire',
    sourceUrl: 'https://khabarwire.com/blog/pakistan-qatar-security-agreement-anti-drug-plan-2026-11-19/',
  },
  {
    id: 'ca-177',
    date: '19 November 2026',
    category: 'Economy',
    headline: 'Turkish energy minister arrives in Karachi ahead of Oruç Reis offshore survey',
    summary:
      'Türkiye’s Energy Minister Alparslan Bayraktar arrived in Karachi on 19 November with a delegation, ahead of the Turkish seismic research vessel Oruç Reis, which is expected to dock on 20 November to begin surveying Pakistan’s offshore waters for oil and gas. The survey is part of Pakistan’s push to revive offshore exploration after nearly two decades, following the award of 23 offshore blocks. The vessel will first collect seismic data to map rock formations beneath the seabed before any decision on drilling.',
    whyItMatters:
      'Offshore energy and Pak-Türkiye cooperation are strong interview topics — know the vessel’s name, Oruç Reis, and that seismic surveys map the seabed but do not prove oil or gas reserves.',
    source: 'KhabarWire',
    sourceUrl: 'https://khabarwire.com/blog/oruc-reis-karachi-docking-2026-11-20/',
  },
  {
    id: 'ca-178',
    date: '17 November 2026',
    category: 'Sports',
    headline: 'Pakistan beat India to reach Blind Cricket Asia Cup final',
    summary:
      'Pakistan beat defending champions India by one wicket off the very last ball in Dhaka on 17 November to reach the final of the Blind Cricket Asia Cup. With seven runs needed off the last two balls and only one wicket left, all-rounder Niamatullah hit a six and then a four to seal the win. Captain Nisar Ali scored 64 off 51 balls and was named man of the match, and Pakistan were to play the final on 20 November.',
    whyItMatters:
      'A famous sporting win over India — know the scoreline, Niamatullah’s last-ball finish, and that it was the Blind Cricket Asia Cup.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1449303-pakistan-down-champs-india-to-enter-blind-cricket-asia-cup-final',
  },
  {
    id: 'ca-179',
    date: '20 November 2026',
    category: 'Sports',
    headline: 'Pakistan win Blind Cricket Asia Cup after rain washes out final against India',
    summary:
      'Pakistan were declared champions of the Blind Cricket Asia Cup in Dhaka on 20 November after rain washed out the final against India without a ball being bowled. The match referee awarded Pakistan the title on the basis of their unbeaten league run and better net run rate, having topped the table with three wins from three matches. India disputed the decision and boycotted the trophy ceremony, arguing that both teams should have been declared joint winners.',
    whyItMatters:
      'A big Pakistan sporting title over India — and a live example of a disputed decision, useful for group discussion on sportsmanship and fair rules.',
    source: 'K21 News',
    sourceUrl: 'https://k21news.pk/pakistan-blind-cricket-asia-cup-t20-champions-dhaka/',
  },
  {
    id: 'ca-180',
    date: '19 November 2026',
    category: 'National',
    headline: 'Federal Constitutional Court voids infrastructure cess in Sindh and KP',
    summary:
      'The Federal Constitutional Court has declared the infrastructure cess imposed by Sindh and Khyber Pakhtunkhwa unconstitutional, ruling that the provinces had no power to levy it. A two-member bench headed by Chief Justice Amin-ud-Din Khan set aside earlier Sindh High Court and Peshawar High Court judgements that had upheld the cess, deciding 568 appeals together. The court held that a levy on goods moving in and out of the country works like a customs duty, which only Parliament can impose.',
    whyItMatters:
      'A landmark ruling on fiscal federalism — know which level of government can tax trade, and why the court called the cess a customs duty in disguise.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1449803-fcc-voids-infrastructure-cess-in-sindh-kp',
  },
  {
    id: 'ca-181',
    date: '20 November 2026',
    category: 'International',
    headline: 'Attacks from Afghan soil caused over 3,500 casualties, Foreign Office says',
    summary:
      'Pakistan said on 20 November that attacks originating from Afghan territory had caused more than 3,500 casualties in the country, including over 1,400 people killed in 2026 alone. Foreign Office spokesperson Tahir Andrabi gave the figures at the weekly press briefing in Islamabad, rejecting Taliban claims that Pakistani counter-terrorism operations had caused civilian casualties. He also said Pakistan would keep working with regional partners, including Qatar, to push for a peaceful end to the tensions involving the United States, Israel and Iran.',
    whyItMatters:
      'Key figures for any question on Pakistan-Afghanistan relations — know the casualty numbers and Pakistan’s demand that Kabul act against cross-border militancy.',
    source: 'The South Asia Times',
    sourceUrl: 'https://www.thesouthasiatimes.com/story/Pakistan-FO-anov7',
  },
  {
    id: 'ca-182',
    date: '20 November 2026',
    category: 'Economy',
    headline: 'Dar puts Pakistan’s natural resource wealth at $8-10 trillion',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar has estimated Pakistan’s mineral deposits, hydrocarbons, gemstones and other natural resources at between $8 trillion and $10 trillion, calling it the most conservative estimate. He was speaking in Karachi at a ceremony welcoming the Turkish seismic research vessel Oruç Reis, which has arrived to survey Pakistan’s offshore waters for oil and gas. The Foreign Office also rejected Indian remarks at the UN about Pakistan’s mineral wealth, calling them undiplomatic and irresponsible.',
    whyItMatters:
      'Minerals and offshore energy are now a headline economic story — know the $8-10 trillion estimate, that it is a ministerial estimate not an audited valuation, and the Oruç Reis link.',
    source: 'The Diplomatic Insight',
    sourceUrl: 'https://thediplomaticinsight.com/pakistans-natural-resources-valued-at-8-10tr/',
  },
  {
    id: 'ca-183',
    date: '20 November 2026',
    category: 'Sports',
    headline: 'Pakistan thrash Canada 5-1 in Sultan Azlan Shah Cup opener',
    summary:
      'Pakistan opened their Sultan Azlan Shah Cup campaign with a 5-1 win over Canada in Ipoh, Malaysia, on 20 November. Drag-flick specialist Sufyan Khan scored a hat-trick from three penalty corners, while Muhammad Ammad and Hannan Shahid added a goal each. Canada’s only goal came from Karan Robinson in the 45th minute.',
    whyItMatters:
      'A strong start in a major hockey tournament — know Sufyan Khan’s hat-trick and that hockey, Pakistan’s national sport, is back in the news.',
    source: 'A-Sports',
    sourceUrl: 'https://a-sports.tv/pakistan-crush-canada-5-1-sultan-azlan-shah-cup-opener',
  },
  {
    id: 'ca-184',
    date: '21 November 2026',
    category: 'Defense',
    headline: 'Pakistan and Indonesia conclude Elang Strike-III counter-terrorism exercise',
    summary:
      'The Pakistan Army and the Indonesian Army concluded the third edition of their joint counter-terrorism exercise, Elang Strike-III, at the National Counter Terrorism Centre in Pabbi on 21 November. The exercise ran from 9 to 21 November and focused on sharing operational experience, counter-terrorism drills and improving joint procedures. ISPR announced the conclusion, calling it another step in strengthening military cooperation between the two countries.',
    whyItMatters:
      'Know the exercise name, the partner country and the venue — joint exercises with friendly countries are a regular interview topic.',
    source: 'The Diplomatic Insight',
    sourceUrl: 'https://thediplomaticinsight.com/pakistan-indonesia-third-edition-counterterrorism-exercise-elang-strike-iii/',
  },
  {
    id: 'ca-185',
    date: '20 November 2026',
    category: 'Defense',
    headline: 'Kohat Police Lines attack mastermind killed in CTD operation',
    summary:
      'The Counter Terrorism Department and Kohat district police killed three terrorists of the banned Ittehadul Mujahideen Pakistan in a joint intelligence-based operation near Mankara Hill in Kohat on 20 November. One of those killed, Abdul Hai, was identified by the CTD as the mastermind of the September suicide attack on Kohat Police Lines, in which at least 21 people, including 15 policemen, were killed. Three submachine guns and nine magazines were recovered, and a search is under way for accomplices who escaped.',
    whyItMatters:
      'The Kohat Police Lines attack was one of the worst attacks of the year — know who planned it and how the case was closed.',
    source: 'Khyber Chronicles',
    sourceUrl: 'https://khyberchronicles.pk/kohat-police-lines-attack-mastermind-among-three-khawarij-killed-in-fierce-ctd-operation/',
  },
  {
    id: 'ca-186',
    date: '20 November 2026',
    category: 'Sports',
    headline: 'Pakistan beat Sri Lanka to win first Test series in two years',
    summary:
      'Pakistan beat Sri Lanka by eight wickets in the second Test at Rawalpindi on 20 November to win the two-match series 1-0, their first Test series win in two years. Chasing only 90 runs on the fourth morning, Pakistan reached the target in 13 overs, with Aamer Jamal unbeaten on 34. The first Test of the series had ended in a draw, and both matches were played in Rawalpindi after the second was moved from Lahore because of smog.',
    whyItMatters:
      'A landmark result after a long winless run — know the margin, the venue and that it was Pakistan’s first Test series win since beating England in 2024.',
    source: 'ICC',
    sourceUrl: 'https://www.icc-cricket.com/tournaments/world-test-championship/news/pakistan-secure-wtc27-series-win-over-sri-lanka',
  },
  {
    id: 'ca-187',
    date: '21 November 2026',
    category: 'Sports',
    headline: 'Pakistan thump USA 5-1 for second straight Azlan Shah Cup win',
    summary:
      'Pakistan beat the United States 5-1 in the Sultan Azlan Shah Cup in Ipoh, Malaysia, on 21 November, their second win by the same score after beating Canada in the opener. Rana Waheed Ashraf opened the scoring in the 18th minute, and Sufyan Khan, Muhammad Ammad, Abu Bakar Mahmood and captain Hannan Shahid added a goal each. Pakistan next face Australia on 23 November.',
    whyItMatters:
      'Hockey is Pakistan’s national sport — a strong start in a major tournament is exactly the kind of sporting news interviewers ask about.',
    source: 'Geo Super',
    sourceUrl: 'https://www.geosuper.tv/latest/61446-sultan-azlan-shah-cup-pakistan-thump-usa-to-clinch-second-consecutive-victory',
  },
  {
    id: 'ca-188',
    date: '21 November 2026',
    category: 'Economy',
    headline: 'Petrol cut to Rs322, diesel up to Rs357 from 21 November',
    summary:
      'The Oil and Gas Regulatory Authority cut petrol by Re1 to Rs322 per litre and raised high-speed diesel by Rs2 to Rs357 per litre, effective from 21 to 23 November. The revision was announced on 20 November under the daily pricing mechanism, under which fuel prices are reviewed every morning. Petrol has now fallen from Rs323, while diesel has risen from Rs355.',
    whyItMatters:
      'Everyday-economy awareness — interviewers check whether you follow prices that affect ordinary citizens.',
    source: 'K21 News',
    sourceUrl: 'https://k21news.pk/petrol-diesel-prices-pakistan-november-21-23/',
  },
  {
    id: 'ca-189',
    date: '20 November 2026',
    category: 'National',
    headline: 'Pakistan climbs 17 places to 119th in UN E-Government Index',
    summary:
      'Pakistan has climbed 17 places to rank 119th among 194 countries in the United Nations E-Government Development Index 2026, its best-ever position in the survey. The country’s score rose by about 23 percent, from 0.5096 in 2024 to 0.6264 in 2026, and it has gained 31 places over the past four years. The improvement was credited to the Digital Nation Pakistan Act 2025 and the government’s digital services push.',
    whyItMatters:
      'A rare positive national ranking — know the rank, the 17-place jump and the Digital Nation Pakistan Act behind it.',
    source: 'TechJuice',
    sourceUrl: 'https://www.techjuice.pk/pakistan-gains-31-places-in-un-digital-government-rankings/',
  },
  {
    id: 'ca-190',
    date: '22 November 2026',
    category: 'Defense',
    headline: 'Security forces kill 15 terrorists in two Mastung operations',
    summary:
      'Security forces killed 15 terrorists in two separate operations in Balochistan’s Mastung district under Operation Radd-ul-Fitna 3, targeting Fitna al-Hindustan. Five terrorists were killed in the first operation and 10 in the second, and several militant hideouts were destroyed with a large cache of weapons recovered. The areas of Killi Pasand Khan, Musa Khan, Khorasani and Kaftari were cleared of militants.',
    whyItMatters:
      'Know the name Operation Radd-ul-Fitna 3 and the term Fitna al-Hindustan — interviewers ask about the ongoing counter-terrorism campaign in Balochistan.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1450196-forces-kill-15-terrorists-in-mastung',
  },
  {
    id: 'ca-191',
    date: '22 November 2026',
    category: 'Defense',
    headline: 'Three terrorists killed in joint CTD-Army operation in Peshawar',
    summary:
      'Three terrorists belonging to Fitna al-Khawarij were killed in a joint operation by the Counter Terrorism Department and Pakistan Army troops in the Mattani area of Peshawar. The operation followed intelligence reports that the men were planning attacks on government installations. Weapons, hand grenades and identity cards were recovered from the scene.',
    whyItMatters:
      'A recent example of intelligence-based operations in Khyber Pakhtunkhwa — useful for questions on internal security and the CTD’s role.',
    source: 'Xinhua',
    sourceUrl: 'http://chinaview.cn/20261122/8d62d950b4824f57b4d19298d3e5399f/c.html',
  },
  {
    id: 'ca-192',
    date: '20 November 2026',
    category: 'International',
    headline: 'Pakistan rejects India’s “baseless” remarks at the UN',
    summary:
      'Pakistan categorically rejected remarks made by India at a United Nations meeting, calling them undiplomatic, irresponsible and baseless interference in its internal affairs. The Foreign Office said Pakistan’s representative had rebutted the remarks during the same meeting. Pakistan also restated that the Court of Arbitration had ruled on 31 August that the Indus Waters Treaty remains binding and in force.',
    whyItMatters:
      'The Indus Waters Treaty and the Court of Arbitration ruling of 31 August are favourite interview topics — know Pakistan’s position cold.',
    source: 'Ministry of Foreign Affairs',
    sourceUrl: 'https://mofa.gov.pk/press-releases/pakistan-categorically-rejects-indias-undiplomatic-and-baseless-remarks-at-the-un',
  },
  {
    id: 'ca-193',
    date: '22 November 2026',
    category: 'International',
    headline: 'Dar says Islamabad was the shared choice for US-Iran talks',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar said Islamabad was the venue both the United States and Iran could accept for their talks, with Iran choosing between Muscat and Islamabad and the US between Doha and Islamabad. He was speaking in a Euronews interview aired on 21 November, in which he also expressed hope that Washington and Tehran would reach an agreement. Pakistan had earlier hosted direct US-Iran talks in Islamabad in April.',
    whyItMatters:
      'Shows Pakistan’s role as a mediator between the US and Iran — a strong example of Pakistan’s diplomacy in group discussion.',
    source: 'The Business Standard',
    sourceUrl: 'https://www.tbsnews.net/world/south-asia/pakistans-dar-optimistic-about-eventual-us-iran-agreement-warns-costs-prolonged',
  },
  {
    id: 'ca-194',
    date: '22 November 2026',
    category: 'Economy',
    headline: 'PSO signs Oman fuel deal with $200 million credit facility',
    summary:
      'Pakistan State Oil signed a sale and purchase agreement with Oman’s OQ Trading in Muscat for the supply of petroleum products, with the Omani firm extending a $200 million credit facility to finance PSO’s fuel purchases. The deal was witnessed by Petroleum Minister Ali Pervaiz Malik and Oman’s Energy Minister Salim Al Aufi. OQ Trading has already supplied more than one million tonnes of gasoline to PSO during 2026.',
    whyItMatters:
      'Energy security and import diversification matter in interviews — know why Pakistan is turning to Oman for fuel supplies.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1450365-200m-oman-credit-facility-for-fuel-imports-secured',
  },
  {
    id: 'ca-195',
    date: '21 November 2026',
    category: 'Economy',
    headline: 'ECC approves export of 416,000 tonnes of sugar',
    summary:
      'The Economic Coordination Committee approved the export of another 416,000 tonnes of sugar, the third export approval in four months, taking the total authorised for this season to 724,000 tonnes. The Cabinet Committee on Export of Sugar had recommended 400,000 tonnes, with an extra 16,000 tonnes for Sindh. The decision came despite an IMF condition to deregulate the sugar sector.',
    whyItMatters:
      'Sugar exports, the IMF programme and deregulation are linked — interviewers may ask how economic decisions interact with IMF conditions.',
    source: 'The AZB',
    sourceUrl: 'https://theazb.com/ecc-approves-export-of-416000-tonnes-of-sugar-despite-imf-deregulation-condition/',
  },

  {
    id: 'ca-196',
    date: '24 November 2026',
    category: 'National',
    headline: 'Pakistan’s first astronaut to fly to space on 25 November',
    summary:
      'China announced the crew of the Shenzhou-24 mission: Pakistan Air Force Wing Commander Muhammad Zeeshan Ali will fly as a payload specialist with two Chinese astronauts to the Tiangong space station, launching on 25 November from the Jiuquan Satellite Launch Center. He will become the first Pakistani in space and the first foreign astronaut to visit Tiangong, spending about a week in orbit running joint Pakistan-China science experiments before returning to Earth with the Shenzhou-23 crew.',
    whyItMatters:
      'A landmark national first — know his name and rank, the mission name Shenzhou-24, and that he flies as a payload specialist.',
    source: 'China Daily Asia',
    sourceUrl: 'https://www.chinadailyasia.com/hk/article/643147',
  },
  {
    id: 'ca-197',
    date: '23 November 2026',
    category: 'Defense',
    headline: 'Field Marshal Munir visits Malaysia to strengthen defence ties',
    summary:
      'Field Marshal Asim Munir, Chief of Defence Forces and Chief of Army Staff, met Malaysian Prime Minister Anwar Ibrahim in Putrajaya during an official visit to Malaysia. The talks covered defence and security cooperation, regional security and institutional links between the two armed forces. He also met the Malaysian defence minister and service chiefs, and was due to be inducted into the National Defence Studies Centre Hall of Fame.',
    whyItMatters:
      'Defence diplomacy with a key Muslim-majority partner — a good example of Pakistan’s defence ties beyond the usual partners.',
    source: 'Pakistan TV',
    sourceUrl: 'https://pakistantv.com/article/field-marshal-asim-munir-malaysian-pm-vow-to-strengthen-defence-cooperation',
  },
  {
    id: 'ca-198',
    date: '23 November 2026',
    category: 'International',
    headline: 'Pakistan, Saudi Arabia, Türkiye to review Makkah defence pact in Islamabad',
    summary:
      'Pakistan, Saudi Arabia and Türkiye will hold talks in Islamabad on 26–27 November to review progress on the Makkah Joint Defence Agreement, signed on 7 August 2026, under which an armed attack on one member is treated as an attack on all three. The meeting will review implementation and strengthen coordination between the three countries’ institutions. The Foreign Office stressed the pact is defensive in nature and is not aimed at any country.',
    whyItMatters:
      'Know the pact’s three members, the 7 August 2026 signing date and the collective-defence principle — one of the most likely foreign-policy questions.',
    source: 'Emra News',
    sourceUrl: 'https://en.emranews.com/173332/',
  },
  {
    id: 'ca-199',
    date: '19 November 2026',
    category: 'Defense',
    headline: 'Pakistan Army test-fires Fatah-3 supersonic cruise missile',
    summary:
      'The Pakistan Army successfully test-fired the Fatah-3 supersonic cruise missile. According to the ISPR, the missile has advanced navigation and propulsion systems and can strike distant targets with high accuracy at supersonic speed, adding to the strike range and flexibility of the Army Rocket Force Command. The President, Prime Minister, Chief of Defence Forces and services chiefs congratulated the team on the milestone.',
    whyItMatters:
      'Missile-program GK — know the Fatah-3, what supersonic speed means, and the role of the Army Rocket Force Command.',
    source: 'CGN Today',
    sourceUrl: 'https://cgntoday.com/news.php?slug=pakistan-army-successfully-test-fires-fatah-3-supersonic-cruise-missile&lang=en',
  },
  {
    id: 'ca-200',
    date: '20 November 2026',
    category: 'Defense',
    headline: 'Field Marshal reviews counter-terrorism operations in Miranshah; 65 militants killed in KP',
    summary:
      'Field Marshal Asim Munir visited Miranshah in North Waziristan, where he was briefed on intelligence-based counter-terrorism operations and paid tribute at the martyrs’ memorial. The visit followed a week of operations across Khyber Pakhtunkhwa in which security forces killed 65 militants — 43 in Mir Ali and Orakzai on 13 November and 22 more in South Waziristan, Bannu and Tank on 16–17 November — under the Azm-e-Istehkam campaign.',
    whyItMatters:
      'Know the Azm-e-Istehkam campaign and the scale of recent operations — interviewers ask how Pakistan is tackling terrorism.',
    source: 'CGN Today',
    sourceUrl: 'https://cgntoday.com/news.php?slug=field-marshal-reviews-ct-ops-in-miranshah-as-forces-killed-65-militants-across-kp&lang=en',
  },
  {
    id: 'ca-201',
    date: '23 November 2026',
    category: 'International',
    headline: 'PM Shehbaz to visit Russia on 30 November; up to 16 agreements expected',
    summary:
      'Prime Minister Shehbaz Sharif will make his first official three-day visit to Russia from 30 November, meeting President Vladimir Putin. Pakistan’s ambassador to Russia said 15 to 16 bilateral agreements are expected, covering trade, energy, investment, culture and education, and a first direct freight train from Islamabad to Moscow is planned by the end of the year. Technical talks on banking and payment issues are being held in Moscow on 23–24 November ahead of the visit.',
    whyItMatters:
      'A major foreign-policy development — know why Pakistan-Russia ties matter and what the visit aims to achieve.',
    source: 'Emra News',
    sourceUrl: 'https://en.emranews.com/173284/',
  },
  {
    id: 'ca-202',
    date: '25 November 2026',
    category: 'National',
    headline: 'Pakistan’s first astronaut reaches orbit aboard Shenzhou-24',
    summary:
      'Pakistan Air Force Wing Commander Muhammad Zeeshan Ali became the first Pakistani to travel into space when China’s Shenzhou-24 spacecraft lifted off from Jiuquan on 25 November. He is flying as a payload specialist to China’s Tiangong space station, where he will spend about a week carrying out joint Pakistan-China science experiments before returning to Earth aboard Shenzhou-23. He is also the first foreign astronaut ever to visit Tiangong.',
    whyItMatters:
      'A landmark national first — know his name, the Shenzhou-24 mission, and that he is the first foreign astronaut to visit Tiangong.',
    source: 'collectSPACE',
    sourceUrl:
      'https://www.collectspace.com/news/news-112426a-china-shenzhou-24-taikonauts-launch-tiangong-station-pakistan.html',
  },
  {
    id: 'ca-203',
    date: '24 November 2026',
    category: 'Economy',
    headline: 'IMF board to meet on 11 December over $1.2 billion tranche for Pakistan',
    summary:
      'The IMF Executive Board will meet on 11 December 2026 to consider the fourth review of Pakistan’s Extended Fund Facility and the third review of the Resilience and Sustainability Facility. Approval would release about $1 billion under the EFF and $210 million under the RSF, taking total disbursements under the two programmes to about $5.7 billion. The IMF said Pakistan’s progress has been broadly satisfactory, estimating FY26 growth at 3.6% and foreign exchange reserves at about $21.5 billion by end-September.',
    whyItMatters:
      'The next big economy date to know — the 11 December board meeting decides whether Pakistan gets about $1.2 billion.',
    source: 'TechJuice',
    sourceUrl: 'https://www.techjuice.pk/pakistan-awaits-1-2-billion-imf-funding-in-december/',
  },
  {
    id: 'ca-204',
    date: '25 November 2026',
    category: 'Economy',
    headline: 'Petrol cut to Rs318, diesel to Rs353 from 25 November',
    summary:
      'The Oil and Gas Regulatory Authority cut petrol by Re1 per litre to Rs318 and high-speed diesel by Rs4 per litre to Rs353, effective from 25 November. The revision was made under the federal government’s petroleum pricing mechanism as global crude prices fell to three-month lows. The new rates apply for 25 November under the daily pricing system, with another revision due the following night.',
    whyItMatters:
      'Everyday-economy awareness — interviewers check whether you follow prices that affect ordinary citizens.',
    source: 'Feature Pakistan',
    sourceUrl: 'https://featurepakistan.com/petrol-price-rs318-diesel-rs353-november-2026/',
  },
  {
    id: 'ca-205',
    date: '22 November 2026',
    category: 'Sports',
    headline: 'Pakistan Shaheens beat India A by 48 runs, reach Rising Stars Asia Cup semi-final',
    summary:
      'Pakistan Shaheens defeated India A by 48 runs in a Group B match of the ACC Men’s Asia Cup Rising Stars 2026 in Doha on 22 November. Batting first, Pakistan scored 313, with half-centuries from Hasan Nawaz (79), Maaz Sadaqat (59) and Farhan Yousaf (56), before bowling India A out for 265 despite captain Tilak Varma’s century. The win, Pakistan’s second in the group, sealed their place in the semi-finals.',
    whyItMatters:
      'A Pak-India win to know — the score, the venue (Doha), and that the win took Pakistan into the semi-finals.',
    source: 'The Tribune International',
    sourceUrl:
      'https://thetribuneinternational.com/pakistan-shaheens-beat-india-a-by-48-runs-in-rising-stars-asia-cup/',
  },
  {
    id: 'ca-206',
    date: '23 November 2026',
    category: 'Sports',
    headline: 'Peshawar to host PSL 12 opening ceremony and first match',
    summary:
      'PCB Chairman Mohsin Naqvi announced that Peshawar will host the opening ceremony and first match of the 12th Pakistan Super League, scheduled from 18 March to 2 May 2027 — the first time the tournament will open in the city. KP Governor Faisal Karim Kundi also announced that the venue’s historic name, Arbab Niaz Stadium, is being restored, reversing the decision to rename it after Imran Khan. Naqvi also announced a T20 tri-series involving Pakistan, the Shaheens and the Under-19 team in Peshawar in the third week of January.',
    whyItMatters:
      'Know why Peshawar matters for PSL 12 — the first PSL opener in the city after a 12-year wait, and the stadium’s name change.',
    source: 'Emra News',
    sourceUrl: 'https://en.emranews.com/173377/',
  },
  {
    id: 'ca-207',
    date: '25 November 2026',
    category: 'International',
    headline: 'President Zardari offers defence cooperation to Bangladesh',
    summary:
      'President Asif Ali Zardari met a Bangladeshi parliamentary delegation led by Speaker Hafiz Uddin Ahmad Bir Bikram at the President House in Islamabad and called for a forward-looking partnership based on sovereign equality and mutual respect. He reaffirmed Pakistan’s readiness to extend defence cooperation to Bangladesh, noted potential in agriculture, food security, digital governance and space research, and hoped around 26 memorandums of understanding under consideration would be finalised early. He also highlighted the Pakistan-Bangladesh Knowledge Corridor offering 500 fully funded scholarships and welcomed the start of direct Biman Bangladesh Airlines flights.',
    whyItMatters:
      'Know the thaw in Pakistan-Bangladesh ties — the 26 MoUs, 500 scholarships, and the defence-cooperation offer are likely interview points.',
    source: 'Centreline (DNA)',
    sourceUrl:
      'https://centreline.com.pk/2026/11/25/president-zardari-calls-for-forward-looking-partnership-with-bangladesh-emphasises-parliamentary-trade-and-educational-cooperation/',
  },
  {
    id: 'ca-208',
    date: '25 November 2026',
    category: 'Economy',
    headline: 'ADB approves $250 million loan to strengthen Pakistan’s PPP system',
    summary:
      'The Asian Development Bank approved a $250 million policy-based loan to help Pakistan strengthen its public-private partnership (PPP) system and build a pipeline of bankable, sustainable projects that can attract private capital. The programme supports dedicated PPP units in four federal ministries and agencies, a national framework for disclosing PPP-related fiscal liabilities, and a medium-term project pipeline for 2026–2030. It also carries $1.1 million in technical assistance from ADB’s Technical Assistance Special Fund and $950,000 from the Asia Pacific Project Preparation Facility.',
    whyItMatters:
      'A clear economy fact to quote — the $250 million PPP loan and the 2026–2030 pipeline show how Pakistan is funding infrastructure beyond the budget.',
    source: 'Asian Development Bank (official)',
    sourceUrl:
      'https://www.adb.org/news/adb-approves-250-million-loan-strengthen-pakistans-public-private-partnerships-and-attract',
  },
  {
    id: 'ca-209',
    date: '25 November 2026',
    category: 'International',
    headline: 'Pakistan and Russia set $5 billion trade target for 2030',
    summary:
      'Pakistan and Russia signed the protocol of the 11th Pakistan-Russia Intergovernmental Commission and a Programme of Economic Cooperation for 2026–2030 at the close of the commission’s session in Moscow. The two sides set a target of raising bilateral trade to $5 billion by 2030 through better market access, investment facilitation and stronger business-to-business links. The 12th session of the commission will be held in Pakistan in 2027.',
    whyItMatters:
      'Know the $5 billion-by-2030 target and the 2026–2030 programme — a concrete example of Pakistan widening its economic partnerships.',
    source: 'TechJuice',
    sourceUrl: 'https://www.techjuice.pk/pakistan-and-russia-target-5-billion-trade-by-2030/',
  },
  {
    id: 'ca-210',
    date: '24 November 2026',
    category: 'Economy',
    headline: 'Cabinet approves sugar-sector deregulation, clearing IMF benchmark',
    summary:
      'The federal cabinet approved the National Policy for Deregulation of Sugar Sector through circulation, ending government control over sugarcane prices, sugar production and trade, and removing export subsidies and restrictions on moving sugar between provinces. Growers will be free to sell their crop to any buyer, with cane prices set by market forces. The approval clears a long-delayed IMF structural benchmark that Pakistan had been in breach of since June 2026 and was needed to schedule the IMF Executive Board meeting expected on 11 December.',
    whyItMatters:
      'Links the IMF programme to a real reform — know that sugar deregulation was the benchmark blocking the 11 December board meeting.',
    source: 'Feature Pakistan',
    sourceUrl: 'https://featurepakistan.com/cabinet-approves-sugar-sector-deregulation-november-2026/',
  },
  {
    id: 'ca-211',
    date: '25 November 2026',
    category: 'National',
    headline: 'PM orders NCCIA restructuring; Pakistan Cyber Police proposed',
    summary:
      'Prime Minister Shehbaz Sharif chaired a meeting on restructuring the National Cyber Crime Investigation Agency (NCCIA) and directed that its modernisation be expedited, with information technology and artificial intelligence experts appointed at the agency and its subordinate offices through merit-based recruitment. A committee of four federal ministers — Mohsin Naqvi, Azam Nazeer Tarar, Muhammad Aurangzeb and Shaza Fatima Khawaja — will review the reform proposals and submit recommendations by the end of the week. The meeting was briefed on a proposal to transform the NCCIA into a national-level Pakistan Cyber Police.',
    whyItMatters:
      'Cyber security is a modern national-security topic — know what the NCCIA is and that a Pakistan Cyber Police has been proposed.',
    source: 'TechJuice',
    sourceUrl:
      'https://www.techjuice.pk/pakistan-to-establish-cyber-police-as-govt-approves-nccia-restructuring/',
  },
  {
    id: 'ca-212',
    date: '25 November 2026',
    category: 'Economy',
    headline: 'PM directs fast-track privatisation of loss-making state enterprises',
    summary:
      'Prime Minister Shehbaz Sharif directed authorities to accelerate the privatisation of loss-making state-owned enterprises and government-owned properties, saying privatising inactive and financially struggling entities is crucial for improving the economy and reducing the burden on the national exchequer. The meeting reviewed progress on privatising electricity distribution companies including IESCO, LESCO and GEPCO, as well as Zarai Taraqiati Bank Limited and State Life Insurance Corporation. The Public-Private Partnership Authority is working on 15 projects worth Rs1,352 billion, including the M-6, M-13 and M-10 motorways.',
    whyItMatters:
      'Privatisation is a recurring economy question — name the entities in line (DISCOs, ZTBL, State Life) and the reason: cutting losses on the exchequer.',
    source: 'Capital News Point',
    sourceUrl:
      'https://english.capitalnewspoint.com/2026/11/25/shehbaz-sharif-orders-fast-track-privatization-of-loss-making-state-owned-entities/',
  },
  {
    id: 'ca-213',
    date: '26 November 2026',
    category: 'Defense',
    headline: 'Security forces kill 12 terrorists in Balochistan operations: ISPR',
    summary:
      'Security forces killed 12 India-backed terrorists of Fitna al-Hindustan in intelligence-based operations in Balochistan\u2019s Nushki, Sevi, Panjgur and Kech districts between 20 and 23 November, ISPR said. Eight were killed when a hideout was targeted in Nushki on 20 November, two in Sevi on 21 November, and two more in Panjgur and Kech on 22 and 23 November, with weapons and ammunition recovered. ISPR vowed the counter-terrorism campaign would continue at full pace.',
    whyItMatters:
      'Fresh counter-terrorism facts for interview \u2014 know the districts, the dates and the state term Fitna al-Hindustan.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1450907-security-forces-kill-12-india-sponsored-terrorists-in-balochistan-ibos-ispr',
  },
  {
    id: 'ca-214',
    date: '25 November 2026',
    category: 'Economy',
    headline: 'Pakistan, China agree to fast-track LPG and petrol projects',
    summary:
      'Pakistan and China agreed to fast-track government-to-government projects for an LPG plant with storage and terminal facilities and for motor gasoline imports, after Petroleum Minister Ali Pervaiz Malik met Chinese Ambassador Jiang Zaidong in Islamabad on 25 November. The two sides also explored investment in oil and gas exploration, offshore development and minerals, with Pakistan State Oil as a key commercial partner. A Joint Commercial Team will evaluate proposals and prepare a roadmap.',
    whyItMatters:
      'Energy security is a favourite GD topic \u2014 know the two priority projects (LPG plant, MoGas imports) and PSO\u2019s role.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1450750-pakistan-china-agree-to-fast-track-energy-investment-projects',
  },
  {
    id: 'ca-215',
    date: '26 November 2026',
    category: 'International',
    headline: 'Dar, Araghchi discuss ECO; Iran invites Pakistan to Tehran summit',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar spoke by telephone with Iranian Foreign Minister Seyyed Abbas Araghchi on 26 November. They discussed cooperation at multilateral forums including the Economic Cooperation Organization (ECO), and Araghchi reiterated Iran\u2019s invitation to Pakistan for the 18th ECO Summit in Tehran on 3\u20134 December 2026. They also exchanged views on the regional situation and peace efforts.',
    whyItMatters:
      'Know what ECO is, that Pakistan chairs it for 2026\u201327, and that the next summit is in Tehran on 3\u20134 December.',
    source: 'Press Information Department',
    sourceUrl: 'https://pid.gov.pk/site/press_detail/35002',
  },
  {
    id: 'ca-216',
    date: '26 November 2026',
    category: 'International',
    headline: 'Pakistan envoy raises militant groups in Afghanistan with Dutch officials',
    summary:
      'Pakistan\u2019s special representative for Afghanistan, Mohammad Sadiq Khan, met Dutch Ambassador Robert Jan Siegert and Eline Botger of the Dutch Foreign Ministry in Islamabad on 26 November. They discussed regional developments and Afghanistan\u2019s security situation, including the presence of terrorist groups in Afghanistan as reported by international organisations including the United Nations. Pakistan has repeatedly raised concern that militant groups operate from Afghan territory, which the Taliban authorities deny.',
    whyItMatters:
      'Shows Pakistan taking its Afghanistan security concern to European partners \u2014 useful for \u201cPakistan\u2019s Afghan policy\u201d questions.',
    source: 'The Kabul Tribune',
    sourceUrl: 'https://thekabultribune.com/en/0012048',
  },
  {
    id: 'ca-217',
    date: '27 November 2026',
    category: 'Economy',
    headline: 'Pakistan to receive second Qatari LNG cargo on 27 November',
    summary:
      'Pakistan was scheduled to receive its second liquefied natural gas cargo from Qatar on 27 November, with the vessel Al Mashabiyyah expected at the Engro Elengy Terminal, following the Al-Daayen cargo on 15 November. The government is negotiating four more cargoes in December and six in January, and Pakistan LNG Limited will invite bids on 30 November for two spot cargoes. Winter gas demand on the SNGPL network is expected to rise from about 500 to 1,500 mmcfd.',
    whyItMatters:
      'Energy imports and winter gas shortage are recurring economy questions \u2014 know the supplier (Qatar) and why demand triples in winter.',
    source: 'TechJuice',
    sourceUrl:
      'https://www.techjuice.pk/pakistan-to-receive-second-qatari-lng-cargo-on-november-27/',
  },
  {
    id: 'ca-218',
    date: '26 November 2026',
    category: 'International',
    headline: 'UAE seeks to expand investment in Pakistan energy, trade, infrastructure',
    summary:
      'The United Arab Emirates reaffirmed its interest in expanding investment and economic cooperation with Pakistan in energy, trade and infrastructure, Ambassador Salem Muhammad Al Zaabi said at the UAE National Day reception in Islamabad. He noted close ties since 1971 and the large Pakistani community in the Emirates. IT Minister Shaza Fatima Khawaja, the chief guest, reaffirmed Pakistan\u2019s commitment to stronger economic and strategic cooperation.',
    whyItMatters:
      'Gulf relations are core interview material \u2014 know the three sectors named (energy, trade, infrastructure) and the diaspora link.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1451068-uae-seeks-to-expand-investments-in-energy-trade-infrastructure',
  },
  {
    id: 'ca-219',
    date: '27 November 2026',
    category: 'Defense',
    headline: 'Makkah defence pact talks open in Islamabad; T\u00fcrkiye completes ratification',
    summary:
      'Pakistan hosted Saudi and Turkish delegations in Islamabad on Friday for talks under the Makkah Joint Defence Agreement, which treats an attack on any member as an attack on all three. The meeting focused on Middle East developments, including Houthi attacks on Saudi Arabia, and on expanding military cooperation, intelligence sharing and defence industry ties. Turkish President Erdogan formally approved the agreement the same day, completing T\u00fcrkiye\u2019s ratification; Defence Minister Khawaja Asif, Foreign Minister Ishaq Dar and army chief Field Marshal Asim Munir attended for Pakistan.',
    whyItMatters:
      'A likely interview topic \u2014 know the pact\u2019s three members, its collective-defence principle and that Pakistan calls it purely defensive.',
    source: 'Associated Press',
    sourceUrl:
      'https://dailyfoxnews.com/news/44866/pakistan-to-host-talks-with-saudi-arabia-and-turkey-under-defense-pact',
  },
  {
    id: 'ca-220',
    date: '27 November 2026',
    category: 'Economy',
    headline: 'ADB approves $468 million loans for water and agriculture projects',
    summary:
      'The Asian Development Bank approved two concessional loans totalling $468 million to improve water and agriculture management in Khyber Pakhtunkhwa and Punjab, benefiting about 728,000 people. A $208 million loan will support resilient irrigation and higher farm incomes in Nowshera, Swabi and Upper Chitral, while $260 million will fund floodwater harvesting and flash-flood protection in Punjab\u2019s hill torrent areas. The bank said the projects will strengthen food security and climate resilience.',
    whyItMatters:
      'Useful for economy lecturettes \u2014 know the ADB\u2019s role and how foreign loans target climate resilience and food security.',
    source: 'The Nation',
    sourceUrl:
      'https://www.nation.com.pk/28-Nov-2026/adb-approves-dollar-468m-loans-water-agri-projects-kp-punjab',
  },
  {
    id: 'ca-221',
    date: '27 November 2026',
    category: 'Economy',
    headline: 'ECC raises wheat import ceiling to 2.5 million tonnes to curb flour prices',
    summary:
      'The Economic Coordination Committee approved in principle raising Pakistan\u2019s wheat import ceiling from one million to 2.5 million tonnes for Food Year 2026-27, after weekly flour price increases of 5-6 per cent amid supply constraints. Provinces have reassessed their import needs at about 1.7 million tonnes, led by Punjab at 950,000 tonnes. The Finance Ministry said the higher ceiling gives flexibility to stabilise prices until the next harvest, with provinces bearing the full import cost.',
    whyItMatters:
      'Food inflation and wheat supply are classic group-discussion topics \u2014 know the ECC, the 2.5 million tonne figure and why imports are needed.',
    source: 'Dawn',
    sourceUrl: 'https://www.dawn.com/news/2047509',
  },
  {
    id: 'ca-222',
    date: '28 November 2026',
    category: 'National',
    headline: 'NAB assessment flags six corruption risks in Rs706 billion BISP',
    summary:
      'A National Risk Assessment prepared with the National Accountability Bureau as technical lead has ranked the Benazir Income Support Programme seventh among the top ten federal entities for corruption vulnerability. The assessment, covering a programme worth Rs706 billion, identifies six risk areas including weak beneficiary verification, illegal deductions by payment agents and unreconciled disbursements. It recommends NADRA checks before each payment cycle and full reconciliation of every disbursement.',
    whyItMatters:
      'Good material for governance and accountability discussions \u2014 know what BISP is and how the state is trying to plug leakages in welfare spending.',
    source: 'The Nation',
    sourceUrl:
      'https://www.nation.com.pk/28-Nov-2026/nab-assessment-flags-six-corruption-vulnerabilities-rs706-billion-bisp',
  },
  {
    id: 'ca-223',
    date: '27 November 2026',
    category: 'Sports',
    headline: 'Pakistan Shaheens beat Bangladesh A to reach Asia Cup Rising Stars final',
    summary:
      'Defending champions Pakistan Shaheens beat Bangladesh A by five wickets in the second semi-final of the Asia Cup Rising Stars in Doha, chasing 233 with 28 balls to spare. Hasan Nawaz scored 62 and took two wickets, Shahzaib Khan made 50, and Sufyan Moqim claimed three for 29 to restrict Bangladesh A to 232 for eight despite Shahadat Hossain\u2019s unbeaten 103. Pakistan will defend their title against Sri Lanka A in the final on Sunday.',
    whyItMatters:
      'A fresh sports result for interviews \u2014 know the Shaheens are Pakistan\u2019s \u2018A\u2019 team and who they face in the final.',
    source: 'ESPNcricinfo',
    sourceUrl:
      'https://www.cricinfo.com/series/asia-cup-rising-stars-50-overs-2026-27-1562333/bangladesh-a-vs-pakistan-a-2nd-semi-final-1562355/match-report',
  },
  {
    id: 'ca-224',
    date: '26 November 2026',
    category: 'Sports',
    headline: 'Ireland to make historic first cricket tour of Pakistan in January 2027',
    summary:
      'Ireland\u2019s men\u2019s cricket team will tour Pakistan for the first time in January 2027, playing six 50-over matches at Gaddafi Stadium, Lahore. The tour includes three one-day matches against Pakistan Shaheens from 13 to 17 January and a three-match ODI series against Pakistan from 20 to 24 January. The matches will help Ireland prepare for the ICC World Cup Qualifier and Pakistan for the 2027 World Cup.',
    whyItMatters:
      'Shows international cricket returning to Pakistan \u2014 a useful point on sports diplomacy and Pakistan\u2019s image abroad.',
    source: 'ICC',
    sourceUrl: 'https://www.icc-cricket.com/news/pakistan-announce-dates-for-historic-ireland-tour',
  },
  {
    id: 'ca-225',
    date: '28 November 2026',
    category: 'National',
    headline: 'PM and CDF hold live call with first Pakistani astronaut aboard Tiangong',
    summary:
      'Prime Minister Shehbaz Sharif and Chief of Defence Forces Field Marshal Syed Asim Munir spoke live on Saturday with Wing Commander Muhammad Zeeshan Ali aboard China’s Tiangong space station, speaking from SUPARCO headquarters in Islamabad. They congratulated Ali, the first Pakistani in space and the first foreign astronaut to visit Tiangong, who said he was representing Pakistan 400 kilometres above Earth and carrying out his research duties with Chinese colleagues Tang Hongbo and Wu Yi on Shenzhou-24.',
    whyItMatters:
      'A landmark national first — know Ali’s name, SUPARCO, Shenzhou-24 and why the mission matters for Pakistan-China scientific cooperation.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1451281-pm-shehbaz-cdf-munir-interact-with-pakistani-astronaut-aboard-tiangong-space-station',
  },
  {
    id: 'ca-226',
    date: '27 November 2026',
    category: 'Defense',
    headline: 'Pakistan, Saudi Arabia, Türkiye renew collective defence pledge in Islamabad',
    summary:
      'Pakistan, Saudi Arabia and Türkiye reaffirmed collective defence, mutual solidarity and respect for sovereignty at the second Strategic Political and Defence Committee meeting of the Makkah Alliance in Islamabad on Friday. Foreign Minister Ishaq Dar said the three sides condemned persistent Houthi attacks on civilians and infrastructure in Saudi Arabia, noted progress on the Alliance Secretariat in Saudi Arabia, and agreed to deepen defence-industry, technology, training and capacity-building cooperation. Prime Minister Shehbaz Sharif assured Saudi Arabia of Pakistan’s full support for its sovereignty and security.',
    whyItMatters:
      'Core ISSB topic — know the three members, the collective-defence principle, and that Pakistan presents the pact as purely defensive.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1451219-shehbaz-reaffirms-support-for-saudi-security-pakistan-ksa-turkiye-renew-joint-defence-pledge',
  },
  {
    id: 'ca-227',
    date: '26 November 2026',
    category: 'International',
    headline: 'Pakistan hosts IAEA nuclear security meeting, marks 20 years of cooperation',
    summary:
      'The 15th Annual Meeting of the International Network for Nuclear Security Training and Support Centres concluded in Islamabad on 26 November after four days hosted by Pakistan with the IAEA. A PNRA event marked 20 years of Pakistan-IAEA cooperation in nuclear security and showcased indigenous nuclear security technologies, while delegates visited PIEAS for briefings on training and research. Pakistan said it looked forward to deepening cooperation with the IAEA and partners for sustainable nuclear security.',
    whyItMatters:
      'Useful for nuclear-security questions — know the roles of PNRA, PAEC and PIEAS and Pakistan’s long IAEA partnership.',
    source: 'Centreline',
    sourceUrl:
      'https://centreline.com.pk/2026/11/27/pakistan-hosts-15th-nssc-meeting-marks-10-years-of-iaea-nuclear-security-cooperation/',
  },
  {
    id: 'ca-228',
    date: '26 November 2026',
    category: 'Economy',
    headline: 'Pakistan seeks zero-tariff access to China to lift exports to $25 billion',
    summary:
      'Planning Minister Ahsan Iqbal asked China on 26 November for preferential zero-tariff access for Pakistani goods, aiming to raise annual exports to China from about $3 billion to between $20 billion and $25 billion. He raised the proposal with Liu Haixing of the Communist Party of China Central Committee’s International Department, citing concessions China has given African countries as a model. Iqbal also sought support for a Pakistan-China Knowledge Corridor for scholars and requested updates on the proposed zero-tariff arrangement.',
    whyItMatters:
      'Good for CPEC and trade-balance questions — know the current export figure, the $20-25 billion target and that it is still a proposal.',
    source: 'TechJuice',
    sourceUrl:
      'https://www.techjuice.pk/pakistan-seeks-zero-tariff-access-to-china-to-boost-exports-to-25-billion/',
  },
  {
    id: 'ca-229',
    date: '26 November 2026',
    category: 'Economy',
    headline: 'SBP adds Rs25 million Tier 4 to PM Youth Business and Agriculture Loan Scheme',
    summary:
      'The State Bank of Pakistan introduced a new Tier 4 under the Prime Minister’s Youth Business and Agriculture Loan Scheme in a circular on Thursday, covering loans above Rs7.5 million and up to Rs25 million. Long-term loans under the tier can run up to eight years with a grace period of up to one year, borrowers will pay 8.0 per cent while banks charge six-month Kibor plus 2.4 per cent for subsidy calculation, and the tier carries first-loss coverage of up to 10 per cent. The SBP also directed banks to work to raise women’s quota to at least 30 per cent, with changes applying only to financing disbursed after the circular.',
    whyItMatters:
      'Youth employment and entrepreneurship are frequent interview themes — know the Rs25 million ceiling, the 8 per cent borrower rate and the 30 per cent women’s quota aim.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1450915-govt-expands-pm-youth-loan-scheme-with-new-tier-for-loans-up-to-rs25m',
  },
  {
    id: 'ca-230',
    date: '26 November 2026',
    category: 'Economy',
    headline: 'Weekly inflation eases to 9.49% in week ended 26 November',
    summary:
      'Pakistan’s Sensitive Price Indicator fell 0.11 per cent week-on-week in the week ended 26 November, with annual short-term inflation at 9.49 per cent, according to the Pakistan Bureau of Statistics. Tomatoes, onions, LPG, petrol and diesel became cheaper, while wheat flour rose 5.72 per cent, electricity charges for the first quarter rose 5.43 per cent, and eggs and chicken also increased. Of the 51 items tracked across 50 markets in 17 cities, 20 rose, nine fell and 22 were unchanged.',
    whyItMatters:
      'Inflation is a staple lecturette topic — know the difference between weekly SPI and monthly CPI and why flour prices still pressure households.',
    source: 'TechJuice',
    sourceUrl:
      'https://www.techjuice.pk/pakistans-weekly-inflation-falls-0-11-as-annual-rate-reaches-9-49/',
  },
  {
    id: 'ca-231',
    date: '29 November 2026',
    category: 'Defense',
    headline: 'Pakistan Army troops deploy to Saudi Arabia under Makkah defence pact',
    summary:
      'The ISPR announced on 29 November that Pakistan Army troops had left for Saudi Arabia after a send-off ceremony held a day earlier. Defence Minister Khawaja Asif attended as chief guest, along with Saudi Ambassador Rajeh Tami Albugamy, Chief of General Staff Lt Gen Omer Ahmed Bokhari and Lahore Corps Commander Lt Gen Muhammad Umer Bashir. The ISPR said the troops will serve inside Saudi territory under agreed commitments and the existing defence-cooperation framework to strengthen the Kingdom’s defensive capabilities, without disclosing troop numbers or duration.',
    whyItMatters:
      'A likely interview question — link the deployment to the Makkah Joint Defence Agreement and Pakistan’s stated commitment to Saudi sovereignty and the Haramain.',
    source: 'New Kerala',
    sourceUrl:
      'https://www.newkerala.com/news/a/pakistan-deploys-troops-saudi-arabia-boost-defence-amid-239.htm',
  },
  {
    id: 'ca-232',
    date: '30 November 2026',
    category: 'National',
    headline: 'First Pakistani astronaut returns to Earth aboard Shenzhou-23',
    summary:
      'Muhammad Zeeshan Ali, the first Pakistani to reach orbit and the first foreign astronaut to visit China’s Tiangong space station, returned to Earth early on 30 November Pakistan time aboard the Shenzhou-23 capsule, which touched down at the Dongfeng landing site in Inner Mongolia. Ali had flown up on Shenzhou-24 on 25 November as a payload specialist and spent about five days on the station, helping conduct four joint Chinese-Pakistani scientific experiments. He returned with Chinese astronauts Zhang Zhiyuan and Li Jiaying, while Shenzhou-23 commander Zhu Yangzhu stayed aboard for a year-long mission.',
    whyItMatters:
      'A landmark national first — know Ali’s name, the Shenzhou-24 launch and Shenzhou-23 return, and the 2025 China-Pakistan crewed-spaceflight agreement.',
    source: 'Space.com',
    sourceUrl:
      'https://www.space.com/space-exploration/human-spaceflight/pakistan-astronaut-returns-earth-from-tiangong-space-station-china-shenzhou-23-mission',
  },
  {
    id: 'ca-233',
    date: '29 November 2026',
    category: 'Sports',
    headline: 'Sri Lanka A beat Pakistan Shaheens by one wicket in Asia Cup Rising Stars final',
    summary:
      'Sri Lanka A edged defending champions Pakistan Shaheens by one wicket in the ACC Men’s Asia Cup Rising Stars 2026 final at the West End Park International Cricket Stadium in Doha on 29 November. Pakistan posted 216 for 9, with Shahzaib Khan top-scoring with 60 and Rohail Nazir unbeaten on 37, while Sri Lanka A reached 220 for 9 in 41.3 overs chasing 217. Nishan Madushka’s 87 was the match-winning innings, and Ali Raza took three wickets for Pakistan.',
    whyItMatters:
      'Useful for sports and Pakistan-Sri Lanka questions — know the venue, the one-wicket margin and that Pakistan entered the final unbeaten.',
    source: 'Geo Super',
    sourceUrl:
      'https://www.geosuper.tv/latest/61672-sri-lanka-a-restrict-pakistan-shaheens-to-modest-total-in-asia-cup-rising-stars-final',
  },
  {
    id: 'ca-234',
    date: '29 November 2026',
    category: 'Economy',
    headline: 'Pakistan, Bangladesh sign five-year trade MoU for essential commodities',
    summary:
      'The Trading Corporation of Pakistan and the Trading Corporation of Bangladesh signed a five-year memorandum of understanding in Dhaka on 29 November for government-to-government trade in essential commodities. Pakistan High Commissioner Imran Haider and TCB Chairman Brigadier General Mohammad Foyshol Azad signed the document, which covers rice, wheat, sugar, edible oils, pulses, onions, potatoes, fertilisers and other farm products. The MoU sets up a framework only — prices, quantities and delivery schedules will be fixed through separate proposals and agreements, and it renews automatically for another five years unless terminated.',
    whyItMatters:
      'Good for Pakistan-Bangladesh relations and food-security questions — stress that an MoU is a framework, not a final purchase contract.',
    source: 'The Business Standard',
    sourceUrl:
      'https://www.tbsnews.net/economy/tcb-signs-five-year-mou-pakistans-tcp-stabilise-essential-commodity-market-1617246',
  },
  {
    id: 'ca-235',
    date: '29 November 2026',
    category: 'Economy',
    headline: 'PM calls for national dialogue and structural reforms at National Security Workshop',
    summary:
      'Prime Minister Shehbaz Sharif told the National Security Workshop in Islamabad on 29 November that Pakistan needs national dialogue, political harmony and close federal-provincial coordination to advance its socio-economic agenda. He said GDP growth was projected at 3.5 per cent this year and must rise to at least six per cent, pointed to FBR reforms and Rs900 billion recovered through enforcement in fiscal year 2025-26, and stressed transforming agriculture and livestock. He also urged equipping young Pakistanis with education, IT, artificial intelligence and vocational skills, noting that about 60 per cent of the population is young.',
    whyItMatters:
      'Economy and youth are staple lecturette topics — know the 3.5 per cent growth projection, the six per cent target and the FBR recovery figure he cited.',
    source: 'Islamabad Post',
    sourceUrl:
      'https://islamabadpost.com.pk/pm-calls-for-national-dialogue-structural-reforms/',
  },
  {
    id: 'ca-236',
    date: '28 November 2026',
    category: 'International',
    headline: 'PM condemns drone attack on Kuwait, assures help for injured Pakistani',
    summary:
      'Prime Minister Shehbaz Sharif strongly condemned the recent drone attack on Kuwait on 28 November and expressed full solidarity with its leadership and people. He reaffirmed Pakistan’s support for Kuwait’s sovereignty, security and territorial integrity, offered condolences to the families of those killed, and prayed for the recovery of the injured, including a Pakistani national. Pakistan’s embassy in Kuwait is in close contact with Kuwaiti authorities and is providing assistance to the injured citizen.',
    whyItMatters:
      'Useful for Gulf and overseas-Pakistanis questions — know Pakistan’s stated position and the embassy’s consular role after attacks abroad.',
    source: 'Centreline',
    sourceUrl:
      'https://centreline.com.pk/2026/11/28/pm-condemns-drone-attack-on-kuwait-extends-solidarity-and-condolences/',
  },
  {
    id: 'ca-237',
    date: '30 November 2026',
    category: 'International',
    headline: 'PM Shehbaz arrives in Moscow for talks with President Putin',
    summary:
      'Prime Minister Shehbaz Sharif landed in Moscow on 30 November for a four-day official visit at President Vladimir Putin’s invitation, accompanied by Deputy Prime Minister and Foreign Minister Ishaq Dar and senior officials. He will hold talks with President Putin in the Kremlin and meet Prime Minister Mikhail Mishustin, with focus on trade, energy, agriculture, connectivity and education. A Pakistan-Russia Business Forum covering around 30 sectors is also planned, and several agreements are expected, following the Programme of Economic Cooperation until 2030 signed on 23-25 November.',
    whyItMatters:
      'Know the visit dates, the Kremlin talks and the 2030 economic programme — a likely Pakistan-Russia relations question.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1451668-pm-shehbaz-departs-for-russia-to-strengthen-bilateral-cooperation',
  },
  {
    id: 'ca-238',
    date: '30 November 2026',
    category: 'National',
    headline: 'Gunmen kill 11 coal miners in Kohlu, Balochistan',
    summary:
      'Gunmen ambushed two trucks carrying coal miners in Kohlu district on Sunday and killed 11 workers after freeing the two drivers, police said. The miners were taken to a nearby mountainous area and killed, and police cordoned off the area and launched a search operation. Interior Minister Mohsin Naqvi condemned the attack, and no group had immediately claimed responsibility.',
    whyItMatters:
      'Useful for Balochistan insurgency and protection of workers questions — note that no group had immediately claimed responsibility.',
    source: 'The Business Standard',
    sourceUrl:
      'https://www.tbsnews.net/world/south-asia/gunmen-kill-11-coal-miners-pakistans-balochistan-1618206',
  },
  {
    id: 'ca-239',
    date: '30 November 2026',
    category: 'International',
    headline: 'Pakistan condoles Kunar blast, says terrorism needs action not denial',
    summary:
      'Pakistan expressed condolences over the 28 November explosion near a school in Afghanistan’s Kunar province, which killed seven students and injured up to 99 others, according to a Taliban Interior Ministry spokesperson. The Foreign Office said terrorism remains a common and growing threat to both countries and urged decisive action against terrorist safe havens. It added that Pakistan stands in solidarity with the people of Afghanistan and wished the injured a swift recovery.',
    whyItMatters:
      'Core Pakistan-Afghanistan question — know the Foreign Office line on action, not denial, and the safe-havens concern.',
    source: 'Express Tribune (via Shafaqna Pakistan)',
    sourceUrl: 'https://pakistan.shafaqna.com/EN/343289',
  },
  {
    id: 'ca-240',
    date: '30 November 2026',
    category: 'Economy',
    headline: 'Finance Division projects 9-10% inflation in November; reserves reach $21.6 billion',
    summary:
      'The Finance Division’s Monthly Economic Update for November 2026 projected inflation at 9.0-10.0% for November, with lower fuel prices tilting risks to the lower end. It reported a current account surplus of $39 million in October and workers’ remittances up 14.0% to $14.8 billion in July-October. State Bank liquid reserves reached $21.6 billion on 13 November, while headline inflation had eased to 9.6% in October.',
    whyItMatters:
      'Economy lecturette staple — know the November projection, the October surplus and the reserves figure with dates.',
    source: 'Mettis Global',
    sourceUrl:
      'https://mettisglobal.news/Inflation-projected-at-910-in-November-FY27-65321',
  },
  {
    id: 'ca-241',
    date: '29 November 2026',
    category: 'International',
    headline: 'Pakistan reaffirms support for Palestinian statehood, backs UN plan for Gaza',
    summary:
      'On the International Day of Solidarity with the Palestinian People, Pakistan reaffirmed support for Palestinian self-determination and an independent, sovereign, viable and contiguous State of Palestine on pre-June 1967 borders with Al-Quds Al-Sharif as capital. It said it supported UN Security Council Resolution 2803 to advance the Comprehensive Plan to End the Gaza Conflict toward a credible, time-bound political process. Pakistan called for full ceasefire implementation, unhindered humanitarian aid and early reconstruction of Gaza, and rejected annexation or forced displacement.',
    whyItMatters:
      'Know Pakistan’s stated position — 1967 borders, Al-Quds as capital and Resolution 2803 — for Middle East questions.',
    source: 'Press Information Department',
    sourceUrl: 'https://pid.gov.pk/site/press_detail/35021',
  },
  {
    id: 'ca-242',
    date: '26 November 2026',
    category: 'Sports',
    headline: 'Rana Irfan wins World Cup of Snooker, beats Muhammad Asif 5-0',
    summary:
      'Pakistan’s Rana Irfan won the World Cup of Snooker title in Muscat, Oman, on 26 November, defeating compatriot and former world champion Muhammad Asif 5-0 in an all-Pakistan final. Irfan won the five frames 96-46, 67-48, 64-1, 91-12 and 69-6 at the Active Oman Sports and Entertainment Hub. All four Pakistani players reached the quarter-finals, and three reached the semi-finals.',
    whyItMatters:
      'A landmark sporting achievement — know Irfan’s title win, the 5-0 score and the all-Pakistan final.',
    source: 'Geo Super',
    sourceUrl:
      'https://www.geosuper.tv/latest/61576-pakistans-rana-irfan-wins-world-cup-of-snooker',
  },
  {
    id: 'ca-243',
    date: '27 November 2026',
    category: 'Defense',
    headline: 'DG ISPR meets Bangladeshi journalists, agrees to strengthen media cooperation',
    summary:
      'The Director General of ISPR met a delegation of Bangladeshi journalists and media representatives on 27 November to discuss emerging trends and challenges in information and broadcasting. The talks covered responsible information dissemination and greater professional cooperation, and both sides agreed to strengthen institutional ties and mutual understanding. The meeting concluded with an exchange of commemorative shields.',
    whyItMatters:
      'Shows warming Pakistan-Bangladesh ties beyond trade — useful for regional diplomacy and information questions.',
    source: 'CGN Today',
    sourceUrl:
      'https://cgntoday.com/news.php?slug=dg-ispr-meets-delegation-of-bangladeshi-journalists-and-media-representatives&lang=en',
  },
  {
    id: 'ca-244',
    date: '1 December 2026',
    category: 'Defense',
    headline: 'Field Marshal Asim Munir meets Russian military chief in Moscow',
    summary:
      'Chief of Army Staff and Chief of Defence Forces Field Marshal Syed Asim Munir met General Valery Gerasimov, Chief of the General Staff of the Russian Armed Forces, in Moscow on Tuesday, the ISPR said. The two discussed the regional and global security environment, bilateral defence cooperation and regional peace and stability, and explored ways to strengthen military-to-military ties. A day earlier, Munir also held talks with Russian Security Council Secretary Sergei Shoigu during his first visit to Moscow as CDF.',
    whyItMatters:
      'Pakistan-Russia defence ties are a likely interview topic \u2014 know the Gerasimov and Shoigu meetings and the 2014 and 2017 defence agreements.',
    source: 'The Lahore Times',
    sourceUrl:
      'https://www.lhrtimes.com/2026/12/02/field-marshal-munirs-first-moscow-trip-puts-defence-ties-in-focus/',
  },
  {
    id: 'ca-245',
    date: '1 December 2026',
    category: 'Defense',
    headline: 'Pakistan will soon respond to Houthis alongside Saudi Arabia, says Khawaja Asif',
    summary:
      'Defence Minister Khawaja Muhammad Asif said Pakistan\u2019s army will soon respond to the Houthis alongside Saudi Arabia after Houthi attacks on the kingdom. He said Pakistan is duty-bound under its defence agreements to protect Saudi Arabia and has a special responsibility for Makkah and Madinah. Pakistan has not yet given official details about the start, nature or timing of any direct military action.',
    whyItMatters:
      'Key Makkah defence pact question \u2014 know Asif\u2019s statement, the troop deployment and that operational details are not yet announced.',
    source: 'Pakistan Point',
    sourceUrl:
      'https://www.pakistanpoint.com/en/story/2302562/pakistan-army-to-respond-to-houthis-alongside-saudi-ara.html',
  },
  {
    id: 'ca-246',
    date: '1 December 2026',
    category: 'International',
    headline: 'Shehbaz, Putin witness signing of agreements at Kremlin talks',
    summary:
      'Prime Minister Shehbaz Sharif and President Vladimir Putin held talks at the Kremlin on Tuesday and witnessed the signing or exchange of documents on economic cooperation, transport, science and technology, education, labour, taxation, youth affairs, media and culture. Among them were three intergovernmental agreements on higher education, science and technology, and peaceful use of outer space. Russia congratulated Pakistan on chairing the SCO Council of Heads of State for 2026/27, and Sharif invited Putin to the SCO summit in Pakistan in 2027.',
    whyItMatters:
      'Know the Kremlin outcome \u2014 the agreements signed, the SCO 2026/27 chairmanship and the 2027 summit invitation.',
    source: 'APP (via The News Lark)',
    sourceUrl: 'https://www.thenewslark.com/archives/27283',
  },
  {
    id: 'ca-247',
    date: '1 December 2026',
    category: 'Economy',
    headline: 'Inflation rises to 9.74% in November, PBS data shows',
    summary:
      'Annual inflation rose to 9.74% in November 2026 from 9.6% in October, according to Pakistan Bureau of Statistics data. The Consumer Price Index rose 0.52% in the month, with food prices up 1.45% and housing, electricity, gas and other fuel costs up 2.25%. Inflation stood at 9.26% in urban areas and 10.45% in rural areas.',
    whyItMatters:
      'Economy lecturette staple \u2014 quote the actual November figure against the Finance Division\u2019s 9-10% projection.',
    source: 'Pakistan Today',
    sourceUrl:
      'https://pakistanstoday.com.pk/business/imf-board-meeting-expected-on-december-11-inflation-in-pakistan-has-increased-to-9-7-percent/',
  },
  {
    id: 'ca-248',
    date: '1 December 2026',
    category: 'National',
    headline: 'Judiciary cannot direct Parliament to enact specific laws, FCC rules',
    summary:
      'The Federal Constitutional Court ruled on Tuesday that the judiciary has no lawful authority to direct the legislature to enact specific legislation, as lawmaking is the legislature\u2019s exclusive domain. Justice Muhammad Karim Khan Agha said such directions can only be given in extremely exceptional circumstances to secure a salient feature of the Constitution. The two-judge bench headed by Justice Aamer Farooq rejected a batch of 10 civil appeals against Sindh High Court orders issued between 2009 and 2011.',
    whyItMatters:
      'Separation of powers and the new Federal Constitutional Court are hot ISSB topics \u2014 know this ruling and the exceptional-circumstances test.',
    source: 'Daily Times (via HT Syndication)',
    sourceUrl:
      'https://htsyndication.com/daily-times/article/judiciary-cannot-dictate-legislation,-fcc-rulespublished-on:-december-2,-2026-4:36-am/106616926',
  },
  {
    id: 'ca-249',
    date: '1 December 2026',
    category: 'Sports',
    headline: 'PCB, Emirates Cricket Board sign long-term strategic partnership',
    summary:
      'The Pakistan Cricket Board and the Emirates Cricket Board signed a long-term strategic partnership in Dubai on Tuesday. Pakistan will regularly hold training camps and matches for its senior, junior and developmental teams in the UAE free of cost, and the PCB has recognised the International League T20 as its designated overseas partner league in the GCC. The deal is expected to ensure regular participation of Pakistan players in the ILT20.',
    whyItMatters:
      'Cricket diplomacy question \u2014 know the UAE facilities access and the ILT20 partner-league status.',
    source: 'ESPNcricinfo',
    sourceUrl:
      'https://www.cricinfo.com/story/pakistan-players-to-feature-in-ilt20-after-pcb-emirates-agree-strategic-partnership-1565308',
  },
  {
    id: 'ca-250',
    date: '2 December 2026',
    category: 'Defense',
    headline: '16 terrorists killed in Balochistan IBOs; six ANF personnel martyred in Washuk ambush',
    summary:
      'Security forces killed 16 terrorists in intelligence-based operations in Chagai, Kalat and Washuk districts of Balochistan since 29 November, the ISPR said. The operations targeted hideouts of Fitna al-Hindustan and recovered improvised explosive devices, weapons and ammunition. In the Basima area of Washuk, terrorists ambushed an Anti-Narcotics Force team and martyred six personnel, after which security forces killed six attackers in a sanitisation operation.',
    whyItMatters:
      'A current counter-terrorism example — know the three districts, Fitna al-Hindustan and the ANF martyrdoms for security questions.',
    source: 'ISPR (via The News Lark)',
    sourceUrl: 'https://www.thenewslark.com/archives/27306',
  },
  {
    id: 'ca-251',
    date: '2 December 2026',
    category: 'National',
    headline: 'ECP announces 7 February 2027 for first phase of Punjab local government elections',
    summary:
      'The Election Commission of Pakistan announced 7 February 2027 as the polling date for the first phase of local government elections in Punjab, covering 21 districts and 3,161 union councils. Polls will be held for general member seats in union councils, with nomination papers to be submitted from 14 to 18 December. Scrutiny is set for 21 to 26 December, and the list of validly nominated candidates will be published on 28 December.',
    whyItMatters:
      'Local government and the ECP’s role are common civics questions — know the 7 February date, 21 districts and 3,161 union councils.',
    source: 'The Pakistan Times',
    sourceUrl:
      'https://thepakistantimes.com.pk/ecp-announces-february-7-2027-for-first-phase-of-punjab-local-government-elections/',
  },
  {
    id: 'ca-252',
    date: '2 December 2026',
    category: 'Economy',
    headline: 'China and Pakistan launch first green channel at Khunjerab for farm trade',
    summary:
      'China and Pakistan launched their first dedicated green channel at the Khunjerab border on 1 December to speed up customs clearance of agricultural and allied products, expected to cut clearance times by about 30 percent. The first consignments — walnuts from Xinjiang and pine nuts from Pakistan — crossed in both directions under nine facilitation measures, including priority document processing. Khunjerab Customs processed 137,000 tonnes of cargo in the first ten months of the year, up 224 percent year on year.',
    whyItMatters:
      'A CPEC 2.0 trade question — know Khunjerab, the 30 percent faster clearance and the cargo growth figures.',
    source: 'The Pakistan Times',
    sourceUrl:
      'https://thepakistantimes.com.pk/china-pakistan-launch-green-channel-to-accelerate-agricultural-trade/',
  },
  {
    id: 'ca-253',
    date: '3 December 2026',
    category: 'International',
    headline: 'Pakistan-US talks set for 10 December in Islamabad',
    summary:
      'US Under Secretary Allison Hooker will visit Islamabad next week with a high-level delegation for talks scheduled on 10 December. Foreign Secretary Asim Iftikhar will lead the Pakistani delegation, with bilateral relations, the regional situation, security and other matters of mutual interest on the agenda. Hooker is also expected to meet Pakistan’s senior leadership during the visit.',
    whyItMatters:
      'Pakistan-US ties are a staple interview topic — know the 10 December date, the two delegation heads and the agenda.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1452143-pakistan-us-talks-in-islamabad-on-10th',
  },
  {
    id: 'ca-254',
    date: '2 December 2026',
    category: 'Economy',
    headline: 'IMF and industrialists clash over tariff cuts; super tax may go in next budget',
    summary:
      'At the Pakistan Business Council’s Dialogue on the Economy in Islamabad, IMF Resident Representative Mahir Binici pressed for lower tariffs and genuine competition, while Lucky Group chairman Muhammad Ali Tabba warned that cutting tariffs to 5 percent or zero would collapse local manufacturing. Minister of State for Finance Bilal Azhar Kayani signalled the super tax on profitable companies could be abolished in the next budget, though no decision has been announced. The National Tariff Policy charts a path to 5 percent by 2030.',
    whyItMatters:
      'A growth-versus-protection debate — know both sides, the 2030 tariff target and that the super-tax end is only a signal.',
    source: 'Daily Capital',
    sourceUrl: 'https://dailycapital.pk/news/imf-industry-tariff-clash-super-tax-pbc-dialogue/',
  },
  {
    id: 'ca-255',
    date: '2 December 2026',
    category: 'Economy',
    headline: 'Pakistan and Kuwait agree to expand investment in railways',
    summary:
      'Pakistan and Kuwait agreed to strengthen cooperation, encourage investment and explore joint ventures to modernise Pakistan Railways after talks between Kuwaiti Ambassador Nasser Abdulrahman Jasser Al-Mutairi and Railways Minister Hanif Abbasi in Islamabad. Abbasi said Pakistan Railways earned Rs115 billion in 2025-26 against a target of Rs160 billion for the current year, and invited Kuwaiti companies to invest. The ambassador reaffirmed Kuwait’s interest in expanding economic ties, including in railways.',
    whyItMatters:
      'Gulf investment and infrastructure questions — know the Rs115 billion revenue, the Rs160 billion target and the joint-venture offer.',
    source: 'The Pakistan Times',
    sourceUrl:
      'https://thepakistantimes.com.pk/pakistan-kuwait-agree-to-expand-cooperation-and-investment-in-railway-sector/',
  },
  {
    id: 'ca-256',
    date: '2 December 2026',
    category: 'Economy',
    headline: 'US Treasury moves to cut UBL UAE branches from dollar banking',
    summary:
      'The US Treasury proposed cutting the UAE branches of United Bank Limited (UBL) off from US correspondent banking, saying the branches processed over $775 million since January 2024 for companies potentially linked to Iranian shadow banking networks. The FinCEN proposal would apply only to UBL’s UAE operations and not to its business in Pakistan or elsewhere, and remains subject to a 30-day public comment period before any final decision. The Treasury also sanctioned UBL UAE employee Omer Farooq Butt for allegedly helping evade sanctions on Iran.',
    whyItMatters:
      'A sanctions and banking question — know the $775 million figure, that the step is still only proposed, and that Pakistan operations are expressly excluded.',
    source: 'US Treasury',
    sourceUrl: 'https://home.treasury.gov/news/press-releases/sb0702',
  },
  {
    id: 'ca-257',
    date: '2 December 2026',
    category: 'International',
    headline: 'Pakistan urges UN Security Council to halt Houthi attacks on Saudi Arabia',
    summary:
      'Pakistan’s Permanent Representative to the UN, Syed Haider Shah, told the Security Council on 2 December that Houthi attacks on Saudi Arabia must stop immediately and unconditionally, and reaffirmed Pakistan’s full support for the kingdom’s sovereignty and security. He also condemned threats to commercial shipping in the Red Sea and the Bab al-Mandab Strait and called for a nationwide ceasefire and a Yemeni-led political settlement in Yemen.',
    whyItMatters:
      'Links Pakistan diplomacy to the Makkah defence pact — know the envoy’s name, the Red Sea shipping angle and the ceasefire call.',
    source: 'AnewZ',
    sourceUrl:
      'https://anewz.tv/world/world-news/27672/pakistan-calls-on-un-to-halt-houthi-attacks/news',
  },
  {
    id: 'ca-258',
    date: '3 December 2026',
    category: 'International',
    headline: 'PM Shehbaz to attend 18th ECO Summit in Tehran on 4 December',
    summary:
      'Prime Minister Shehbaz Sharif is scheduled to visit Tehran on 4 December for the 18th Summit of the Economic Cooperation Organization (ECO), the Foreign Office said on 3 December, travelling directly from Russia after talks with President Vladimir Putin. The summit, held under the theme ‘Prosperous ECO Region through Stronger Solidarity and Integration’, brings together leaders of all 10 member states, and Sharif is expected to meet Iranian President Masoud Pezeshkian on the sidelines.',
    whyItMatters:
      'A regional-bloc question — know ECO has 10 members, the summit theme, and that Iran is hosting its highest-level ECO gathering for the first time in 17 years.',
    source: 'Pakistan TV',
    sourceUrl:
      'https://pakistantv.com/article/pm-sharif-to-attend-18th-eco-summit-in-tehran-tomorrow',
  },
  {
    id: 'ca-259',
    date: '1 December 2026',
    category: 'National',
    headline: 'Punjab launches Pakistan’s first automated drone response unit in Lahore',
    summary:
      'The Punjab Safe Cities Authority has launched Pakistan’s first automatic drone response unit, with a docking station in Lahore’s Liberty area linked to the Emergency Helpline 15 system. On a relevant call the drone takes off on its own, sends live images and video to the Safe City control room, and returns to dock for charging; it can fly for up to 55 minutes within a 10-kilometre range and carries thermal vision to detect body heat.',
    whyItMatters:
      'A technology-in-governance example — know the Liberty location, the Helpline 15 link and the 55-minute, 10-kilometre figures.',
    source: 'TechJuice',
    sourceUrl:
      'https://www.techjuice.pk/punjab-safe-cities-unveils-first-automatic-drone-response-unit/',
  },
  {
    id: 'ca-260',
    date: '2 December 2026',
    category: 'Sports',
    headline: 'Shaheen Shah Afridi passes 200 first-class wickets',
    summary:
      'Left-arm pacer Shaheen Shah Afridi reached 200 first-class wickets on 2 December, taking five for 77 as FATA bowled Multan out for 204 in their Quaid-e-Azam Trophy Gold match at Abbottabad. It was the eighth five-wicket haul of his first-class career, a total that includes Test cricket rather than Tests alone.',
    whyItMatters:
      'A sports-milestone question — know the five-for-77 figures, the Abbottabad venue and that first-class wickets include Tests.',
    source: 'KhabarWire',
    sourceUrl:
      'https://khabarwire.com/blog/shaheen-shah-afridi-200-first-class-wickets-2026-12-03/',
  },
  {
    id: 'ca-261',
    date: '3 December 2026',
    category: 'Sports',
    headline: 'Peshawar Blues reach Quaid-e-Azam Trophy Gold final',
    summary:
      'Peshawar Blues beat Karachi Blues by an innings and 29 runs at the National Ground in Islamabad to reach the Quaid-e-Azam Trophy Gold final with a round to spare, moving to an unassailable 139 points. Captain Mohammad Rizwan scored 120 in Peshawar’s 328, while Iftikhar Ahmed took seven for 45 in Karachi’s first innings of 123.',
    whyItMatters:
      'Know the innings margin, Rizwan’s century and Iftikhar’s seven-for — domestic-cricket details are common interview GK.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1452220-peshawar-blues-storm-into-quaid-e-azam-trophy-gold-final',
  },
  {
    id: 'ca-262',
    date: '3 December 2026',
    category: 'Defense',
    headline: 'Army foils Fitna al-Khwarij infiltration attempt in Kurram’s Shaluzan sector',
    summary:
      'Security forces foiled an infiltration attempt by Fitna al-Khwarij terrorists from Afghanistan through the Shaluzan sector of Kurram district on 3 December. Pakistani troops targeted cross-border positions suspected of facilitating the movement with heavy weapons, reportedly damaging Afghan Taliban positions involved in supporting the attempt.',
    whyItMatters:
      'Border infiltration from Afghan soil is a core security topic — know the district, the sector name and Pakistan’s stated response.',
    source: 'Khyber Chronicles',
    sourceUrl:
      'https://khyberchronicles.pk/pakistan-army-foils-afghanistan-based-fitna-al-khwarij-infiltration-in-kurram/',
  },
  {
    id: 'ca-263',
    date: '3 December 2026',
    category: 'Defense',
    headline: 'Three terrorists neutralised in Hangu intelligence-based operation',
    summary:
      'Security forces killed three terrorists and injured several others in an intelligence-based operation under Operation 11 Garaj in Hangu district on 3 December. The operation followed intelligence about terrorist presence in the area, after which a search and clearance operation was launched to secure the area.',
    whyItMatters:
      'Counter-terrorism operations in Khyber Pakhtunkhwa are regularly asked — know the operation name, district and outcome.',
    source: 'Khyber Chronicles',
    sourceUrl:
      'https://khyberchronicles.pk/security-forces-neutralize-three-terrorists-in-hangu-ibo/',
  },
  {
    id: 'ca-264',
    date: '4 December 2026',
    category: 'International',
    headline: 'At ECO summit, PM renews offer to host US-Iran talks; Lahore named Tourism Capital 2027',
    summary:
      'Prime Minister Shehbaz Sharif addressed the 18th ECO Summit in Tehran on 4 December and again offered to host talks between Iran and the United States in Islamabad. He called for stronger regional connectivity through CPEC, Gwadar Port and the Islamabad-Tehran-Istanbul corridor, raised the Kashmir dispute and the Indus Waters Treaty, and announced that Lahore will be the ECO Tourism Capital for 2027 and Pakistan will host the 19th ECO Summit in 2027.',
    whyItMatters:
      'ECO, CPEC and Pakistan’s mediation offer are frequent interview topics — know the summit place, the corridors named and Lahore’s 2027 title.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1452550-shehbaz-invites-us-iran-to-islamabad-for-talks',
  },
  {
    id: 'ca-265',
    date: '4 December 2026',
    category: 'International',
    headline: 'Pakistan says expanding Russia ties will not affect EU trade or GSP+ status',
    summary:
      'The Foreign Office said on 4 December that Pakistan’s growing economic engagement with Russia will not affect its trade relations with the European Union or its GSP+ status. Spokesperson Sajjad Haider Khan said ties with Russia and the EU stand on their own merit and are not at the expense of any third party, days after Pakistan and Russia signed 16 agreements and MoUs during the Prime Minister’s visit.',
    whyItMatters:
      'Balancing Russia, EU, China and the US ties is a classic foreign-policy question — know the GSP+ point and the 16 agreements figure.',
    source: 'Pakistan TV',
    sourceUrl:
      'https://pakistantv.com/article/pakistan-says-russia-ties-will-not-affect-eu-trade-relations-gsp-engagement',
  },
  {
    id: 'ca-266',
    date: '4 December 2026',
    category: 'International',
    headline: 'Kartarpur Corridor remains closed by India; 3,100 Sikh pilgrim visas issued, FO says',
    summary:
      'The Foreign Office said on 4 December that the Kartarpur Corridor remains closed because India has been unwilling to allow Sikh pilgrims to travel through the designated crossing. Pakistan issued 3,100 visas to Sikh pilgrims for recent religious observances, and more than 2,300 crossed the border and visited sacred sites across the country.',
    whyItMatters:
      'Kartarpur and Sikh pilgrim diplomacy test Pakistan-India relations knowledge — know who closed the corridor and the visa figures.',
    source: 'Centreline',
    sourceUrl:
      'https://centreline.com.pk/2026/12/04/troop-deployment-in-saudi-arabia-aimed-at-supporting-kingdoms-self-defence-fo/',
  },
  {
    id: 'ca-267',
    date: '4 December 2026',
    category: 'International',
    headline: 'Pakistan condemns Houthi cruise missile attack on Riyadh; several injured by debris',
    summary:
      'Pakistan strongly condemned a Houthi cruise missile attack targeting Riyadh on 4 December, where debris from an intercepted missile struck an office tower and injured several people. Islamabad expressed full solidarity with Saudi Arabia and supported the Kingdom’s right to defend its sovereignty and territorial integrity.',
    whyItMatters:
      'Houthi attacks and Pakistan’s support for Saudi Arabia link directly to the Makkah defence pact — a likely group-discussion topic.',
    source: 'Saudi Press Agency',
    sourceUrl: 'https://www.spa.gov.sa/en/N2742928',
  },
  {
    id: 'ca-268',
    date: '4 December 2026',
    category: 'International',
    headline: 'Pakistan condemns denial of medical treatment to Yasin Malik in Indian custody',
    summary:
      'The Foreign Office on 4 December strongly condemned the denial of medical treatment to Kashmiri Hurriyat leader Yasin Malik, who remains in Indian custody. Spokesperson Sajjad Haider Khan expressed serious concern over the situation in Indian Illegally Occupied Jammu and Kashmir, alleging India has deployed more than 900,000 troops in the region.',
    whyItMatters:
      'Kashmir and Yasin Malik’s detention are standard interview material — know Pakistan’s stated position and the troop figure it cites.',
    source: 'Daily Ittehad',
    sourceUrl:
      'https://dailyittehad.com.pk/news/2026/12/04/pm-shehbazs-russia-visit-opens-new-avenues-for-bilateral-cooperation-fo/',
  },
  {
    id: 'ca-269',
    date: '5 December 2026',
    category: 'Defense',
    headline: 'SSG rescues over 1,000 employees in Reko Diq hostage operation; seven terrorists killed',
    summary:
      'The ISPR said on 5 December that the Pakistan Army’s Special Services Group (SSG) concluded a hostage rescue and clearance operation at the Reko Diq mining project camp in Balochistan’s Chagai district. Terrorists of Fitna-ul-Hindustan attacked on the night of 4-5 December intending to take employees, particularly foreign nationals, hostage, and murdered three foreign employees and five Pakistanis. The SSG rescued and evacuated more than 1,000 employees without casualties among those rescued; all seven terrorists were neutralised, while one soldier embraced martyrdom.',
    whyItMatters:
      'Reko Diq is Pakistan’s flagship copper-gold project — interviewers ask how terrorism targets economic projects and foreign investment in Balochistan, and what the SSG does.',
    source: 'News Pulse',
    sourceUrl: 'https://newspulse.com.pk/en/2026/12/05/ssg-concludes-reko-diq-hostage-resc/',
  },
  {
    id: 'ca-270',
    date: '5 December 2026',
    category: 'Defense',
    headline: 'Armed forces pay tribute to Major Muhammad Akram Shaheed on 55th martyrdom anniversary',
    summary:
      'Chief of Army Staff and Chief of Defence Forces Field Marshal Syed Asim Munir, Chief of Naval Staff Admiral Naveed Ashraf, Chief of Air Staff Air Chief Marshal Zaheer Ahmed Baber Sidhu and Commander National Strategic Command General Syed Aamer Raza paid tribute to Major Muhammad Akram Shaheed, Nishan-e-Haider, on his 55th martyrdom anniversary. Commanding a company of 4 Frontier Force Regiment in the Hilli sector in the 1971 war, he destroyed three enemy tanks on 3 December 1971 and embraced martyrdom on 5 December 1971.',
    whyItMatters:
      'Nishan-e-Haider recipients are core ISSB general knowledge — know Major Akram’s unit (4 FF Regiment), sector (Hilli) and date of shahadat (5 December 1971).',
    source: 'Independent News Pakistan (INP)',
    sourceUrl:
      'http://inp.net.pk/news-detail/pakistan/service-chiefs-pay-tribute-to-major-muhammad-akram-on-55th-martyrdom-anniversary',
  },
  {
    id: 'ca-271',
    date: '5 December 2026',
    category: 'International',
    headline: 'Pakistan, Saudi Arabia, Turkiye and Egypt urge dialogue at 7th R-4 meeting in Doha',
    summary:
      'The foreign ministers of Pakistan, Saudi Arabia, Turkiye and Egypt met in Doha on 5 December for the 7th R-4 ministerial meeting on the sidelines of the 24th Doha Forum, exchanging views on Gaza and tensions in the Gulf. Deputy Prime Minister and Foreign Minister Ishaq Dar called for intensified diplomatic efforts to de-escalate tensions through dialogue, and also met the Qatari prime minister and the Kuwaiti, Egyptian, Saudi and British counterparts.',
    whyItMatters:
      'Know the R-4 membership (Pakistan, Saudi Arabia, Turkiye, Egypt) and that Pakistan uses it for regional de-escalation diplomacy — a frequent interview and group-discussion topic.',
    source: 'Islamabad Post',
    sourceUrl:
      'https://islamabadpost.com.pk/pakistan-saudi-arabia-turkiye-and-egypt-urges-dialogue-to-ease-regional-tensions/',
  },
  {
    id: 'ca-272',
    date: '4 December 2026',
    category: 'International',
    headline: 'Pakistan’s UN envoy calls for global governance and Security Council reform',
    summary:
      'Ambassador Syed Haider Shah, Pakistan’s Permanent Representative to the United Nations, told a “Vision China” event in New York that global governance must be reformed on representation, effectiveness, accountability and financing. He reiterated Pakistan’s support for expanding non-permanent Security Council membership while opposing additional permanent seats, and called for meaningful debt relief and full operationalisation of the Loss and Damage Fund.',
    whyItMatters:
      'Pakistan’s Security Council reform stance — more elected seats, no new permanent seats, against the G4 — is a standard interview question.',
    source: 'Feature Pakistan',
    sourceUrl: 'https://featurepakistan.com/pakistan-un-envoy-global-governance-reform-december-2026/',
  },
  {
    id: 'ca-273',
    date: '5 December 2026',
    category: 'International',
    headline: 'German Foreign Minister Wadephul arrives in Islamabad on official visit',
    summary:
      'German Foreign Minister Johann Wadephul arrived in Islamabad on 5 December for a two-day official visit at the invitation of Deputy Prime Minister and Foreign Minister Ishaq Dar. He will hold delegation-level talks at the Foreign Office to review the full range of bilateral relations, and the visit coincides with the 75th anniversary of the establishment of diplomatic relations between Pakistan and Germany in 1951.',
    whyItMatters:
      'Know Wadephul’s name and that Pakistan-Germany ties complete 75 years in 2026 — talks cover trade, investment and multilateral cooperation.',
    source: 'Pakistan TV',
    sourceUrl:
      'https://pakistantv.com/article/german-fm-arrives-in-pakistan-explore-ways-to-strengthen-bilateral-relations',
  },
  {
    id: 'ca-274',
    date: '2 December 2026',
    category: 'Defense',
    headline: 'Saudi Arabia confers King Abdulaziz Medal on Naval Chief Admiral Naveed Ashraf',
    summary:
      'On the directives of King Salman bin Abdulaziz Al Saud, Saudi Chief of the General Staff General Fayyad Al-Ruwaili conferred the King Abdulaziz Medal of the Excellent Class on Chief of the Naval Staff Admiral Naveed Ashraf in Riyadh on 2 December. The ISPR described it as Saudi Arabia’s highest military award, presented during the naval chief’s official visit to the kingdom in recognition of longstanding defence relations between the two countries.',
    whyItMatters:
      'Know the Chief of Naval Staff’s name (Admiral Naveed Ashraf) and that Pakistan-Saudi defence ties now extend across all three services, including naval cooperation.',
    source: 'Saudi Press Agency',
    sourceUrl: 'https://www.spa.gov.sa/en/N2741529',
  },
  {
    id: 'ca-275',
    date: '6 December 2026',
    category: 'Defense',
    headline: 'Interior Minister accuses RAW of masterminding Reko Diq attack',
    summary:
      'Interior Minister Mohsin Naqvi said on 6 December that he had no doubt India’s intelligence agency RAW was behind the attack on the Reko Diq copper and gold mining project camp in Balochistan, and that Pakistan had evidence to support the accusation. He said intercepted communications showed the attackers were in touch with a handler during the assault, and that a RAW representative had met militant commanders in Kandahar in August. Militants killed eight hostages, including one Australian and two South Africans; security forces killed all seven attackers and rescued 1,693 people, while one soldier was also killed.',
    whyItMatters:
      'A live example of Pakistan blaming external sponsorship for terrorism — know the official claim, the evidence cited, and India’s denial for interview and group discussion.',
    source: 'Associated Press',
    sourceUrl: 'https://www.wuot.org/2026-12-06/pakistan-accuses-indian-spy-agency-of-orchestrating-deadly-mine-attack',
  },
  {
    id: 'ca-276',
    date: '4 December 2026',
    category: 'Defense',
    headline: 'FO says Saudi troop deployment will not affect Pakistan’s role as regional mediator',
    summary:
      'Foreign Office spokesperson Sajjad Haider Khan said on 4 December that Pakistan’s deployment of troops to Saudi Arabia under the Makkah defence pact would not affect Islamabad’s role as a facilitator of regional dialogue. He said the deployment was defensive in nature, grounded in the right of self-defence under Article 51 of the UN Charter, and was not directed against any third country. The troops will perform their assigned duties within Saudi territory under agreed defence cooperation frameworks.',
    whyItMatters:
      'Know the Makkah defence pact, why Pakistani troops are in Saudi Arabia, and how the Foreign Office frames it — a likely question on Pakistan–Saudi defence ties.',
    source: 'The Pakistan Times',
    sourceUrl: 'https://thepakistantimes.com.pk/pakistans-troop-deployment-to-saudi-arabia-will-not-affect-regional-mediation-role-fo/',
  },
  {
    id: 'ca-277',
    date: '6 December 2026',
    category: 'National',
    headline: 'Parliament to vote on extending governor’s rule in Khyber Pakhtunkhwa on 8 December',
    summary:
      'President Asif Ali Zardari has summoned a joint sitting of Parliament for 8 December to consider extending governor’s rule in Khyber Pakhtunkhwa by two months, taking effect from 11 December. The federal government imposed governor’s rule and an emergency in the province on 11 October, saying the provincial government had disengaged from counterterrorism efforts. The government says the emergency will continue until terrorism is completely eliminated.',
    whyItMatters:
      'Governor’s rule is a core constitutional topic — know when it was imposed, why, and what Parliament must approve to extend it.',
    source: 'Pakhtun Digital',
    sourceUrl: 'https://pakhtundigital.com/key-parliamentary-session-set-to-decide-kps-political-future/',
  },
  {
    id: 'ca-278',
    date: '6 December 2026',
    category: 'International',
    headline: 'Pakistan seeks German support for GSP+ status and action against terror networks',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar on 6 December asked Germany to support Pakistan’s continued access to the EU’s GSP+ trade scheme and to back action against terrorist organisations, their sponsors and overseas networks. He was speaking at a joint press conference in Islamabad with German Foreign Minister Johann Wadephul, whose visit marks 75 years of Pakistan–Germany diplomatic relations. Dar also proposed a comprehensive agreement on skilled labour mobility and sought easier visas for Pakistani students.',
    whyItMatters:
      'GSP+ gives Pakistani exports, especially textiles, lower tariffs in the EU — know why it matters for trade, jobs and foreign exchange.',
    source: 'Pakistan TV',
    sourceUrl: 'https://pakistantv.com/article/pakistan-fm-says-india-sponsored-reko-diq-terrorist-attack-urges-eu-action-on-terror-networks',
  },
  {
    id: 'ca-279',
    date: '6 December 2026',
    category: 'Defense',
    headline: 'Field Marshal Munir urges Germany to back action against terror networks',
    summary:
      'Chief of Defence Forces Field Marshal Asim Munir met German Foreign Minister Johann Wadephul in Rawalpindi on 6 December and urged Germany to support action against terrorist organisations, their sponsors and overseas networks. The ISPR said the two sides reaffirmed Pakistan’s commitment to strengthening bilateral defence and security cooperation. Wadephul also held delegation-level talks with Deputy Prime Minister Ishaq Dar in Islamabad during his two-day visit to Pakistan.',
    whyItMatters:
      'Know the Chief of Defence Forces by name and role, and that Pakistan is pressing European partners on terrorism after the Reko Diq attack.',
    source: 'Europe Says',
    sourceUrl: 'https://www.europesays.com/germany/143425/',
  },
  {
    id: 'ca-280',
    date: '7 December 2026',
    category: 'International',
    headline: 'Pakistan and US to resume political dialogue on 10 December after nearly a decade',
    summary:
      'Pakistan and the United States will hold face-to-face political consultations in Islamabad on 10 December, the first at this level in nearly a decade, Dawn reported. The US side will be led by Under Secretary of State for Political Affairs Allison Hooker and the Pakistani side by Foreign Secretary Asim Iftikhar Ahmad. The talks are expected to cover political and strategic relations, regional security and economic cooperation, with the Reko Diq mining project and Iran also expected to come up.',
    whyItMatters:
      'A landmark reset in Pak-US relations — know the date, the two delegation leaders and the expected agenda for interview questions on foreign policy.',
    source: 'Dawn',
    sourceUrl: 'https://www.dawn.com/news/2049530',
  },
  {
    id: 'ca-281',
    date: '7 December 2026',
    category: 'National',
    headline: 'Parliament condemns Reko Diq attack; government says it was planned in Afghanistan',
    summary:
      'The National Assembly and the Senate unanimously adopted resolutions condemning the 4 December terrorist attack on the Reko Diq mining project in Balochistan, which killed eight people including three foreign nationals. The resolutions accused India of sponsoring terrorism against Pakistan and urged the United Nations and the international community to act against cross-border terrorism. Minister of State for Interior Talal Chaudhry told the Senate the attack had been planned in Afghanistan and aimed at foreign workers to shake investor confidence.',
    whyItMatters:
      'Parliament speaking with one voice on a security issue is a strong group-discussion point — know what each house resolved and what the government claimed about planning and sponsorship.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1453063-na-senate-seek-global-action-against-terror-elements-behind-reko-diq-attack-not-to-go-unpunished-pm',
  },
  {
    id: 'ca-282',
    date: '6 December 2026',
    category: 'International',
    headline: 'Pakistan presses for Taliban accountability on counter-terrorism at Doha meeting',
    summary:
      'At a meeting of special representatives on Afghanistan in Doha on 6 December, Pakistan’s Special Representative Mohammad Sadiq Khan urged the international community to hold the Taliban to their counter-terrorism commitments with specific and verifiable measures. Pakistan proposed a dedicated counter-terrorism working group, a full list of the Taliban’s commitments and a mechanism to check compliance and border management. The call came days after a UN monitoring report said between 6,000 and 7,000 TTP members were present in Afghanistan.',
    whyItMatters:
      'Know Pakistan’s Doha proposal by name — a counter-terrorism working group — and the UN figure on TTP presence for questions on Afghan policy.',
    source: 'ABNA',
    sourceUrl: 'https://en.abna24.com/news/1898755/Pakistan-at-Doha-Meeting-Called-for-Taliban-s-Accountability',
  },
  {
    id: 'ca-283',
    date: '4 December 2026',
    category: 'National',
    headline: 'UNESCO adds four Sindh sites to World Heritage Tentative List; Pakistan total now 41',
    summary:
      'UNESCO’s World Heritage Centre has added four historical sites in Sindh to its World Heritage Tentative List, taking Pakistan’s total on the list to 41. The new sites are the Jamia Mosque of Khudabad in Dadu, the Khudabad Monuments at Hala in Matiari, the Tomb of Mian Ghulam Shah Kalhoro and the Tombs of the Talpur Mirs. Pakistan’s Permanent Delegate to UNESCO, Ambassador Mumtaz Zahra Baloch, welcomed the decision as an important achievement for the country’s cultural diplomacy.',
    whyItMatters:
      'Heritage and cultural diplomacy can come up in general knowledge — know the four new sites, all in Sindh, and that the Tentative List is the step before full World Heritage nomination.',
    source: 'The Standard',
    sourceUrl: 'https://thestandard.com.pk/pakistan-adds-four-new-sites-to-world-heritage-tentative-list/',
  },
  {
    id: 'ca-284',
    date: '8 December 2026',
    category: 'Defense',
    headline: 'Eleven terrorists killed, four soldiers martyred in Kurram border operation',
    summary:
      'Security forces killed 11 terrorists, including ringleader Mukaram Khan, in a 24-hour engagement along the Pakistan-Afghanistan border in Kurram, the ISPR said on 8 December. Troops detected the movement of a group of Fitna al-Khwarij terrorists on the night of 6–7 December and fought them for more than 24 hours; Mukaram Khan carried a Rs15 million bounty. Four soldiers embraced martyrdom — Lance Naik Riaz Hussain, Lance Naik Insha Ullah Khan, Lance Naik Farman Ullah and Sepoy Saqib Khan — and a sanitisation operation is under way in the area.',
    whyItMatters:
      'Know the names of the martyrs and the ringleader — interviewers often ask about the latest operations and the terms Fitna al-Khwarij and Azm-e-Istehkam.',
    source: 'Islamabad Post',
    sourceUrl: 'https://islamabadpost.com.pk/four-soldiers-martyred-during-24-hour-kurram-firefight-ispr/',
  },
  {
    id: 'ca-285',
    date: '9 December 2026',
    category: 'Defense',
    headline: 'Afghanistan launches retaliatory airstrikes on Balochistan after Pakistani strikes',
    summary:
      'Afghanistan’s Defence Ministry said its forces carried out airstrikes in Balochistan’s Nushki area late on 8 December, targeting a facility linked to Pakistan’s ISI, and claimed 24 Pakistani intelligence and military personnel were killed or wounded. The strikes followed Pakistani airstrikes in Afghanistan on Monday night, which Pakistan said killed more than three dozen militants linked to the 4 December Reko Diq attack. Reuters said it could not independently confirm the Afghan claims, and Pakistan’s military had not immediately commented.',
    whyItMatters:
      'A fast-moving Pakistan-Afghanistan escalation — a likely interview topic; note the claims are unverified and the sequence of events matters more than the numbers.',
    source: 'HK Businesswire (Reuters)',
    sourceUrl: 'https://hkbusinesswire.com/afghan-strikes-target-pakistan-intelligence-site/',
  },
  {
    id: 'ca-286',
    date: '9 December 2026',
    category: 'International',
    headline: 'Pakistan, Australia strengthen security cooperation after Reko Diq attack',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar spoke by phone with Australian Foreign Minister Penny Wong after the 4 December terrorist attack on the Reko Diq mining camp, which killed eight people including Australian national Shane Hudson. Dar conveyed condolences and reaffirmed Pakistan’s commitment to the safety of foreign nationals and investment projects, while Wong condemned the attack and thanked Pakistan’s leadership for visiting the Australian High Commission in Islamabad.',
    whyItMatters:
      'Shows how a security incident becomes a diplomatic issue — know the Reko Diq link, the Australian victim’s name and why protecting foreign workers matters for investment.',
    source: 'The Tribune International',
    sourceUrl: 'https://thetribuneinternational.com/pakistan-and-australia-strengthen-security-cooperation-after-deadly-reko-diq-attack/',
  },
  {
    id: 'ca-287',
    date: '8 December 2026',
    category: 'Sports',
    headline: 'PCB allows extra direct signings for PSL 12 to attract star overseas players',
    summary:
      'The PCB decided on 8 December to allow PSL franchises additional direct signings for the 12th edition of the league, after a meeting chaired by chairman Mohsin Naqvi with PSL CEO Salman Naseer and franchise owners. Six of eight franchises had already used the first direct-signing window, with Australian all-rounder Matthew Short the costliest at Rs91.5 million for RawalPindiz. Player retentions close on 13 January 2027, the auction is on 23 January and PSL 12 runs from 18 March to 2 May 2027.',
    whyItMatters:
      'Sports GK with dates — know the PSL 12 schedule, the auction date and the most expensive direct signing for questions on Pakistan cricket.',
    source: 'Karakurum Times',
    sourceUrl: 'https://www.karakurum.com.pk/sport/pcb-allows-more-direct-signings-psl-12-franchise-meeting-mohsin-naqvi/',
  },
  {
    id: 'ca-288',
    date: '9 December 2026',
    category: 'International',
    headline: 'PM tells US envoy Reko Diq probe points to Afghanistan-based terrorists',
    summary:
      'Prime Minister Shehbaz Sharif told visiting US Under Secretary of State Allison Hooker on 9 December that initial investigations into the Reko Diq attack point to foreign elements and terrorist groups operating from Afghanistan. He thanked the US for condemning the attack, urged closer counterterrorism cooperation, and repeated Pakistan’s offer to facilitate further US-Iran exchanges under the Islamabad MoU. Hooker also met Chief of Defence Forces Field Marshal Asim Munir at GHQ to discuss regional security and counterterrorism.',
    whyItMatters:
      'Pakistan-US counterterrorism talks plus the US-Iran mediation role — a strong group-discussion topic on diplomacy and security.',
    source: 'Centreline',
    sourceUrl: 'https://centreline.com.pk/2026/12/09/initial-probe-points-to-afghanistan-based-terrorists-involvement-in-reko-diq-attack-pm-tells-us-diplomat/',
  },
  {
    id: 'ca-289',
    date: '8 December 2026',
    category: 'National',
    headline: 'Parliament extends governor’s rule in Khyber Pakhtunkhwa until 11 February 2027',
    summary:
      'Parliament’s joint sitting voted on 8 December to extend federal rule in Khyber Pakhtunkhwa for two more months, until 11 February 2027, under Article 234 of the Constitution. Governor Faisal Karim Kundi continues to run the province’s executive administration while the provincial assembly stays in place. The government cited improved security figures, while the opposition called the move unconstitutional.',
    whyItMatters:
      'A live constitutional case — know Article 234, the two-month extension rule and the six-month limit for interview and group-discussion questions.',
    source: 'Asia Daily',
    sourceUrl: 'https://asiadaily.org/news/22521/',
  },
  {
    id: 'ca-290',
    date: '9 December 2026',
    category: 'Economy',
    headline: 'Pakistan, ADB sign $500 million climate and disaster resilience loan',
    summary:
      'Pakistan and the Asian Development Bank signed a $500 million loan agreement on 9 December under the Climate and Disaster Resilience Enhancement Programme. The money is a Contingent Disaster Financing Facility, so it can be drawn quickly after a disaster is declared, and it is split evenly between $250 million concessional and $250 million ordinary capital resources. It is Pakistan’s first such contingent disaster financing arrangement.',
    whyItMatters:
      'Know what contingent disaster financing means and why a climate-vulnerable country needs rapid-access funds — a likely economy question.',
    source: 'PK Revenue',
    sourceUrl: 'https://pkrevenue.com/pakistan-adb-500-million-climate-disaster-resilience-loan/',
  },
  {
    id: 'ca-291',
    date: '9 December 2026',
    category: 'Sports',
    headline: 'Pakistan U19 seal 2-0 series win over England U19',
    summary:
      'Pakistan Under-19 beat England Under-19 by 119 runs in the third Youth ODI at Rawalpindi on 9 December to clinch the three-match series 2-0. Debutant Hammad Asif scored 82 as Pakistan posted 270 for nine, and Mohammad Sayyam took five wickets for 47 as England were bowled out for 151. The first match was washed out and Pakistan won the second by five wickets.',
    whyItMatters:
      'A recent Pakistan sporting win with names and figures — the kind of detail interviewers ask in sports GK.',
    source: 'Cricket World',
    sourceUrl: 'https://www.cricketworld.com/mohammad-sayyam-takes-five-as-pakistan-u19-seal-2-0-series-win/114711.htm',
  },
  {
    id: 'ca-292',
    date: '9 December 2026',
    category: 'Sports',
    headline: 'Sialkot Blues reach Quaid-e-Azam Trophy final after Multan win',
    summary:
      'Sialkot Blues beat Multan by five wickets on 9 December to reach the Quaid-e-Azam Trophy Gold final, recovering from 57 for five to chase 130 at the Shoaib Akhtar Cricket Stadium in Rawalpindi. They will face Peshawar Blues in the final from 13 to 17 December at the same ground.',
    whyItMatters:
      'Pakistan’s premier first-class competition — know the finalists and the final dates for sports GK.',
    source: 'Feature Pakistan',
    sourceUrl: 'https://featurepakistan.com/sialkot-blues-beat-multan-quaid-trophy-final-december-2026/',
  },
  {
    id: 'ca-293',
    date: '10 December 2026',
    category: 'International',
    headline: 'Pakistan, US hold first political consultations in a decade',
    summary:
      'Pakistan and the United States held Bilateral Political Consultations in Islamabad on 10 December, the first formal political dialogue at this level in nearly ten years. The Pakistani delegation was led by Foreign Secretary Asim Iftikhar Ahmad and the US side by Under Secretary of State Allison Hooker. The talks covered trade, investment, energy, critical minerals, counterterrorism and regional stability, and both sides agreed to keep the dialogue going through regular institutional mechanisms.',
    whyItMatters:
      'A landmark reset in Pak-US relations — know the date, the two delegation leaders and the agenda for interview questions on foreign policy.',
    source: 'Ministry of Foreign Affairs',
    sourceUrl: 'https://www.mofa.gov.pk/press-releases/bilateral-political-consultations-between-pakistan-and-the-us',
  },
  {
    id: 'ca-294',
    date: '9 December 2026',
    category: 'International',
    headline: 'Pakistan seeks safeguards against unilateral suspension of water treaties at UN conference',
    summary:
      'At the UN Water Conference in Abu Dhabi, Pakistan asked for international safeguards so that no country can suspend a transboundary water treaty on its own. Climate Change Minister Musadik Malik made the appeal in Pakistan’s national statement on 9 December, and Foreign Office official Faisal Hayat Khan used Pakistan’s right of reply to call India’s decision to hold the Indus Waters Treaty in abeyance a breach of international law. Both pointed to the Court of Arbitration’s award of 31 August 2026, which found the treaty remains fully in force.',
    whyItMatters:
      'The Indus Waters Treaty and the Court of Arbitration ruling are favourite interview topics — know Pakistan’s position and what it asked the UN conference to record.',
    source: 'AnewZ',
    sourceUrl: 'https://anewz.tv/region/south-asia/27991/pakistan-seeks-safeguards-for-shared-rivers-at-un-talks/news',
  },
  {
    id: 'ca-295',
    date: '10 December 2026',
    category: 'Defense',
    headline: 'Four terrorists killed, nine abducted policemen recovered in Orakzai',
    summary:
      'Four terrorists were killed and two policemen injured when a large group attacked the Garaj police checkpost in Orakzai district on the night of 8–9 December. Officials said between 40 and 45 attackers from Fitna al-Khawarij stormed the post, and the 14 policemen on duty fought back for about 40 minutes. The attackers abducted nine policemen, who were later recovered safely after local tribal elders negotiated their release.',
    whyItMatters:
      'Know the sequence — attack, resistance, abduction, negotiated release — and the term Fitna al-Khawarij for questions on the security situation in Khyber Pakhtunkhwa.',
    source: 'Findivoza (Dawn)',
    sourceUrl: 'https://findivoza.com/four-militants-killed-and-nine-abducted-policemen-freed-after-orakzai-checkpost-attack/',
  },
  {
    id: 'ca-296',
    date: '11 December 2026',
    category: 'Economy',
    headline: 'Pakistan holds first open LPG auction to end quota system',
    summary:
      'Pakistan began selling locally produced LPG through open auction on 11 December, replacing the old quota system under which a few companies controlled supplies. All companies licensed by the Oil and Gas Regulatory Authority can take part, and the auction is held in the presence of media representatives. State-owned producers OGDCL, PPL and PARCO have issued tenders under the new system, and the difference between the auction price and the production price will go to the Prime Minister’s Fund for relief to poor people.',
    whyItMatters:
      'A live economic reform — know why the quota system was replaced, who runs the auction and where the extra money goes for economy questions.',
    source: 'Findivoza (ARY News)',
    sourceUrl: 'https://findivoza.com/pakistan-holds-open-lpg-auction-today-to-end-quota-system-but-higher-prices-are-feared/',
  },
  {
    id: 'ca-297',
    date: '10 December 2026',
    category: 'International',
    headline: 'Dar says Pakistan used global uncertainty to push regional peace',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar said Pakistan has used a period of global uncertainty to strengthen its economy and promote peace in the region. Speaking at the closing session of the Islamabad Conclave on 10 December, he said Pakistan helped bring the United States and Iran to the negotiating table directly for the first time in 47 years, leading to the Islamabad Memorandum of Understanding of 18 June 2026. He also said Pakistan should raise its exports to at least $60 billion and called for policy continuity on the economy and counterterrorism.',
    whyItMatters:
      'Pakistan’s mediation role and the Islamabad MoU are strong group-discussion topics — know the claim, the date of the MoU and the $60 billion export target.',
    source: 'Lead Pakistan',
    sourceUrl: 'https://leadpakistan.com.pk/news/pakistan-turns-global-uncertainty-into-opening-for-regional-peace/',
  },

  {
    id: 'ca-298',
    date: '11 December 2026',
    category: 'Economy',
    headline: 'IMF approves about $1.2 billion for Pakistan after two programme reviews',
    summary:
      'The IMF Executive Board completed the fourth review of Pakistan’s Extended Fund Facility and the third review of its Resilience and Sustainability Facility, allowing Pakistan to draw about $1 billion and $205 million respectively. Total disbursements under the two programmes will reach around $6 billion. The Fund noted 3.7 percent growth in FY26 and reserves of $21.5 billion by end-September, while warning that economic risks remain high.',
    whyItMatters:
      'A key economy topic for interview and group discussion — know the EFF and RSF names, the $1.2 billion figure and why reforms are still demanded.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1453763-imf-unlocks-12bn-in-funding-for-pakistan-after-approving-two-programme-reviews',
  },
  {
    id: 'ca-299',
    date: '11 December 2026',
    category: 'International',
    headline: 'Pakistan, UK hold inaugural political dialogue and pledge stronger counterterrorism cooperation',
    summary:
      'Pakistan and the United Kingdom held their first Bilateral Political Dialogue in Islamabad on 10 December and agreed to strengthen counterterrorism cooperation through information sharing, capacity building and coordination at multilateral forums. The UK condemned the recent attack on the Reko Diq mining project in Balochistan. Both sides agreed to make the dialogue an annual mechanism, with the next round in London in 2027.',
    whyItMatters:
      'Useful for foreign-policy questions — know this was the inaugural dialogue, its counterterrorism focus and the 2027 London round.',
    source: 'Islamabad Post',
    sourceUrl: 'https://islamabadpost.com.pk/pakistan-uk-pledge-stronger-counterterrorism-cooperation-at-inaugural-political-dialogue/',
  },
  {
    id: 'ca-300',
    date: '11 December 2026',
    category: 'Economy',
    headline: 'Exports to Afghanistan fall by over $1.3 billion amid border closure, Senate told',
    summary:
      'The Commerce Ministry told the Senate that Pakistan’s exports to Afghanistan fell by $1.3035 billion between October 2025 and October 2026 compared with the previous year, following the closure of key border crossings. No bilateral trade moved through Chaman, Badini and other routes this fiscal year, while only 330 containers worth $19.1 million passed through Torkham. The ministry said reopening the border is a foreign-policy and national-security decision.',
    whyItMatters:
      'Shows the economic cost of the Afghan border closure — a strong group-discussion point linking trade, security and border communities.',
    source: 'CGN Today',
    sourceUrl: 'https://cgntoday.com/news.php?slug=pakistans-exports-to-afghanistan-fall-by-over-13-billion-amid-border-closure&lang=en',
  },
  {
    id: 'ca-301',
    date: '11 December 2026',
    category: 'Defense',
    headline: 'KP Police report fall in security incidents and suicide attacks',
    summary:
      'Khyber Pakhtunkhwa Police reported that the monthly average of security incidents fell from 108 to 97 between 11 October and 3 December, while security-related fatalities declined by 41 percent and suicide and vehicle-borne bomb attacks fell by 69 percent. The Counter Terrorism Department conducted 604 intelligence-based operations between 1 October and 3 December. Attacks targeting police, however, increased during the same period.',
    whyItMatters:
      'Balanced security data for lecturette and interview — quote both the improvement and the rise in attacks on police, not one side only.',
    source: 'The News',
    sourceUrl: 'https://e.thenews.pk/detail?id=525616',
  },
  {
    id: 'ca-302',
    date: '10 December 2026',
    category: 'International',
    headline: 'Pakistan tells UN Security Council it reserves right to self-defence',
    summary:
      'At a UN Security Council meeting on Afghanistan on 10 December, Pakistan’s Permanent Representative Syed Haider Shah urged the Taliban authorities to take concrete and verifiable action against militant groups operating from Afghan territory. He said more than 4,700 Pakistanis had been killed in terrorist attacks emanating from Afghanistan over the past three years. Pakistan, he said, reserves the right to defend itself to protect its citizens and economic interests.',
    whyItMatters:
      'Central to Pakistan-Afghanistan relations questions — know the envoy’s name, the 4,700 figure and the self-defence position.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1453617-pakistan-calls-for-action-against-militant-networks-in-afghanistan',
  },
  {
    id: 'ca-303',
    date: '11 December 2026',
    category: 'Defense',
    headline: 'Interior Minister tells US that 25 militant groups operate from Afghanistan',
    summary:
      'Interior Minister Mohsin Naqvi told visiting US Under Secretary of State Allison Hooker on 11 December that 25 militant organisations were operating from Afghanistan, naming the banned BLA and TTP among them. He warned that closer cooperation among these groups could threaten security beyond the region and urged international action. The two sides also agreed to improve law-enforcement coordination against transnational crimes.',
    whyItMatters:
      'Links Pakistan-US ties with counterterrorism — know the 25-groups claim is Pakistan’s official position and who it was conveyed to.',
    source: 'The Upload Article',
    sourceUrl: 'https://theuploadarticle.org/naqvi-warns-us-25-militant-groups-afghanistan-december-11/',
  },
  {
    id: 'ca-304',
    date: '12 December 2026',
    category: 'National',
    headline: 'CDWP clears Rs268.1 billion development package, sends three big projects to ECNEC',
    summary:
      'The Central Development Working Party cleared 20 development projects worth Rs268.1 billion at a meeting in Islamabad chaired by Planning Minister Ahsan Iqbal. It approved 17 projects costing Rs45.7 billion, including security infrastructure in Khyber Pakhtunkhwa and Balochistan, and recommended three larger projects worth Rs222.4 billion to the Executive Committee of the National Economic Council. The biggest recommended scheme is the revised CASA-1000 transmission line linking Tajikistan and Pakistan, costing Rs117.5 billion.',
    whyItMatters:
      'Know what CDWP and ECNEC do, and that clearance is not final approval for the three biggest projects — a useful distinction in economy and governance questions.',
    source: 'KhabarWire',
    sourceUrl: 'https://khabarwire.com/blog/cdwp-268bn-development-projects-ecnec-2026-12-13/',
  },
  {
    id: 'ca-305',
    date: '12 December 2026',
    category: 'National',
    headline: 'Final nationwide polio campaign of 2026 begins for over 45 million children',
    summary:
      'Pakistan launched its final nationwide polio vaccination campaign of 2026 on 12 December, running to 18 December across 167 districts. More than 400,000 frontline workers will go door to door to give oral polio drops to over 45 million children under five, with Vitamin A for eligible children. The drive is being held at the same time as a campaign in Afghanistan, the other country where wild poliovirus remains endemic.',
    whyItMatters:
      'Polio eradication is a classic national-issue topic — know the campaign dates, the 45 million target and why synchronisation with Afghanistan matters.',
    source: 'Pakistan Polio Eradication Initiative',
    sourceUrl: 'https://www.poliofreepakistan.gov.pk/media-room/media-releases/2749-pakistan-to-launch-final-nationwide-polio-vaccination-campaign-of-2026-from-12-december-to-protect-45-million-children',
  },
  {
    id: 'ca-306',
    date: '12 December 2026',
    category: 'Economy',
    headline: 'Petrol cut to Rs313 and diesel to Rs328 a litre until 14 December',
    summary:
      'The Oil and Gas Regulatory Authority cut petrol by Rs2 to Rs313 per litre and high-speed diesel by Rs4 to Rs328 per litre, effective from 12 December until 14 December. The reduction was notified late on 11 December and was linked to softer international oil prices under the near-daily pricing mechanism. Diesel is widely used in transport and agriculture, so its price affects the cost of moving goods.',
    whyItMatters:
      'Fuel prices connect global oil markets with inflation at home — be ready to explain OGRA, the daily pricing mechanism and the effect on transport costs.',
    source: 'National Courier',
    sourceUrl: 'https://nationalcourier.pk/2026/12/12/petrol-rs313-diesel-rs328-december-12-14-ogra/',
  },
  {
    id: 'ca-307',
    date: '11 December 2026',
    category: 'Defense',
    headline: 'Afghan border crossings to stay closed until security improves, Senate told',
    summary:
      'Parliamentary Affairs Minister Tariq Fazal Chaudhry told the Senate that Pakistan will keep its border crossings with Afghanistan, including those in Balochistan, closed until the security situation improves. He linked the closure to terrorism and cross-border infiltration, while acknowledging the harm to bilateral trade. Pakistan closed the crossings in October 2025 and has repeatedly asked the Taliban authorities to act against militant sanctuaries.',
    whyItMatters:
      'A key Pakistan-Afghanistan question — present the security reason and the trade cost together, in a balanced way, for group discussion.',
    source: 'The Sun Report',
    sourceUrl: 'https://thesunreport.com/article/pakistan-to-keep-afghan-border-crossings-shut-until-security-improves-573826/',
  },
  {
    id: 'ca-308',
    date: '11 December 2026',
    category: 'Sports',
    headline: 'Pakistan Women U19 beat Thailand by 86 runs in Asia Cup opener',
    summary:
      'Pakistan opened the ACC Women’s U19 Asia Cup in Dubai with an 86-run win over Thailand on 11 December. Aqsa Habib scored an unbeaten 47 from 29 balls as Pakistan posted 139 for seven, and Rozina Akram took three wickets for 12 runs as Thailand were restricted to 53 for eight. Aqsa was named player of the match.',
    whyItMatters:
      'A recent Pakistan sporting result with names and figures — useful detail for sports GK and for showing awareness of women’s cricket.',
    source: 'Cricket World',
    sourceUrl: 'https://www.cricketworld.com/aqsa-habib-powers-pakistan-to-86-run-win-in-women-s-u19-asia-cup-opener/114742.htm',
  },
  {
    id: 'ca-309',
    date: '12 December 2026',
    category: 'Defense',
    headline: 'Eight soldiers and a civilian killed in Lasbela convoy ambush, BLA claims attack',
    summary:
      'Militants ambushed a military convoy in Lasbela district of Balochistan on Saturday, killing eight soldiers and a civilian and wounding eight other soldiers and two civilians, AFP reported citing security officials. The Balochistan Liberation Army claimed responsibility for the attack. It came days after the 4 December attack on the Reko Diq mining project in the same province.',
    whyItMatters:
      'Balochistan security is a major interview and group-discussion topic — link the Lasbela ambush with the Reko Diq attack and the threat to economic projects and convoys.',
    source: 'The Daily Jagran (AFP)',
    sourceUrl: 'https://www.thedailyjagran.com/world/news/balochistan-ambush-kills-eight-pakistani-soldiers-days-after-reko-diq-mine-attack-10339688',
  },
  {
    id: 'ca-310',
    date: '13 December 2026',
    category: 'Defense',
    headline: 'Six militants, including a key commander, killed in KP operations',
    summary:
      'Security forces killed six militants in separate operations in Khyber Pakhtunkhwa under the Azm-e-Istehkam vision, security sources said on 13 December. In the Dadam sector of North Waziristan, forces foiled an infiltration attempt from across the Pakistan-Afghanistan border and killed Fitna al-Khawarij commander Mujeeb-ur-Rehman. Five more militants were killed in the Krapa area of Kohat, where their hideouts were destroyed.',
    whyItMatters:
      'Know Azm-e-Istehkam, the Dadam infiltration attempt and why cross-border militancy from Afghanistan is central to Pakistan’s security questions.',
    source: 'CGN Today',
    sourceUrl: 'https://cgntoday.com/news.php?slug=six-militants-killed-in-security-operations-across-kp-including-key-fitna-al-khawarij-commander&lang=en',
  },
  {
    id: 'ca-311',
    date: '13 December 2026',
    category: 'Defense',
    headline: 'Two CTD head constables killed in Shangla during polio campaign',
    summary:
      'Two Counter Terrorism Department head constables, Fazal Hadi and Mujeeb Khan, were shot dead in the Kabalgram area of Shangla district on Sunday while monitoring security for the nationwide polio campaign. Police cordoned off the area and began a search for the attackers, who had not been named. The polio drive runs from 12 to 18 December and aims to reach more than 45 million children across 167 districts.',
    whyItMatters:
      'Links counterterrorism with a national health challenge — be ready to explain why polio teams and their security staff are targeted.',
    source: 'khabr.pk',
    sourceUrl: 'https://khabr.pk/en/news/two-ctd-head-constables-killed-shangla-polio-campaign',
  },
  {
    id: 'ca-312',
    date: '13 December 2026',
    category: 'International',
    headline: 'Pakistan, US agree to hold regular annual political consultations',
    summary:
      'Pakistan and the United States have agreed to develop a mechanism for regular political consultations on an annual basis, Pakistan’s Ambassador to the US, Dr Rizwan Saeed Sheikh, told The News on Sunday. The understanding was reached during US Under Secretary of State Allison Hooker’s visit to Islamabad last week. Talks focused on counterterrorism and economic cooperation, and both sides expressed concern over militant groups operating from safe havens in Afghanistan.',
    whyItMatters:
      'Pakistan-US relations are a frequent interview topic — know the annual consultation mechanism, Hooker’s visit and the shared concern over Afghan safe havens.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1454232-pakistan-us-agree-on-regular-political-engagement',
  },
  {
    id: 'ca-313',
    date: '13 December 2026',
    category: 'International',
    headline: 'Dr Richard Montgomery to replace Jane Marriott as British high commissioner',
    summary:
      'The United Kingdom has appointed Dr Richard Montgomery as its next high commissioner to Pakistan, replacing Jane Marriott, who will move to another diplomatic post. Montgomery will take up the appointment in January 2027. Marriott, who took up her assignment in Islamabad in July 2023, was the first woman to serve as the UK’s high commissioner to Pakistan.',
    whyItMatters:
      'Diplomatic appointments are common GK questions — know both names, the January 2027 handover and Marriott’s first-woman distinction.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1454224-richard-montgomery-new-uk-hc-to-pakistan',
  },
  {
    id: 'ca-314',
    date: '12 December 2026',
    category: 'National',
    headline: 'Pakistan presents National Health Compact at Tokyo UHC forum',
    summary:
      'Pakistan presented its National Health Compact at the Universal Health Coverage Forum in Tokyo on 12 December, with Federal Health Minister Syed Mustafa Kamal reaffirming the aim of healthcare for all citizens without financial hardship. The Compact’s four pillars are integrated primary healthcare, sustainable health, digital health and innovation, and health workforce development. Pakistan aims to raise its UHC coverage index to 70 by 2030 and reduce out-of-pocket health expenditure to 40 percent.',
    whyItMatters:
      'Health is a core national-issue topic — know the Compact, its four pillars and the 2030 targets for lecturette and interview.',
    source: 'Ministry of Foreign Affairs',
    sourceUrl: 'https://www.mofa.gov.pk/press-releases/federal-health-minister-syed-mustafa-kamal-participates-in-uhc-high-level-forum-in-tokyo?mission=tokyo',
  },
  {
    id: 'ca-315',
    date: '13 December 2026',
    category: 'Economy',
    headline: 'Balochistan CM hopes Reko Diq operations resume within a year',
    summary:
      'Balochistan Chief Minister Sarfraz Bugti said on 13 December that the province would succeed in reassuring Barrick Gold and restoring Reko Diq operations within a year. He said the federal government is in contact with the company over security and the provincial government will soon hold talks to review the security memorandum of understanding. Bugti said security forces had saved more than 1,500 lives during the 4-5 December attack on the project camp.',
    whyItMatters:
      'Reko Diq links minerals, foreign investment and security — know Barrick Gold, the security MoU review and the one-year resumption hope.',
    source: 'PakistanPoint',
    sourceUrl: 'https://www.pakistanpoint.com/en/story/2310665/barrick-golds-reko-diq-operations-to-resume-within-a.html',
  },
  {
    id: 'ca-316',
    date: '14 December 2026',
    category: 'Defense',
    headline: 'CDF Munir stresses army-police synergy against terrorism at Peshawar Corps HQ',
    summary:
      'Field Marshal Syed Asim Munir, Chief of Army Staff and Chief of Defence Forces, visited Corps Headquarters Peshawar on 14 December and was briefed on the security situation, intelligence-based operations and operational preparedness in Khyber Pakhtunkhwa. According to ISPR, he said close coordination and synergy among the Pakistan Army, police and other law enforcement agencies remain critical to countering terrorist threats. He also stressed sustained vigilance, robust intelligence sharing and proactive security measures.',
    whyItMatters:
      'A ready-made answer on how Pakistan fights terrorism — joint army, police and LEA coordination, not the army alone.',
    source: 'Sabah News (ISPR statement)',
    sourceUrl: 'https://sabahnews.net/english/news/close-coordination-and-synergy-among-the-pak-army-police-and-all-other-leas-remain-critical-to-countering-terrorist-threats-field-marshal/',
  },
  {
    id: 'ca-317',
    date: '14 December 2026',
    category: 'National',
    headline: 'Federal Apex Committee reviews KP security; 362 militants killed in two months, officials say',
    summary:
      'Prime Minister Shehbaz Sharif chaired a Federal Apex Committee meeting at Governor House Peshawar on 14 December to review security, governance and development in Khyber Pakhtunkhwa two months after governor’s rule was imposed. Adviser to the Governor on Information Samar Haroon Bilour said terrorist incidents had declined significantly and 362 militants had been killed in joint operations by the Pakistan Army, police and Counter-Terrorism Department. She also said 706 ghost employees had been dismissed from government departments.',
    whyItMatters:
      'KP security and governor’s rule are hot GD topics — know the Apex Committee, the 362 figure and who reported it.',
    source: 'Lead Pakistan',
    sourceUrl: 'https://leadpakistan.com.pk/news/kp-govt-to-ensure-implementation-of-apex-committee-decisions-samar-bilour/',
  },
  {
    id: 'ca-318',
    date: '14 December 2026',
    category: 'International',
    headline: 'Chinese envoy condemns Reko Diq attack, reaffirms support for Pakistan counterterrorism',
    summary:
      'Chinese Ambassador Jiang Zaidong called on Deputy Prime Minister and Foreign Minister Ishaq Dar at the Ministry of Foreign Affairs on 14 December. The two sides discussed bilateral cooperation, coordination in multilateral fora and regional developments. Ambassador Jiang condemned the terrorist attack on the Reko Diq mining project and reaffirmed China’s continued support for Pakistan’s counter-terrorism efforts, while Dar thanked China for its solidarity.',
    whyItMatters:
      'Shows the all-weather partnership in action — link China ties, CPEC-era investment security and counterterrorism in one answer.',
    source: 'Press Information Department',
    sourceUrl: 'https://pid.gov.pk/site/press_detail/35257',
  },
  {
    id: 'ca-319',
    date: '13 December 2026',
    category: 'International',
    headline: 'Pakistan, Egypt coordinate ahead of R4 and R4+E4 meetings in Berlin',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar spoke by telephone with Egyptian Foreign Minister Badr Abdelatty about regional developments ahead of the R4 and R4+E4 meetings scheduled in Berlin. The R4 brings together Pakistan, Egypt, Saudi Arabia and Turkiye, while the E4 adds France, Germany, Italy and the United Kingdom. Abdelatty also repeated President Abdel Fattah el-Sisi’s invitation for Prime Minister Shehbaz Sharif to visit Egypt, with the visit being arranged for 2027.',
    whyItMatters:
      'R4 and R4+E4 are new-format names interviewers may test — know the member countries and the Berlin meeting.',
    source: 'Shafaqna Pakistan (Express Tribune)',
    sourceUrl: 'https://pakistan.shafaqna.com/EN/344466',
  },
  {
    id: 'ca-320',
    date: '15 December 2026',
    category: 'Economy',
    headline: 'Petrol cut to Rs311 and diesel to Rs323 a litre for 15 December',
    summary:
      'The Oil and Gas Regulatory Authority cut the ex-depot price of petrol by Rs2 to Rs311 a litre and high-speed diesel by Rs5 to Rs323 a litre for 15 December. The regulator linked the reductions to global market developments, Platts pricing, premiums and incidental costs based on a seven-day rolling average. Government levies and fixed profit margins remain unchanged.',
    whyItMatters:
      'Fuel prices feed inflation and transport costs — a simple, current example for any economy lecturette.',
    source: 'Business Recorder (via PSX)',
    sourceUrl: 'https://psx.org.pk/news/petrol-price-cut-by-rs2-hsds-by-rs5-2716609',
  },
  {
    id: 'ca-321',
    date: '15 December 2026',
    category: 'Defense',
    headline: 'Pasni attack: 10 civilians and a soldier martyred, six terrorists killed',
    summary:
      'Security forces killed six terrorists, including a woman, during a clearance operation in Pasni tehsil of Gwadar district on 15 December, ISPR said. The attackers then opened indiscriminate fire on civilians on the Coastal Highway, martyring ten people and injuring three others, and damaged a bank and several vehicles. Sepoy Mushtaq, 25, from Sharda Valley in Azad Jammu and Kashmir, embraced shahadat, while four soldiers including an officer were injured; ISPR said the Azm-e-Istehkam counter-terrorism campaign would continue at full pace.',
    whyItMatters:
      'Balochistan security is a likely GD topic — know Pasni, Gwadar, Azm-e-Istehkam and speak about civilian martyrs with respect.',
    source: 'Daily The Province (ISPR statement)',
    sourceUrl: 'https://dailytheprovince.com/six-terrorists-killed-in-gwadar-operation-ispr/',
  },
  {
    id: 'ca-322',
    date: '15 December 2026',
    category: 'Defense',
    headline: 'Pakistan Army concludes its first-ever drone competition',
    summary:
      'The first Pakistan Army drone competition, held from 1 to 15 December, concluded on 15 December with Field Marshal Syed Asim Munir, COAS and CDF, presenting awards to the winning teams. ISPR said drone operators, manufacturers and technical teams tested indigenous unmanned aerial systems, counter-drone technology, swarm operations and loitering munitions under realistic battlefield conditions. The military called it a significant step towards tactical proficiency in modern drone warfare.',
    whyItMatters:
      'Modern warfare means drones — know UAS, counter-UAS, swarms and loitering munitions, and that the systems shown were indigenous.',
    source: 'Daily Times',
    sourceUrl:
      'https://dailytimespk.com/pakistan-army-concludes-first-drone-competition-showcases-indigenous-uas-capabilities/',
  },
  {
    id: 'ca-323',
    date: '14 December 2026',
    category: 'International',
    headline: 'Pakistan, Iran, China and Russia agree more frequent Afghan consultations',
    summary:
      'Special representatives of Pakistan, Iran, China and Russia met in Tehran on 14 December as the Quadrilateral Contact Group on Afghanistan and agreed to strengthen regional coordination and consult more often. Pakistan, represented by Ambassador Mohammad Sadiq, urged the Taliban administration to take concrete and verifiable action against militant groups operating from Afghan territory. The Taliban administration was not represented at the talks.',
    whyItMatters:
      'Afghanistan policy is core interview material — know the four Quadrilateral Contact Group members and Pakistan’s demand for verifiable action.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1454348-at-tehran-meeting-pakistan-calls-for-crackdown-on-militant-groups-in-afghanistan',
  },
  {
    id: 'ca-324',
    date: '15 December 2026',
    category: 'International',
    headline: 'Pakistan sends 30th Gaza relief consignment; total aid reaches 2,927 tonnes',
    summary:
      'The National Disaster Management Authority dispatched 100 tonnes of relief supplies for Gaza on 15 December on Prime Minister Shehbaz Sharif’s directives, in collaboration with Alkhidmat Foundation. The special flight from Lahore carried ready-to-eat food, tents and tarpaulins for families hit by severe weather and displacement. With this 30th consignment, Pakistan’s total humanitarian assistance to Palestine has reached 2,927 tonnes.',
    whyItMatters:
      'Palestine questions need facts, not slogans — know NDMA, the 30th consignment and the 2,927-tonne total.',
    source: 'WE News',
    sourceUrl:
      'https://wenewsenglish.com/pakistan-sends-30th-gaza-aid-shipment-as-humanitarian-assistance-reaches-2927-tonnes/',
  },
  {
    id: 'ca-325',
    date: '16 December 2026',
    category: 'National',
    headline: 'Nation marks 12th anniversary of APS Peshawar tragedy',
    summary:
      'Pakistan marked twelve years since the 16 December 2014 terrorist attack on Army Public School Peshawar, in which children, teachers and staff were martyred. President Asif Ali Zardari said the attack united the nation against violent extremism and called for sustained, coordinated implementation of the National Action Plan. Prime Minister Shehbaz Sharif reaffirmed that complete eradication of terrorism remains the nation’s top priority.',
    whyItMatters:
      'Every ISSB candidate must know APS Peshawar, 16 December 2014 and the National Action Plan that followed — answer with respect and resolve.',
    source: 'Lead Pakistan',
    sourceUrl:
      'https://leadpakistan.com.pk/news/president-pays-tribute-to-aps-martyrs-on-12th-anniversary-of-peshawar-tragedy/',
  },
  {
    id: 'ca-326',
    date: '15 December 2026',
    category: 'Economy',
    headline: 'BISP quarterly payment to rise to Rs18,000 from January 2027',
    summary:
      'Federal Minister Syed Imran Ahmed Shah told the Senate on 15 December that quarterly Benazir Income Support Programme payments will rise from Rs14,500 to Rs18,000 from January 2027. He said 10.2 million beneficiaries would receive assistance through digital wallets, with around eight million SIM cards already issued so women need not stand in long queues. The payment had earlier risen from Rs10,000 to Rs13,500 and then Rs14,500.',
    whyItMatters:
      'Social protection is a favourite national-issue topic — know BISP, the Rs18,000 quarterly figure and the digital-wallet shift.',
    source: 'PakistanPoint',
    sourceUrl:
      'https://www.pakistanpoint.com/en/story/2312208/bisp-quarterly-payment-to-rise-to-rs18000-from-january.html',
  },
  {
    id: 'ca-327',
    date: '16 December 2026',
    category: 'Defense',
    headline: 'Eleven terrorists killed in North Waziristan intelligence-based operation',
    summary:
      'Security forces killed 11 terrorists of Fitna al-Khawarij in an intelligence-based operation in the Datta Khel area of North Waziristan, ISPR said on 16 December. The operation on 15 December was part of sustained operations around Mir Ali and Tappi, and weapons and ammunition were recovered. ISPR said sanitisation operations would continue under the Azm-e-Istehkam counter-terrorism campaign.',
    whyItMatters:
      'Know the terms IBO, Fitna al-Khawarij and Azm-e-Istehkam — counter-terrorism operations are a core ISSB interview and lecturette topic.',
    source: 'Lead Pakistan',
    sourceUrl:
      'https://leadpakistan.com.pk/news/11-terrorists-killed-in-north-waziristan/',
  },
  {
    id: 'ca-328',
    date: '16 December 2026',
    category: 'International',
    headline: 'Ishaq Dar leaves for Berlin for R4 and R4+E4 ministerial meetings',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar departed for Berlin for Regional Four (R4) and R4+E4 ministerial meetings on 17 and 18 December, the Foreign Office said. The R4 — Pakistan, Saudi Arabia, Türkiye and Egypt — will meet first, then hold a second joint session with France, Germany, Italy and the United Kingdom. The talks will focus on Middle East developments and stronger diplomatic coordination.',
    whyItMatters:
      'Memorise the R4 and E4 memberships — Pakistan’s mediation diplomacy is a likely group-discussion and interview subject.',
    source: 'Pakistan TV',
    sourceUrl: 'https://pakistantv.com/article/r4-e4-berlinmeeting',
  },
  {
    id: 'ca-329',
    date: '16 December 2026',
    category: 'Economy',
    headline: 'State Bank receives about $1.2 billion from IMF under two programmes',
    summary:
      'The State Bank of Pakistan said it received SDR 913.8 million, about $1.2 billion, from the IMF on 15 December under the Extended Fund Facility and the Resilience and Sustainability Facility. The amount will appear in foreign exchange reserves for the week ending 18 December. Total disbursements under the two arrangements have now reached around $6 billion.',
    whyItMatters:
      'Be ready to explain EFF, RSF and why reserves matter — IMF programme questions are standard in ISSB current-affairs rounds.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1454643-sbp-receives-12bn-from-imf-under-two-loan-programmes',
  },
  {
    id: 'ca-330',
    date: '16 December 2026',
    category: 'National',
    headline: 'PM Shehbaz and Bilawal agree to take national matters forward by consensus',
    summary:
      'Prime Minister Muhammad Shehbaz Sharif met PPP Chairman Bilawal Bhutto Zardari at the Prime Minister’s House on 16 December to discuss national and political matters. The Prime Minister’s Office said consultation on major national issues would continue and matters would be taken forward through consensus. The meeting came amid debate over proposals for new provinces, on which the PPP conveyed its reservations.',
    whyItMatters:
      'The new-provinces debate tests balanced views — present arguments for and against administrative units without partisan language.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1454799-bilawal-led-delegation-meets-shehbaz-ppp-given-no-assurance-on-new-provinces-sana',
  },
  {
    id: 'ca-331',
    date: '17 December 2026',
    category: 'Economy',
    headline: 'Petrol cut to Rs306 and diesel to Rs315 a litre from 17 December',
    summary:
      'The federal government reduced petrol by Rs5 to Rs306 a litre and high-speed diesel by Rs4 to Rs315 a litre, under an OGRA notification effective 17 December. The regulator said the revised ex-depot prices follow the petroleum pricing mechanism approved by the government. OGRA now publishes daily petroleum prices so international oil movements pass to consumers more quickly.',
    whyItMatters:
      'Fuel prices link inflation, transport costs and OGRA’s role — a practical economy topic for lecturettes.',
    source: 'Lead Pakistan',
    sourceUrl:
      'https://leadpakistan.com.pk/news/govt-reduces-petrol-price-by-rs5-per-litre-diesel-by-rs4/',
  },
  {
    id: 'ca-332',
    date: '15 December 2026',
    category: 'Sports',
    headline: 'Fatima Sana stars as Pakistan women beat West Indies in first ODI',
    summary:
      'Pakistan captain Fatima Sana took 3 for 47 and scored an unbeaten 77 as Pakistan beat West Indies by five wickets in the first ODI in Roseau on 15 December. Chasing 242, Pakistan recovered through an unbroken 130-run sixth-wicket stand between Sana and Najiha Alvi, who made 62 not out. The win gave Pakistan a 1-0 lead in the three-match series.',
    whyItMatters:
      'Women’s cricket achievements show leadership under pressure — useful, positive material for interview and group discussion.',
    source: 'ESPNcricinfo',
    sourceUrl:
      'https://www.cricinfo.com/series/pakistan-women-in-west-indies-2026-27-1564605/west-indies-women-vs-pakistan-women-1st-odi-1564611/match-report',
  },
  {
    id: 'ca-333',
    date: '17 December 2026',
    category: 'Defense',
    headline: 'CDF Munir stresses indigenous defence production at Karachi Shipyard',
    summary:
      'Chief of Defence Forces and Chief of Army Staff Field Marshal Asim Munir visited Karachi Shipyard and Engineering Works and Malir Industrial Park on 16 December, ISPR said. He was briefed on shipbuilding, submarine construction and repair work, and stressed indigenous defence production, inter-services synergy and technological advancement. At Malir, he joined the groundbreaking of the first 100 industrial units in the 2,190-acre park.',
    whyItMatters:
      'Self-reliance in defence production and jointness between services are classic ISSB interview and lecturette themes — know KSEW and the CDF role.',
    source: 'The News Lark',
    sourceUrl: 'https://www.thenewslark.com/archives/27667',
  },
  {
    id: 'ca-334',
    date: '17 December 2026',
    category: 'International',
    headline: 'UN General Assembly adopts Pakistan self-determination resolution by consensus',
    summary:
      'The UN General Assembly adopted by consensus Pakistan’s resolution on the universal realisation of the right of peoples to self-determination during its 81st session, the Foreign Office said. The text reaffirms the right of peoples under colonial rule, foreign occupation and alien domination to decide their political status. Islamabad said the principle remains relevant to Jammu and Kashmir and Palestine.',
    whyItMatters:
      'Kashmir and Palestine questions must cite the UN Charter and self-determination principle calmly, with facts rather than slogans.',
    source: 'The Diplomatic Insight',
    sourceUrl:
      'https://thediplomaticinsight.com/general-assembly-adopts-pakistan-sponsored-resolution-right-self-determination/',
  },
  {
    id: 'ca-335',
    date: '17 December 2026',
    category: 'International',
    headline: 'Pakistan and China hold sixth maritime cooperation dialogue',
    summary:
      'Pakistan and China reaffirmed stronger maritime cooperation at the sixth round of their dialogue on maritime cooperation, calling it a key pillar of their All-Weather Strategic Cooperative Partnership. The talks covered maritime security, port development, marine ecology, disaster prevention and marine science and technology. Both sides agreed to hold the seventh round in China in 2027.',
    whyItMatters:
      'Pakistan-China ties go beyond CPEC roads — be ready to discuss Gwadar, ports and Indian Ocean maritime security.',
    source: 'Daily Ittehad',
    sourceUrl:
      'https://dailyittehad.com.pk/news/2026/12/17/pakistan-china-reaffirm-commitment-to-strengthening-maritime-cooperation/',
  },
  {
    id: 'ca-336',
    date: '17 December 2026',
    category: 'National',
    headline: 'Federal Constitutional Court suspends Punjab local polls schedule',
    summary:
      'The Federal Constitutional Court suspended the Election Commission schedule for the first phase of Punjab local government elections, which had set polling for 7 February 2027 in 21 districts and 3,161 union councils. A two-member bench headed by Chief Justice Amin-ud-Din Khan heard a petition arguing the Punjab Local Government Act 2025 does not devolve real political, administrative and financial powers as Article 140A requires. Notices were issued to the attorney general and advocate general Punjab.',
    whyItMatters:
      'Local government and Article 140A are core civics for ISSB — explain devolution in balanced, non-partisan words.',
    source: 'Voicepk.net',
    sourceUrl:
      'https://en.voicepk.net/2026/12/fcc-suspends-punjab-local-government-poll-schedule/',
  },
  {
    id: 'ca-337',
    date: '17 December 2026',
    category: 'National',
    headline: 'Support framework for terror victims notified, IHC told',
    summary:
      'The Interior Ministry told the Islamabad High Court that the Policy Framework for Support Package to Persons Martyred or Injured in Terrorism-Related Incidents, 2026 was notified on 14 December after cabinet approval. The court directed Islamabad’s chief commissioner to complete verified victim data and the ministry to process compensation cases immediately once it is received. Compliance reports are due by the next hearing on 23 December.',
    whyItMatters:
      'Caring for martyrs’ families and victims is part of national resolve — know how the state formalises that support.',
    source: 'The Sun Report',
    sourceUrl:
      'https://thesunreport.com/article/ihc-directs-action-on-framework-for-terror-victims-compensation-615619/',
  },
  {
    id: 'ca-338',
    date: '17 December 2026',
    category: 'Economy',
    headline: 'IMF and State Bank call for reforms to lift foreign investment',
    summary:
      'An IMF official told the 26th Zahid Husain Memorial Lecture at the State Bank that tax incentives alone will not close Pakistan’s foreign investment gap, and fiscal discipline and institutions matter more. Governor Jameel Ahmad said foreign capital is needed to expand productive capacity, create jobs and diversify exports. Net FDI was $1.13 billion in the first five months of fiscal 2027, while the FDI stock equals 8.9 percent of GDP against a peer median of 24 percent.',
    whyItMatters:
      'FDI, exports and structural reform are standard economy topics — link investment to jobs and foreign exchange, not just loans.',
    source: 'Independent Pakistan',
    sourceUrl:
      'https://independent-pakistan.com/news/imf-says-tax-breaks-wont-fix-pakistans-foreign-investment-gap/',
  },
  {
    id: 'ca-339',
    date: '17 December 2026',
    category: 'International',
    headline: 'Dar and Miliband discuss next UN secretary-general selection',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar discussed the election of the next UN secretary-general with British Foreign Secretary Ed Miliband, the Foreign Office said. The talks came amid Security Council deadlock over a successor to Antonio Guterres, whose term ends on 31 December. Both sides stressed continued consultations and close coordination at the United Nations.',
    whyItMatters:
      'Know how the UN secretary-general is chosen and Pakistan’s current Security Council role — a likely current-affairs question.',
    source: 'TerraMonitor',
    sourceUrl:
      'https://terramonitor.org/article/1778/dpm-dar-ed-miliband-discuss-next-un-chief-selection',
  },
  {
    id: 'ca-340',
    date: '18 December 2026',
    category: 'Defense',
    headline: 'CDF Munir reviews readiness at Karachi Corps and Hyderabad Garrison',
    summary:
      'Chief of Defence Forces and Chief of Army Staff Field Marshal Asim Munir visited Headquarters Karachi Corps and met officers and troops at Hyderabad Garrison on 17 December, ISPR said. He was briefed on the security environment and operational preparedness, and praised coordination between the armed forces, police and law enforcement agencies. He stressed combat readiness, high training standards and discipline.',
    whyItMatters:
      'Know the CDF role and why joint coordination between army, police and civil agencies matters for internal security — a likely interview theme.',
    source: 'South Asian Wire',
    sourceUrl:
      'https://southasianwire.com/wire/2026/12/18/cdf-munir-stresses-combat-readiness-high-training-standards-during-karachi-hyderabad-visits',
  },
  {
    id: 'ca-341',
    date: '18 December 2026',
    category: 'International',
    headline: 'R4 and E4 ministers in Berlin call for safe Hormuz and Bab al-Mandab navigation',
    summary:
      'The foreign ministers of the R4 — Pakistan, Türkiye, Egypt and Saudi Arabia — and the E4 — France, Germany, Italy and the United Kingdom — met in Berlin on 18 December for their second joint meeting. Their statement backed diplomacy to prevent Gulf escalation and called for free, safe navigation through the Strait of Hormuz and Bab al-Mandab, plus an end to attacks on civilian infrastructure and commercial vessels. They agreed to meet again in Egypt in early 2027.',
    whyItMatters:
      'Memorise R4 and E4 members and why Hormuz matters for Pakistan’s energy imports — strong group-discussion material.',
    source: 'Republic of Türkiye Ministry of Foreign Affairs',
    sourceUrl:
      'https://www.mfa.gov.tr/joint-statement-of-r4-e4-berlin-18-december-2026.en.mfa',
  },
  {
    id: 'ca-342',
    date: '17 December 2026',
    category: 'Defense',
    headline: 'Pakistan extends airspace ban on Indian aircraft to 24 January 2027',
    summary:
      'The Pakistan Airports Authority issued a new Notice to Airmen on 17 December extending the ban on Indian-registered aircraft and aircraft owned, operated or leased by Indian airlines or operators until 24 January 2027. The restriction also covers military flights. Pakistan first closed its airspace to Indian aircraft on 23 April 2025 after heightened tensions following the Pahalgam attack.',
    whyItMatters:
      'A live Pak-India issue — know what a NOTAM is, when the ban began, and its cost in longer routes for Indian carriers.',
    source: 'TechJuice',
    sourceUrl: 'https://www.techjuice.pk/pakistan-extends-airspace-ban-on-indian-aircraft/',
  },
  {
    id: 'ca-343',
    date: '18 December 2026',
    category: 'International',
    headline: 'Pakistan warns UN settlements are making two-state solution a geographical impossibility',
    summary:
      'Pakistan’s Permanent Representative to the UN, Ambassador Syed Haider Shah, told the Security Council that Israeli settlement expansion and Palestinian displacement in the occupied West Bank are pushing a two-state solution towards geographical impossibility. Speaking as the Council marked ten years since Resolution 2334, he called for a complete halt to settlement activity. He also backed full implementation of Resolution 2803 and a contiguous Palestinian state with Al-Quds Al-Sharif as its capital.',
    whyItMatters:
      'Palestine questions need Resolution 2334, Resolution 2803 and Pakistan’s stated position — calm facts, not slogans.',
    source: 'Islamabad Post',
    sourceUrl:
      'https://islamabadpost.com.pk/pakistan-warns-israeli-settlements-risk-making-mideast-two-state-solution-a-geographical-impossibility/',
  },
  {
    id: 'ca-344',
    date: '18 December 2026',
    category: 'Defense',
    headline: 'Security forces foil road blockade attempt in Chaghi, two terrorists killed',
    summary:
      'Security forces foiled an attempt by terrorists to block a road and disrupt peace in Balochistan’s Chaghi district, killing two terrorists and injuring another. The timely intervention prevented the group from creating unrest in the area. Security forces reaffirmed their resolve to maintain peace and stability in the region.',
    whyItMatters:
      'Balochistan security and protection of roads and development projects are recurring ISSB lecturette topics — discuss causes and solutions in balance.',
    source: 'Khyber Chronicles',
    sourceUrl:
      'https://khyberchronicles.pk/security-forces-foil-terrorists-road-blockade-attempt-in-chaghi/',
  },
  {
    id: 'ca-345',
    date: '18 December 2026',
    category: 'International',
    headline: 'Pakistan seeks concrete world action on terrorism from Afghanistan',
    summary:
      'Foreign Office spokesperson Sajjad Haider Khan said a UN Security Council Monitoring Team report names the Tehreek-e-Taliban Pakistan as the most active terrorist group operating from Afghan territory, with an estimated 6,000 to 7,000 fighters, and records continued Afghan Taliban support. He asked the international community to move from concern to concrete, coordinated action. Pakistan expects credible, sustained and verifiable action from the Afghan Taliban and reserves its right to self-defence under the UN Charter, he added.',
    whyItMatters:
      'Know the TTP threat, the UN monitoring report and Pakistan’s self-defence position — central to Afghanistan and counter-terrorism questions.',
    source: 'PakistanPoint',
    sourceUrl:
      'https://www.pakistanpoint.com/en/story/2315430/pakistan-cites-un-report-on-ttp-in-afghanistan-reserve.html',
  },
  {
    id: 'ca-346',
    date: '18 December 2026',
    category: 'Defense',
    headline: 'Pakistan demands real justice for attacks on UN peacekeepers',
    summary:
      'Pakistan told the UN Security Council that attacks on peacekeepers must lead to real investigations and prosecutions under Resolution 2823, not only paperwork. Ambassador Syed Haider Shah said accountability is about deterrence, peacekeeper safety and the credibility of UN peacekeeping. He noted more than 270,000 Pakistani peacekeepers have served under the UN flag and 183 have died in the cause of peace.',
    whyItMatters:
      'Pakistan’s peacekeeping record is a proud, factual answer for interviews — know the 270,000 served and 183 martyred figures.',
    source: 'Islamabad Post',
    sourceUrl:
      'https://islamabadpost.com.pk/at-unsc-pakistan-demands-real-justice-for-peacekeepers-killers-ensure-safety/',
  },
  {
    id: 'ca-347',
    date: '19 December 2026',
    category: 'Defense',
    headline: 'Seven terrorists killed in Kech and Kharan operations',
    summary:
      'Security forces killed seven terrorists in two successive counter-terrorism operations in Balochistan. Five were killed in the mountainous area between Bodigg and Faqir Chat in Mand tehsil of Kech district, and two more in a separate targeted operation in Kharan. The operations are part of continued efforts to disrupt terrorist networks and deny them hideouts in the province.',
    whyItMatters:
      'Balochistan counter-terrorism and denying terrorist hideouts are frequent lecturette topics — link security with development and local peace.',
    source: 'Khyber Chronicles',
    sourceUrl:
      'https://khyberchronicles.pk/balochistan-under-decisive-counterterrorism-offensive-back-to-back-operations-in-kech-and-kharan-leave-seven-terrorists-eliminated/',
  },
  {
    id: 'ca-348',
    date: '19 December 2026',
    category: 'International',
    headline: 'Pakistan condemns BSF firing that killed farmer near Kasur',
    summary:
      'The Foreign Office condemned what it called unprovoked firing by India’s Border Security Force near Kasur on 17 December, in which Aslam, a farmer from Nagar Amanpura village, was martyred. Pakistan said preliminary findings showed no evidence he was armed or had crossed the border, and rejected infiltration claims. Islamabad demanded a transparent Indian inquiry, accountability and maximum restraint by border forces.',
    whyItMatters:
      'Pakistan-India border tensions and protection of civilians under international law are core interview and group discussion material.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1455296-pakistan-denounces-civilian-killing-in-unprovoked-indian-bsf-firing-along-kasur-border',
  },
  {
    id: 'ca-349',
    date: '19 December 2026',
    category: 'International',
    headline: 'Pakistan sends 100 tonnes of relief to cyclone-hit Maldives',
    summary:
      'Pakistan dispatched a special cargo flight carrying 100 tonnes of humanitarian relief for communities in the Maldives affected by Cyclone Kaani, which struck on 11 December. The consignment was sent by the National Disaster Management Authority with the Foreign Ministry on the prime minister’s directives. A send-off ceremony was held at Islamabad International Airport, presided over by Climate Change Minister Musadik Malik.',
    whyItMatters:
      'Humanitarian diplomacy and Pakistan-Maldives ties show Pakistan’s soft power — useful for foreign policy questions.',
    source: 'South Asian Wire',
    sourceUrl:
      'https://southasianwire.com/wire/2026/12/19/pakistan-dispatches-100-tonnes-of-relief-to-cyclone-hit-maldives',
  },
  {
    id: 'ca-350',
    date: '19 December 2026',
    category: 'International',
    headline: 'Partners condemn Reko Diq attack as Pakistan steps up outreach',
    summary:
      'The Foreign Office said several international partners condemned the terrorist attack on the Reko Diq mining project and reaffirmed support for Pakistan’s counter-terrorism efforts. Foreign Minister Ishaq Dar spoke with counterparts from Canada, the European Union, South Africa, Australia and the United Kingdom between 5 and 9 December. Pakistan and the United States also reaffirmed sustained counter-terrorism cooperation in consultations in Islamabad on 10 December.',
    whyItMatters:
      'Know Reko Diq’s importance, protection of foreign investment and Pakistan’s counter-terrorism diplomacy for interview questions.',
    source: 'South Asian Wire',
    sourceUrl:
      'https://southasianwire.com/wire/2026/12/19/pakistan-steps-up-diplomatic-outreach-after-reko-diq-attack-secures-international-support-fo',
  },
  {
    id: 'ca-351',
    date: '19 December 2026',
    category: 'Economy',
    headline: 'Prime Minister fuel relief scheme to conclude on 20 December',
    summary:
      'The Ministry of Information Technology and Telecommunication said the Prime Minister’s Fuel Relief Scheme would conclude on 20 December. Tokens already issued for motorcycles and rickshaws can be used until 27 December, and those for cars up to 800cc until 30 December. The ministry said the scheme, launched on 13 September amid high fuel prices, benefited 20 million families.',
    whyItMatters:
      'Fuel subsidies, IMF conditions and targeted relief for the poor are likely economy lecturette topics — present both relief and fiscal cost.',
    source: 'Centreline',
    sourceUrl:
      'https://centreline.com.pk/2026/12/19/govt-fuel-subsidy-scheme-to-end-on-dec-20-it-ministry/',
  },
  {
    id: 'ca-352',
    date: '20 December 2026',
    category: 'National',
    headline: 'Pakistan commits to IMF on enhancing NAB autonomy',
    summary:
      'Pakistan has committed to the International Monetary Fund, under a structural benchmark, to enhance the autonomy of the National Accountability Bureau. Amendments to the NAB Ordinance are to be submitted to parliament by the end of January 2027, aimed at an open and merit-based selection process for senior management. Pakistan also committed to publishing NAB investigation and prosecution rules and annual enforcement statistics.',
    whyItMatters:
      'Accountability, corruption and IMF governance reforms are regular group discussion topics — know what NAB autonomy means in practice.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1455468-pakistan-commits-to-imf-on-enhancing-nab-autonomy',
  },

  {
    id: 'ca-353',
    date: '20 December 2026',
    category: 'Defense',
    headline: 'Twelve Gul Bahadur militants killed in North Waziristan operation',
    summary:
      'Security forces killed 12 militants linked to the Gul Bahadur Group in an intelligence-based operation in the Kharkamar area of North Waziristan. The operation was launched after intelligence reports pointed to militant presence and activity in the area. Intelligence-led operations are continuing to disrupt militant networks near the Afghan border.',
    whyItMatters:
      'Counter-terrorism in Khyber Pakhtunkhwa, intelligence-based operations and border security are core ISSB interview topics.',
    source: 'CGN Today',
    sourceUrl:
      'https://cgntoday.com/news.php?slug=12-militants-of-gul-bahadur-group-killed-in-intelligence-based-operation-in-north-waziristan&lang=en',
  },
  {
    id: 'ca-354',
    date: '20 December 2026',
    category: 'Defense',
    headline: 'Security forces foil infiltration attempt in Lower Kurram',
    summary:
      'Security forces thwarted an infiltration attempt near the Pakistan-Afghanistan border in Lower Kurram, killing three militants. The report said the group allegedly planned terrorist activity in Kurram and Kohat, and identified one of those killed as a serving Afghan Army member, though that identity has not been independently verified. Pakistan has repeatedly asked Afghan authorities to stop their territory being used for attacks on Pakistan.',
    whyItMatters:
      'Cross-border terrorism from Afghanistan is a likely group discussion topic — separate verified facts from unverified claims when you speak.',
    source: 'CGN Today',
    sourceUrl:
      'https://cgntoday.com/news.php?slug=3-militants-killed-as-security-forces-foil-infiltration-in-lower-kurram-afghan-army-personnel-among-them&lang=en',
  },
  {
    id: 'ca-355',
    date: '20 December 2026',
    category: 'International',
    headline: 'Four Pakistanis killed in attack in Iran, Foreign Office says',
    summary:
      'The Foreign Office said four Pakistani nationals were killed and two others seriously injured in an attack in Iran’s Sistan and Baluchestan province. Pakistan’s diplomatic mission in Iran sought consular access to the injured and is coordinating their treatment and the repatriation of the victims’ remains. Islamabad called for a thorough investigation to bring those responsible to justice.',
    whyItMatters:
      'Protection of Pakistanis abroad and Pakistan-Iran border security are useful foreign policy points for interview preparation.',
    source: 'Centreline',
    sourceUrl:
      'https://centreline.com.pk/2026/12/20/four-pakistanis-killed-in-cowardly-attack-in-irans-sistan-and-baluchestan-fo/',
  },
  {
    id: 'ca-356',
    date: '20 December 2026',
    category: 'International',
    headline: 'Dar concludes Berlin visit after talks with seven foreign ministers',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar concluded his Berlin visit after bilateral talks with the foreign ministers of Turkiye, Saudi Arabia, Egypt, Germany, France, the United Kingdom and Italy. He also took part in the R-4, R-4/E-4 and OIC-Arab League Gaza Contact Group meetings, covering Palestine, the Strait of Hormuz and Bab al-Mandab. The visit also marked 75 years of Pakistan-Germany diplomatic relations.',
    whyItMatters:
      'Know what the R-4 and E-4 formats are and Pakistan’s position on Gaza and maritime security for lecturette questions.',
    source: 'PakistanPoint',
    sourceUrl:
      'https://www.pakistanpoint.com/en/story/2316483/ishaq-dar-ends-berlin-visit-after-meetings-with-seven-f.html',
  },
  {
    id: 'ca-357',
    date: '20 December 2026',
    category: 'National',
    headline: 'Psychologists to serve family and GBV courts in all 35 divisions',
    summary:
      'Chief Justice Yahya Afridi decided to institutionalise psychosocial support in Family Courts and Gender-Based Violence Courts across Pakistan from 1 January 2027. The Law and Justice Commission of Pakistan will finance one qualified psychologist in each of the country’s 35 administrative divisions, including Islamabad. The service is meant to give women and children counselling, emotional support and help with recovery during court proceedings.',
    whyItMatters:
      'Access to justice, women’s rights and judicial reform are strong group discussion topics — know the 35-division and 1 January 2027 details.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1455467-cjp-moves-to-make-justice-system-friendly-for-women-children',
  },
  {
    id: 'ca-358',
    date: '21 December 2026',
    category: 'International',
    headline: 'PM Shehbaz begins two-day official visit to Oman',
    summary:
      'Prime Minister Shehbaz Sharif began a two-day official visit to Oman on 21 December at the invitation of Sultan Haitham bin Tariq, accompanied by Foreign Minister Ishaq Dar and senior cabinet members. The visit coincides with 55 years of Pakistan-Oman diplomatic relations and includes talks on the full range of bilateral ties. The prime minister will also inaugurate the Pakistan-Oman Business Forum to strengthen trade and investment links.',
    whyItMatters:
      'Pakistan’s Gulf relations, trade diplomacy and the Pakistani community in Oman are useful foreign policy material.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1455683-pm-embarks-on-two-day-official-visit-to-oman-today',
  },
  {
    id: 'ca-359',
    date: '21 December 2026',
    category: 'Economy',
    headline: 'IMF pushes Pakistan for sweeping tax reforms',
    summary:
      'The IMF urged Pakistan to carry out broad tax reforms after the Tajir Dost scheme fell short of its revenue targets. Its proposals include phasing out exemptions, unifying GST administration between the federation and provinces, and gradually equalising income tax rates for salaried and non-salaried individuals. Tax revenue has risen from 10.6 to 12.6 per cent of GDP since FY24, but collections were still about Rs230 billion short by the end of November.',
    whyItMatters:
      'Tax base broadening, GST reform and IMF conditions are likely economy lecturette topics — present both revenue needs and public burden.',
    source: 'The Sun Report',
    sourceUrl:
      'https://thesunreport.com/article/imf-pushes-govt-for-sweeping-tax-reforms-637557/',
  },
  {
    id: 'ca-360',
    date: '21 December 2026',
    category: 'Defense',
    headline: 'Pakistan presents evidence of Indian role in Reko Diq attack',
    summary:
      'DG ISPR Lt Gen Ahmed Sharif Chaudhry and Foreign Secretary Asim Iftikhar Ahmad told a joint briefing in Islamabad that investigators had found concrete evidence of Indian involvement and use of Afghan soil in the 4-5 December attack on the Reko Diq mining project in Balochistan. They said the evidence, including audio intercepts, was first shared with foreign diplomats and defence attaches, and vowed that all facilitators would be brought to justice. Nine people were killed in the attack, including foreign nationals.',
    whyItMatters:
      'Transnational terrorism, the RAW-TTP-BLA nexus claim and Pakistan-Afghanistan tensions are very likely interview and lecturette topics — state the official position factually.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1455870-concrete-proof-of-indian-role-use-of-afghan-soil-in-reko-diq-attack-uncovered',
  },
  {
    id: 'ca-361',
    date: '21 December 2026',
    category: 'International',
    headline: 'Pakistan and Oman agree to expand economic and defence ties',
    summary:
      'Prime Minister Shehbaz Sharif and Sultan Haitham bin Tarik agreed in Muscat to implement the protocol of the eighth Pakistan-Oman Joint Ministerial Commission, held in Islamabad in October, and to boost business-to-business links and joint ventures. Talks covered trade, investment, food security, connectivity, defence and security, information technology and artificial intelligence, energy, education and health. The visit was the first such high-level engagement in 16 years, and the Sultan accepted an invitation to visit Pakistan.',
    whyItMatters:
      'Pakistan-Gulf relations and economic diplomacy are core foreign policy material — know the Joint Ministerial Commission and the sectors covered.',
    source: 'Dawn (via TerraMonitor)',
    sourceUrl:
      'https://terramonitor.org/article/5024/pakistan-oman-seek-to-expand-economic-ties',
  },
  {
    id: 'ca-362',
    date: '21 December 2026',
    category: 'Defense',
    headline: 'Defence production authority bill deferred in National Assembly',
    summary:
      'The National Assembly deferred consideration of the Defence Industrial Production and Regulatory Authority of Pakistan Bill, 2026 after the PPP and JUI-F opposed it. Deputy Speaker Syed Ghulam Mustafa Shah postponed the bill until Wednesday, and JUI-F recommended sending it to the standing committee for further discussion. The proposed authority would regulate defence industrial production in Pakistan.',
    whyItMatters:
      'Defence production and self-reliance in arms manufacturing are good lecturette themes — know that regulation of the defence industry is under parliamentary debate.',
    source: 'Dawn (via The Pharma Guide)',
    sourceUrl:
      'https://thepharmaguide.com/2026/12/22/ppp-jui-f-oppose-defence-production-authority-bill-in-national-assembly/',
  },
  {
    id: 'ca-363',
    date: '21 December 2026',
    category: 'National',
    headline: 'Senate alarmed as 1.87 million professionals leave Pakistan in 2024-26',
    summary:
      'The Senate expressed grave concern over brain drain after official figures showed nearly 1.87 million professionals left Pakistan between 2024 and 2026, including thousands of doctors, engineers, IT experts, accountants and educationists. A resolution urged the government to introduce a National Talent Retention and Engagement Policy and improve pay, career prospects and facilities for public-sector professionals.',
    whyItMatters:
      'Brain drain is a classic group discussion topic — discuss causes and solutions in a balanced way, with the 1.87 million figure.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1455871-senate-concerned-as-1-87m-professionals-leave-country-in-2024-26',
  },
  {
    id: 'ca-364',
    date: '22 December 2026',
    category: 'Economy',
    headline: 'Diesel cut by Re1 to Rs313, petrol unchanged at Rs301',
    summary:
      'The federal government reduced high-speed diesel by Re1 per litre to Rs313 while keeping petrol unchanged at Rs301 per litre, according to an OGRA notification. The revised prices took effect on 22 December 2026 under the government-approved petroleum pricing mechanism.',
    whyItMatters:
      'Everyday-economy awareness — interviewers check whether you follow fuel prices that affect ordinary citizens and transport costs.',
    source: 'Centreline',
    sourceUrl:
      'https://centreline.com.pk/2026/12/21/govt-cuts-diesel-price-by-re1-per-litre-keeps-petrol-unchanged/',
  },
  {
    id: 'ca-365',
    date: '21 December 2026',
    category: 'Sports',
    headline: 'Sahibzada Farhan hits record 16 sixes in 41-ball century',
    summary:
      'Pakistan T20I captain Sahibzada Farhan scored 124 off 47 balls with a record 16 sixes, the most by a Pakistan batter in a T20 innings, as Peshawar Panthers chased 166 in 10.3 overs against Azad Jammu and Kashmir Jaguars in the National T20 Cup Silver at Peshawar. His century came off 41 balls, the second-fastest in National T20 Cup history, and was his 10th T20 century — only Babar Azam, with 13, has more among Pakistan batters.',
    whyItMatters:
      'A landmark sporting record — know the 16 sixes, 41-ball century and 10 T20 hundreds figures if sports come up in the interview.',
    source: 'Cricket World',
    sourceUrl:
      'https://www.cricketworld.com/sahibzada-farhan-hits-41-ball-century-in-national-t20-cup-silver/114931.htm',
  },
  {
    id: 'ca-366',
    date: '22 December 2026',
    category: 'Defense',
    headline: '278th Corps Commanders Conference vows accountability for Reko Diq attack',
    summary:
      'The 278th Corps Commanders Conference at GHQ Rawalpindi, chaired by Chief of Army Staff and Chief of Defence Forces Field Marshal Syed Asim Munir, vowed that all those behind the 4-5 December terrorist attack on the Reko Diq mining camp in Chagai would be fully accounted for. According to ISPR, the forum reaffirmed Pakistan\'s right to defend its people against transnational terrorism emanating from Afghan soil and said counterterrorism operations would continue until the entire terror ecosystem is dismantled.',
    whyItMatters:
      'A top ISPR development — know the 278th CCC, the Reko Diq attack, and Pakistan\'s stated position on terrorism from Afghan soil for interview and group discussion.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1455907-top-commanders-warn-afghan-taliban-regime-over-sheltering-terrorist-groups',
  },
  {
    id: 'ca-367',
    date: '22 December 2026',
    category: 'International',
    headline: 'Pakistan and Oman sign 15 MoUs during PM Shehbaz visit to Muscat',
    summary:
      'Pakistan and Oman signed 15 memoranda of understanding at the end of Prime Minister Shehbaz Sharif\'s two-day visit to Muscat on 21-22 December, covering areas including transport, ports, trade, food security and labour. The two sides also signed terms of reference for a preferential trade agreement, providing a framework for further talks to expand bilateral trade.',
    whyItMatters:
      'Pakistan\'s Gulf ties and Gwadar-linked port cooperation are common interview topics — know the 15 MoUs and the preferential trade agreement framework.',
    source: 'The Standard',
    sourceUrl:
      'https://thestandard.com.pk/pakistan-oman-sign-15-mous-to-strengthen-bilateral-cooperation/',
  },
  {
    id: 'ca-368',
    date: '22 December 2026',
    category: 'International',
    headline: 'Pakistan rejects India delimitation laws as they apply to Kashmir',
    summary:
      'Pakistan categorically rejected India\'s recent constitutional and legislative amendments on delimitation and legislative representation as they apply to Indian Illegally Occupied Jammu and Kashmir. Foreign Office spokesperson Ambassador Sajjad Haider Khan said Jammu and Kashmir is an internationally recognised disputed territory on the UN Security Council agenda since 1948, and no unilateral Indian measure can alter its status or prejudice Kashmiris\' right to self-determination.',
    whyItMatters:
      'Kashmir is a guaranteed ISSB topic — state Pakistan\'s position with the UN Security Council and self-determination points clearly.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1455909-no-indian-law-can-change-iiojks-disputed-status-islamabad-warns-new-delhi',
  },
  {
    id: 'ca-369',
    date: '21 December 2026',
    category: 'Economy',
    headline: 'CPEC 15th JCC sets January 2027 Long-Term Plan launch',
    summary:
      'Pakistan and China agreed at the 15th CPEC Joint Cooperation Committee meeting on 21 December to launch the CPEC Long-Term Plan in January 2027, review progress every month, and turn decisions into time-bound work plans within 30 days. China also agreed to finance the 95.11-kilometre Karakoram Highway Phase-IIA realignment, while Pakistan set a goal of raising exports to China to US$30 billion a year by 2035.',
    whyItMatters:
      'CPEC 2.0 is a core lecturette theme — know the January 2027 plan launch, monthly reviews, Karakoram Highway realignment and the $30 billion export target.',
    source: 'CPEC Secretariat',
    sourceUrl: 'http://cpec.gov.pk/news/348',
  },
  {
    id: 'ca-370',
    date: '21 December 2026',
    category: 'International',
    headline: 'Pakistan condemns Houthi attack on Saudi Arabia Jazan port',
    summary:
      'Pakistan strongly condemned the Houthi attack on Jazan Port in Saudi Arabia, which killed a Filipino national and injured several others, and extended condolences to the bereaved family. Islamabad reiterated its solidarity with Saudi Arabia and support for measures the Kingdom takes to safeguard its sovereignty, territorial integrity and security.',
    whyItMatters:
      'Pakistan-Saudi ties and Red Sea security come up in interviews — know Pakistan\'s stated solidarity position and the Jazan port incident.',
    source: 'Ministry of Foreign Affairs',
    sourceUrl:
      'https://www.mofa.gov.pk/press-releases/pakistan-strongly-condemns-the-houthi-attack-on-jazan-port-in-kingdom-of-saudi-arabia',
  },
  {
    id: 'ca-371',
    date: '22 December 2026',
    category: 'National',
    headline: 'Law minister calls for national emergency over population growth',
    summary:
      'Law Minister Azam Nazeer Tarar called for a national emergency over Pakistan\'s rising population at a parliamentary forum in Islamabad, warning it could become a ticking time bomb. With population around 250 million growing at 2.55 percent a year, he urged coordinated federal and provincial action, stronger measures against child marriage, and free compulsory education for girls.',
    whyItMatters:
      'Population is a classic group discussion topic — use the 250 million and 2.55 percent figures and discuss solutions in a balanced way.',
    source: 'Press Information Department',
    sourceUrl: 'https://pid.gov.pk/site/press_detail/35365',
  },
  {
    id: 'ca-372',
    date: '23 December 2026',
    category: 'Economy',
    headline: 'Petrol raised by Re1 to Rs302, diesel unchanged at Rs313',
    summary:
      'The federal government raised petrol by Re1 per litre to Rs302 while keeping high-speed diesel unchanged at Rs313 per litre, according to an OGRA notification. The new rates took effect on Wednesday, 23 December 2026.',
    whyItMatters:
      'Everyday-economy awareness — interviewers check whether you follow fuel prices affecting ordinary citizens and transport costs.',
    source: 'Centreline',
    sourceUrl:
      'https://centreline.com.pk/2026/12/22/govt-hikes-petrol-price-by-re1-per-litre-keeps-diesel-unchanged/',
  },
  {
    id: 'ca-373',
    date: '23 December 2026',
    category: 'Defense',
    headline: 'Security forces kill 20 terrorists in Balochistan operations: ISPR',
    summary:
      'Security forces killed 20 terrorists in intelligence-based operations in Balochistan Harnai and Kech districts between 19 and 21 December, ISPR said on 23 December. Five were killed in Kech, where weapons, ammunition and 7.55 tonnes of narcotics worth Rs456 million were recovered, while 15 were killed in Harnai after forces intercepted an armed group. ISPR said the counterterrorism campaign under Azm-e-Istehkam would continue at full pace.',
    whyItMatters:
      'Know Azm-e-Istehkam and the Harnai-Kech operations — counterterrorism in Balochistan is a likely interview and group discussion topic.',
    source: 'Daily Meezan',
    sourceUrl:
      'https://dailymeezan.com/security-forces-kill-20-terrorists-in-balochistan-ibos-ispr/',
  },
  {
    id: 'ca-374',
    date: '23 December 2026',
    category: 'Defense',
    headline: 'Pakistan strikes militant hideouts in Paktika, Kabul claims retaliation',
    summary:
      'Pakistan said its airstrikes on two militant hideouts in Afghanistan Paktika province on 23 December killed 19 militants, including wanted commanders, under Operation Ghazab Lil-Haq, according to Information Minister Attaullah Tarar. The UN mission in Afghanistan confirmed at least eight civilian deaths and 19 injuries in Barmal district, while Kabul said 12 civilians were killed and later claimed a retaliatory strike in North Waziristan, which Reuters could not independently verify.',
    whyItMatters:
      'Pakistan-Afghanistan tensions and cross-border terrorism are core ISSB topics — present both sides figures carefully and note what is unverified.',
    source: 'Terror Monitor',
    sourceUrl:
      'https://terrormonitor.com/post/pakistan-says-19-militants-killed-in-airstrikes-on-afghanistans-paktika-province',
  },
  {
    id: 'ca-375',
    date: '23 December 2026',
    category: 'Economy',
    headline: 'IMF says reforms could lift Pakistan GDP by 3 to 5 percent',
    summary:
      'The IMF said in its report The Payoffs from Structural Reforms that major reforms in governance, trade and business regulation could raise Pakistan GDP level by 3 to 5 percent over the medium term, with investment up 7 to 11 percent and real exports up 5 to 6 percent. It noted real GDP per capita grew only 1.6 percent a year from 2001 to 2025, against about 5 percent in Bangladesh, India and Vietnam.',
    whyItMatters:
      'Economy lecturettes need hard figures — use the 1.6 percent per capita growth and 3 to 5 percent reform gain numbers with balance.',
    source: 'Pakistan Observer',
    sourceUrl:
      'https://pakobserver.com.pk/top-stories/imf-says-reforms-could-lift-pakistan-gdp-by-5pc/',
  },
  {
    id: 'ca-376',
    date: '23 December 2026',
    category: 'National',
    headline: 'ECNEC approves Pakistan Space Center and PAKSAT-2 satellite',
    summary:
      'The Executive Committee of the National Economic Council, chaired by Deputy Prime Minister Ishaq Dar, approved the establishment of the Pakistan Space Center and the PAKSAT-2 Satellite System on 23 December, alongside development projects across the provinces. Approvals also included the report on raising Mangla Dam in Azad Jammu and Kashmir and the Eastbay Expressway at Gwadar in Balochistan.',
    whyItMatters:
      'Space technology and SUPARCO-related progress impress in interviews — know PAKSAT-2 and the Space Center approval as national development points.',
    source: 'Press Information Department',
    sourceUrl: 'https://pid.gov.pk/site/press_detail/35381',
  },
  {
    id: 'ca-377',
    date: '24 December 2026',
    category: 'Economy',
    headline: 'Petrol and diesel both raised by Re1 to Rs303 and Rs314',
    summary:
      'Petrol price was increased by Re1 per litre to Rs303 and high-speed diesel by Re1 to Rs314 per litre, effective 24 December 2026, according to an OGRA press release. The revision follows the government petroleum pricing mechanism.',
    whyItMatters:
      'Everyday-economy awareness — interviewers check whether you follow fuel prices affecting ordinary citizens and transport costs.',
    source: 'Mettis Global',
    sourceUrl:
      'https://mettisglobal.news/MG-Morning-Breeze-Updates-to-Skim-before-Market-65857',
  },
  {
    id: 'ca-378',
    date: '24 December 2026',
    category: 'Defense',
    headline: 'Senate passes bill for single defence industry regulator',
    summary:
      'The Senate on 24 December passed the Defence Industrial Production and Regulatory Authority of Pakistan Bill 2026, a day after the National Assembly approved it, and the bill now awaits presidential assent. It would bring public and private defence producers under one authority, with the Ministry of Defence Production merged into the new authority or the Defence Division. Establishments covered include Pakistan Ordnance Factories, Heavy Industries Taxila and Pakistan Aeronautical Complex.',
    whyItMatters:
      'Defence production is a favourite interview area — know that Pakistan is moving its arms industry under one regulator, and name POF, HIT and PAC as examples.',
    source: 'PSX Bazaar',
    sourceUrl:
      'https://www.psxbazaar.com/news/defence-production-bill-sails-through-senate-following-passage-by-na-65562',
  },
  {
    id: 'ca-379',
    date: '24 December 2026',
    category: 'International',
    headline: 'Pakistan, Saudi Arabia discuss next Makkah Defence Alliance meeting',
    summary:
      'Deputy Prime Minister and Foreign Minister Ishaq Dar spoke by phone with Saudi Foreign Minister Prince Faisal bin Farhan Al Saud on 24 December, the Foreign Office said. They discussed bilateral cooperation, stronger trade and investment ties with Gulf countries, and Middle East developments. Both sides also discussed convening the next meeting of the Makkah Alliance for Defence in the near future and agreed to remain in close contact.',
    whyItMatters:
      'The Makkah Alliance with Saudi Arabia and Turkiye is a likely group-discussion topic on Pakistan defence ties — know its members and that its next meeting is being planned.',
    source: 'Press Information Department',
    sourceUrl: 'https://pid.gov.pk/site/press_detail/35397',
  },
  {
    id: 'ca-380',
    date: '24 December 2026',
    category: 'National',
    headline: 'Suicide bombing at Khyber funeral kills at least 27',
    summary:
      'A suicide bomber attacked mourners at a funeral in Qambar Khel village in Khyber Pakhtunkhwa on 24 December, killing at least 27 people and wounding about 20, police and rescue officials said. The provincial government spokesperson confirmed the death toll after visiting a hospital. Provincial police blamed the attack on Khawarij, the term officials use for the Pakistani Taliban and allied militant groups.',
    whyItMatters:
      'Internal security and militancy in Khyber Pakhtunkhwa come up in interviews — be ready to discuss the threat calmly, with facts and possible solutions.',
    source: 'Associated Press (via WCMU)',
    sourceUrl:
      'https://www.wcmu.org/national-world-news/2026-12-24/suicide-bomber-kills-27-people-wounds-about-20-at-a-funeral-in-northwestern-pakistan',
  },
  {
    id: 'ca-381',
    date: '25 December 2026',
    category: 'National',
    headline: 'Pakistan marks Quaid-e-Azam 150th birth anniversary',
    summary:
      'Pakistan is observing the 150th birth anniversary of Quaid-e-Azam Muhammad Ali Jinnah on 25 December 2026 with a public holiday and official ceremonies. The State Bank said a Rs150 commemorative coin has been issued for the anniversary and will be available at its exchange counters from 28 December. Pakistan Post is also issuing a set of 15 commemorative stamps with historical photographs from Jinnah’s life and the Pakistan Movement.',
    whyItMatters:
      'Quaid-e-Azam’s life, his motto of faith, unity and discipline, and the Pakistan Movement are core ISSB interview and lecturette material.',
    source: 'KhabarWire',
    sourceUrl: 'https://khabarwire.com/blog/quaid-e-azam-150th-birth-anniversary-2026-12-25/',
  },
  {
    id: 'ca-382',
    date: '23 December 2026',
    category: 'Sports',
    headline: 'Sohail Adnan wins US Junior Open under-15 squash title',
    summary:
      'Pakistan’s Muhammad Sohail Adnan won the boys under-15 title at the 2026 US Junior Open Squash Championships in Philadelphia, held from 19 to 23 December. The tournament drew 1,014 players from 48 nations, and the ten age-group titles were shared between the United States, Egypt and Pakistan. Adnan beat Egypt’s Malek Ahmed in straight games in the final, while Pakistan’s Mahnoor Ali took bronze in the girls under-15 event.',
    whyItMatters:
      'Squash is Pakistan’s historic strength — a young international title is a good positive example for sports and youth lecturettes.',
    source: 'US Squash',
    sourceUrl: 'https://ussquash.org/2026/12/usa-egypt-and-pakistan-claim-u-s-junior-open-titles/',
  },
  {
    id: 'ca-383',
    date: '25 December 2026',
    category: 'Economy',
    headline: 'Petrol raised by Rs2 to Rs305, diesel unchanged at Rs314',
    summary:
      'The government raised the petrol price by Rs2 per litre to Rs305 while keeping high-speed diesel unchanged at Rs314 per litre, under an OGRA notification effective 25 December 2026. The revised prices will remain in effect until Monday, 28 December.',
    whyItMatters:
      'Fuel prices affect transport and daily costs — interviewers check whether you follow everyday economic news, not only defence headlines.',
    source: 'Pakistan Observer',
    sourceUrl: 'https://pakobserver.com.pk/business/pakistan-petrol-price-increased-rs305-december-25/',
  },
  {
    id: 'ca-384',
    date: '24 December 2026',
    category: 'International',
    headline: 'Pakistan rejects Indian criticism of Paktika strikes',
    summary:
      'The Foreign Office on 24 December rejected India’s criticism of its counterterrorism strikes in Afghanistan Paktika province, calling the remarks misleading and unwarranted. Islamabad said the operations targeted terrorist infrastructure, not the Afghan people, and reaffirmed respect for sovereignty under the UN Charter. It also questioned India’s silence over the earlier Reko Diq attack.',
    whyItMatters:
      'Pakistan-Afghanistan militancy and Pakistan-India tensions are central group-discussion topics — know both the security claim and the diplomatic position.',
    source: 'The Herald Today',
    sourceUrl:
      'https://theheraldtoday.com/pakistan/pakistan-rejects-india-criticism-afghanistan-counterterrorism-strikes',
  },
  {
    id: 'ca-385',
    date: '25 December 2026',
    category: 'International',
    headline: 'World nations condemn Bara funeral bombing',
    summary:
      'Saudi Arabia, Qatar, Bahrain, Turkiye, China, Russia, France, the United Kingdom, the OIC and the UN Secretary-General condemned the suicide bombing at funeral prayers in Bara, Khyber district. Statements issued on Friday expressed solidarity with Pakistan and condolences for the victims’ families. The UN called for those responsible to be held accountable.',
    whyItMatters:
      'International support for Pakistan’s counterterrorism effort is useful interview material — name friendly countries and bodies that stood with Pakistan.',
    source: 'CDS News (via Dawn)',
    sourceUrl:
      'https://cdsnews.com/article/countries-condemn-deadly-bombing-at-funeral-prayers-in-pakistan-651674/',
  },
  {
    id: 'ca-386',
    date: '25 December 2026',
    category: 'Economy',
    headline: 'SBP reserves rise to $22.55 billion after IMF inflow',
    summary:
      'State Bank of Pakistan reserves rose by $703 million to $22.55 billion in the week ended 18 December, central bank data released on Thursday showed. The rise followed a $1.2 billion IMF disbursement under the Extended Fund Facility and Resilience and Sustainability Facility, even after external debt repayments. Total liquid reserves reached $27.63 billion, covering 3.84 months of imports.',
    whyItMatters:
      'Reserves, IMF programmes and import cover are favourite economy questions — know the latest figures and what import cover means.',
    source: 'khabr.pk',
    sourceUrl: 'https://khabr.pk/en/news/sbp-reserves-rise-703-million-imf-inflow',
  },
  {
    id: 'ca-387',
    date: '25 December 2026',
    category: 'National',
    headline: 'PM announces Quaid-e-Azam Academy at Mazar-e-Quaid',
    summary:
      'Prime Minister Shehbaz Sharif announced a new Quaid-e-Azam Academy within the premises of Mazar-e-Quaid in Karachi during a special federal cabinet meeting on 25 December. The planned building will house a museum, library and research centre under one roof. It is meant for research and promotion of Quaid-e-Azam’s life, vision and political philosophy.',
    whyItMatters:
      'Quaid-e-Azam’s vision, unity faith discipline, and national institutions are core ISSB lecturette and interview material.',
    source: 'PakistanPoint',
    sourceUrl:
      'https://www.pakistanpoint.com/en/story/2320355/pm-shehbaz-announces-new-quaid-e-azam-academy-at-mazar.html',
  },
  {
    id: 'ca-388',
    date: '25 December 2026',
    category: 'National',
    headline: 'Pakistan closes Al Jazeera Islamabad bureau',
    summary:
      'Pakistan said on 25 December that Al Jazeera could no longer operate its Islamabad office without meeting regulatory requirements, after the Board of Investment said its 2016 and 2017 liaison-office permits had expired. Information Minister Attaullah Tarar said legal action was taken despite repeated reminders. Al Jazeera condemned the closure as an escalation against press freedom and sought its reversal.',
    whyItMatters:
      'Media freedom, foreign media rules and information warfare can arise in group discussion — present both the government and network positions fairly.',
    source: 'Associated Press (via Malaysia Talks)',
    sourceUrl:
      'http://tech.malaysiantalks.com/story/pakistan-closes-al-jazeeras-islamabad-bureau-over-regulatory-issues/r148847251',
  },
  {
    id: 'ca-389',
    date: '25 December 2026',
    category: 'Defense',
    headline: 'Armed Forces reaffirm commitment to Quaid-e-Azam vision',
    summary:
      'Pakistan armed forces paid tribute to Quaid-e-Azam Muhammad Ali Jinnah on his 150th birth anniversary, reaffirming commitment to his vision of a strong, sovereign, democratic and prosperous Pakistan, ISPR said. Field Marshal Syed Asim Munir, Admiral Naveed Ashraf, Air Chief Marshal Zaheer Ahmed Baber Sidhu and General Syed Aamer Raza paid homage on behalf of the armed forces. The leadership also extended Christmas greetings and stressed equality, religious tolerance and peaceful coexistence.',
    whyItMatters:
      'Know the three service chiefs by name and link faith, unity and discipline to the armed forces role in interview answers.',
    source: 'Daily Times',
    sourceUrl: 'https://dailytimespk.com/armed-forces-reaffirm-commitment-to-quaids-vision/',
  },
  {
    id: 'ca-390',
    date: '26 December 2026',
    category: 'Defense',
    headline: 'Khawaja Asif warns situation could lead to confrontation with India',
    summary:
      'Defence Minister Khawaja Asif warned on 26 December that the prevailing situation, marked by a wave of terrorist attacks, could lead to a confrontation with India. He said Pakistan did not wish to initiate a war, but any aggression would be met with a much stronger and more decisive response than in the past. He also said there was no longer any possibility of negotiations with Kabul and that Pakistan could not trust the intentions of either India or Afghanistan.',
    whyItMatters:
      'Deterrence, Pakistan-India tensions and the Afghan Taliban issue are central interview topics — present Pakistan position calmly and factually.',
    source: 'Sabah News',
    sourceUrl:
      'https://sabahnews.net/english/news/defence-minister-threatens-possible-confrontation-with-india-amid-rising-terrorism/',
  },
  {
    id: 'ca-391',
    date: '26 December 2026',
    category: 'National',
    headline: 'KP recorded 1,740 terror incidents in 2026, police report says',
    summary:
      'Khyber Pakhtunkhwa recorded 1,740 terrorist incidents in 2026, including 588 attacks on police, with 254 police personnel and 295 civilians killed, Central Police Office figures showed. The Counter Terrorism Department conducted more than 3,500 operations, arresting 974 suspected terrorists and killing 504 militants, including 13 key commanders. The report also recorded 17 suicide attacks, 187 IED blasts and 740 foiled drone attacks.',
    whyItMatters:
      'Internal security figures for KP are strong material for group discussion — know the scale, the police sacrifice and the new drone threat.',
    source: 'Pakistan Narrative',
    sourceUrl:
      'https://pakistannarrative.com/kp-records-1740-terrorist-incidents-in-2026-254-police-personnel-martyred/',
  },
  {
    id: 'ca-392',
    date: '26 December 2026',
    category: 'National',
    headline: 'President Zardari approves four bills including forensic evidence law',
    summary:
      'President Asif Ali Zardari approved four bills on 26 December: the National Commission on the Rights of Child (Amendment), Qanun-e-Shahadat (Amendment), Seed (Amendment) and Federal Government Real Estate Management Authority bills. The Qanun-e-Shahadat change brings forensic evidence within expert opinions, while the Seed law replaces the federal seed department with an authority for certification and quality standards. The child rights amendment ensures representation for all provinces, Islamabad and minority communities.',
    whyItMatters:
      'New laws on forensic evidence, seeds and child rights show how parliament and the presidency work — useful for governance lecturettes.',
    source: 'South Asian Wire',
    sourceUrl:
      'https://southasianwire.com/wire/2026/12/27/president-zardari-gives-nod-to-four-bills-amendments-to-federal-shariat-court-service-rules',
  },
  {
    id: 'ca-393',
    date: '26 December 2026',
    category: 'Economy',
    headline: 'Government decides to import sufficient wheat for 2026-27 demand',
    summary:
      'The Steering Committee on Wheat Import for 2026-27, chaired by Deputy Prime Minister Ishaq Dar on 26 December, decided to import sufficient stocks to meet projected demand across all provinces, Azad Jammu and Kashmir and Gilgit-Baltistan. Dar directed timely shipments and prompt port handling so supplies reach local markets without delay. He warned that artificial shortages, hoarding and profiteering would face strict action.',
    whyItMatters:
      'Food security, wheat imports and flour prices affect every household — interviewers expect awareness of this basic economic issue.',
    source: 'Press Information Department',
    sourceUrl: 'https://pid.gov.pk/site/press_detail/35440',
  },
  {
    id: 'ca-394',
    date: '26 December 2026',
    category: 'Economy',
    headline: 'Largest-draft vessel in Karachi Port history berths at SAPT',
    summary:
      'The largest-draft vessel in Karachi Port history, MSC Micol, berthed at the South Asia Pakistan Terminal on 26 December. The ship is almost 400 metres long and 61.30 metres wide, with a draft of 15.90 metres and capacity for 24,070 twenty-foot equivalent units of cargo. Maritime Minister Junaid Anwar Chaudhry congratulated Karachi Port Trust on the record berthing.',
    whyItMatters:
      'Ports, trade and the blue economy are good positive lecturette topics — Karachi Port capacity shows Pakistan trade potential.',
    source: 'Dawn (via Pakistan Agah)',
    sourceUrl:
      'https://www.livenewspk.com/article/largest-draft-vessel-in-karachi-ports-history-berths-at-south-asia-pakistan-terminal',
  },
  {
    id: 'ca-395',
    date: '27 December 2026',
    category: 'International',
    headline: 'Pakistan condemns Houthi missile attack on Riyadh region',
    summary:
      'Pakistan condemned the Houthi missile attack on Saudi Arabia Riyadh region that killed two people, injured 24 and damaged civilian property. The Foreign Office called repeated Houthi attacks a violation of Saudi sovereignty and international law and a grave threat to regional peace. Islamabad reaffirmed solidarity with Saudi Arabia and support for measures to safeguard its sovereignty, territorial integrity and people.',
    whyItMatters:
      'Pakistan-Saudi ties and Middle East security are frequent interview themes — know why Riyadh matters to Pakistan defence and economy.',
    source: 'Islamabad Post',
    sourceUrl: 'https://islamabadpost.com.pk/pakistan-condemns-houthi-missile-attack-on-riyadh/',
  },

  {
    id: 'ca-396',
    date: '27 December 2026',
    category: 'International',
    headline: 'Pakistan, five nations warn against widening Sudan conflict',
    summary:
      'Pakistan joined Egypt, Kuwait, Qatar, Saudi Arabia and Turkiye in a joint statement expressing deep concern over armed elements linked to Sudan’s Rapid Support Forces crossing from Ethiopian territory into Sudan. The six countries reaffirmed support for Sudan’s sovereignty, unity and territorial integrity, and urged neighbours to secure borders and stop cross-border military support. They also backed a Sudanese-led political settlement.',
    whyItMatters:
      'Shows Pakistan’s active diplomacy beyond its region — useful for questions on Pakistan’s role in Muslim-world and African affairs.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/story/1457081-pakistan-five-other-nations-flag-danger-of-sudan-conflict-spilling-across-borders',
  },
  {
    id: 'ca-397',
    date: '27 December 2026',
    category: 'International',
    headline: 'Muttaqi calls Pakistan demands unacceptable, says talks remain open',
    summary:
      'Afghan Foreign Minister Amir Khan Muttaqi told Al Jazeera that Kabul has not withdrawn from negotiations with Pakistan, but called Islamabad’s demands unacceptable and impossible to implement. He said Afghan territory would not be allowed to be used against any country and welcomed mediation efforts by Qatar, Turkiye, Saudi Arabia and China. Pakistan has sought concrete and verifiable action against the TTP and other armed groups it says operate from Afghan territory.',
    whyItMatters:
      'The Pakistan-Afghanistan standoff is a top interview topic — know both sides’ stated positions and the mediators involved.',
    source: 'The Balochistan Post',
    sourceUrl:
      'https://thebalochistanpost.net/2026/12/pakistans-demands-unacceptable-says-afghan-foreign-minister/',
  },
  {
    id: 'ca-398',
    date: '27 December 2026',
    category: 'International',
    headline: 'Ahsan Iqbal arrives in Dhaka for Khaleda Zia memorial',
    summary:
      'Planning Minister Professor Ahsan Iqbal arrived in Dhaka on Sunday night to attend programmes marking the first death anniversary of former Bangladesh prime minister Khaleda Zia. He was received by a senior Bangladesh foreign ministry official, with Pakistan’s High Commissioner Imran Haider also present. The Pakistan High Commission said he hopes to further strengthen bilateral relations and will hold constructive meetings during the visit.',
    whyItMatters:
      'Pakistan-Bangladesh ties are improving after decades of distance — a good example for South Asia diplomacy questions.',
    source: 'Desh Today',
    sourceUrl: 'https://deshtodaybd.com/news/20261227048?lang=en',
  },
  {
    id: 'ca-399',
    date: '27 December 2026',
    category: 'National',
    headline: 'Pakistan marks Benazir Bhutto 19th martyrdom anniversary',
    summary:
      'The 19th martyrdom anniversary of former prime minister Benazir Bhutto was observed at Garhi Khuda Bakhsh, where President Asif Ali Zardari and PPP Chairman Bilawal Bhutto Zardari addressed a large gathering. President Zardari said Karachi is the jugular vein of Sindh and can never be separated from the province, while Bilawal said no new province would be allowed in Sindh. Benazir Bhutto was assassinated at Liaquat Bagh, Rawalpindi, on 27 December 2007.',
    whyItMatters:
      'Know the date, place and significance of Benazir Bhutto’s assassination, and stay neutral if asked about the new-provinces debate.',
    source: 'The News',
    sourceUrl:
      'https://www.thenews.pk/print/1457052-i-d-rather-have-my-hand-cut-off-than-sign-sindh-s-division-warns-president',
  },
  {
    id: 'ca-400',
    date: '27 December 2026',
    category: 'Economy',
    headline: 'Seafood exports to China rise about 21 percent in Jan-Nov 2026',
    summary:
      'Pakistan’s seafood exports to China reached $241.19 million in the first eleven months of 2026, up 20.91 percent from $199.48 million a year earlier, according to China’s General Administration of Customs. Unspecified frozen fish was the largest category at $67.54 million, and November was the strongest month at $32.51 million. Fujian was the top importing region at $52.08 million.',
    whyItMatters:
      'Exports to China and the blue economy are positive economy topics — know the headline figure and that customs data is the source.',
    source: 'Pakistan Point',
    sourceUrl:
      'https://www.pakistanpoint.com/en/story/2321003/pakistans-seafood-exports-to-china-rise-2091-percent.html',
  },
  {
    id: 'ca-401',
    date: '28 December 2026',
    category: 'Sports',
    headline: 'President Cup One-Day begins in Karachi with top stars',
    summary:
      'The President’s Cup One-Day tournament begins in Karachi on Monday with eight departmental teams playing 31 List A matches across four venues, with the final on 12 January 2027. Babar Azam, Mohammad Rizwan and Shaheen Shah Afridi are among the leading internationals set to feature. Defending champions Khan Research Laboratories open against Sui Northern Gas Pipelines Limited.',
    whyItMatters:
      'Domestic cricket structure is asked about in sports GK — know the format, number of teams and why stars play departmental cricket.',
    source: 'CMTA',
    sourceUrl:
      'https://cmta.com.pk/presidents-cup-one-day-karachi-babar-rizwan-shaheen-december-28-2026/',
  },
  {
    id: 'ca-402',
    date: '28 December 2026',
    category: 'Defense',
    headline: 'Three terrorists killed in Hangu intelligence-based operation',
    summary:
      'Security forces killed three terrorists and injured several others in an intelligence-based operation in Ghalochina village of Hangu district, Khyber Pakhtunkhwa, security sources said. A large quantity of weapons and ammunition was recovered, and the operation was carried out under the Azm-i-Istehkam counter-terrorism campaign. President Asif Ali Zardari paid tribute to the security forces for the successful operation.',
    whyItMatters:
      'A fresh example of intelligence-based operations under Azm-i-Istehkam — know the campaign name and the term Fitna al-Khawarij for interview questions.',
    source: 'Sabah News',
    sourceUrl: 'https://sabahnews.net/english/news/three-terrorists-killed-in-kps-hangu/',
  },
  {
    id: 'ca-403',
    date: '28 December 2026',
    category: 'Defense',
    headline: 'Constable martyred in terrorist attack on Kohat police post',
    summary:
      'Constable Basit was martyred and three other policemen were injured when terrorists attacked the Shadi Khel police post in Kohat in the early hours, police said. The personnel on duty returned fire, and a large contingent later reached the area as an operation was launched to track down the attackers. The martyr’s funeral prayers were offered with full official honours at Police Club Kohat.',
    whyItMatters:
      'Police are on the front line against terrorism in Khyber Pakhtunkhwa — be ready to discuss their sacrifices and the province’s security situation.',
    source: 'Pakistan Point',
    sourceUrl:
      'https://www.pakistanpoint.com/en/story/2321873/constable-martyred-three-policemen-hurt-in-attack-on-k.html',
  },
  {
    id: 'ca-404',
    date: '28 December 2026',
    category: 'International',
    headline: 'Pakistan, Bangladesh agree five-year trade cooperation plan',
    summary:
      'Pakistan and Bangladesh agreed in Dhaka to formulate a five-year plan to expand bilateral trade, investment and economic cooperation, after Planning Minister Ahsan Iqbal met Prime Minister Tarique Rahman. The plan would also cover educational cooperation and people-to-people exchanges, and both sides exchanged invitations for prime-ministerial visits. Bilateral merchandise trade stood at $782 million in FY2026, according to State Bank of Pakistan data.',
    whyItMatters:
      'Pakistan-Bangladesh ties are warming fast — a likely interview topic on regional relations, SAARC and trade connectivity.',
    source: 'Daily Global South',
    sourceUrl: 'https://dailyglobalsouth.com/pakistan-bangladesh-agree-on-five-year-trade-cooperation-plan/',
  },
  {
    id: 'ca-405',
    date: '28 December 2026',
    category: 'Economy',
    headline: 'ECC approves Rs129 billion to clear power circular debt',
    summary:
      'The Economic Coordination Committee approved a Rs129 billion technical supplementary grant for the power sector, mainly to clear the existing circular debt stock and reduce financing costs from delayed payments. The meeting, chaired by Finance Minister Muhammad Aurangzeb, said the step supports the target of zero net circular debt flow by June 2027 under the Circular Debt Management Plan. The ECC also approved Rs1.5 billion for distributing 250,000 donated Chromebooks to high-achieving students.',
    whyItMatters:
      'Circular debt is a classic group-discussion topic — know what it is, the Rs129 billion figure and the June 2027 target.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1457219-ecc-clears-rs129bn-for-circular-debt-reduction',
  },
  {
    id: 'ca-406',
    date: '28 December 2026',
    category: 'Economy',
    headline: 'SBP chief expects growth close to 4 percent this year',
    summary:
      'State Bank Governor Jameel Ahmed said Pakistan is better placed than three years ago to sustain long-term growth without risking macroeconomic stability, in an interview published on 28 December. He expects growth this fiscal year to come close to 4 percent, within the SBP’s 3.5 to 4.5 percent range, helped by rising remittances, improving exports and slower government borrowing. He said lasting growth needs a shift from consumption towards investment, manufacturing and exports.',
    whyItMatters:
      'Know the growth forecast, the SBP governor’s name and why export-led growth matters — standard economy questions in interviews.',
    source: 'Build Better Pakistan (reporting Dawn interview)',
    sourceUrl: 'https://www.buildbetterpakistan.com/news/sbp-governor-jameel-ahmed-growth-outlook-december-2026',
  },
  {
    id: 'ca-407',
    date: '29 December 2026',
    category: 'Defense',
    headline: 'Five security personnel martyred in militant attack on Tank checkpoint',
    summary:
      'More than two dozen militants armed with heavy weapons attacked a security checkpoint in Tank district of Khyber Pakhtunkhwa at about 4am on 29 December, officials told AFP. Five personnel, including soldiers and Frontier Corps members, were martyred and eight were injured. No group immediately claimed responsibility for the attack.',
    whyItMatters:
      'KP militancy and the Frontier Corps role on the western border are core interview and group-discussion topics — know Tank, the toll and that no claim was made.',
    source: 'AFP (via NAMPA)',
    sourceUrl: 'https://www.nampa.org/text/23100890',
  },
  {
    id: 'ca-408',
    date: '29 December 2026',
    category: 'National',
    headline: 'CRSS: 2026 was Pakistan deadliest year since 2015, with 3,801 killed',
    summary:
      'The Centre for Research and Security Studies recorded 3,801 violence-linked fatalities and 1,697 injuries from 1,142 incidents in 2026 up to 28 December, in its Annual Security Report 2026. That is over 11 percent higher than 2025 and the highest toll since 2015, with Balochistan and Khyber Pakhtunkhwa together accounting for over 96 percent of fatalities. CRSS said 2,364 outlaws were killed in at least 389 security operations.',
    whyItMatters:
      'These are the year-end security numbers interviewers quote — know 3,801, the Balochistan shift and why operations alone have not ended militancy.',
    source: 'CRSS Annual Security Report 2026',
    sourceUrl: 'https://crss.pk/pakistan-records-deadliest-year-since-2015-sixth-consecutive-year-of-rising-violence/',
  },
  {
    id: 'ca-409',
    date: '29 December 2026',
    category: 'Economy',
    headline: 'PM cuts industrial electricity tariff to Rs25.20 per unit from January',
    summary:
      'Prime Minister Shehbaz Sharif announced a special power package lowering the industrial electricity tariff to Rs25.20 per unit from January 2027, for large, medium, small and export-oriented industries across Pakistan. He said the rate had come down from Rs49.19 per unit in 2024 and credited a power task force set up by Field Marshal Asim Munir with resolving issues with independent power producers. The government says cheaper power should lift industrial growth and exports.',
    whyItMatters:
      'Energy cost, exports and civil-military cooperation on the economy are likely lecturette themes — know Rs25.20, January 2027 and the IPP task force.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/story/1457250-pm-shehbaz-announces-electricity-tariff-cut-for-industries-to-rs2520-per-unit',
  },
  {
    id: 'ca-410',
    date: '29 December 2026',
    category: 'International',
    headline: 'Saudi cabinet authorises signing of draft Pakistan-GCC free trade deal',
    summary:
      'Saudi Arabia Council of Ministers, chaired by Crown Prince Mohammed bin Salman in Riyadh on 29 December, authorised the signing of a draft free trade agreement between the Gulf Cooperation Council states and Pakistan, the Saudi Press Agency reported. The industry minister, or his representative, may sign for the kingdom. No signing date or tariff detail was announced, so the agreement is not yet in force.',
    whyItMatters:
      'Pakistan-Gulf economic ties and the six GCC members are standard foreign-policy questions — know this is authorisation to sign, not a deal already in force.',
    source: 'Saudi Press Agency (via Saudi Standard)',
    sourceUrl: 'https://saudistandard.com/2026/12/29/saudi-cabinet-authorizes-signing-of-gccpakistan-trade-pact/',
  },
  {
    id: 'ca-411',
    date: '29 December 2026',
    category: 'International',
    headline: 'Pakistan urges utmost restraint at UNSC meeting on US strikes on Cuba',
    summary:
      'Pakistan called for utmost restraint at an emergency UN Security Council meeting on 29 December over United States strikes on Cuba a day earlier. Ambassador Syed Haider Shah, Pakistan permanent representative to the UN, said there is no substitute for dialogue and diplomacy and urged use of all diplomatic channels. UN Secretary-General Antonio Guterres also called for no further military action.',
    whyItMatters:
      'Pakistan UNSC role, its permanent representative name and its diplomacy-first line are useful interview material on world affairs.',
    source: 'Independent Pakistan',
    sourceUrl: 'https://independent-pakistan.com/news/pakistan-urges-restraint-over-us-bombing-of-cuba-stops-short-of-faulting-washington/',
  },
  {
    id: 'ca-412',
    date: '29 December 2026',
    category: 'National',
    headline: 'Banking app outages prompt deposit-safety assurance and cybersecurity task force',
    summary:
      'Two days of failures across mobile wallets and banking apps disrupted digital payments, and the government assured the public on 29 December that bank deposits remain safe. IT Minister Shaza Fatima Khawaja said some apps were taken offline as a precaution, while no common cause had been confirmed and the State Bank had issued no statement. Prime Minister Shehbaz Sharif has formed a Cybersecurity Task Force led by the IT minister to protect critical infrastructure.',
    whyItMatters:
      'Cyber warfare and protection of critical infrastructure are modern-security topics — be able to separate confirmed facts from unconfirmed cyberattack claims.',
    source: 'Independent Pakistan',
    sourceUrl: 'https://independent-pakistan.com/news/pakistans-digital-money-stalls-and-its-central-bank-stays-silent/',
  },
  {
    id: 'ca-413',
    date: '28 December 2026',
    category: 'International',
    headline: 'Pakistan links meaningful talks with Kabul to verifiable action on terrorists',
    summary:
      'Foreign Office spokesperson Sajjad Haider Khan said on 28 December that meaningful progress in talks with the Afghan Taliban regime requires concrete, sustained and verifiable action against terrorist groups. He said Afghan territory must not be used for terrorism against Pakistan and pointed to UN Security Council monitoring reports on the banned TTP presence in Afghanistan. Pakistan said it remains committed to dialogue and thanked Qatar, Turkiye, Saudi Arabia and China for mediation.',
    whyItMatters:
      'This is Pakistan stated position on Afghanistan — know Sajjad Haider Khan, the verifiable-action demand and the mediators by name.',
    source: 'Centreline',
    sourceUrl: 'https://centreline.com.pk/2026/12/28/pakistan-links-meaningful-talks-with-taliban-regime-to-verifiable-action-against-terrorists/',
  },
  {
    id: 'ca-414',
    date: '30 December 2026',
    category: 'Defense',
    headline: 'Services Chiefs Conference stresses defence modernisation and tri-service integration',
    summary:
      'Field Marshal Asim Munir, Chief of Defence Forces and Chief of Army Staff, chaired a Services Chiefs Conference at GHQ Rawalpindi on 30 December, attended by the naval and air chiefs and the Commander National Strategic Command, ISPR said. The conference reviewed regional and internal security, multi-domain transformation and modernisation, indigenous defence production and lessons from Marka-i-Haq and Operation Bunyanum Marsoos. It also called on the Afghan Taliban regime to take concrete, sustained and verifiable action against terrorist sanctuaries.',
    whyItMatters:
      'Know the names of all three service chiefs, the new Defence Forces Headquarters idea and Pakistan stated demand from Kabul for interview and group discussion.',
    source: 'Lead Pakistan',
    sourceUrl: 'https://leadpakistan.com.pk/news/services-chiefs-stress-modernising-defence-forces/',
  },
  {
    id: 'ca-415',
    date: '30 December 2026',
    category: 'Defense',
    headline: 'Six terrorists killed in separate operations in Balochistan and KP',
    summary:
      'Security forces killed six terrorists in two intelligence-based operations on 30 December, security sources said. Three were killed in the Chandia area of Sibi district in Balochistan, where weapons and explosives were recovered, and three in the Patti Khel area of Dera Ismail Khan district in Khyber Pakhtunkhwa after their movement was detected with thermal imaging cameras. The Balochistan operation was reported under Operation Radd-ul-Fasaad-III and the KP operation under Azm-e-Istehkam.',
    whyItMatters:
      'Azm-e-Istehkam and intelligence-based operations are core counter-terrorism terms to use correctly in a lecturette on internal security.',
    source: 'CGN Today',
    sourceUrl: 'https://cgntoday.com/news.php?slug=six-terrorists-killed-in-separate-security-operations-in-balochistan-and-kp&lang=en',
  },
  {
    id: 'ca-416',
    date: '30 December 2026',
    category: 'National',
    headline: 'Five policemen martyred in terrorist attack on police vehicle in Dera Ismail Khan',
    summary:
      'Five police personnel were martyred when terrorists opened fire on a police vehicle in Dera Ismail Khan district of Khyber Pakhtunkhwa on 30 December, police said, adding that six terrorists were reportedly killed in the exchange of fire. A large search operation was launched by police, the Counter-Terrorism Department and the Quick Response Force to trace the attackers and their facilitators. The President and Prime Minister condemned the attack and paid tribute to the martyrs.',
    whyItMatters:
      'Police sacrifices in KP and the continuing terrorist threat are likely discussion points — speak about them with respect and with facts, not slogans.',
    source: 'World Watch',
    sourceUrl: 'https://worldwatch.media/en/news/361249',
  },
  {
    id: 'ca-417',
    date: '30 December 2026',
    category: 'National',
    headline: 'Information ministry: 4,813 terrorists killed in 77,610 operations in 2026',
    summary:
      'The Ministry of Information and Broadcasting said on 30 December that security forces and law enforcement agencies carried out 77,610 successful counter-terrorism operations in 2026, killing 4,813 terrorists, an 85 percent increase over 2025 and the highest single-year total. In the same year 1,408 people were martyred, including 534 civilians and 874 security personnel. The ministry said the National Action Plan and Azm-e-Istehkam would continue in 2027.',
    whyItMatters:
      'These official year-end figures will be quoted in interviews — know 4,813, 77,610 and 1,408, and be ready to discuss both the operational tempo and the human cost.',
    source: 'PakistanPoint',
    sourceUrl: 'https://www.pakistanpoint.com/en/story/2323465/report-4813-terrorists-killed-in-77610-operations-du.html',
  },
  {
    id: 'ca-418',
    date: '30 December 2026',
    category: 'Economy',
    headline: 'Pakistan economy grows 3.84 percent in first quarter of FY27',
    summary:
      'Pakistan GDP grew by 3.84 percent in the first quarter of fiscal year 2026-27, July to September, almost the same as 3.86 percent a year earlier, figures approved by the National Accounts Committee on 30 December showed. Agriculture grew 5.07 percent, services 3.56 percent and industry 3.08 percent. The size of the economy stands at 450.5 billion dollars, with per capita income of 1,896 dollars.',
    whyItMatters:
      'GDP growth, sector shares and per capita income are basic economy questions — know 3.84 percent and that agriculture led this quarter.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1457615-pakistan-posts-3-84pc-gdp-growth-in-first-quarter-of-fy27',
  },
  {
    id: 'ca-419',
    date: '30 December 2026',
    category: 'National',
    headline: 'Islamabad to become separate administrative unit with its own assembly, minister says',
    summary:
      'Federal Minister for Parliamentary Affairs Dr Tariq Fazal Chaudhry said on 30 December that Islamabad will be made a separate administrative unit with its own legislative assembly, giving the capital greater administrative and financial autonomy. He said public service institutions would come under the head of the proposed assembly instead of various federal ministries, and Islamabad would receive a share in the National Finance Commission Award like the provinces. The proposal has been submitted to the Prime Minister and public consultation is continuing.',
    whyItMatters:
      'Federal structure, the NFC Award and how the capital is governed are standard civics and interview topics — know this is a proposal, not yet implemented.',
    source: 'PakistanPoint',
    sourceUrl: 'https://www.pakistanpoint.com/en/story/2323396/islamabad-to-become-separate-administrative-unit-with-o.html',
  },
  {
    id: 'ca-420',
    date: '31 December 2026',
    category: 'Defense',
    headline: '18 soldiers martyred, 23 terrorists killed in Noshki operations: ISPR',
    summary:
      'Eighteen security personnel were martyred and 23 terrorists killed in operations in Noshki district of Balochistan, ISPR said on 31 December. Ten terrorists were killed in intelligence-based operations, after which terrorists attacked a frontier security post with armed quadcopters and a fire raid; reinforcements killed 13 more attackers. Sanitisation operations were continuing in the area.',
    whyItMatters:
      'Border security, drone threats and sacrifices at frontier posts are likely interview topics — know Noshki, the quadcopter attack and the exact figures.',
    source: 'Xinhua',
    sourceUrl: 'http://chinaview.cn/20270101/6e95c0342ae047bd978e221c0ace3711/c.html',
  },
  {
    id: 'ca-421',
    date: '31 December 2026',
    category: 'Defense',
    headline: '22 terrorists killed in KP operations, five soldiers martyred: ISPR',
    summary:
      'Security forces killed 22 terrorists, including wanted commander Lal Muhammad Khan alias Jangi, during intelligence-based operations in North Waziristan, Bannu, Khyber and South Waziristan over 72 hours, ISPR said on 31 December. Five soldiers were martyred in an exchange of fire in South Waziristan. ISPR said the counter-terrorism campaign under Azm-e-Istehkam and the National Action Plan would continue.',
    whyItMatters:
      'Azm-e-Istehkam, the National Action Plan and KP operations are core internal-security terms for group discussion and lecturette.',
    source: 'Daily Times',
    sourceUrl: 'https://dailytimespk.com/22-terrorists-killed-in-kp-operations-five-soldiers-embrace-martyrdom-ispr/',
  },
  {
    id: 'ca-422',
    date: '31 December 2026',
    category: 'Defense',
    headline: '11 terrorists killed, three abducted civilians rescued in Khuzdar operation',
    summary:
      'Security forces killed 11 militants and safely recovered three abducted civilians during an intelligence-based operation in the Goro area of Khuzdar district, Balochistan, security sources said on 31 December. A 60-kilogram improvised explosive device and other weapons were also recovered from the militants.',
    whyItMatters:
      'Rescue of abducted civilians and recovery of a large IED show why intelligence-based operations matter in Balochistan — a useful, factual example for discussion.',
    source: 'Xinhua',
    sourceUrl: 'http://chinaview.cn/20261231/9fac3c2de4404b2c8a4e7fdaf6e0fe5e/c.html',
  },
  {
    id: 'ca-423',
    date: '31 December 2026',
    category: 'National',
    headline: 'PM launches Bano Shaheen, announces Rs50 billion scholarship fund',
    summary:
      'Prime Minister Shehbaz Sharif launched the Bano Shaheen programme in Islamabad on 31 December and announced Rs50 billion for educational scholarships in the next financial year. The endowment fund is meant for deserving and talented students who cannot afford higher education, including meritorious students at institutions abroad. Bano Shaheen aims to mobilise one million young people in education, healthcare and environmental work.',
    whyItMatters:
      'Youth, education funding and merit-based support are common interview themes — know the Rs50 billion figure and the one-million-youth target.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1457760-pm-s-rs50bn-push-to-nurture-bright-minds',
  },
  {
    id: 'ca-424',
    date: '1 January 2027',
    category: 'National',
    headline: 'Passport, NADRA and visa services go online through Pak-ID from 1 January',
    summary:
      'All passport, NADRA and visa-related services became available online through the Pak-ID platform from 1 January 2027, for citizens in Pakistan and overseas Pakistanis. Interior Minister Mohsin Naqvi said paperless processing would reduce office visits and queues, and online fees would be lower than office fees. A dedicated data centre will also be set up to support service delivery.',
    whyItMatters:
      'Digital governance and e-services are frequent group-discussion topics — Pak-ID is a concrete current example of public-service digitisation.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1457761-passport-nadra-visa-related-services-go-online-today',
  },
  {
    id: 'ca-425',
    date: '1 January 2027',
    category: 'Economy',
    headline: 'FBR misses first-half tax target by Rs487 billion',
    summary:
      'The Federal Board of Revenue collected Rs6.535 trillion in July-December of the current fiscal year, Rs487 billion below its Rs7.022 trillion target linked to the IMF programme, provisional figures reported on 1 January showed. December collection was Rs1.5 trillion against a Rs1.76 trillion target. Tax authorities blamed weak performance in banking, LNG, capital markets and other documented sectors.',
    whyItMatters:
      'Tax collection, the IMF programme and revenue targets are basic economy questions — know Rs6.535 trillion collected against the Rs7.022 trillion target.',
    source: 'Investify',
    sourceUrl: 'https://www.investify.pk/news/100000167354/fbr-misses-first-half-tax-target-by-rs487-billion',
  },
  {
    id: 'ca-426',
    date: '1 January 2027',
    category: 'Defense',
    headline: 'DG ISPR warns Afghan Taliban of retribution over terrorist sanctuaries',
    summary:
      'ISPR Director General Lt Gen Ahmed Sharif Chaudhry warned in an interview released on 1 January that there would be retribution if the Afghan Taliban continued to harbour terrorist groups or send them into Pakistan. He said Pakistan had nothing against the Afghan people, but Kabul must control militant groups and meet its international obligations. He cited a United Nations assessment that more than two dozen terrorist organisations are present in Afghanistan.',
    whyItMatters:
      'Pakistan-Afghanistan security, terrorist sanctuaries and the Doha Agreement are likely interview and group-discussion topics — know the DG ISPR by name and rank.',
    source: 'The News',
    sourceUrl: 'https://www.thenews.pk/print/1457964-pakistan-constitutional-not-military-state-ispr',
  },
  {
    id: 'ca-427',
    date: '1 January 2027',
    category: 'International',
    headline: 'Pakistan, India exchange nuclear installations and prisoners lists',
    summary:
      'Pakistan and India exchanged lists of nuclear installations and facilities on 1 January under their agreement prohibiting attacks on such sites, a practice followed since 1992. The two countries also exchanged prisoner lists under the 2008 Consular Access Agreement. Pakistan said it held 252 Indian prisoners and urged India to release 85 Pakistani prisoners who had completed their sentences.',
    whyItMatters:
      'These annual exchanges show that some Pakistan-India confidence-building measures still work despite strained ties — a balanced point for discussion.',
    source: 'Islamabad Post',
    sourceUrl: 'https://islamabadpost.com.pk/pakistan-india-exchange-nuclear-installations-prisoners-lists-fo/',
  },
  {
    id: 'ca-428',
    date: '1 January 2027',
    category: 'International',
    headline: 'Iran to host regional foreign ministers including Pakistan in Tehran',
    summary:
      'Iran announced it would host foreign ministers from Pakistan, Turkiye, Egypt, Saudi Arabia and Qatar in Tehran on Sunday 3 January for talks on regional security. Iranian Foreign Ministry spokesperson Esmaeil Baqaei said the meeting would focus on regional dialogue, mutual trust and cooperation. The talks come amid high tensions involving Iran, the United States and Israel.',
    whyItMatters:
      'Pakistan’s role in regional diplomacy and Middle East de-escalation is a strong lecturette topic — remember the five visiting countries.',
    source: 'Pakistan Observer',
    sourceUrl: 'https://pakobserver.com.pk/top-stories/iran-six-country-foreign-ministers-meeting-january-3/',
  },
  {
    id: 'ca-429',
    date: '1 January 2027',
    category: 'National',
    headline: 'PM orders stronger cybersecurity, to chair reviews twice a month',
    summary:
      'Prime Minister Shehbaz Sharif on 1 January called for national cybersecurity capabilities to be aligned with modern requirements to protect digital assets, critical systems and citizens’ personal information. He said he would personally review progress and chair cybersecurity meetings twice a month. More than 234 mandatory basic security controls are being implemented in ministries and government institutions under the Pakistan Information Security Framework.',
    whyItMatters:
      'Cybersecurity is now a national-security topic, not only an IT topic — the 234 controls and twice-monthly PM reviews are quotable facts.',
    source: 'Pakistan Point',
    sourceUrl: 'https://www.pakistanpoint.com/en/story/2324908/pm-shehbaz-sharif-to-chair-cybersecurity-review-meeting.html',
  },
  {
    id: 'ca-430',
    date: '1 January 2027',
    category: 'Economy',
    headline: 'Inflation rises to 10 percent in December on costly food, energy',
    summary:
      'Pakistan’s annual inflation rose to 10 percent in December from 9.7 percent in November, the Pakistan Bureau of Statistics said on 1 January. Higher wheat flour prices and electricity charges outweighed lower petroleum and vegetable prices. Average inflation in the first six months of the fiscal year was 9.99 percent, compared with 5.15 percent a year earlier.',
    whyItMatters:
      'Inflation, food prices and the cost of living are basic economy questions — know the 10 percent December figure and what drove it.',
    source: 'CDS News',
    sourceUrl: 'https://cdsnews.com/article/pakistan-inflation-returns-to-10pc-as-food-and-power-costs-rise-681263/',
  },
  {
    id: 'ca-431',
    date: '1 January 2027',
    category: 'Sports',
    headline: 'Saim Ayub hits record 264 not out in President’s Cup',
    summary:
      'Pakistan opener Saim Ayub scored an unbeaten 264 off 141 balls for Kingsmen Academy against Ghani Glass in Karachi on 1 January, the highest individual score by a Pakistani batter in List A cricket. His innings, with 18 fours and 20 sixes, helped his team reach 537 for four and win by 335 runs. The score equalled Rohit Sharma’s 264, the joint third-highest List A score.',
    whyItMatters:
      'A landmark sporting record is easy interview material — know Saim Ayub 264 not out broke Fakhar Zaman’s previous Pakistan List A record of 210 not out.',
    source: 'Geo Super',
    sourceUrl: 'https://www.geosuper.tv/latest/62423-babars-ton-saims-record-264-headline-ogdcl-kingsmen-wins-in-presidents-cup',
  },
];
