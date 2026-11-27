// Kidato cha Nne (Form Four / CSEE) — maudhui ya masomo yote muhimu
// T(sw, en): en ni hiari / optional
const F4_DATA = {
  subjects: ["Mathematics","English","Kiswahili","Biology","Physics","Chemistry","Geography","History","Civics","Book-Keeping","Commerce"],

  topics: [
    // ---------- MATHEMATICS ----------
    { subject:"Mathematics", title:"Algebra: Quadratic & Simultaneous Equations",
      summary:T("Mada inayojirudia kila mwaka: kufumbua milinganyo ya kawaida, quadratic na simultaneous."),
      keyPoints:[
        T("Quadratic ax² + bx + c = 0: tumia Factorization au Formula x = (−b ± √(b² − 4ac)) / 2a.","Quadratic ax² + bx + c = 0: use factorization or the formula."),
        T("Discriminant D = b² − 4ac: D>0 mizizi miwili tofauti, D=0 mizizi sawa, D<0 hakuna mizizi halisi."),
        T("Simultaneous: Elimination au Substitution; kagua jibu kwa kuweka kwenye milinganyo yote miwili.")]},
    { subject:"Mathematics", title:"Indices, Logarithms & Surds",
      summary:T("Kanuni za vipeo na logarithimu hutumika kurahisisha na kufumbua milinganyo."),
      keyPoints:[
        T("aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1; a⁻ⁿ = 1/aⁿ."),
        T("log(AB) = log A + log B; log(A/B) = log A − log B; log Aⁿ = n log A; log₁₀10 = 1."),
        T("Surds: √a × √b = √(ab); rationalize denominator kwa kuzidisha na conjugate.")]},
    { subject:"Mathematics", title:"Geometry, Trigonometry & Bearings",
      summary:T("Pythagoras, uwiano wa trigonometria, pembe za mwinuko/mshuko na bearings."),
      keyPoints:[
        T("Pythagoras: c² = a² + b². Trigonometria: sin = Opp/Hyp, cos = Adj/Hyp, tan = Opp/Adj (SOH-CAH-TOA)."),
        T("Angle of elevation (kuangalia juu) na depression (kuangalia chini) ni sawa na pembe za ndani za kupishana (alternate angles)."),
        T("Bearings hupimwa kutoka Kaskazini kwa mwelekeo wa saa, tarakimu 3 (mfano 045°, 270°).")]},
    { subject:"Mathematics", title:"Statistics, Probability & Coordinate Geometry",
      summary:T("Wastani, kati, kiwango; uwezekano; na mstari ulionyooka kwenye gridi."),
      keyPoints:[
        T("Mean = Σfx / Σf; Median = thamani ya kati baada ya kupanga; Mode = inayojirudia mara nyingi."),
        T("Probability = Matokeo yanayotakiwa ÷ Matokeo yote; jumla ya uwezekano wote = 1."),
        T("Gradient m = (y₂−y₁)/(x₂−x₁); mstari y = mx + c; midpoint = ((x₁+x₂)/2, (y₁+y₂)/2).")]},

    // ---------- ENGLISH ----------
    { subject:"English", title:"Grammar: Tenses, Voice, Conditionals & Reported Speech",
      summary:T("Sarufi huunda sehemu kubwa ya alama za objective na transformation."),
      keyPoints:[
        T("Passive: Object + be + Past Participle (+ by agent). Mfano: They are building a house → A house is being built."),
        T("Conditionals: Type 1 (If + present, will); Type 2 (If + past, would); Type 3 (If + past perfect, would have)."),
        T("Reported speech: rudisha tense nyuma moja (am → was, will → would) na badilisha viwakilishi na viashiria vya wakati.")]},
    { subject:"English", title:"Essay, Letter & Composition Writing",
      summary:T("Muundo sahihi ndio unaolipa alama nyingi."),
      keyPoints:[
        T("Essay: Introduction → Body (aya 3–4, kila moja na hoja moja) → Conclusion."),
        T("Official letter: anwani ya mwandishi, tarehe, anwani ya mpokeaji, Dear Sir/Madam, RE: heading, mwili, Yours faithfully."),
        T("Friendly letter: Dear [jina], mwili, Yours sincerely/lovingly; epuka lugha ya mtaani (slang).")]},
    { subject:"English", title:"Comprehension, Summary & Literature",
      summary:T("Kusoma kwa makini, kufupisha, na kuchambua kazi za fasihi."),
      keyPoints:[
        T("Soma maswali kwanza; jibu kwa sentensi kamili zinazotumia maneno yako mwenyewe."),
        T("Summary: chukua hoja kuu tu, tumia sentensi fupi, usinakili aya nzima, zingatia idadi ya maneno."),
        T("Literature: chambua Themes, Characters, Setting, Style, Language use na Message — toa ushahidi kutoka kitabu.")]},

    // ---------- KISWAHILI ----------
    { subject:"Kiswahili", title:"Sarufi: Ngeli, Nyakati na Aina za Maneno",
      summary:T("Ngeli, viambishi, vitenzi na uundaji wa maneno hujaribiwa kila mwaka."),
      keyPoints:[
        T("Ngeli: A-WA (mtoto-watoto), U-I (mti-miti), LI-YA (jicho-macho), KI-VI (kitabu-vitabu), U-ZI (ukuta-kuta), I-ZI, U-YA, KU, PA-KU-MU."),
        T("Nyakati: -na- (wakati uliopo), -li- (uliopita), -ta- (ujao), -me- (timilifu), -ki- (masharti)."),
        T("Aina za maneno: nomino, kivumishi, kiwakilishi, kitenzi, kielezi, kihusishi, kiunganishi, kihisishi.")]},
    { subject:"Kiswahili", title:"Insha, Barua na Ufupisho",
      summary:T("Muundo, mtiririko wa hoja na matumizi sahihi ya lugha huamua alama."),
      keyPoints:[
        T("Insha: Utangulizi, Kiini (aya zenye hoja zilizofafanuliwa), Hitimisho; tumia lugha fasaha."),
        T("Barua rasmi: anwani ya mwandikaji, tarehe, anwani ya mwandikiwa, salamu (Ndugu/Kwa), kichwa (Yah:), kiini, hitimisho na jina."),
        T("Ufupisho: toa wazo kuu, tumia maneno yako, hesabu idadi ya maneno inayotakiwa.")]},
    { subject:"Kiswahili", title:"Fasihi: Fani, Maudhui, Methali na Ushairi",
      summary:T("Fasihi simulizi na andishi: tamthiliya, riwaya, ushairi."),
      keyPoints:[
        T("Fani: wahusika, mandhari, muundo, mtindo, lugha. Maudhui: dhamira, ujumbe, migogoro, falsafa."),
        T("Fasihi simulizi: hadithi, methali, vitendawili, nahau, misemo, semi, nyimbo, ushairi."),
        T("Ushairi: mizani, vipande, mishororo, beti, vina, mwanzo/kati/mwisho; tofautisha shairi la arudhi na huru.")]},

    // ---------- BIOLOGY ----------
    { subject:"Biology", title:"Cell Biology, Transport & Classification",
      summary:T("Seli ni kipande cha msingi cha uhai; usafirishaji wa vitu ndani ya seli."),
      keyPoints:[
        T("Organelles: nucleus (udhibiti), mitochondria (kupumua), chloroplast (photosynthesis), ribosomes (protini)."),
        T("Diffusion (kutoka mkusanyiko mkubwa kwenda mdogo), Osmosis (maji kupitia semi-permeable membrane), Active transport (hutumia nishati)."),
        T("Falme tano: Monera, Protoctista, Fungi, Plantae, Animalia. Mpangilio: Kingdom → Phylum → Class → Order → Family → Genus → Species.")]},
    { subject:"Biology", title:"Nutrition, Digestion & Photosynthesis",
      summary:T("Virutubisho, mmeng'enyo wa chakula na utengenezaji wa chakula kwa mimea."),
      keyPoints:[
        T("Darasa 7 za chakula: Carbohydrates, Proteins, Lipids, Vitamins, Minerals, Water, Fibre. Upungufu: Vit C→scurvy, Vit D→rickets, Vit A→night blindness, Protini→kwashiorkor."),
        T("Mmeng'enyo: mdomo (amylase) → tumbo (pepsin) → utumbo mwembamba (ufyonzaji) → utumbo mpana (maji)."),
        T("Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (kwa mwanga na chlorophyll).")]},
    { subject:"Biology", title:"Respiration, Transport, Excretion & Coordination",
      summary:T("Mifumo ya mwili wa binadamu: kupumua, damu, kinyesi na neva."),
      keyPoints:[
        T("Aerobic: glucose + oxygen → CO₂ + maji + nishati. Anaerobic (misuli): glucose → lactic acid; (chachu): → ethanol + CO₂."),
        T("Damu: red cells (oksijeni), white cells (kinga), platelets (kuganda), plasma. Moyo una vyumba 4."),
        T("Figo hutoa mkojo (excretion); ngozi hutoa jasho; mapafu hutoa CO₂. Neuron: sensory, relay, motor.")]},
    { subject:"Biology", title:"Reproduction, Genetics & Health",
      summary:T("Urithi (Mendel), uzazi na magonjwa."),
      keyPoints:[
        T("Monohybrid cross Tt × Tt → TT : Tt : tt = 1:2:1; phenotype 3 dominant : 1 recessive."),
        T("Mimba hutungwa fertilization kwenye mirija (fallopian tube); kondo & dawa huzuia mimba."),
        T("Magonjwa: Malaria (Anopheles), Cholera (maji machafu), HIV/AIDS (kinga hupungua), TB (hewa). Kinga: usafi, chanjo, chandarua.")]},

    // ---------- PHYSICS ----------
    { subject:"Physics", title:"Mechanics: Motion, Forces, Work & Energy",
      summary:T("Mada nzito inayotoa hesabu nyingi."),
      keyPoints:[
        T("v = u + at; s = ut + ½at²; v² = u² + 2as. Speed = distance/time; Velocity = displacement/time."),
        T("Newton: F = ma; Weight W = mg (g ≈ 10 m/s²); Momentum p = mv."),
        T("Work = F × d (Joule); Power = Work/time (Watt); KE = ½mv²; PE = mgh.")]},
    { subject:"Physics", title:"Electricity & Magnetism",
      summary:T("Mzunguko wa umeme, Ohm's law, nguvu ya umeme."),
      keyPoints:[
        T("V = IR; Series: R = R₁+R₂ (current sawa); Parallel: 1/R = 1/R₁ + 1/R₂ (voltage sawa)."),
        T("Power P = VI = I²R; Energy = Pt; gharama = kWh × bei."),
        T("Sumaku: ncha tofauti huvutana; electromagnet huongezeka nguvu kwa zamu (turns) na current zaidi.")]},
    { subject:"Physics", title:"Heat, Light & Waves",
      summary:T("Joto, mwanga, vioo, lenzi na mawimbi."),
      keyPoints:[
        T("Q = mcΔθ (joto linalohitajika); Latent heat Q = mL (badiliko la hali bila kubadili joto)."),
        T("Plane mirror: image ni virtual, upright, size sawa, lateral inversion. Sheria ya kuakisi: i = r."),
        T("Wimbi: v = fλ. Mawimbi ya sauti ni longitudinal; mwanga ni transverse.")]},

    // ---------- CHEMISTRY ----------
    { subject:"Chemistry", title:"Atomic Structure, Periodic Table & Bonding",
      summary:T("Muundo wa atomu na jinsi atomu zinavyoungana."),
      keyPoints:[
        T("Atomic number = protons; Mass number = protons + neutrons; electrons zimepangwa 2,8,8."),
        T("Group = elektroni za nje; Period = idadi ya shells. Group 1: alkali metals; Group 7: halogens; Group 0: noble gases."),
        T("Ionic bond (metal + non-metal, uhamishaji wa elektroni, mfano NaCl); Covalent (kushirikiana, mfano H₂O, CO₂).")]},
    { subject:"Chemistry", title:"Acids, Bases, Salts & Reactions",
      summary:T("Sifa za asidi/besi, pH, utengenezaji wa chumvi."),
      keyPoints:[
        T("pH <7 asidi, 7 neutral, >7 besi. Litmus: asidi→nyekundu, besi→bluu."),
        T("Neutralization: Acid + Base → Salt + Water. Acid + Metal → Salt + Hydrogen. Acid + Carbonate → Salt + Water + CO₂."),
        T("Ukaguzi wa gesi: Hydrogen (pop sauti), Oxygen (inawasha kijiti), CO₂ (chokaa kinakuwa cheupe).")]},
    { subject:"Chemistry", title:"Mole Concept & Stoichiometry",
      summary:T("Hesabu za kemikali: moles, mass na equations."),
      keyPoints:[
        T("n = m / M (moles = mass ÷ molar mass). 1 mole = 6.02 × 10²³ chembe."),
        T("Molar mass: H₂O = 18, CO₂ = 44, NaCl = 58.5, CaCO₃ = 100."),
        T("Concentration C = n / V (mol/dm³); balance equation kwanza kabla ya kuhesabu uwiano.")]},
    { subject:"Chemistry", title:"Organic Chemistry, Electrolysis & Environment",
      summary:T("Hydrocarbons, electrolysis na mazingira."),
      keyPoints:[
        T("Alkanes CₙH₂ₙ₊₂ (saturated: methane, ethane); Alkenes CₙH₂ₙ (unsaturated, huondoa rangi ya bromine water)."),
        T("Electrolysis: Cathode (−) hupokea elektroni — metali hutokea; Anode (+) hupoteza — gesi hutokea."),
        T("Mvua ya asidi hutokana na SO₂ na NOₓ; ongezeko la joto duniani husababishwa na CO₂ na CH₄.")]},

    // ---------- GEOGRAPHY ----------
    { subject:"Geography", title:"Map Reading, Photographs & Field Work",
      summary:T("Hujirudia kila mwaka: gridi, umbali, eneo, mwinuko."),
      keyPoints:[
        T("Grid reference: Eastings kwanza kisha Northings (tarakimu 6). Bearing hupimwa kutoka Kaskazini."),
        T("Scale: Distance halisi = umbali kwenye ramani × kipimio. Area: hesabu viwanja kamili + nusu."),
        T("Contour lines zilizokaribiana = mteremko mkali; zilizo mbali = mteremko mpole. Kutambua mto, barabara, reli kwa alama.")]},
    { subject:"Geography", title:"Physical Geography: Weather, Rocks, Rift Valley & Rivers",
      summary:T("Hali ya hewa na muundo wa ardhi."),
      keyPoints:[
        T("Vifaa: Rain gauge (mvua), Thermometer (joto), Barometer (shinikizo), Anemometer (kasi ya upepo), Wind vane (mwelekeo)."),
        T("Miamba: Igneous, Sedimentary, Metamorphic. Great Rift Valley huundwa na faulting."),
        T("Mto: mmomonyoko, usafirishaji na uwekaji; mifano ya vipengele: meanders, waterfalls, delta.")]},
    { subject:"Geography", title:"Economic Geography: Agriculture, Mining, Industry, Tourism",
      summary:T("Shughuli za kiuchumi Tanzania na Afrika Mashariki."),
      keyPoints:[
        T("Mazao ya biashara: kahawa, pamba, chai, korosho, tumbaku, mkonge. Ya chakula: mahindi, mihogo, mchele."),
        T("Madini: dhahabu (Geita), almasi (Mwadui), tanzanite (Mererani), makaa ya mawe, gesi asilia (Mtwara)."),
        T("Utalii: Serengeti, Ngorongoro, Kilimanjaro, Zanzibar. Changamoto: miundombinu, ujangili, mabadiliko ya tabia nchi.")]},
    { subject:"Geography", title:"Population, Environment & Settlement",
      summary:T("Idadi ya watu, uhamiaji, mazingira."),
      keyPoints:[
        T("Population growth = Births − Deaths ± Migration. Piramidi ya idadi ya watu inaonyesha umri na jinsia."),
        T("Mmomonyoko wa udongo, ukataji miti, uchafuzi wa maji/hewa; suluhisho: kupanda miti, mtaro wa mlima (terracing)."),
        T("Mijini hukua kwa sababu ya ajira, huduma za jamii; changamoto: msongamano, makazi holela.")]},

    // ---------- HISTORY ----------
    { subject:"History", title:"Pre-Colonial Africa, Slave Trade & Early Contacts",
      summary:T("Mifumo ya uzalishaji, biashara ya watumwa na wageni wa mwanzo."),
      keyPoints:[
        T("Mifumo: Communalism → Slavery → Feudalism → Capitalism → Socialism."),
        T("Biashara ya Pwani: pembe za ndovu, watumwa, dhahabu; waarabu na Wareno walihusika; Zanzibar ilikuwa kituo kikuu cha watumwa."),
        T("Mwisho wa biashara ya watumwa: harakati za kupinga, Livingstone, Mikataba 1873.")]},
    { subject:"History", title:"Colonial Conquest, Resistance & Colonial Economy",
      summary:T("Kugawanywa kwa Afrika na upinzani dhidi ya wakoloni."),
      keyPoints:[
        T("Berlin Conference 1884–1885: Afrika kugawanywa. Sababu: malighafi, masoko, uwekezaji, fahari ya taifa."),
        T("Upinzani Tanganyika: Abushiri (1888–89), Mkwawa/Wahehe (1891–98), Maji Maji (1905–07) dhidi ya Wajerumani."),
        T("Uchumi wa kikoloni: mashamba makubwa (plantations), kodi, kilimo cha lazima, reli kwa ajili ya mizigo.")]},
    { subject:"History", title:"Independence, Union & Post-Independence Tanzania",
      summary:T("Mapambano ya uhuru na ujenzi wa taifa."),
      keyPoints:[
        T("TANU iliundwa 1954 (Julius Nyerere). Uhuru wa Tanganyika: 9 Desemba 1961. Jamhuri: 1962."),
        T("Mapinduzi ya Zanzibar: 12 Januari 1964. Muungano: 26 Aprili 1964 kuunda Tanzania."),
        T("Azimio la Arusha 1967: Ujamaa na Kujitegemea; Vijiji vya Ujamaa; kutaifisha mashirika.")]},
    { subject:"History", title:"World History: World Wars, UN & Cold War",
      summary:T("Vita vya Dunia, Umoja wa Mataifa na Vita Baridi."),
      keyPoints:[
        T("WWI 1914–1918 (sababu: ushindani wa kikoloni, mfumo wa mashirikiano, mauaji ya Archduke Ferdinand). WWII 1939–1945."),
        T("League of Nations 1920 ilishindwa; United Nations 1945 (Security Council, General Assembly)."),
        T("Vita Baridi: ushindani kati ya USA (ubepari) na USSR (ujamaa) baada ya WWII.")]},

    // ---------- CIVICS ----------
    { subject:"Civics", title:"Constitution, Democracy & Government",
      summary:T("Katiba, demokrasia na mihimili ya dola."),
      keyPoints:[
        T("Katiba ni sheria mama. Mihimili 3: Executive (Serikali), Legislature (Bunge), Judiciary (Mahakama)."),
        T("Democracy: utawala wa wananchi; sifa: uchaguzi huru, uhuru wa habari, utawala wa sheria, vyama vingi."),
        T("Mgawanyo wa madaraka (Separation of Powers) huzuia matumizi mabaya ya mamlaka.")]},
    { subject:"Civics", title:"Human Rights, Rule of Law & Gender",
      summary:T("Haki, wajibu na usawa wa kijinsia."),
      keyPoints:[
        T("Haki: kuishi, uhuru wa kujieleza, elimu, kufanya kazi, faragha. Wajibu: kulipa kodi, kutii sheria, kulinda mali ya umma."),
        T("Rule of law: wote sawa mbele ya sheria; hakuna aliye juu ya sheria."),
        T("Ukatili wa kijinsia, ndoa za utotoni na ubaguzi hupingwa; usawa wa jinsia huchangia maendeleo.")]},
    { subject:"Civics", title:"Work Ethics, Corruption, Self-Reliance & Social Issues",
      summary:T("Maadili ya kazi na masuala ya kijamii."),
      keyPoints:[
        T("Rushwa: matumizi mabaya ya madaraka kwa faida binafsi. Mapambano: TAKUKURU, elimu, uwajibikaji."),
        T("Kujitegemea: ujasiriamali, ubunifu, kutumia rasilimali zilizopo."),
        T("HIV/AIDS, dawa za kulevya, uharibifu wa mazingira: sababu, athari na njia za kudhibiti.")]},

    // ---------- BOOK-KEEPING ----------
    { subject:"Book-Keeping", title:"Double Entry, Journals & Ledgers",
      summary:T("Msingi wa uhasibu: kila muamala una Debit na Credit."),
      keyPoints:[
        T("Accounting equation: Assets = Capital + Liabilities."),
        T("Debit: ongeza Asset/Expense; Credit: ongeza Liability/Capital/Income. Ununuzi kwa mkopo: Dr Purchases, Cr Creditor."),
        T("Vitabu vya kwanza (original entry): Purchases/Sales/Returns journals, Cash book, General journal.")]},
    { subject:"Book-Keeping", title:"Cash Book, Bank Reconciliation & Petty Cash",
      summary:T("Kurekodi fedha taslimu na benki."),
      keyPoints:[
        T("Three-column cash book: Cash, Bank, Discount. Contra entry (C) huhamisha fedha kati ya Cash na Bank."),
        T("Bank reconciliation: linganisha Cash Book na Bank Statement; sababu: unpresented cheques, uncredited deposits, bank charges."),
        T("Imprest system: Petty cash hujazwa kwa kiasi kilichotumika.")]},
    { subject:"Book-Keeping", title:"Trial Balance, Final Accounts & Depreciation",
      summary:T("Taarifa za mwisho wa mwaka."),
      keyPoints:[
        T("Trial balance: Jumla ya Debit = Jumla ya Credit. Makosa yasiyoonekana: omission, commission, principle."),
        T("Cost of Goods Sold = Opening Stock + Purchases − Closing Stock; Gross Profit = Sales − COGS; Net Profit = Gross Profit − Expenses."),
        T("Straight-line depreciation = (Cost − Residual value) ÷ Useful life. Balance sheet: Assets = Capital + Liabilities.")]},

    // ---------- COMMERCE ----------
    { subject:"Commerce", title:"Trade, Business Units & Marketing",
      summary:T("Biashara ya ndani na nje, aina za biashara na masoko."),
      keyPoints:[
        T("Biashara: ya ndani (home trade) na nje (foreign: import/export). Retail vs wholesale."),
        T("Aina za biashara: Sole proprietor, Partnership, Limited company, Cooperative society, Public corporation."),
        T("Marketing mix (4Ps): Product, Price, Place, Promotion.")]},
    { subject:"Commerce", title:"Banking, Insurance & Documents of Trade",
      summary:T("Huduma za kifedha na bima."),
      keyPoints:[
        T("Bank of Tanzania ni Benki Kuu: hutoa noti, husimamia mabenki, mshauri wa serikali. Commercial banks: akiba, mikopo, hundi."),
        T("Kanuni za bima: Utmost good faith, Insurable interest, Indemnity, Contribution, Subrogation, Proximate cause."),
        T("Nyaraka: Invoice, Receipt, Debit note, Credit note, Statement of account, Bill of lading.")]},
    { subject:"Commerce", title:"Transport, Communication & Warehousing",
      summary:T("Njia za usafiri, mawasiliano na uhifadhi wa bidhaa."),
      keyPoints:[
        T("Usafiri: barabara, reli, maji, anga, bomba. Faida/hasara za kila aina (gharama, kasi, uwezo)."),
        T("Mawasiliano: posta, simu, mtandao, TV/redio. Umuhimu: kupata habari za soko haraka."),
        T("Ghala (warehouse): huhifadhi bidhaa, huleta bei thabiti, huwezesha 'bonded warehouse' kwa bidhaa zenye ushuru.")]}
  ],

  techniques: [
    { command:"NECTA CSEE — Maelekezo ya Karatasi / Paper Instructions",
      meaning:T("Kila karatasi ina Sehemu (A, B, C) na maelekezo ya idadi ya maswali ya kujibu."),
      strategy:T("Dakika 5 za kwanza: soma maelekezo yote. Gawa muda kulingana na alama. Usijibu maswali mengi kuliko yaliyoagizwa — msahihishaji huhesabu yaliyoandikwa kwanza."),
      example:T("Mfano: Karatasi ya masaa 3 yenye alama 100 → dakika 1.8 kwa alama 1; usitumie dakika 30 kwenye swali la alama 5.") },
    { command:"EXPLAIN / DISCUSS / ACCOUNT FOR",
      meaning:T("Toa sababu na maelezo kwa kina — si kutaja tu."),
      strategy:T("Tumia P-E-E (Point – Explain – Example). Kila hoja = aya moja. Hoja 5 zilizofafanuliwa zinazidi hoja 10 zisizofafanuliwa."),
      example:T("Explain causes of soil erosion: (i) Deforestation — miti inapokatwa udongo hubaki wazi na kuchukuliwa na maji.") },
    { command:"COMPARE / DIFFERENTIATE / DISTINGUISH",
      meaning:T("Onyesha tofauti (na wakati mwingine mfanano)."),
      strategy:T("Tumia jedwali la safu mbili au maneno 'whereas/while/but'. Kila mstari ulinganishe sifa moja."),
      example:T("Osmosis: kusogea kwa maji tu; Diffusion: kusogea kwa chembe zozote.") },
    { command:"JUSTIFY / EVALUATE / ASSESS",
      meaning:T("Toa msimamo kisha utetee kwa ushahidi; pima faida na hasara."),
      strategy:T("Anza na maoni yako, toa hoja zenye ushahidi, kisha hitimisha. Mizani ya faida na hasara huongeza alama."),
      example:T("Justify the use of nuclear energy: faida (nishati nyingi) na hatari (taka) → hitimisho.") },
    { command:"CALCULATE / FIND / SOLVE (Sayansi na Hesabu)",
      meaning:T("Fanya hesabu yenye hatua wazi."),
      strategy:T("Formula → Substitution → Answer + Units (m/s, N, J, mol, Tsh). Alama za njia hutolewa hata jibu likikosewa. Kagua jibu mwishoni."),
      example:T("V = IR → I = V/R = 12/4 = 3 A.") },
    { command:"DRAW / SKETCH / LABEL (Mchoro)",
      meaning:T("Chora mchoro mkubwa, safi, wenye jina na vitambulisho."),
      strategy:T("Tumia penseli, mistari ya kunyooka kwa rula, andika kichwa cha mchoro, weka mishale ya lebo bila kukatiza mistari."),
      example:T("Biology: chora seli ya mmea na uweke lebo cell wall, nucleus, chloroplast, vacuole.") },
    { command:"ESSAY (History, Geography, Civics, Commerce)",
      meaning:T("Insha ya alama 10–15."),
      strategy:T("Utangulizi (eleza neno kuu) → hoja 5–6 zenye mifano halisi → Hitimisho. Tumia mifano ya Tanzania na ya Afrika Mashariki."),
      example:T("Usikose utangulizi na hitimisho: hupoteza alama za muundo bure.") }
  ],

  recurringQuestions: [
    { subject:"Mathematics", frequency:T("Mada inayojirudia mara nyingi","Frequently tested"),
      question:"Solve the quadratic equation x² − 5x + 6 = 0.",
      markingGuide:T("Alama 3–4: Factorization/Formula (2), Mizizi (2)."),
      modelAnswer:T(`1. Tafuta namba mbili zinazozidishwa 6 na kujumlishwa −5: −2 na −3.
2. (x − 2)(x − 3) = 0
3. x − 2 = 0 au x − 3 = 0
4. Jibu: x = 2 au x = 3.
Ukitumia formula: x = (5 ± √(25 − 24)) / 2 = (5 ± 1)/2 → 3 au 2.`) },
    { subject:"Mathematics", frequency:T("Mada inayojirudia mara nyingi","Frequently tested"),
      question:"A man stands 40 m from the base of a tower; the angle of elevation of the top is 30°. Find the height of the tower.",
      markingGuide:T("Alama 4: Mchoro (1), tan formula (1), substitution (1), jibu na kipimo (1)."),
      modelAnswer:T(`1. Chora pembetatu: msingi 40 m, pembe 30°, urefu = h.
2. tan 30° = h / 40
3. h = 40 × tan 30° = 40 × 0.5774
4. Jibu: h ≈ 23.1 m.`) },
    { subject:"Mathematics", frequency:T("Mada inayojirudia","Common"),
      question:"Find the mean of the data: 4, 7, 9, 10, 15 and the gradient of the line through (1,2) and (3,8).",
      markingGuide:T("Alama 4: Mean (2), Gradient (2)."),
      modelAnswer:T(`Mean = (4 + 7 + 9 + 10 + 15) / 5 = 45 / 5 = 9.
Gradient m = (8 − 2) / (3 − 1) = 6 / 2 = 3.`) },
    { subject:"English", frequency:T("Hujirudia kila mwaka","Every year"),
      question:"Change into passive voice: 'The students are cleaning the classroom.'",
      markingGuide:T("Alama 1–2: Tense sahihi (1), muundo wa passive (1)."),
      modelAnswer:T(`The classroom is being cleaned by the students.
Kanuni: Object → Subject; be (is/are/was/were/being) + Past Participle (+ by agent).`) },
    { subject:"English", frequency:T("Hujirudia kila mwaka","Every year"),
      question:"Write a letter to the Headmaster requesting permission to attend a funeral.",
      markingGuide:T("Alama 10–15: Anwani (2), Salamu/RE (2), Mwili (6), Sahihi (2), Lugha (3)."),
      modelAnswer:T(`P.O. Box 12, Dodoma.
14th March, 2026.
The Headmaster, Dodoma Secondary School, P.O. Box 45, Dodoma.
Dear Sir,
RE: REQUEST FOR PERMISSION TO ATTEND A FUNERAL
Para 1: Eleza ombi. Para 2: Sababu na tarehe. Para 3: Ahadi ya kufidia masomo.
Yours faithfully,
[Sahihi] — John Peter.`) },
    { subject:"Kiswahili", frequency:T("Hujirudia kila mwaka"),
      question:"Andika barua ya kuomba kazi kwa Mkurugenzi.",
      markingGuide:T("Alama 10–15: Anwani (2), Salamu na Yah: (2), Kiini (6), Hitimisho (2)."),
      modelAnswer:T(`S.L.P. 23, Mwanza.
2 Machi, 2026.
Mkurugenzi, Kampuni ya Maendeleo, S.L.P. 100, Mwanza.
Ndugu Mkurugenzi,
YAH: KUOMBA NAFASI YA KAZI YA UKARANI
Aya 1: Utangulizi na lengo. Aya 2: Sifa na elimu. Aya 3: Ombi la kuitwa kwenye usaili.
Wako mtiifu, [Sahihi], [Jina].`) },
    { subject:"Kiswahili", frequency:T("Hujirudia"),
      question:"Eleza maana ya methali 'Haraka haraka haina baraka'.",
      markingGuide:T("Alama 2–3: Maana (2), mfano (1)."),
      modelAnswer:T(`Maana: Kufanya jambo kwa pupa au bila kujipanga mara nyingi huleta makosa na hasara. Mfano: Mwanafunzi anayemaliza mtihani kwa haraka bila kukagua hukosa alama nyingi.`) },
    { subject:"Biology", frequency:T("Hujirudia mara nyingi"),
      question:"Differentiate between diffusion and osmosis. Give one example of each.",
      markingGuide:T("Alama 4: Tofauti 2 (2), mifano 2 (2)."),
      modelAnswer:T(`Diffusion: movement of molecules from high to low concentration, e.g. oxygen entering blood.
Osmosis: movement of water through a semi-permeable membrane from high to low water potential, e.g. root hairs absorbing water.
Kigezo: diffusion = chembe zozote; osmosis = maji tu kupitia utando.`) },
    { subject:"Biology", frequency:T("Hujirudia"),
      question:"In pea plants tall (T) is dominant over short (t). Cross Tt × Tt. State the genotypic and phenotypic ratios.",
      markingGuide:T("Alama 4: Gametes (1), Punnett square (2), uwiano (1)."),
      modelAnswer:T(`Gametes: T,t × T,t.
Punnett: TT, Tt, Tt, tt.
Genotypic ratio TT : Tt : tt = 1 : 2 : 1.
Phenotypic ratio Tall : Short = 3 : 1.`) },
    { subject:"Physics", frequency:T("Hujirudia kila mwaka"),
      question:"A car accelerates uniformly from 10 m/s to 30 m/s in 5 s. Find its acceleration and the distance covered.",
      markingGuide:T("Alama 4: formula (1), a (1), s (2)."),
      modelAnswer:T(`a = (v − u)/t = (30 − 10)/5 = 4 m/s².
s = ut + ½at² = (10 × 5) + ½ × 4 × 25 = 50 + 50 = 100 m.`) },
    { subject:"Physics", frequency:T("Hujirudia"),
      question:"Two resistors 6 Ω and 3 Ω are connected in parallel across a 12 V battery. Find total resistance and total current.",
      markingGuide:T("Alama 4: 1/R (2), I (2)."),
      modelAnswer:T(`1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 → R = 2 Ω.
I = V/R = 12/2 = 6 A.`) },
    { subject:"Chemistry", frequency:T("Hujirudia kila mwaka"),
      question:"Calculate the number of moles in 36 g of water (H = 1, O = 16).",
      markingGuide:T("Alama 3: Molar mass (1), formula (1), jibu (1)."),
      modelAnswer:T(`Molar mass H₂O = 2(1) + 16 = 18 g/mol.
n = m / M = 36 / 18 = 2 moles.`) },
    { subject:"Chemistry", frequency:T("Hujirudia"),
      question:"Describe how you would prepare a dry sample of copper(II) sulphate from copper(II) oxide and dilute sulphuric acid.",
      markingGuide:T("Alama 5: Hatua 5, kila moja alama 1."),
      modelAnswer:T(`1. Pasha asidi iliyo kwenye beaker.
2. Ongeza CuO kidogo kidogo hadi isiyeyuke tena (excess).
3. Chuja (filter) kuondoa CuO iliyozidi.
4. Pasha filtrate hadi ianze kutengeneza fuwele (crystallisation point), acha ipoe.
5. Kausha fuwele kwa karatasi ya chujio.
CuO + H₂SO₄ → CuSO₄ + H₂O`) },
    { subject:"Geography", frequency:T("Hujirudia kila mwaka"),
      question:"Using a topographic map: find the grid reference of a point, the distance between two towns, and the bearing.",
      markingGuide:T("Alama 6–10: Grid ref (2), umbali (3), bearing (3)."),
      modelAnswer:T(`Grid ref: Eastings kwanza (mfano 452) kisha Northings (186) → 452186.
Umbali: pima kwa uzi/rula (cm) × scale (mfano 1:50,000 → 1 cm = 0.5 km).
Bearing: chora mstari wa Kaskazini, pima pembe kwa protractor kwa mwelekeo wa saa, andika tarakimu 3.`) },
    { subject:"Geography", frequency:T("Hujirudia"),
      question:"Explain five causes of soil erosion in Tanzania.",
      markingGuide:T("Alama 10: Hoja 5 × 2 (taja + eleza)."),
      modelAnswer:T(`(i) Ukataji miti (deforestation). (ii) Malisho ya kupita kiasi (overgrazing). (iii) Kilimo kisicho cha kontua. (iv) Mvua kubwa kwenye miteremko. (v) Uchimbaji madini bila kurejesha ardhi.
Kila hoja ieleweke: nini kinatokea kwa udongo na kwa nini.`) },
    { subject:"History", frequency:T("Hujirudia kila mwaka"),
      question:"Explain the causes of the Maji Maji Rebellion (1905–1907).",
      markingGuide:T("Alama 15: Utangulizi (2), sababu 6 (12), hitimisho (1)."),
      modelAnswer:T(`(i) Kilimo cha lazima cha pamba chini ya Wajerumani. (ii) Kodi kali. (iii) Kazi za kulazimishwa. (iv) Unyanyasaji wa Akida na Jumbe. (v) Kuchukuliwa kwa ardhi. (vi) Imani ya dawa ya maji (Kinjikitile Ngwale) iliyowaunganisha.`) },
    { subject:"History", frequency:T("Hujirudia"),
      question:"Outline the factors that led to the Arusha Declaration in 1967.",
      markingGuide:T("Alama 10: Hoja 5 × 2."),
      modelAnswer:T(`(i) Kutegemea misaada ya nje. (ii) Kushindwa kwa mfumo wa kibepari kuleta usawa. (iii) Kuendeleza Ujamaa na Kujitegemea. (iv) Kupunguza pengo la tabaka. (v) Kuimarisha uhuru wa kiuchumi.`) },
    { subject:"Civics", frequency:T("Hujirudia kila mwaka"),
      question:"Explain five importance of the Constitution in a country.",
      markingGuide:T("Alama 10–15: Utangulizi (2), hoja 5 (10), hitimisho (2)."),
      modelAnswer:T(`(i) Ndiyo sheria mama. (ii) Hulinda haki za raia. (iii) Hugawa madaraka kati ya mihimili. (iv) Huweka mfumo wa uchaguzi. (v) Huzuia matumizi mabaya ya mamlaka na huleta utulivu.`) },
    { subject:"Civics", frequency:T("Hujirudia"),
      question:"Suggest five ways of combating corruption in Tanzania.",
      markingGuide:T("Alama 10: Hoja 5 zilizofafanuliwa."),
      modelAnswer:T(`(i) Kutoa elimu kwa umma. (ii) Adhabu kali kwa wala rushwa. (iii) Taasisi imara kama TAKUKURU. (iv) Uwazi na uwajibikaji katika matumizi ya fedha. (v) Kulipa mishahara bora kwa watumishi.`) },
    { subject:"Book-Keeping", frequency:T("Hujirudia kila mwaka"),
      question:"From: Opening stock 20,000; Purchases 150,000; Closing stock 30,000; Sales 200,000; Expenses 25,000 — prepare Trading and Profit & Loss account figures.",
      markingGuide:T("Alama 6–10: COGS (3), Gross Profit (2), Net Profit (2)."),
      modelAnswer:T(`COGS = 20,000 + 150,000 − 30,000 = 140,000.
Gross Profit = 200,000 − 140,000 = 60,000.
Net Profit = 60,000 − 25,000 = 35,000.`) },
    { subject:"Book-Keeping", frequency:T("Hujirudia"),
      question:"A machine costs Tsh 100,000, residual value 10,000, life 5 years. Calculate yearly depreciation (straight-line).",
      markingGuide:T("Alama 3."),
      modelAnswer:T(`Depreciation = (Cost − Residual) / Life = (100,000 − 10,000)/5 = 18,000 kwa mwaka.
Journal: Dr Depreciation 18,000; Cr Provision for Depreciation 18,000.`) },
    { subject:"Commerce", frequency:T("Hujirudia kila mwaka"),
      question:"Explain the principles of insurance.",
      markingGuide:T("Alama 10: Kanuni 5 × 2."),
      modelAnswer:T(`(i) Utmost good faith: mteja aeleze ukweli wote. (ii) Insurable interest: awe na maslahi ya kifedha. (iii) Indemnity: fidia ya hasara halisi tu. (iv) Contribution: bima mbili zigawane fidia. (v) Subrogation: bima ichukue haki dhidi ya mhusika wa hasara.`) },
    { subject:"Commerce", frequency:T("Hujirudia"),
      question:"Mention advantages of road transport over rail transport.",
      markingGuide:T("Alama 5–10."),
      modelAnswer:T(`(i) Hufikisha mlango kwa mlango. (ii) Ni rahisi kwa umbali mfupi. (iii) Ina ujazo unaoweza kubadilika. (iv) Gharama ya miundombinu ndogo. (v) Inapatikana karibu kila mahali.`) }
  ],

  quiz: []
};

