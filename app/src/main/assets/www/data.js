// T(sw, en) = maelezo ya Kiswahili + English / Swahili + English explanation
const T = (sw, en) => ({ sw, en });

const QT_DATA = {
  subjects: ["Mathematics", "English", "Biology", "Civics", "Geography", "History"],

  topics: [
    {
      subject: "Mathematics",
      title: "Numbers, Fractions, Decimals & Percentages",
      summary: T("Mada ya msingi inayotoa maswali ya moja kwa moja kwenye Sehemu A.",
                 "A basic topic that gives straightforward questions in Section A."),
      keyPoints: [
        T("BODMAS: Fuata mpangilio wa mabano, kugawanya, kuzidisha, kujumlisha na kutoa.",
          "BODMAS: follow the order brackets, division, multiplication, addition, subtraction."),
        T("Kubadili sehemu (fractions) kwenda asilimia (%) na desimali.",
          "Convert fractions to percentages (%) and decimals."),
        T("Kukokotoa faida, hasara (Profit/Loss %) na riba rahisi (Simple Interest: I = PRT/100).",
          "Calculate profit, loss (Profit/Loss %) and simple interest (I = PRT/100).")
      ]
    },
    {
      subject: "Mathematics",
      title: "Algebra & Linear Equations",
      summary: T("Kufumbua milinganyo yenye kigeu kimoja au viwili (simultaneous equations).",
                 "Solving equations with one or two variables (simultaneous equations)."),
      keyPoints: [
        T("Kukusanya vigeu vinavyofanana (like terms) kabla ya kurahisisha.",
          "Collect like terms before simplifying."),
        T("Njia ya kuondoa (Elimination) na kuingiza (Substitution) kwenye simultaneous equations.",
          "Use Elimination and Substitution methods for simultaneous equations."),
        T("Kuweka thamani ya namba kwenye fomula (Substitution).",
          "Put numerical values into a formula (Substitution).")
      ]
    },
    {
      subject: "English",
      title: "Tenses, Active/Passive Voice & Direct/Indirect Speech",
      summary: T("Sarufi kuu inayopimwa kwenye maswali ya kuchagua na kubadilisha sentensi.",
                 "Core grammar tested in multiple-choice and sentence-transformation questions."),
      keyPoints: [
        T("Simple Present, Simple Past, Present Perfect na Future Tense.",
          "Simple Present, Simple Past, Present Perfect and Future Tense."),
        T("Kubadili sentensi kutoka Active kwenda Passive Voice (mfano: 'She writes a letter' -> 'A letter is written by her').",
          "Change sentences from Active to Passive Voice (e.g. 'She writes a letter' -> 'A letter is written by her')."),
        T("Matumizi sahihi ya Prepositions (in, on, at, since, for).",
          "Correct use of Prepositions (in, on, at, since, for).")
      ]
    },
    {
      subject: "English",
      title: "Comprehension & Letter/Composition Writing",
      summary: T("Kusoma habari fupi na kuandika barua rasmi au ya kirafiki.",
                 "Reading a short passage and writing an official or friendly letter."),
      keyPoints: [
        T("Soma maswali kwanza kabla ya kusoma kifungu cha habari.",
          "Read the questions first before reading the passage."),
        T("Barua rasmi (Official Letter) lazima iwe na anwani mbili, tarehe, salamu, kichwa cha habari (RE:), mwili, na sahihi.",
          "An Official Letter must have two addresses, date, salutation, heading (RE:), body, and signature."),
        T("Jibu maswali ya ufahamu kwa sentensi kamili zinazolenga swali.",
          "Answer comprehension questions in full sentences that target the question.")
      ]
    },
    {
      subject: "Biology",
      title: "Cell Structure, Classification & Nutrition",
      summary: T("Msingi wa viumbe hai, makundi yake, na lishe bora.",
                 "The basics of living things, their groups, and good nutrition."),
      keyPoints: [
        T("Tofauti kati ya Plant Cell (ina cell wall & chloroplasts) na Animal Cell.",
          "Difference between Plant Cell (has cell wall & chloroplasts) and Animal Cell."),
        T("Makundi makuu ya viumbe hai (Kingdom Monera, Protoctista, Fungi, Plantae, Animalia).",
          "The main kingdoms of living things (Monera, Protoctista, Fungi, Plantae, Animalia)."),
        T("Virutubisho vya chakula (Carbohydrates, Proteins, Lipids, Vitamins) na magonjwa ya utapiamlo (Kwashiorkor, Marasmus).",
          "Food nutrients (Carbohydrates, Proteins, Lipids, Vitamins) and malnutrition diseases (Kwashiorkor, Marasmus).")
      ]
    },
    {
      subject: "Civics",
      title: "Human Rights, Democracy & Government Structure",
      summary: T("Haki za binadamu, demokrasia, na mihimili mitatu ya dola Tanzania.",
                 "Human rights, democracy, and the three arms of the state in Tanzania."),
      keyPoints: [
        T("Mihimili mitatu: Serikali (Executive), Bunge (Legislature), na Mahakama (Judiciary).",
          "Three arms: Government (Executive), Parliament (Legislature), and Courts (Judiciary)."),
        T("Wajibu na haki za raia wa Tanzania.",
          "Duties and rights of Tanzanian citizens."),
        T("Umuhimu wa katiba na utawala wa sheria (Rule of Law).",
          "The importance of the constitution and the Rule of Law.")
      ]
    },
    {
      subject: "Geography",
      title: "Solar System, Weather, Climate & Map Reading",
      summary: T("Mfumo wa jua, hali ya hewa, na kusoma ramani za topografia.",
                 "The solar system, weather, and reading topographic maps."),
      keyPoints: [
        T("Sayari, kupatwa kwa jua na mwezi (Solar & Lunar Eclipse), na majira ya mwaka.",
          "Planets, solar and lunar eclipses, and the seasons of the year."),
        T("Vipengele vya hali ya hewa (Temperature, Rainfall, Humidity) na vifaa vyake.",
          "Elements of weather (Temperature, Rainfall, Humidity) and their instruments."),
        T("Kusoma Grid Reference (Eastings kwanza, kisha Northings) na kupima umbali kwenye ramani.",
          "Reading a Grid Reference (Eastings first, then Northings) and measuring distance on a map.")
      ]
    },
    {
      subject: "History",
      title: "Pre-Colonial Societies, Colonialism & Independence",
      summary: T("Maisha kabla ya ukoloni, uvamizi wa kikoloni, na harakati za uhuru Afrika.",
                 "Life before colonialism, colonial invasion, and independence movements in Africa."),
      keyPoints: [
        T("Mifumo ya uzalishaji mali kabla ya ukoloni (Communalism, Slavery, Feudalism).",
          "Modes of production before colonialism (Communalism, Slavery, Feudalism)."),
        T("Sababu za kugawanywa kwa Afrika (Berlin Conference 1884-1885).",
          "Reasons for the partition of Africa (Berlin Conference 1884-1885)."),
        T("Mbinu zilizotumika kupata uhuru Tanganyika (Katiba/Mazungumzo - TANU) dhidi ya nchi zilizotumia silaha.",
          "Methods used to gain Tanganyika's independence (constitutional talks - TANU) versus countries that used armed struggle.")
      ]
    }
  ],

  techniques: [
    {
      command: "DEFINE / WHAT IS...",
      meaning: T("Eleza maana kamili ya dhana husika kwa maneno mafupi na sahihi.",
                 "Give the full meaning of the concept in short, accurate words."),
      strategy: T("Toa maana ya kitaalamu na ongeza mfano mmoja mfupi ikiwezekana. Usiandike hadithi ndefu.",
                  "Give the technical meaning and add one short example if possible. Do not write a long story."),
      example: T("Define 'Photosynthesis': Ni mchakato ambapo mimea kijani hutengeneza chakula chake kwa kutumia mwanga wa jua, maji na kabonidayoksaidi.",
                 "Define 'Photosynthesis': the process by which green plants make their food using sunlight, water and carbon dioxide.")
    },
    {
      command: "LIST / MENTION / STATE / NAME",
      meaning: T("Taja tu hoja bila maelezo marefu.",
                 "Just name the points without long explanation."),
      strategy: T("Tumia namba (1, 2, 3...) au nukta. Kama swali linasema 'Mention four...', taja nne kamili—usitaje mbili tu.",
                  "Use numbers (1, 2, 3...) or bullets. If the question says 'Mention four...', give exactly four, not just two."),
      example: T("State four elements of weather: (i) Temperature (ii) Rainfall (iii) Wind (iv) Humidity.",
                 "State four elements of weather: (i) Temperature (ii) Rainfall (iii) Wind (iv) Humidity.")
    },
    {
      command: "EXPLAIN / DESCRIBE",
      meaning: T("Taja hoja kisha uifafanue kwa kina (Nini, Kwa nini, au Vipi).",
                 "State a point then develop it in detail (What, Why, or How)."),
      strategy: T("Tumia kanuni ya P-E-E (Point - Explain - Example). Kila aya ibebe hoja moja kamili ili msahihishaji aone alama zako wazi.",
                  "Use the P-E-E rule (Point - Explain - Example). Each paragraph carries one complete point so the marker sees your marks clearly."),
      example: T("Explain causes of road accidents: (i) Reckless driving — Madereva kuendesha kwa mwendo kasi bila kufuata alama za barabarani husababisha ajali.",
                 "Explain causes of road accidents: (i) Reckless driving — drivers who speed and ignore road signs cause accidents.")
    },
    {
      command: "DIFFERENTIATE / DISTINGUISH",
      meaning: T("Onyesha tofauti kati ya vitu viwili.",
                 "Show the difference between two things."),
      strategy: T("Chora jedwali (Table) lenye safu wima mbili zinazolinganisha sifa moja dhidi ya nyingine, au tumia neno 'whereas / while'.",
                  "Draw a two-column table comparing one feature against the other, or use the words 'whereas / while'."),
      example: T("Plant cell has a cell wall while Animal cell lacks a cell wall.",
                 "Plant cell has a cell wall while Animal cell lacks a cell wall.")
    },
    {
      command: "CALCULATE / FIND / SOLVE (Mathematics)",
      meaning: T("Kukokotoa jibu la hesabu.",
                 "Work out the answer to a maths problem."),
      strategy: T("Andika kanuni (Formula) kwanza, ingiza namba (Substitution), kisha andika jibu la mwisho likiwa na kipimo (Units mfano cm, Tsh, %). Hatua zina alama hata ukikosea jibu la mwisho!",
                  "Write the formula first, substitute the numbers, then write the final answer with units (e.g. cm, Tsh, %). Steps earn marks even if the final answer is wrong!"),
      example: T("I = (P × R × T) / 100 -> Onyesha kila hatua wazi.",
                 "I = (P × R × T) / 100 -> Show every step clearly.")
    },
    {
      command: "ESSAY QUESTIONS (Civics, History, Geography)",
      meaning: T("Maswali ya insha (mara nyingi alama 15).",
                 "Essay questions (usually 15 marks)."),
      strategy: T("Gawa insha katika sehemu 3: (1) Utangulizi (Introduction - eleza maana ya neno kuu), (2) Kiini (Main Body - hoja 5 au 6 katika aya tofauti), (3) Hitimisho (Conclusion - muhtasari mfupi).",
                  "Split the essay into 3 parts: (1) Introduction - define the key term, (2) Main Body - 5 or 6 points in separate paragraphs, (3) Conclusion - a short summary."),
      example: T("Ukikosa utangulizi au hitimisho unapoteza alama za muundo (2–3 marks) bure.",
                 "If you miss the introduction or conclusion you lose structure marks (2–3 marks) for free.")
    }
  ],

  recurringQuestions: [
    {
      subject: "Mathematics",
      frequency: T("Hujirudia Kila Mwaka (95%)", "Repeats every year (95%)"),
      question: "Find the Simple Interest (I) or Amount (A) when Principal (P), Rate (R%), and Time (T) are given.",
      markingGuide: T("Alama 3–4: Formula (1 mark), Substitution (1 mark), Final Answer na Tsh (1-2 marks).",
                      "3–4 marks: Formula (1 mark), Substitution (1 mark), Final Answer with Tsh (1-2 marks)."),
      modelAnswer: T(
`Mfano: P = Tsh 200,000, R = 5%, T = 3 years.
1. Kanuni: I = (P × R × T) / 100
2. Weka namba: I = (200,000 × 5 × 3) / 100
3. Jibu: I = Tsh 30,000. Kama swali linataka Amount (A): A = P + I = 200,000 + 30,000 = Tsh 230,000.`,
`Example: P = Tsh 200,000, R = 5%, T = 3 years.
1. Formula: I = (P × R × T) / 100
2. Substitute: I = (200,000 × 5 × 3) / 100
3. Answer: I = Tsh 30,000. If the question asks for Amount (A): A = P + I = 200,000 + 30,000 = Tsh 230,000.`)
    },
    {
      subject: "Mathematics",
      frequency: T("Hujirudia Sana (90%)", "Repeats very often (90%)"),
      question: "Solve the simultaneous equations: e.g., 2x + y = 7 and x - y = 2.",
      markingGuide: T("Alama 4–6: Kuondoa kigeu kimoja (2 marks), Kupata thamani ya kwanza (1 mark), Kupata thamani ya pili (2 marks).",
                      "4–6 marks: Eliminate one variable (2 marks), find the first value (1 mark), find the second value (2 marks)."),
      modelAnswer: T(
`1. Jumlisha milinganyo miwili kuondoa y: (2x + x) + (y - y) = 7 + 2 => 3x = 9 => x = 3.
2. Ingiza x = 3 kwenye mlinganyo wa pili: 3 - y = 2 => y = 1.
3. Jibu: x = 3, y = 1.`,
`1. Add the two equations to eliminate y: (2x + x) + (y - y) = 7 + 2 => 3x = 9 => x = 3.
2. Substitute x = 3 into the second equation: 3 - y = 2 => y = 1.
3. Answer: x = 3, y = 1.`)
    },
    {
      subject: "English",
      frequency: T("Hujirudia Kila Mwaka (95%)", "Repeats every year (95%)"),
      question: "Write an official letter applying for a job or requesting permission/assistance.",
      markingGuide: T("Alama 10–15: Sender's Address (1), Date (1), Receiver's Address (1), Salutation (1), Heading/Title (1), Body (5-7), Sign-off (2).",
                      "10–15 marks: Sender's Address (1), Date (1), Receiver's Address (1), Salutation (1), Heading/Title (1), Body (5-7), Sign-off (2)."),
      modelAnswer: T(
`Muundo wa lazima:
• Kulia juu: Anwani yako + Tarehe (mfano: 20th November, 2026).
• Kushoto chini yake: Cheo na Anwani ya mpokeaji (mfano: The General Manager, P.O. Box...).
• Salamu: Dear Sir/Madam,
• Kichwa: RE: APPLICATION FOR THE POST OF...
• Hitimisho: Yours faithfully, [Sahihi], [Jina Kamili].`,
`Required format:
• Top right: Your address + Date (e.g. 20th November, 2026).
• Left, below it: Title and Address of the receiver (e.g. The General Manager, P.O. Box...).
• Salutation: Dear Sir/Madam,
• Heading: RE: APPLICATION FOR THE POST OF...
• Closing: Yours faithfully, [Signature], [Full Name].`)
    },
    {
      subject: "Biology",
      frequency: T("Hujirudia Sana (88%)", "Repeats very often (88%)"),
      question: "Outline the differences between a Plant Cell and an Animal Cell (or Prokaryotic vs Eukaryotic).",
      markingGuide: T("Alama 4–6: Kila tofauti sahihi inayolingana pande zote mbili hupata alama 1.",
                      "4–6 marks: each correct difference that matches both sides earns 1 mark."),
      modelAnswer: T(
`1. Plant cell has a cellulose cell wall, while animal cell has no cell wall.
2. Plant cell contains chloroplasts for photosynthesis, while animal cell lacks chloroplasts.
3. Plant cell has a large permanent central vacuole, while animal cell has small temporary vacuoles (or none).
4. Plant cell has a regular/fixed shape, while animal cell has an irregular shape.

(Tafsiri: 1. Seli ya mmea ina ukuta wa selulosi, ya mnyama haina. 2. Ya mmea ina kloroplasti, ya mnyama haina. 3. Ya mmea ina vakuoli kubwa ya kudumu, ya mnyama ndogo za muda au hakuna. 4. Ya mmea ina umbo maalum, ya mnyama halina umbo maalum.)`,
`1. Plant cell has a cellulose cell wall, while animal cell has no cell wall.
2. Plant cell contains chloroplasts for photosynthesis, while animal cell lacks chloroplasts.
3. Plant cell has a large permanent central vacuole, while animal cell has small temporary vacuoles (or none).
4. Plant cell has a regular/fixed shape, while animal cell has an irregular shape.`)
    },
    {
      subject: "Biology",
      frequency: T("Hujirudia Sana (85%)", "Repeats very often (85%)"),
      question: "Explain ways of preventing HIV/AIDS and STIs, or causes and prevention of Cholera/Malaria.",
      markingGuide: T("Alama 6–10: Taja njia sahihi na ueleze namna inavyozuia maambukizi.",
                      "6–10 marks: State correct methods and explain how each prevents infection."),
      modelAnswer: T(
`Hoja kuu za Malaria: (i) Kulala ndani ya chandarua chenye dawa (ITNs), (ii) Kuondoa madimbwi ya maji yaliyotuama karibu na makazi, (iii) Kufyeka nyasi ndefu, (iv) Kutumia dawa za kufukuza mbu.`,
`Main points for Malaria: (i) Sleeping under insecticide-treated nets (ITNs), (ii) Draining stagnant water near homes, (iii) Clearing tall grass, (iv) Using mosquito repellents.`)
    },
    {
      subject: "Civics",
      frequency: T("Hujirudia Kila Mwaka (92%)", "Repeats every year (92%)"),
      question: "Explain the importance of Human Rights or Responsibilities of a good citizen in Tanzania.",
      markingGuide: T("Alama 10–15 (Insha): Utangulizi (2 marks), Hoja 5 zilizoelezwa vizuri (10 marks), Hitimisho (2 marks).",
                      "10–15 marks (Essay): Introduction (2 marks), 5 well-explained points (10 marks), Conclusion (2 marks)."),
      modelAnswer: T(
`Hoja za Wajibu wa Raia Mwema: (i) Kulipa kodi halali kwa maendeleo ya taifa, (ii) Kutii sheria za nchi, (iii) Kulinda mali za umma na mazingira, (iv) Kushiriki katika uchaguzi na shughuli za maendeleo, (v) Kufanya kazi halali.`,
`Points on Responsibilities of a Good Citizen: (i) Paying lawful taxes for national development, (ii) Obeying the laws of the country, (iii) Protecting public property and the environment, (iv) Participating in elections and development activities, (v) Doing lawful work.`)
    },
    {
      subject: "Geography",
      frequency: T("Hujirudia Kila Mwaka (95%)", "Repeats every year (95%)"),
      question: "Map Reading: Find Grid Reference, measure distance, or calculate area of a given feature on a map.",
      markingGuide: T("Alama 6–10: Grid Reference sahihi (2 marks), Hatua za kupima umbali na kutumia kipimio/Scale (3 marks), Kukokotoa eneo kwa viwanja kamili na nusu (3 marks).",
                      "6–10 marks: Correct Grid Reference (2 marks), steps for measuring distance and using the Scale (3 marks), calculating area using full and half squares (3 marks)."),
      modelAnswer: T(
`Kanuni ya Grid Reference: Soma namba za chini/juu (Eastings) kwanza (tarakimu 3), kisha soma namba za pembeni (Northings) (tarakimu 3). Mfano: 452186. Usiweke alama ya mkato katikati.`,
`Grid Reference rule: Read the bottom/top numbers (Eastings) first (3 digits), then the side numbers (Northings) (3 digits). Example: 452186. Do not put a comma in between.`)
    },
    {
      subject: "History",
      frequency: T("Hujirudia Sana (90%)", "Repeats very often (90%)"),
      question: "Explain the reasons for the Scramble for and Partition of Africa (or impacts of Colonial Economy).",
      markingGuide: T("Alama 15 (Insha): Utangulizi (2 marks), Sababu 6 zilizofafanuliwa (12 marks), Hitimisho (1 mark).",
                      "15 marks (Essay): Introduction (2 marks), 6 explained reasons (12 marks), Conclusion (1 mark)."),
      modelAnswer: T(
`Hoja kuu: (i) Mahitaji ya malighafi (raw materials) kwa viwanda vya Ulaya, (ii) Kutafuta masoko ya bidhaa zao, (iii) Maeneo ya kuwekeza mitaji ya ziada, (iv) Kupata nguvu kazi ya bei rahisi, (v) Fahari ya kitaifa (National prestige) na sababu za kimkakati.`,
`Main points: (i) Need for raw materials for European industries, (ii) Search for markets for their goods, (iii) Areas to invest surplus capital, (iv) Getting cheap labour, (v) National prestige and strategic reasons.`)
    }
  ],

  quiz: [
    {
      question: T("Kwenye swali la kusoma ramani (Map Reading), unapotafuta Grid Reference unaanza kusoma namba zipi?",
                  "In a Map Reading question, which numbers do you read first when finding a Grid Reference?"),
      options: [
        T("Northings (namba za pembeni) kwanza", "Northings (side numbers) first"),
        T("Eastings (namba za chini/mlalo) kwanza", "Eastings (bottom/horizontal numbers) first"),
        T("Namba kubwa zaidi kwanza", "The biggest numbers first")
      ],
      answer: 1,
      explanation: T("Sahihi! Kanuni ni 'Along the corridor, then up the stairs' — yaani Eastings kwanza kisha Northings.",
                     "Correct! The rule is 'Along the corridor, then up the stairs' — Eastings first, then Northings.")
    },
    {
      question: T("Swali likisema 'Distinguish between Plant cell and Animal cell', njia ipi ni bora zaidi kujibu?",
                  "If the question says 'Distinguish between Plant cell and Animal cell', what is the best way to answer?"),
      options: [
        T("Kuandika maelezo ya Plant cell tu", "Write only about the Plant cell"),
        T("Kuchora jedwali linalolinganisha sifa moja dhidi ya nyingine", "Draw a table comparing one feature against the other"),
        T("Kuandika maneno matatu bila maelezo", "Write three words without explanation")
      ],
      answer: 1,
      explanation: T("Sahihi! Jedwali (Table) humrahisishia msahihishaji kuona ulinganifu wa sifa na kukupa alama zote.",
                     "Correct! A table makes it easy for the marker to see the comparison and give you full marks.")
    },
    {
      question: T("Katika uandishi wa barua rasmi (Official Letter), ni sehemu ipi ikikosekana hupunguza alama za muundo?",
                  "In writing an Official Letter, which part, if missing, reduces structure marks?"),
      options: [
        T("Anwani mbili, tarehe, na kichwa cha habari (RE:)", "Two addresses, date, and heading (RE:)"),
        T("Jina la rafiki yako", "Your friend's name"),
        T("Mchoro wa ramani", "A map drawing")
      ],
      answer: 0,
      explanation: T("Sahihi! Barua rasmi lazima iwe na anwani ya mwandishi, tarehe, anwani ya mpokeaji, salamu, kichwa cha habari (RE:), na sahihi.",
                     "Correct! An official letter must have the sender's address, date, receiver's address, salutation, heading (RE:), and signature.")
    },
    {
      question: T("Kwenye hesabu ya Simple Interest (I = PRT/100), ukikosea jibu la mwisho lakini ukaandika kanuni na kuingiza namba sahihi unapata nini?",
                  "In a Simple Interest problem (I = PRT/100), if the final answer is wrong but you wrote the formula and substituted correctly, what do you get?"),
      options: [
        T("Unapata sifuri (0)", "You get zero (0)"),
        T("Unapata alama za njia (Method marks)", "You get Method marks"),
        T("Unakatwa alama za swali lingine", "Marks are deducted from another question")
      ],
      answer: 1,
      explanation: T("Sahihi! Mitihani ya NECTA hutoa alama kwa kanuni sahihi na hatua za ukokotoaji.",
                     "Correct! NECTA exams award marks for the correct formula and working steps.")
    }
  ]
};
