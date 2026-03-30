/**
 * Electrical Theory & Physics for Educational Purposes
 * Based on Romanian norms: I7-2011, PE 116-94, NP 061-2002
 */

export interface TheoryTopic {
  id: string;
  title: string;
  category: 'basics' | 'protection' | 'motors' | 'wiring' | 'safety';
  content: TheorySection[];
  formulas?: Formula[];
  examples?: Example[];
}

export interface TheorySection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
  warning?: string;
  note?: string;
}

export interface Formula {
  name: string;
  equation: string;
  variables: Record<string, string>;
  description: string;
  example?: string;
}

export interface Example {
  title: string;
  problem: string;
  solution: string;
  result: string;
}

export const electricalTheory: TheoryTopic[] = [
  {
    id: 'ohms-law',
    title: 'Legea lui Ohm',
    category: 'basics',
    formulas: [
      {
        name: 'Legea lui Ohm',
        equation: 'U = I × R',
        variables: {
          'U': 'Tensiune (Volți, V)',
          'I': 'Curent (Amperi, A)',
          'R': 'Rezistență (Ohmi, Ω)'
        },
        description: 'Tensiunea este egală cu produsul dintre curent și rezistență',
        example: 'Pentru I = 10A și R = 23Ω: U = 10 × 23 = 230V'
      },
      {
        name: 'Putere Electrică (DC)',
        equation: 'P = U × I',
        variables: {
          'P': 'Putere (Wați, W)',
          'U': 'Tensiune (Volți, V)',
          'I': 'Curent (Amperi, A)'
        },
        description: 'Puterea este produsul dintre tensiune și curent',
        example: 'Pentru U = 230V și I = 10A: P = 230 × 10 = 2300W = 2.3kW'
      },
      {
        name: 'Putere Electrică (AC Monofazat)',
        equation: 'P = U × I × cos φ',
        variables: {
          'P': 'Putere activă (Wați, W)',
          'U': 'Tensiune (Volți, V)',
          'I': 'Curent (Amperi, A)',
          'cos φ': 'Factor de putere (0-1)'
        },
        description: 'La curent alternativ, puterea depinde de factorul de putere',
        example: 'Pentru U = 230V, I = 10A, cos φ = 0.85: P = 230 × 10 × 0.85 = 1955W'
      },
      {
        name: 'Putere Electrică (AC Trifazat)',
        equation: 'P = √3 × U × I × cos φ',
        variables: {
          'P': 'Putere activă (Wați, W)',
          'U': 'Tensiune între faze (Volți, V)',
          'I': 'Curent pe fază (Amperi, A)',
          'cos φ': 'Factor de putere (0-1)'
        },
        description: 'Puterea trifazată include factorul √3 ≈ 1.732',
        example: 'Pentru U = 400V, I = 10A, cos φ = 0.85: P = 1.732 × 400 × 10 × 0.85 = 5889W'
      }
    ],
    content: [
      {
        heading: 'Ce este Legea lui Ohm?',
        paragraphs: [
          'Legea lui Ohm este una dintre cele mai fundamentale legi din electrotehnică, formulată de fizicianul german Georg Ohm în 1827.',
          'Aceasta descrie relația dintre tensiune, curent și rezistență într-un circuit electric.',
          'Legea afirmă că curentul care trece printr-un conductor între două puncte este direct proporțional cu tensiunea aplicată și invers proporțional cu rezistența.'
        ],
        bulletPoints: [
          'Dacă crește tensiunea → crește curentul',
          'Dacă crește rezistența → scade curentul',
          'Relația este liniară pentru rezistoare ohmice'
        ],
        note: 'Această lege se aplică atât la curent continuu (DC) cât și la curent alternativ (AC), dar la AC trebuie luat în calcul și factorul de putere.'
      },
      {
        heading: 'Triunghiul Legii lui Ohm',
        paragraphs: [
          'Triunghiul lui Ohm este o metodă vizuală de a reține formulele derivate:',
          'Acoperă variabila pe care vrei să o calculezi și vei obține formula corectă.'
        ],
        bulletPoints: [
          'Pentru a afla U: U = I × R',
          'Pentru a afla I: I = U / R',
          'Pentru a afla R: R = U / I'
        ]
      },
      {
        heading: 'Aplicații Practice',
        paragraphs: [
          'Legea lui Ohm este esențială pentru:',
          'Dimensionarea corectă a conductoarelor',
          'Alegerea protecțiilor adecvate (siguranțe, disjunctoare)',
          'Calculul căderii de tensiune pe conductoare',
          'Determinarea puterii consumatorilor'
        ],
        warning: 'Întotdeauna verificați calculele! O dimensionare incorectă poate duce la supraîncălzire, incendii sau deteriorarea echipamentelor.'
      }
    ],
    examples: [
      {
        title: 'Calculul curentului pentru un radiator',
        problem: 'Un radiator electric de 2000W este conectat la 230V. Ce curent consumă?',
        solution: 'Folosim formula: I = P / U\nI = 2000W / 230V = 8.7A',
        result: 'Radiatorul consumă 8.7 Amperi. Vom alege un MCB de 10A sau 16A.'
      },
      {
        title: 'Dimensionare conductor pentru cuptor',
        problem: 'Un cuptor electric de 3.5kW la 230V. Ce secțiune de conductor folosim?',
        solution: 'I = P / U = 3500W / 230V = 15.2A\nConform I7-2011, pentru 16A folosim minim 2.5mm² (cupru)',
        result: 'Conductor de 2.5mm² cu protecție MCB 16A tip C.'
      }
    ]
  },

  {
    id: 'kirchhoff-laws',
    title: 'Legile lui Kirchhoff',
    category: 'basics',
    formulas: [
      {
        name: 'Legea I a lui Kirchhoff (Curenților)',
        equation: 'Σ I_in = Σ I_out',
        variables: {
          'I_in': 'Curenți care intră în nod',
          'I_out': 'Curenți care ies din nod'
        },
        description: 'Suma curenților care intră într-un nod este egală cu suma curenților care ies din nod',
        example: 'Dacă I1 = 5A și I2 = 3A intră, atunci I3 = 8A iese'
      },
      {
        name: 'Legea a II-a a lui Kirchhoff (Tensiunilor)',
        equation: 'Σ U = 0 (pe o buclă închisă)',
        variables: {
          'U': 'Tensiuni pe elementele buclei'
        },
        description: 'Suma algebrică a tensiunilor pe o buclă închisă este zero',
        example: 'Pe o buclă: U_sursă - U_R1 - U_R2 = 0'
      }
    ],
    content: [
      {
        heading: 'Legea I - Legea Curenților (KCL)',
        paragraphs: [
          'Prima lege a lui Kirchhoff, cunoscută și ca Legea Curenților, afirmă că suma algebrică a curenților care intră într-un nod de rețea este egală cu zero.',
          'Altfel spus, suma curenților care intră este egală cu suma curenților care ies.',
          'Această lege este o consecință a conservării sarcinii electrice.'
        ],
        bulletPoints: [
          'Nodul este punctul unde se întâlnesc 3 sau mai multe conductoare',
          'Curenții care intră se consideră pozitivi (+)',
          'Curenții care ies se consideră negativi (-)',
          'Σ I = 0 într-un nod'
        ],
        note: 'Această lege este esențială pentru analiza circuitelor paralel, unde curentul se divide între ramuri.'
      },
      {
        heading: 'Legea a II-a - Legea Tensiunilor (KVL)',
        paragraphs: [
          'A doua lege a lui Kirchhoff, cunoscută și ca Legea Tensiunilor, afirmă că suma algebrică a tensiunilor într-o buclă închisă este zero.',
          'Aceasta înseamnă că suma căderilor de tensiune pe elementele pasive este egală cu suma surselor de tensiune.',
          'Legea este o consecință a conservării energiei.'
        ],
        bulletPoints: [
          'Bucla este un drum închis prin circuit',
          'Tensiunile surselor se iau cu semnul +',
          'Căderile de tensiune pe consumatori se iau cu semnul -',
          'Σ U_surse = Σ U_consumatori'
        ],
        note: 'Această lege este fundamentală pentru analiza circuitelor serie, unde tensiunea se divide între elemente.'
      },
      {
        heading: 'Aplicații Practice',
        paragraphs: [
          'Legile lui Kirchhoff sunt folosite pentru:',
          'Analiza circuitelor complexe',
          'Calculul curenților în rețele paralel',
          'Calculul tensiunilor în rețele serie',
          'Verificarea corectitudinii calculelor'
        ]
      }
    ],
    examples: [
      {
        title: 'Circuit paralel cu 3 ramuri',
        problem: 'Un circuit are 3 ramuri paralel cu curenții I1=2A, I2=3A, I3=5A. Care este curentul total?',
        solution: 'Conform Legii I: I_total = I1 + I2 + I3\nI_total = 2 + 3 + 5 = 10A',
        result: 'Curentul total furnizat de sursă este de 10 Amperi.'
      },
      {
        title: 'Circuit serie cu 2 rezistoare',
        problem: 'O sursă de 12V alimentează 2 rezistoare în serie. Dacă U_R1 = 5V, care este U_R2?',
        solution: 'Conform Legii a II-a: U_sursă = U_R1 + U_R2\n12V = 5V + U_R2\nU_R2 = 12 - 5 = 7V',
        result: 'Tensiunea pe al doilea rezistor este de 7 Volți.'
      }
    ]
  },

  {
    id: 'protection-devices',
    title: 'Dispozitive de Protecție',
    category: 'protection',
    formulas: [
      {
        name: 'Curent de declanșare MCB',
        equation: 'I_trip = k × I_n',
        variables: {
          'I_trip': 'Curent la care declanșează (A)',
          'k': 'Multiplicator curbă (B:3-5, C:5-10, D:10-20)',
          'I_n': 'Curent nominal al MCB (A)'
        },
        description: 'Curentul la care MCB declanșează depinde de curba caracteristică',
        example: 'MCB C16: I_trip = 5-10 × 16A = 80-160A (instantaneu)'
      },
      {
        name: 'Timp de declanșare RCD',
        equation: 't ≤ 300ms (la 1× IΔn)',
        variables: {
          't': 'Timp maxim de declanșare (ms)',
          'IΔn': 'Curent diferențial nominal (mA)'
        },
        description: 'RCD trebuie să declanșeze în maxim 300ms la curentul nominal',
        example: 'RCD 30mA: declanșează în <300ms la 30mA, <150ms la 60mA, <40ms la 150mA'
      },
      {
        name: 'Secțiune conductor (simplificat)',
        equation: 'S = I / J',
        variables: {
          'S': 'Secțiune conductor (mm²)',
          'I': 'Curent (A)',
          'J': 'Densitate curent (A/mm²) - 6 pentru cupru'
        },
        description: 'Secțiunea minimă în funcție de curent',
        example: 'Pentru I = 16A: S = 16 / 6 = 2.67mm² → alegem 2.5mm² sau 4mm²'
      }
    ],
    content: [
      {
        heading: 'Tipuri de Protecții',
        paragraphs: [
          'Instalațiile electrice moderne folosesc mai multe tipuri de protecții:',
          'Fiecare are rolul specific și timpul de răspuns propriu.'
        ],
        bulletPoints: [
          'MCB (Miniature Circuit Breaker) - Protecție la supracurent și scurtcircuit',
          'RCD/RCCB (Residual Current Device) - Protecție la curent de scurgere',
          'RCBO - Combinație MCB + RCD într-un singur dispozitiv',
          'MCCB (Molded Case Circuit Breaker) - Pentru curenți mari (>100A)',
          'Siguranțe fuzibile - Protecție prin topire'
        ]
      },
      {
        heading: 'Curbe de Declanșare MCB',
        paragraphs: [
          'Disjunctoarele au curbe caracteristice care definesc comportamentul la supracurent:',
          'Curba determină la ce multiplu al curentului nominal declanșează instantaneu.'
        ],
        bulletPoints: [
          'Curba B (3-5×In): Pentru circuite rezistive (iluminat, încălzire)',
          'Curba C (5-10×In): Pentru circuite cu motoare mici (uzual în locuințe)',
          'Curba D (10-20×In): Pentru motoare mari cu curent mare de pornire',
          'Curba K (8-12×In): Pentru transformatoare',
          'Curba Z (2-3×In): Pentru echipamente electronice sensibile'
        ],
        note: 'În România, pentru locuințe se folosesc preponderent curbele B și C conform I7-2011.'
      },
      {
        heading: 'Protecția Diferențială (RCD)',
        paragraphs: [
          'RCD detectează diferența dintre curentul pe fază și neutru.',
          'Dacă există o diferență, înseamnă că curentul "scapă" prin altă cale (posibil prin corpul unei persoane).',
          'RCD declanșează extrem de rapid pentru a preveni electrocutarea.'
        ],
        bulletPoints: [
          '30mA - Protecție persoane (obligatoriu în băi, bucătării, exterior)',
          '100mA - Protecție contra incendiilor',
          '300mA - Protecție echipamente',
          'Tip AC - Pentru curenți alternativi sinusoidali',
          'Tip A - Pentru curenți alternativi și pulsatorii (recomandat)'
        ],
        warning: 'RCD nu protejează la supracurent! Trebuie combinat cu MCB sau folosit RCBO.'
      },
      {
        heading: 'Selectivitatea Protecțiilor',
        paragraphs: [
          'Selectivitatea asigură că în caz de defect, declanșează doar protecția cea mai apropiată de defect.',
          'Astfel, restul instalației rămâne alimentată.'
        ],
        bulletPoints: [
          'Raport minim 1.6:1 între curenții nominali (ex: 25A upstream, 16A downstream)',
          'Curbe diferite (ex: C upstream, B downstream)',
          'RCD cu timp întârziat (tip S) upstream'
        ],
        note: 'Selectivitatea este cerută de normativ pentru tablourile principale.'
      }
    ],
    examples: [
      {
        title: 'Alegerea MCB pentru o priză',
        problem: 'Ce MCB alegem pentru un circuit de prize 2.5mm²?',
        solution: 'Conductor 2.5mm² suportă 25A (I7-2011).\nAlegem MCB 16A tip C (standard pentru prize).\nSelectivitate: MCB 16A < 25A capacitate conductor.',
        result: 'MCB 16A tip C este alegerea corectă.'
      },
      {
        title: 'Protecție pentru baie',
        problem: 'Ce protecție RCD este necesară pentru o priză în baie?',
        solution: 'Conform I7-2011 Art. 4.4.1:\n- Locuri umede necesită RCD ≤ 30mA\n- Tip recomandat: A (pentru aparate moderne)\n- Timp declanșare: <300ms',
        result: 'RCD 30mA Tip A sau RCBO 16A/30mA Tip A.'
      }
    ]
  },

  {
    id: 'wiring-calculations',
    title: 'Calculul Conductoarelor',
    category: 'wiring',
    formulas: [
      {
        name: 'Cădere de tensiune',
        equation: 'ΔU = (2 × L × I × cosφ) / (γ × S)',
        variables: {
          'ΔU': 'Cădere de tensiune (V)',
          'L': 'Lungime conductor (m)',
          'I': 'Curent (A)',
          'cosφ': 'Factor de putere',
          'γ': 'Conductivitate (57 pentru cupru)',
          'S': 'Secțiune (mm²)'
        },
        description: 'Calculează căderea de tensiune pe un conductor',
        example: 'Pentru L=20m, I=16A, S=2.5mm², cosφ=0.85: ΔU = (2×20×16×0.85)/(57×2.5) = 7.6V (3.3%)'
      },
      {
        name: 'Capacitate conductor (cupru, 30°C)',
        equation: 'I_max = f(S, instalare)',
        variables: {
          'I_max': 'Curent maxim admisibil (A)',
          'S': 'Secțiune (mm²)',
          'f': 'Factor de instalare'
        },
        description: 'Curentul maxim pe care îl poate suporta un conductor',
        example: '2.5mm² în perete: 25A; 2.5mm² în tub: 21A'
      },
      {
        name: 'Secțiune minimă (I7-2011)',
        equation: 'S_min = 1.5mm² (iluminat), 2.5mm² (prize)',
        variables: {
          'S_min': 'Secțiune minimă obligatorie'
        },
        description: 'Secțiuni minime impuse de normativ',
        example: 'Iluminat: minim 1.5mm²; Prize: minim 2.5mm²'
      }
    ],
    content: [
      {
        heading: 'Secțiuni Standard de Conductor',
        paragraphs: [
          'Conductoarele de cupru pentru instalații rezidențiale vin în secțiuni standardizate:',
          'Fiecare secțiune are o capacitate maximă de curent.'
        ],
        bulletPoints: [
          '1.5mm² → 16A (iluminat, MCB 10A)',
          '2.5mm² → 25A (prize, MCB 16A)',
          '4mm² → 32A (aparate mari, MCB 25A)',
          '6mm² → 40A (cuptoare, MCB 32A)',
          '10mm² → 55A (tablou principal, MCB 40-50A)',
          '16mm² → 70A (branșament, MCB 63A)'
        ],
        warning: 'Nu folosiți niciodată conductor cu secțiune mai mică decât minimul impus de normativ!'
      },
      {
        heading: 'Codul Culorilor (IEC 60446)',
        paragraphs: [
          'Conductoarele sunt colorate standard pentru identificare ușoară:',
          'Respectarea codului este obligatorie pentru siguranță.'
        ],
        bulletPoints: [
          'Maro/Negru/Gri → Faze (L1/L2/L3)',
          'Albastru → Neutru (N)',
          'Verde-Galben → Împământare (PE)',
          'Roșu → Fază DC+',
          'Negru → Fază DC-'
        ],
        note: 'În instalațiile vechi se pot întâlni alte culori. Verificați întotdeauna cu un multimetru!'
      },
      {
        heading: 'Metode de Instalare',
        paragraphs: [
          'Capacitatea conductorului depinde de modul de instalare:',
          'Un conductor în aer se răcește mai bine decât unul în perete.'
        ],
        bulletPoints: [
          'În perete (îngropat): Capacitate redusă (răcire mai proastă)',
          'În tub de protecție: Capacitate medie',
          'În aer liber: Capacitate maximă (răcire optimă)',
          'În pachet cu alți conductori: Se aplică factor de reducere'
        ]
      },
      {
        heading: 'Căderea de Tensiune',
        paragraphs: [
          'Pe orice conductor apare o cădere de tensiune datorită rezistenței.',
          'Normativul limitează căderea de tensiune la maxim 3-5%.'
        ],
        bulletPoints: [
          'Maxim 3% pentru iluminat',
          'Maxim 5% pentru alte circuite',
          'La 230V, 3% = 6.9V cădere maximă',
          'Căderea crește cu lungimea și curentul',
          'Căderea scade cu secțiunea'
        ],
        warning: 'Căderea excesivă de tensiune poate duce la funcționare defectuoasă a echipamentelor!'
      }
    ],
    examples: [
      {
        title: 'Calcul conductor pentru 50m',
        problem: 'Avem un circuit de 50m lungime cu sarcină de 3kW la 230V. Ce secțiune folosim?',
        solution: 'I = P/U = 3000/230 = 13A\nPentru 50m, verificăm căderea:\n2.5mm²: ΔU = (2×50×13)/(57×2.5) = 9.1V (4%) - Acceptabil\n4mm²: ΔU = (2×50×13)/(57×4) = 5.7V (2.5%) - Mai bine',
        result: 'Recomandat 4mm² pentru cădere mai mică de tensiune.'
      },
      {
        title: 'Număr de prize pe circuit',
        problem: 'Câte prize pot fi pe un circuit cu MCB 16A?',
        solution: 'Conform I7-2011:\n- Nu există o limită fixă de prize\n- Limita este puterea totală: P = 230V × 16A = 3680W\n- Se recomandă maxim 8-10 prize pe circuit',
        result: 'Maxim 10 prize pe circuit 16A, dar puterea totală conectată nu trebuie să depășească 3680W.'
      }
    ]
  },

  {
    id: 'motor-theory',
    title: 'Motoare Electrice',
    category: 'motors',
    formulas: [
      {
        name: 'Putere Motor Trifazat',
        equation: 'P = √3 × U × I × cosφ × η',
        variables: {
          'P': 'Putere mecanică la arbore (W)',
          'U': 'Tensiune între faze (V)',
          'I': 'Curent pe fază (A)',
          'cosφ': 'Factor de putere',
          'η': 'Randament motor (0.75-0.95)'
        },
        description: 'Puterea mecanică utilă la arborele motorului',
        example: 'Motor 3kW, 400V, cosφ=0.85, η=0.9: I = 3000/(1.732×400×0.85×0.9) = 6A'
      },
      {
        name: 'Curent de Pornire',
        equation: 'I_start = k × I_n',
        variables: {
          'I_start': 'Curent de pornire (A)',
          'k': 'Factor (5-8 pentru DOL)',
          'I_n': 'Curent nominal (A)'
        },
        description: 'La pornire, motorul consumă de 5-8 ori curentul nominal',
        example: 'Motor 7A nominal: I_start = 7 × 7 = 49A la pornire directă'
      },
      {
        name: 'Turație Motor',
        equation: 'n = (60 × f) / p',
        variables: {
          'n': 'Turație sincronă (RPM)',
          'f': 'Frecvență (Hz)',
          'p': 'Număr perechi de poli'
        },
        description: 'Turația de sincronism a motorului',
        example: 'Motor 2 poli (p=1), 50Hz: n = (60×50)/1 = 3000 RPM (sincron)'
      }
    ],
    content: [
      {
        heading: 'Tipuri de Motoare',
        paragraphs: [
          'În instalațiile rezidențiale și comerciale se folosesc:',
        ],
        bulletPoints: [
          'Motor Asincron Trifazat - Cel mai comun (pompe, ventilatoare, compresoare)',
          'Motor Monofazat - Pentru puteri mici (<1kW)',
          'Motor cu Condensator - Pentru pornire la monofazat',
          'Servomotor - Pentru control precis de poziție',
          'Motor Step-by-Step - Pentru automatizări'
        ]
      },
      {
        heading: 'Conexiuni Stea-Triunghi',
        paragraphs: [
          'Motoarele trifazate pot fi conectate în stea (Y) sau triunghi (Δ):',
          'Conexiunea afectează tensiunea și curentul.'
        ],
        bulletPoints: [
          'Stea (Y): Tensiune pe fază = U_linie / √3, Curent mai mic',
          'Triunghi (Δ): Tensiune pe fază = U_linie, Curent mai mare',
          'Pornire Stea-Triunghi: Reduce curentul de pornire',
          'Plăcuța motorului indică: 230/400V sau 400/690V'
        ],
        note: 'Un motor 230/400V se conectează în triunghi la 230V și în stea la 400V.'
      },
      {
        heading: 'Protecția Motoarelor',
        paragraphs: [
          'Motoarele necesită protecții speciale din cauza curentului mare de pornire:',
        ],
        bulletPoints: [
          'MCB tip D sau K - Pentru curent de pornire mare',
          'Releu Termic - Protecție la suprasarcină',
          'RCD tip A sau B - Pentru motoare cu VFD',
          'Siguranțe aM - Pentru protecție la scurtcircuit',
          'Contactor - Pentru comandă și protecție la lipsă fază'
        ],
        warning: 'Un motor fără protecție la lipsă fază se poate arde în 2-3 minute!'
      },
      {
        heading: 'Viteza Motoarelor',
        paragraphs: [
          'Turația motorului asincron depinde de frecvență și numărul de poli:',
        ],
        bulletPoints: [
          '2 poli: 3000 RPM (sincron), ~2850 RPM (real)',
          '4 poli: 1500 RPM (sincron), ~1450 RPM (real)',
          '6 poli: 1000 RPM (sincron), ~950 RPM (real)',
          'VFD (Variator): Permite controlul turației prin frecvență'
        ]
      }
    ],
    examples: [
      {
        title: 'Alegerea MCB pentru motor',
        problem: 'Ce MCB alegem pentru un motor de 2.2kW, 400V, cu I_n = 5A?',
        solution: 'I_start = 5A × 7 = 35A (pornire directă)\nMCB tip D: I_trip = 10-20 × I_n\nPentru I_n = 10A: I_trip = 100-200A > 35A ✓\nMCB tip C: I_trip = 50-100A - risc de declanșare',
        result: 'MCB 10A tip D sau 13A tip D pentru motor.'
      },
      {
        title: 'Calcul putere motor din curent',
        problem: 'Un motor trifazat consumă 10A la 400V, cosφ=0.85, η=0.88. Ce putere are?',
        solution: 'P = √3 × U × I × cosφ × η\nP = 1.732 × 400 × 10 × 0.85 × 0.88\nP = 5196W ≈ 5.2kW',
        result: 'Motorul are aproximativ 5.2kW (7 CP).'
      }
    ]
  },

  {
    id: 'safety-regulations',
    title: 'Siguranță și Normative',
    category: 'safety',
    formulas: [
      {
        name: 'Rezistență Împământare',
        equation: 'R_E ≤ 10Ω (locuințe), ≤ 4Ω (industriel)',
        variables: {
          'R_E': 'Rezistența prizei de împământare (Ω)'
        },
        description: 'Rezistența maximă admisă pentru împământare',
        example: 'O priză de împământare bună are <10Ω, ideal <4Ω'
      },
      {
        name: 'Tensiune de Atingere',
        equation: 'U_touch = I_fault × R_E',
        variables: {
          'U_touch': 'Tensiune de atingere (V)',
          'I_fault': 'Curent de defect (A)',
          'R_E': 'Rezistență împământare (Ω)'
        },
        description: 'Tensiunea periculoasă care poate apărea pe carcase',
        example: 'I_fault=10A, R_E=10Ω: U_touch = 100V (periculos!)'
      }
    ],
    content: [
      {
        heading: 'Normative Românești',
        paragraphs: [
          'Instalațiile electrice în România sunt reglementate de:',
        ],
        bulletPoints: [
          'I7-2011 - Normativ pentru proiectarea instalațiilor electrice',
          'PE 116-94 - Normativ pentru prize și împământare',
          'NP 061-2002 - Normativ pentru iluminat',
          'IEC 60364 - Standard european armonizat'
        ],
        warning: 'Orice instalație electrică trebuie proiectată și executată de personal autorizat ANRE!'
      },
      {
        heading: 'Zone de Siguranță în Baie',
        paragraphs: [
          'Băile sunt împărțite în zone cu cerințe specifice:',
        ],
        bulletPoints: [
          'Zona 0 (în cadă/duș): IP67, max 12V SELV',
          'Zona 1 (lângă cadă): IP65, RCD 30mA obligatoriu',
          'Zona 2 (60cm de la cadă): IP44, RCD 30mA obligatoriu',
          'Zona 3 (restul băii): Prize cu RCD 30mA',
          'Interzis: Întrerupătoare în zonele 0-1'
        ],
        note: 'RCD de 30mA este OBLIGATORIU pentru toate circuitele din baie conform I7-2011 Art. 4.4.'
      },
      {
        heading: 'Înălțimi de Montaj',
        paragraphs: [
          'Normativele recomandă înălțimi standard:',
        ],
        bulletPoints: [
          'Întrerupătoare: 90cm de la podea',
          'Prize: 30cm de la podea (general), 110cm (bucătărie)',
          'Tablou electric: 180-200cm (înălțimea dispozitivelor)',
          'Prize bucătărie: Deasupra blatului (110cm)'
        ]
      },
      {
        heading: 'Distanțe de Siguranță',
        paragraphs: [
          'Distanțe minime față de alte instalații:',
        ],
        bulletPoints: [
          'Față de țevi de gaz: minim 10cm',
          'Față de țevi de apă: minim 5cm',
          'Față de colțuri: minim 20cm',
          'Între prize: minim 50cm (recomandat)'
        ]
      },
      {
        heading: 'Verificări Periodice',
        paragraphs: [
          'Instalațiile electrice trebuie verificate periodic:',
        ],
        bulletPoints: [
          'Verificare vizuală: Anual (de către utilizator)',
          'Verificare tehnică: La 3 ani (de către electrician)',
          'Măsurare împământare: La 3 ani',
          'Testare RCD: Lunar (butonul TEST)',
          'Buletin de verificare: Obligatoriu la vânzare/cumpărare'
        ],
        warning: 'RCD-ul trebuie testat lunar apăsând butonul TEST! Dacă nu declanșează, înlocuiți-l imediat.'
      }
    ],
    examples: [
      {
        title: 'Testarea RCD',
        problem: 'Cum testăm corect un RCD?',
        solution: '1. Asigurați-vă că circuitul este sub tensiune\n2. Apăsați butonul TEST de pe RCD\n3. RCD trebuie să declanșeze instantaneu\n4. Rearmați RCD (poziția I)\n5. Notați data testării',
        result: 'Dacă RCD nu declanșează, este defect și trebuie înlocuit URGENT!'
      },
      {
        title: 'Verificarea împământării',
        problem: 'Cum știm dacă împământarea este corectă?',
        solution: '1. Se măsoară cu ohmetrul între PE și N\n2. Rezistența trebuie să fie <10Ω\n3. Se măsoară tensiunea între L-PE (trebuie să fie ~230V)\n4. Se verifică continuitatea PE la toate prizele',
        result: 'Dacă împământarea nu este bună, NU folosiți aparatele până nu se remediază!'
      }
    ]
  }
];

export const getTheoryTopics = (category?: string): TheoryTopic[] => {
  if (!category) return electricalTheory;
  return electricalTheory.filter(topic => topic.category === category);
};

export const getTheoryTopicById = (id: string): TheoryTopic | undefined => {
  return electricalTheory.find(topic => topic.id === id);
};

export const getTheoryCategories = (): string[] => {
  return Array.from(new Set(electricalTheory.map(t => t.category)));
};