// MCQ bank — Q(subject, question, options[], answerIndex, explanation)
const Q = (subject, question, options, answer, explanation) => ({ subject, question, options, answer, explanation });
F4_DATA.quiz = [
  Q("Mathematics","Solve x² − 5x + 6 = 0.",["x = 2 or 3","x = −2 or −3","x = 1 or 6","x = −1 or −6"],0,"(x−2)(x−3)=0 ⇒ x=2 au 3."),
  Q("Mathematics","The gradient of the line through (1,2) and (3,8) is:",["2","3","4","6"],1,"m = (8−2)/(3−1) = 3."),
  Q("Mathematics","The mean of 2, 4, 6, 8, 10 is:",["5","6","7","8"],1,"Jumla 30 ÷ 5 = 6."),
  Q("Mathematics","log₁₀ 1000 equals:",["1","2","3","10"],2,"10³ = 1000 ⇒ log = 3."),
  Q("Mathematics","In a right triangle with legs 3 and 4, the hypotenuse is:",["5","6","7","12"],0,"√(9+16)=5."),
  Q("English","She ___ in this town since 2020.",["lives","lived","has lived","is living"],2,"'since' hutumia Present Perfect."),
  Q("English","Passive of 'They are building a house':",["A house was built","A house is being built","A house has built","A house builds"],1,"Present continuous passive: is/are being + V3."),
  Q("English","He said, 'I am tired.' → He said that he ___ tired.",["is","was","were","has been"],1,"Reported speech: am → was."),
  Q("English","The opposite of 'generous' is:",["kind","stingy","rich","brave"],1,"Generous ≠ stingy."),
  Q("English","If I ___ you, I would apologise.",["was","were","am","will be"],1,"Second conditional hutumia 'were'."),
  Q("Kiswahili","Ngeli ya 'kitabu' ni:",["A-WA","KI-VI","U-I","LI-YA"],1,"Kitabu–vitabu: KI-VI."),
  Q("Kiswahili","Kinyume cha 'ukarimu' ni:",["upendo","ubahili","ujasiri","uvivu"],1,"Ukarimu ≠ ubahili."),
  Q("Kiswahili","Methali 'Haraka haraka haina baraka' inafundisha:",["kufanya kazi kwa pupa huleta hasara","kuwa mvivu","kuomba baraka","kula chakula haraka"],0,"Pupa huleta hasara."),
  Q("Kiswahili","Wingi wa 'ukuta' ni:",["ukuta","mikuta","kuta","vikuta"],2,"U-ZI: ukuta → kuta."),
  Q("Kiswahili","Neno 'anafundisha' ni aina gani ya neno?",["nomino","kivumishi","kitenzi","kielezi"],2,"Hueleza kitendo."),
  Q("Biology","The organelle known as the powerhouse of the cell is:",["nucleus","mitochondria","ribosome","vacuole"],1,"Mitochondria hutoa ATP."),
  Q("Biology","Movement of water through a semi-permeable membrane is:",["diffusion","osmosis","active transport","transpiration"],1,"Osmosis."),
  Q("Biology","Deficiency of vitamin C causes:",["rickets","scurvy","night blindness","kwashiorkor"],1,"Vit C → scurvy."),
  Q("Biology","Tt × Tt gives a phenotypic ratio of:",["1:1","3:1","1:2:1","all dominant"],1,"3 dominant : 1 recessive."),
  Q("Biology","Gaseous exchange in the lungs occurs in the:",["bronchi","trachea","alveoli","diaphragm"],2,"Alveoli."),
  Q("Physics","The SI unit of force is:",["joule","watt","newton","pascal"],2,"Newton (N)."),
  Q("Physics","V = 12 V and R = 4 Ω. The current is:",["3 A","8 A","16 A","48 A"],0,"I = V/R = 3 A."),
  Q("Physics","A body covers 100 m in 20 s. Its speed is:",["2 m/s","5 m/s","20 m/s","120 m/s"],1,"100/20 = 5."),
  Q("Physics","Work done by 10 N over 5 m is:",["2 J","15 J","50 J","500 J"],2,"W = Fd = 50 J."),
  Q("Physics","Image formed by a plane mirror is:",["real and inverted","virtual and laterally inverted","real and upright","magnified"],1,"Virtual, same size, laterally inverted."),
  Q("Chemistry","Atomic number of carbon is:",["4","6","12","14"],1,"Carbon = 6."),
  Q("Chemistry","pH of a neutral solution is:",["0","7","10","14"],1,"Neutral = 7."),
  Q("Chemistry","Bonding in sodium chloride (NaCl) is:",["covalent","ionic","metallic","hydrogen"],1,"Metal + non-metal = ionic."),
  Q("Chemistry","Number of moles in 36 g of H₂O (M = 18):",["1","2","3","18"],1,"36/18 = 2."),
  Q("Chemistry","Zinc + dilute HCl produces:",["oxygen","hydrogen","carbon dioxide","chlorine"],1,"Zn + 2HCl → ZnCl₂ + H₂."),
  Q("Geography","Instrument that measures rainfall:",["barometer","rain gauge","anemometer","thermometer"],1,"Rain gauge."),
  Q("Geography","The Great Rift Valley was formed mainly by:",["erosion","faulting","deposition","glaciation"],1,"Faulting."),
  Q("Geography","Contour lines close together indicate:",["gentle slope","steep slope","flat land","a river"],1,"Zinakaribiana = mteremko mkali."),
  Q("Geography","Mount Kilimanjaro is a ___ mountain.",["fold","block","volcanic","residual"],2,"Kilimanjaro ni volcano."),
  Q("Geography","Which is a cash crop in Tanzania?",["maize","cassava","coffee","millet"],2,"Kahawa ni zao la biashara."),
  Q("History","The Berlin Conference took place in:",["1814","1884–85","1914","1945"],1,"1884–1885."),
  Q("History","Maji Maji rebellion was against:",["British","Germans","Portuguese","Arabs"],1,"Wajerumani 1905–07."),
  Q("History","TANU was formed in:",["1945","1954","1961","1964"],1,"1954."),
  Q("History","The Arusha Declaration was in:",["1961","1964","1967","1977"],2,"1967."),
  Q("History","Tanganyika became independent on:",["9 Dec 1961","12 Jan 1964","26 Apr 1964","1 Jan 1967"],0,"9 Desemba 1961."),
  Q("Civics","The three arms of government are:",["President, Army, Police","Executive, Legislature, Judiciary","Cabinet, Courts, Police","Parliament, Army, Courts"],1,"Mihimili mitatu."),
  Q("Civics","Corruption is best defined as:",["hard work","abuse of power for private gain","paying tax","voting"],1,"Matumizi mabaya ya madaraka."),
  Q("Civics","The supreme law of a country is the:",["Act of Parliament","Constitution","By-law","Court order"],1,"Katiba."),
  Q("Civics","Democracy means rule by:",["the army","the king","the people","the rich"],2,"Utawala wa wananchi."),
  Q("Civics","Duty of a good citizen:",["evade tax","pay taxes","destroy property","ignore laws"],1,"Kulipa kodi."),
  Q("Book-Keeping","Accounting equation is:",["Assets = Capital + Liabilities","Assets = Capital − Liabilities","Capital = Assets + Liabilities","Liabilities = Assets + Capital"],0,"A = C + L."),
  Q("Book-Keeping","Purchase of goods on credit is recorded as:",["Dr Cash, Cr Purchases","Dr Purchases, Cr Creditor","Dr Debtor, Cr Sales","Dr Sales, Cr Cash"],1,"Dr Purchases, Cr Creditor."),
  Q("Book-Keeping","Cost of goods sold =",["Opening stock + purchases − closing stock","Sales − expenses","Purchases − sales","Opening stock − purchases"],0,"COGS formula."),
  Q("Book-Keeping","Straight-line depreciation: cost 100,000, residual 10,000, life 5 yrs:",["10,000","18,000","20,000","90,000"],1,"90,000/5=18,000."),
  Q("Book-Keeping","A book of original entry is:",["Ledger","Trial balance","Sales journal","Balance sheet"],2,"Journal ni kitabu cha mwanzo."),
  Q("Commerce","Principle requiring full disclosure of facts in insurance:",["indemnity","utmost good faith","subrogation","contribution"],1,"Utmost good faith."),
  Q("Commerce","A business owned by one person is:",["partnership","sole proprietorship","company","cooperative"],1,"Sole proprietorship."),
  Q("Commerce","Trade between countries is:",["home trade","retail trade","foreign trade","barter"],2,"Foreign trade."),
  Q("Commerce","The central bank of Tanzania is:",["CRDB","NMB","Bank of Tanzania","NBC"],2,"Bank of Tanzania."),
  Q("Commerce","A cheque is:",["a written order to a bank to pay","a loan","a receipt","a stock certificate"],0,"Amri iliyoandikwa kwa benki.")
];
