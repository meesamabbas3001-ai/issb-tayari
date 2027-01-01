import type { Note } from './notes-part1';

// Part 7: eligibility — added 1 Jan 2027 because "issb eligibility criteria"
// is one of the most searched ISSB questions and the site had no page for it.
// Figures are the PMA Long Course criteria (the most common route to ISSB),
// cross-checked 1 Jan 2027 against the criteria published from the official
// Pakistan Army recruitment portal (joinpakarmy.gov.pk). Every intake's
// advertisement is final — the note tells readers to confirm there.
export const notesPart7: Note[] = [
  {
    slug: 'eligibility-criteria',
    title: 'ISSB Eligibility Criteria: Age, Marks, Height (PMA Long Course)',
    urduLine: 'ISSB ke liye apply kar sakte ho ya nahi? Age, marks aur height ki shartein',
    description:
      'ISSB eligibility criteria in simple words: PMA Long Course age 17-22, 60% in FA/FSc, height 5 ft 4 in. Male and female routes explained. Confirm on joinpakarmy.gov.pk.',
    readTime: '6 min read',
    category: 'Getting Started',
    intro:
      'Seedha jawab: ISSB ke liye alag se apply nahi hota. Aap pehle kisi officer entry (sab se common: Pakistan Army ka PMA Long Course) ke liye apply karte hain, initial test clear karte hain, phir ISSB ka call letter milta hai. PMA Long Course ke liye aam shartein ye hain: umar 17 se 22 saal (Intermediate par), FA/FSc mein kam az kam 60% marks, qad kam az kam 5 foot 4 inch (162.5 cm), aur ghair-shadi-shuda (unmarried) hona. Ye figures 1 January 2027 ko official Pakistan Army recruitment portal (joinpakarmy.gov.pk) se published criteria se cross-check kiye gaye hain — lekin har intake ka advertisement hi final hota hai, apply se pehle wahan zaroor confirm karein.',
    sections: [
      {
        heading: 'Pehle ye samjho: ISSB entry nahi, selection hai',
        paragraphs: [
          'Bohat se students poochte hain "ISSB ki eligibility kya hai?" Asal mein ISSB khud koi course ya entry nahi hai — ye woh board hai jo Army, Navy aur PAF ke officer candidates ko select karta hai. Eligibility us entry ki hoti hai jis ke through aap aate hain.',
          'Sab se zyada students PMA Long Course ke through aate hain, is liye is note mein usi ki shartein di gayi hain. Navy, PAF aur ladkiyon ki entries ki shartein alag hoti hain — un ke liye site par alag guides hain (neechay Related Notes dekhein).',
        ],
        urduNote:
          'Seedhi baat: pehle course ke liye apply, phir initial test, phir ISSB. "ISSB eligibility" ka matlab asal mein course ki eligibility hai.',
      },
      {
        heading: 'Age (umar) ki shart',
        paragraphs: [
          'Umar qualification ke hisaab se hoti hai, aur advertisement mein di gayi ek fixed date par gini jati hai — apply wale din par nahi. Is liye apni date of birth ko advertisement ki age-date se mila kar dekhein.',
        ],
        list: [
          'Intermediate (FA/FSc ya equivalent): 17 se 22 saal — dono limits mein 3 mahine ki relaxation milti hai.',
          '2 saal ki degree (BA/BSc) walay, aur serving Navy/PAF personnel: 17 se 23 saal — 3 mahine relaxation.',
          '4 saal ki degree (BS, BA-Hons, BBA, BPA) walay: 17 se 24 saal — relaxation nahi.',
          'Serving Army soldiers: 17 se 25 saal — relaxation nahi.',
        ],
      },
      {
        heading: 'Education aur marks ki shart',
        paragraphs: [
          'PMA Long Course mein subject group matter nahi karta — FA, FSc (koi bhi group) ya equivalent chalega. A-Level walon ko IBCC equivalence certificate chahiye hota hai.',
        ],
        list: [
          'Aam shart: FA/FSc ya equivalent mein kam az kam 60% marks.',
          'Degree holders: agar degree (BA/BSc/BS/BBA/BPA) mein 60% ya zyada hain, to FA/FSc mein 50% bhi chalega.',
          'Specified areas (Balochistan, ex-FATA, Gilgit-Baltistan aur advertisement mein diye gaye kuch districts) ke domicile walay, jo wahin parhe hon: FA/FSc mein 55% bhi chalega.',
          'Serving Army soldiers: FA/FSc mein 50%.',
        ],
        urduNote:
          'Marks kam hain to ghabrayein nahi — pehle ye check karein ke aap par 55% wali relaxation lagti hai ya degree wali 50% wali shart. Dono advertisement mein saaf likhi hoti hain.',
      },
      {
        heading: 'Height, weight aur baaki shartein',
        paragraphs: [
          'Qad ki shart sakht hai aur is mein koi waiver nahi milta. Weight kisi fixed number par nahi, BMI chart ke hisaab se dekha jata hai, aur final faisla medical board ka hota hai.',
        ],
        list: [
          'Height: kam az kam 5 foot 4 inch (162.5 cm).',
          'Weight: BMI chart ke mutabiq — medical mein check hota hai.',
          'Gender: PMA Long Course sirf ladkon (male) ke liye hai. Ladkiyon ki entries alag hain — Girls Entry Guide parhein.',
          'Marital status: unmarried. (Sirf serving Armed Forces personnel jo 20 saal se zyada ke hon, is se mustasna hain.)',
          'Nationality: Pakistan ke shehri, bashamool Azad Kashmir aur Gilgit-Baltistan ke domicile holders.',
        ],
      },
      {
        heading: 'Kon apply NAHI kar sakta',
        paragraphs: [
          'Har advertisement mein ineligibility ki list bhi hoti hai. Aam tor par ye log apply nahi kar sakte — lekin final list hamesha current advertisement ki hi parhein:',
        ],
        list: [
          'Jo ISSB se do dafa reject (not recommended) ho chuke hon.',
          'Jin ka ISSB test pichle 120 din ke andar hua ho.',
          'Jo initial test mein teen dafa fail ho chuke hon (Long Course ke liye).',
          'Jo kisi government service se dismissed ya removed hon, ya jin par criminal case ho — tafseel advertisement mein hoti hai.',
        ],
      },
      {
        heading: 'Apply karne se pehle ye 3 kaam karo',
        paragraphs: [
          'Pehla: joinpakarmy.gov.pk par current course ka advertisement khud parhein — age-date, marks aur dates wahi final hain, kisi academy ya page ki baat par bharosa na karein. Doosra: apni date of birth, marks percentage aur qad kagaz par likh kar sharton se milayein. Teesra: agar eligible hain to initial test ki tayari abhi se shuru karein, kyunke registration ke baad initial test jald aa jata hai.',
        ],
      },
    ],
    mistakes: [
      'Umar apply wale din se ginna — umar advertisement ki fixed date par gini jati hai.',
      'Sirf "60% chahiye" sun kar ruk jana, jabke aap par 55% ya degree wali relaxation lag sakti thi.',
      'Qad mein relaxation ki umeed rakhna — height par koi waiver nahi hota.',
      'Kisi purani post ya academy ke screenshot par bharosa karna — har intake ka advertisement alag hota hai.',
      'Ladkiyon ka PMA Long Course mein apply karne ki koshish — ye sirf male entry hai, ladkiyon ke routes alag hain.',
    ],
    tips: [
      'Apni eligibility kagaz par check karo: date of birth, FA/FSc percentage, qad — teeno sharton se milao.',
      'joinpakarmy.gov.pk ko bookmark karo aur sirf wahi se dates confirm karo.',
      'Eligible ho to 30-Day Plan se tayari shuru karo — initial test hi pehla darwaza hai.',
      'Qad borderline hai to subah ke waqt sahi tareeqay se napo, aur jhoot bilkul na bolo — medical mein pakra jayega.',
    ],
    faqs: [
      {
        q: 'ISSB ke liye age limit kya hai?',
        a: 'PMA Long Course mein Intermediate par 17 se 22 saal (3 mahine relaxation ke saath), 2 saal ki degree par 17-23, 4 saal ki degree par 17-24, aur serving soldiers ke liye 17-25. Umar advertisement ki fixed date par gini jati hai.',
      },
      {
        q: 'FA/FSc mein kitne marks chahiye?',
        a: 'Aam tor par 60%. Specified areas ke domicile walon ke liye 55%, aur agar degree mein 60% ya zyada hain to FA/FSc mein 50% bhi chalega.',
      },
      {
        q: 'Height kitni honi chahiye?',
        a: 'Kam az kam 5 foot 4 inch (162.5 cm). Height mein koi relaxation ya waiver nahi milta.',
      },
      {
        q: 'Kya ladkiyan ISSB de sakti hain?',
        a: 'Ji haan, lekin PMA Long Course sirf ladkon ke liye hai. Ladkiyan apni alag entries (jaise Lady Cadet Course aur doosri short service entries) ke through ISSB tak jati hain. Tafseel Girls Entry Guide mein hai.',
      },
      {
        q: 'Kya main seedha ISSB ke liye apply kar sakta hoon?',
        a: 'Nahi. Pehle kisi officer entry ke liye apply karte hain, initial test clear karte hain, phir ISSB ka call letter milta hai.',
      },
      {
        q: 'Ye information kitni pakki hai?',
        a: 'Ye figures 1 January 2027 ko official Pakistan Army recruitment portal (joinpakarmy.gov.pk) se published PMA Long Course criteria se cross-check kiye gaye hain. Phir bhi har intake ka advertisement hi final hai — apply se pehle wahan confirm zaroor karein.',
      },
    ],
    related: ['what-is-issb', 'initial-test-guide', 'girls-entry-guide', 'documents-checklist', 'medical-test-guide', '30-day-plan'],
  },
];
