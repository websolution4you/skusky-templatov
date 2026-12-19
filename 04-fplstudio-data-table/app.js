/* ==========================================================================
   FPL STUDIO (fplstudio.com) — Analytics, Advisor, Dynamic FDR & Odds Engine
   ========================================================================== */

(function () {
  'use strict';

  let currentLang = 'sk';
  let currentPos = 'ALL';
  let currentFdrMode = 'overall';
  let selectedPlayerId = 1;

  /* ------------------------------------------------------------------------
     Bilingual UI Dictionary (SK / EN)
     ------------------------------------------------------------------------ */
  const I18N = {
    sk: {
      navAll: 'Všetky sekcie',
      navAdvisor: 'Poradca hráčov',
      navFdr: 'Fixtures & FDR',
      navOdds: 'Kurzy & Top 100',
      heroTitle: 'AI Poradca zostavy & Dátové projekcie',
      heroSub: 'Očakávané body (xPts), dynamická náročnosť žrebu (FDR), stávkové pravdepodobnosti a ťahy Top 100 manažérov pre GW18 – GW22.',
      kpi1: 'Projekcia Top 100 (xPts)',
      kpi2: 'Zisk optimálneho prestupu',
      kpi3: 'Presnosť AI modelu minút',
      kpi4: 'Horizont žrebu (GW18–22)',
      weightsTitle: 'Váhy AI modelu poradcu',
      w1: 'xGI, strely v šestnástke & forma',
      w2: 'Bookmaker kurzy (Gól & Čisté konto)',
      w3: 'Dynamický FDR (forma súpera doma/vonku)',
      capKicker: 'GW18 AI Kapitán #1',
      capDesc: 'LEI (D) • 64 % šanca na gól podľa kurzov • 186 % efektívne vlastníctvo (EO) v Top 100.',
      playerTableTitle: 'Poradca výberu hráčov • Projekcie xPts',
      playerTableSub: 'Zvýraznené riadky označujú TOP odporúčania AI modelu. Kliknutím na hráča otvoríš 5-kolový rozpis.',
      thPlayer: 'Hráč / Klub',
      thPrice: 'Cena',
      thNext: 'Najbližší zápas',
      thVerdict: 'AI Verdikt',
      formStripsTitle: 'Odporúčané prestupy • Séria bodovania (5 kôl)',
      formStripsSub: 'Prehľad posledných 5 kôl (✓ bodový zisk 5+ bodov / ✗ blank) a očakávaný prínos prestupu',
      donutsTitle: 'Zhoda s elitou & Diferenciály',
      donutsSub: 'Kľúčové ukazovatele štruktúry kádra pred uzávierkou GW18',
      d1Title: 'Zhoda s Top 100 Template',
      d1Desc: 'Jadro Salah + Palmer + Saka + Isak tvorí základ 84 % najlepších manažérov sveta.',
      d2Title: 'Rotácia brankárov & obrany (CS%)',
      d2Desc: 'Kombinácia Arsenal + Bournemouth obrany garantuje 64 % priemernú šancu na čisté konto.',
      fdrTitle: 'Dynamický FDR kalendár zápasov (GW18 – GW22)',
      fdrSub: 'Zoradené od najľahšieho žrebu podľa reálnej sily útoku a obrany súperov (svetlá mäta = najľahší žreb, tmavá modrá = najťažší).',
      thClub: 'Klub Premier League',
      oddsTitle: 'Bookmaker kurzy • GW18 Pravdepodobnosti',
      oddsSub: 'Prepočítané implikované šance na gól, asistenciu a čisté konto tímu',
      top100Title: 'Top 100 Manažéri vs. Celkové vlastníctvo',
      top100Sub: 'Koho kupuje a kapitánuje svetová elita oproti bežnému priemeru hry',
      thPlayerShort: 'Hráč / Tím',
      mobAdvisor: 'Poradca',
      mobFdr: 'Fixtures FDR',
      mobOdds: 'Kurzy & Top 100'
    },
    en: {
      navAll: 'All Analytics',
      navAdvisor: 'Player Advisor',
      navFdr: 'Dynamic FDR',
      navOdds: 'Odds & Top 100',
      heroTitle: 'AI Squad Advisor & xPts Projections',
      heroSub: 'Expected points (xPts), Dynamic Fixture Difficulty (FDR), implied bookmaker odds, and Top 100 manager tracking for GW18 – GW22.',
      kpi1: 'Top 100 Avg Proj (xPts)',
      kpi2: 'Optimal Transfer Gain',
      kpi3: 'AI xMins Model Accuracy',
      kpi4: 'Fixture Horizon (GW18–22)',
      weightsTitle: 'AI Advisor Model Weights',
      w1: 'xGI, Box Touches & Rolling Form',
      w2: 'Bookmaker Implied Goal & CS Odds',
      w3: 'Dynamic Home/Away Opponent FDR',
      capKicker: 'GW18 AI #1 Captain',
      capDesc: 'LEI (H) • 64% anytime goalscorer probability • 186% Effective Ownership in Top 100.',
      playerTableTitle: 'Player Selection Advisor • xPts Data Table',
      playerTableSub: 'Highlighted rows spotlight Top AI Picks. Click any player row for their 5-GW fixture breakdown.',
      thPlayer: 'Player / Club',
      thPrice: 'Price',
      thNext: 'Next Fixture',
      thVerdict: 'AI Verdict',
      formStripsTitle: 'Top Transfer Targets • 5-GW Return Streak',
      formStripsSub: 'Last 5 Gameweeks return tracker (✓ 5+ pts return / ✗ blank) and projected 5-GW gain',
      donutsTitle: 'Elite Template & Differential Health',
      donutsSub: 'Key squad structure benchmarks ahead of the GW18 deadline',
      d1Title: 'Top 100 Template Alignment',
      d1Desc: 'Core of Salah + Palmer + Saka + Isak anchors 84% of the world’s top-ranked squads.',
      d2Title: 'Goalkeeper & Defense Rotation (CS%)',
      d2Desc: 'Pairing Arsenal + Bournemouth defenders yields a 64% combined weekly clean sheet probability.',
      fdrTitle: 'Dynamic FDR Fixture Matrix (GW18 – GW22)',
      fdrSub: 'Sorted from easiest fixture swing using live opponent xG & xGA ratings (light mint = easiest, deep cobalt = hardest).',
      thClub: 'Premier League Club',
      oddsTitle: 'Bookmaker Implied Odds • GW18',
      oddsSub: 'Normalized probabilities for anytime goal, assist, and team clean sheet',
      top100Title: 'Top 100 Managers vs. Overall Ownership',
      top100Sub: 'Where elite managers hold massive Effective Ownership (EO) leverage',
      thPlayerShort: 'Player / Club',
      mobAdvisor: 'Advisor',
      mobFdr: 'Fixtures FDR',
      mobOdds: 'Odds & Top 100'
    }
  };

  /* ------------------------------------------------------------------------
     14 Premier League Players Dataset
     ------------------------------------------------------------------------ */
  const PLAYERS = [
    {
      id: 1,
      name: 'Mohamed Salah',
      club: 'LIV',
      pos: 'MID',
      price: 13.4,
      xgi90: 1.14,
      xpts1: 8.6,
      xpts5: 38.4,
      eo100: 186,
      overallOwn: 64.2,
      next: 'LEI (H)',
      verdictSk: 'Kapitán #1',
      verdictEn: 'Captain #1',
      spotlight: 'cyan',
      rationaleSk: 'Najvyššie xGI v lige (1.14/90), exekútor penált a domáci zápas proti obrane Leicesteru s najvyšším xGA vonku.',
      rationaleEn: 'League-leading 1.14 xGI/90, penalty taker, facing a Leicester defense conceding the highest away xGA in the league.',
      gw5: [
        { opp: 'LEI (H)', fdr: 1, xp: 8.6 },
        { opp: 'WHU (A)', fdr: 2, xp: 7.4 },
        { opp: 'MUN (H)', fdr: 3, xp: 7.8 },
        { opp: 'NFO (A)', fdr: 3, xp: 6.9 },
        { opp: 'BRE (A)', fdr: 2, xp: 7.7 }
      ]
    },
    {
      id: 2,
      name: 'Cole Palmer',
      club: 'CHE',
      pos: 'MID',
      price: 11.2,
      xgi90: 0.98,
      xpts1: 7.8,
      xpts5: 35.2,
      eo100: 142,
      overallOwn: 61.8,
      next: 'FUL (H)',
      verdictSk: 'Must-Have',
      verdictEn: 'Must-Have',
      spotlight: 'cobalt',
      rationaleSk: ' 4 zelené zápasy v rade (FUL, IPS, CRY, BOU) a centrálny tvorca všetkých šancí aj štandardiek Chelsea.',
      rationaleEn: 'Four consecutive green fixtures (FUL, IPS, CRY, BOU) with penalty duties and elite central creation.',
      gw5: [
        { opp: 'FUL (H)', fdr: 2, xp: 7.8 },
        { opp: 'IPS (A)', fdr: 1, xp: 8.1 },
        { opp: 'CRY (A)', fdr: 2, xp: 6.8 },
        { opp: 'BOU (H)', fdr: 2, xp: 6.9 },
        { opp: 'WOL (H)', fdr: 1, xp: 5.6 }
      ]
    },
    {
      id: 3,
      name: 'Bukayo Saka',
      club: 'ARS',
      pos: 'MID',
      price: 10.6,
      xgi90: 0.89,
      xpts1: 7.4,
      xpts5: 33.8,
      eo100: 96,
      overallOwn: 42.5,
      next: 'IPS (H)',
      verdictSk: 'Silný nákup',
      verdictEn: 'Strong Buy',
      spotlight: '',
      rationaleSk: 'Domáci duel s Ipswichom (FDR 1), rohy + penalty a 52 % šanca Arsenalu na čisté konto (+1 bod pre záložníka).',
      rationaleEn: 'Home fixture vs Ipswich (FDR 1), corners + penalties, backed by Arsenal’s 52% clean sheet probability.',
      gw5: [
        { opp: 'IPS (H)', fdr: 1, xp: 7.4 },
        { opp: 'BRE (A)', fdr: 2, xp: 6.6 },
        { opp: 'BHA (A)', fdr: 3, xp: 6.4 },
        { opp: 'TOT (H)', fdr: 3, xp: 6.9 },
        { opp: 'AVL (H)', fdr: 2, xp: 6.5 }
      ]
    },
    {
      id: 4,
      name: 'Alexander Isak',
      club: 'NEW',
      pos: 'FWD',
      price: 9.1,
      xgi90: 0.91,
      xpts1: 6.9,
      xpts5: 31.5,
      eo100: 88,
      overallOwn: 36.4,
      next: 'AVL (H)',
      verdictSk: 'Top Útočník',
      verdictEn: 'Top Forward',
      spotlight: '',
      rationaleSk: 'Najlepšia forma medzi útočníkmi za posledné 4 kolá, vysoký objem veľkých šancí a výborný januárový žreb.',
      rationaleEn: 'Hottest forward in the league over the last 4 GWs with elite big-chance volume and strong January fixtures.',
      gw5: [
        { opp: 'AVL (H)', fdr: 3, xp: 6.9 },
        { opp: 'MUN (A)', fdr: 3, xp: 5.9 },
        { opp: 'TOT (A)', fdr: 3, xp: 6.1 },
        { opp: 'WOL (H)', fdr: 1, xp: 6.6 },
        { opp: 'BOU (H)', fdr: 2, xp: 6.0 }
      ]
    },
    {
      id: 5,
      name: 'Erling Haaland',
      club: 'MCI',
      pos: 'FWD',
      price: 14.8,
      xgi90: 0.94,
      xpts1: 6.7,
      xpts5: 31.0,
      eo100: 24,
      overallOwn: 39.1,
      next: 'EVE (H)',
      verdictSk: 'Diferenciál',
      verdictEn: 'Differential',
      spotlight: '',
      rationaleSk: 'V Top 100 kleslo jeho vlastníctvo len na 24 %, no proti Evertonu a Leicesteru má stále vysoký strop.',
      rationaleEn: 'Dropped to just 24% EO in the Top 100, making him an explosive luxury differential for EVE (H) and LEI (A).',
      gw5: [
        { opp: 'EVE (H)', fdr: 2, xp: 6.7 },
        { opp: 'LEI (A)', fdr: 1, xp: 7.1 },
        { opp: 'WHU (H)', fdr: 2, xp: 6.6 },
        { opp: 'BRE (A)', fdr: 3, xp: 5.2 },
        { opp: 'IPS (A)', fdr: 1, xp: 5.4 }
      ]
    },
    {
      id: 6,
      name: 'Trent Alexander-Arnold',
      club: 'LIV',
      pos: 'DEF',
      price: 7.2,
      xgi90: 0.44,
      xpts1: 6.3,
      xpts5: 28.6,
      eo100: 64,
      overallOwn: 27.9,
      next: 'LEI (H)',
      verdictSk: 'Prémiový DEF',
      verdictEn: 'Premium DEF',
      spotlight: '',
      rationaleSk: '54 % šanca na čisté konto doma s Leicesterom kombinovaná s najvyšším xA spomedzi všetkých obrancov.',
      rationaleEn: '54% clean sheet odds vs Leicester paired with the highest expected assists (xA) among all defenders.',
      gw5: [
        { opp: 'LEI (H)', fdr: 1, xp: 6.3 },
        { opp: 'WHU (A)', fdr: 2, xp: 5.6 },
        { opp: 'MUN (H)', fdr: 3, xp: 5.7 },
        { opp: 'NFO (A)', fdr: 3, xp: 5.2 },
        { opp: 'BRE (A)', fdr: 2, xp: 5.8 }
      ]
    },
    {
      id: 7,
      name: 'Gabriel Magalhães',
      club: 'ARS',
      pos: 'DEF',
      price: 6.3,
      xgi90: 0.24,
      xpts1: 6.1,
      xpts5: 27.9,
      eo100: 79,
      overallOwn: 29.8,
      next: 'IPS (H)',
      verdictSk: 'Istota obrany',
      verdictEn: 'Core DEF',
      spotlight: '',
      rationaleSk: 'Dominantná hrozba zo štandardných situácií Arsenalu a najnižšie xGA súpera v lige.',
      rationaleEn: 'Dominant aerial threat on Arsenal corner routines backed by the league’s #1 defense for xGA.',
      gw5: [
        { opp: 'IPS (H)', fdr: 1, xp: 6.1 },
        { opp: 'BRE (A)', fdr: 2, xp: 5.5 },
        { opp: 'BHA (A)', fdr: 3, xp: 5.2 },
        { opp: 'TOT (H)', fdr: 3, xp: 5.4 },
        { opp: 'AVL (H)', fdr: 2, xp: 5.7 }
      ]
    },
    {
      id: 8,
      name: 'Bryan Mbeumo',
      club: 'BRE',
      pos: 'MID',
      price: 7.8,
      xgi90: 0.68,
      xpts1: 5.9,
      xpts5: 27.2,
      eo100: 51,
      overallOwn: 31.0,
      next: 'BHA (A)',
      verdictSk: 'Podržať',
      verdictEn: 'Solid Hold',
      spotlight: '',
      rationaleSk: '90-minútový hráč s penaltami a rýchlymi protiútokmi proti otvorenej obrane Brightonu.',
      rationaleEn: '90-minute talisman on penalties thriving on transitions against Brighton’s high defensive line.',
      gw5: [
        { opp: 'BHA (A)', fdr: 3, xp: 5.9 },
        { opp: 'ARS (H)', fdr: 4, xp: 4.6 },
        { opp: 'SOU (A)', fdr: 1, xp: 6.4 },
        { opp: 'MCI (H)', fdr: 4, xp: 4.9 },
        { opp: 'LIV (H)', fdr: 5, xp: 5.4 }
      ]
    },
    {
      id: 9,
      name: 'Antoine Semenyo',
      club: 'BOU',
      pos: 'MID',
      price: 5.7,
      xgi90: 0.61,
      xpts1: 5.7,
      xpts5: 26.8,
      eo100: 43,
      overallOwn: 13.4,
      next: 'CRY (H)',
      verdictSk: 'Budget Tip #1',
      verdictEn: 'Top Budget',
      spotlight: '',
      rationaleSk: 'Najlepší pomer cena/výkon v hre (£5.7m) — vedie Bournemouth v počte striel v pokutovom území.',
      rationaleEn: 'Best pound-for-pound enabler at £5.7m, ranking top-3 among all midfielders for shots inside the box.',
      gw5: [
        { opp: 'CRY (H)', fdr: 2, xp: 5.7 },
        { opp: 'FUL (A)', fdr: 3, xp: 5.2 },
        { opp: 'EVE (H)', fdr: 2, xp: 5.8 },
        { opp: 'CHE (A)', fdr: 4, xp: 4.8 },
        { opp: 'NEW (A)', fdr: 4, xp: 5.3 }
      ]
    },
    {
      id: 10,
      name: 'João Pedro',
      club: 'BHA',
      pos: 'FWD',
      price: 5.8,
      xgi90: 0.66,
      xpts1: 5.5,
      xpts5: 25.4,
      eo100: 58,
      overallOwn: 21.6,
      next: 'BRE (H)',
      verdictSk: 'Lacný FWD',
      verdictEn: 'Value FWD',
      spotlight: '',
      rationaleSk: 'Umožňuje financovať trojicu Salah + Palmer + Saka pri zachovaní penaltového potenciálu.',
      rationaleEn: 'Unlocks the triple-premium midfield structure while offering penalty duties against Brentford at home.',
      gw5: [
        { opp: 'BRE (H)', fdr: 2, xp: 5.5 },
        { opp: 'AVL (A)', fdr: 3, xp: 4.9 },
        { opp: 'ARS (H)', fdr: 4, xp: 4.5 },
        { opp: 'IPS (A)', fdr: 1, xp: 5.6 },
        { opp: 'MUN (A)', fdr: 3, xp: 4.9 }
      ]
    },
    {
      id: 11,
      name: 'Chris Wood',
      club: 'NFO',
      pos: 'FWD',
      price: 6.6,
      xgi90: 0.64,
      xpts1: 5.4,
      xpts5: 24.9,
      eo100: 31,
      overallOwn: 24.2,
      next: 'TOT (H)',
      verdictSk: 'Proti TOT',
      verdictEn: 'Target TOT',
      spotlight: '',
      rationaleSk: 'Tottenham má oslabenú stopérsku dvojicu — Wood dominuje vo vzduchu aj na bonusových bodoch (BPS).',
      rationaleEn: 'Facing a depleted Spurs backline where Wood’s clinical finishing and bonus-point magnet profile shine.',
      gw5: [
        { opp: 'TOT (H)', fdr: 2, xp: 5.4 },
        { opp: 'EVE (A)', fdr: 3, xp: 4.6 },
        { opp: 'WOL (A)', fdr: 2, xp: 5.3 },
        { opp: 'LIV (H)', fdr: 5, xp: 4.1 },
        { opp: 'SOU (H)', fdr: 1, xp: 5.5 }
      ]
    },
    {
      id: 12,
      name: 'David Raya',
      club: 'ARS',
      pos: 'GKP',
      price: 5.6,
      xgi90: 0.02,
      xpts1: 5.2,
      xpts5: 24.6,
      eo100: 54,
      overallOwn: 28.4,
      next: 'IPS (H)',
      verdictSk: 'GKP #1',
      verdictEn: 'GKP #1',
      spotlight: '',
      rationaleSk: 'Najvyššia pravdepodobnosť čistého konta v GW18 (52 %) s dlhodobo pevnou defenzívou.',
      rationaleEn: 'Highest clean sheet probability of GW18 (52%) behind the stingiest defense in the Premier League.',
      gw5: [
        { opp: 'IPS (H)', fdr: 1, xp: 5.2 },
        { opp: 'BRE (A)', fdr: 2, xp: 4.8 },
        { opp: 'BHA (A)', fdr: 3, xp: 4.7 },
        { opp: 'TOT (H)', fdr: 3, xp: 4.9 },
        { opp: 'AVL (H)', fdr: 2, xp: 5.0 }
      ]
    },
    {
      id: 13,
      name: 'Milos Kerkez',
      club: 'BOU',
      pos: 'DEF',
      price: 4.8,
      xgi90: 0.27,
      xpts1: 4.9,
      xpts5: 23.5,
      eo100: 37,
      overallOwn: 11.2,
      next: 'CRY (H)',
      verdictSk: 'Budget DEF',
      verdictEn: 'Budget DEF',
      spotlight: '',
      rationaleSk: 'Ofenzívny ľavý obranca do £5.0m s výbornými nábehmi do šestnástky a priaznivým domácim zápasom.',
      rationaleEn: 'Attacking sub-£5.0m fullback overlapping high up the pitch with strong clean sheet equity vs Palace.',
      gw5: [
        { opp: 'CRY (H)', fdr: 2, xp: 4.9 },
        { opp: 'FUL (A)', fdr: 3, xp: 4.4 },
        { opp: 'EVE (H)', fdr: 2, xp: 5.0 },
        { opp: 'CHE (A)', fdr: 4, xp: 4.3 },
        { opp: 'NEW (A)', fdr: 4, xp: 4.9 }
      ]
    },
    {
      id: 14,
      name: 'Jordan Pickford',
      club: 'EVE',
      pos: 'GKP',
      price: 4.9,
      xgi90: 0.01,
      xpts1: 4.4,
      xpts5: 21.8,
      eo100: 19,
      overallOwn: 14.8,
      next: 'MCI (A)',
      verdictSk: 'Zákroky + BPS',
      verdictEn: 'Save Points',
      spotlight: '',
      rationaleSk: 'Vysoký potenciál bodov za zákroky vonku na Etihad a silná séria domácich zápasov od GW19.',
      rationaleEn: 'High save-point ceiling away at Man City followed by strong clean sheet fixtures starting GW19.',
      gw5: [
        { opp: 'MCI (A)', fdr: 4, xp: 4.4 },
        { opp: 'NFO (H)', fdr: 2, xp: 4.6 },
        { opp: 'BOU (A)', fdr: 3, xp: 4.2 },
        { opp: 'AVL (H)', fdr: 3, xp: 4.3 },
        { opp: 'TOT (H)', fdr: 3, xp: 4.3 }
      ]
    }
  ];

  /* Slide 9 Form & Transfer Checkmark Strips */
  const TRANSFER_STRIPS = [
    { name: 'Cole Palmer (CHE)', noteSk: '4 top zápasy v rade (FUL, IPS, CRY, BOU)', noteEn: '4 green fixtures in a row (FUL, IPS, CRY, BOU)', gain: '+8,4 xPts', checks: [1, 1, 1, 0, 1], highlight: true },
    { name: 'Alexander Isak (NEW)', noteSk: 'Najvyššia konverzia veľkých šancí (FWD)', noteEn: 'Top forward big-chance conversion streak', gain: '+6,9 xPts', checks: [0, 1, 1, 1, 1], highlight: false },
    { name: 'Antoine Semenyo (BOU)', noteSk: 'Ideálny 5. záložník (£5.7m) • 18 striel', noteEn: 'Best £5.7m enabler • 18 shots in box', gain: '+5,7 xPts', checks: [1, 0, 1, 1, 1], highlight: true },
    { name: 'Gabriel Magalhães (ARS)', noteSk: '52 % šanca na čisté konto vs IPS (D)', noteEn: '52% clean sheet probability vs IPS (H)', gain: '+6,1 xPts', checks: [1, 1, 0, 1, 1], highlight: false },
    { name: 'Chris Wood (NFO)', noteSk: 'Proti oslabenej obrane Tottenhamu', noteEn: 'Targeting depleted Spurs center-backs', gain: '+5,4 xPts', checks: [1, 0, 0, 1, 1], highlight: false }
  ];

  /* Slide 15 Dynamic FDR Matrix (GW18 - GW22) */
  const FDR_TEAMS = [
    {
      club: 'Chelsea',
      fixtures: ['FUL (H)', 'IPS (A)', 'CRY (A)', 'BOU (H)', 'WOL (H)'],
      overall: [2, 1, 2, 2, 1],
      attack: [2, 1, 2, 2, 1],
      defense: [2, 1, 2, 3, 1]
    },
    {
      club: 'Arsenal',
      fixtures: ['IPS (H)', 'BRE (A)', 'BHA (A)', 'TOT (H)', 'AVL (H)'],
      overall: [1, 2, 3, 3, 2],
      attack: [1, 2, 2, 2, 2],
      defense: [1, 3, 3, 3, 2]
    },
    {
      club: 'Liverpool',
      fixtures: ['LEI (H)', 'WHU (A)', 'MUN (H)', 'NFO (A)', 'BRE (A)'],
      overall: [1, 2, 3, 3, 2],
      attack: [1, 1, 2, 3, 2],
      defense: [1, 2, 3, 3, 3]
    },
    {
      club: 'Man City',
      fixtures: ['EVE (H)', 'LEI (A)', 'WHU (H)', 'BRE (A)', 'IPS (A)'],
      overall: [2, 1, 2, 3, 1],
      attack: [3, 1, 2, 2, 1],
      defense: [2, 1, 2, 3, 1]
    },
    {
      club: 'Bournemouth',
      fixtures: ['CRY (H)', 'FUL (A)', 'EVE (H)', 'CHE (A)', 'NEW (A)'],
      overall: [2, 3, 2, 4, 4],
      attack: [2, 3, 2, 3, 4],
      defense: [2, 3, 1, 4, 4]
    },
    {
      club: 'Newcastle',
      fixtures: ['AVL (H)', 'MUN (A)', 'TOT (A)', 'WOL (H)', 'BOU (H)'],
      overall: [3, 3, 3, 1, 2],
      attack: [2, 2, 2, 1, 2],
      defense: [3, 3, 4, 2, 3]
    },
    {
      club: 'Brighton',
      fixtures: ['BRE (H)', 'AVL (A)', 'ARS (H)', 'IPS (A)', 'MUN (A)'],
      overall: [2, 3, 4, 1, 3],
      attack: [2, 3, 4, 1, 2],
      defense: [3, 3, 4, 2, 3]
    },
    {
      club: 'Nott\'m Forest',
      fixtures: ['TOT (H)', 'EVE (A)', 'WOL (A)', 'LIV (H)', 'SOU (H)'],
      overall: [2, 3, 2, 5, 1],
      attack: [2, 3, 1, 5, 1],
      defense: [3, 2, 2, 5, 1]
    },
    {
      club: 'Brentford',
      fixtures: ['BHA (A)', 'ARS (H)', 'SOU (A)', 'MCI (H)', 'LIV (H)'],
      overall: [3, 4, 1, 4, 5],
      attack: [2, 4, 1, 3, 4],
      defense: [3, 5, 2, 4, 5]
    }
  ];

  /* Slide 5 Dual Tables: Bookmaker Odds & Top 100 Tracker */
  const BOOKIE_ODDS = [
    { label: 'M. Salah (LIV)', goal: '64%', assist: '34%', cs: '54%' },
    { label: 'E. Haaland (MCI)', goal: '58%', assist: '14%', cs: '47%' },
    { label: 'C. Palmer (CHE)', goal: '53%', assist: '36%', cs: '44%' },
    { label: 'A. Isak (NEW)', goal: '51%', assist: '19%', cs: '36%' },
    { label: 'B. Saka (ARS)', goal: '46%', assist: '39%', cs: '52%' },
    { label: 'C. Wood (NFO)', goal: '43%', assist: '12%', cs: '31%' }
  ];

  const TOP100_TRACKER = [
    { name: 'Mohamed Salah', eo: '186%', overall: '64,2%', delta: '+121,8%' },
    { name: 'Cole Palmer', eo: '142%', overall: '61,8%', delta: '+80,2%' },
    { name: 'Bukayo Saka', eo: '96%', overall: '42,5%', delta: '+53,5%' },
    { name: 'Alexander Isak', eo: '88%', overall: '36,4%', delta: '+51,6%' },
    { name: 'Gabriel Magalhães', eo: '79%', overall: '29,8%', delta: '+49,2%' },
    { name: 'Erling Haaland', eo: '24%', overall: '39,1%', delta: '-15,1%' }
  ];

  /* ------------------------------------------------------------------------
     Render Functions
     ------------------------------------------------------------------------ */
  function renderPlayersTable() {
    const tbody = document.getElementById('playersTableBody');
    const maxPrice = parseFloat(document.getElementById('priceCapSelect').value) || 99;
    const sortBy = document.getElementById('playerSortSelect').value;
    const q = (document.getElementById('playerSearchInput').value || '').trim().toLowerCase();

    const list = PLAYERS.filter(p => {
      if (currentPos !== 'ALL' && p.pos !== currentPos) return false;
      if (p.price > maxPrice) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.club.toLowerCase().includes(q)) return false;
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === 'xpts5') return b.xpts5 - a.xpts5;
      if (sortBy === 'xgi') return b.xgi90 - a.xgi90;
      if (sortBy === 'value') return b.xpts5 / b.price - a.xpts5 / a.price;
      if (sortBy === 'eo') return b.eo100 - a.eo100;
      return b.xpts1 - a.xpts1;
    });

    tbody.innerHTML = list
      .map((p, idx) => {
        let rowCls = '';
        if (idx === 0) rowCls = 'spotlight-cyan';
        else if (idx === 1) rowCls = 'spotlight-cobalt';

        const verdict = currentLang === 'sk' ? p.verdictSk : p.verdictEn;

        return `
          <tr class="${rowCls}" data-player-id="${p.id}">
            <td>${String(idx + 1).padStart(2, '0')}</td>
            <td>
              <span class="pl-name">${p.name}</span>
              <span class="pl-meta">${p.club}</span>
            </td>
            <td>${p.pos}</td>
            <td class="num-col">£${p.price.toFixed(1)}m</td>
            <td class="num-col">${p.xgi90.toFixed(2)}</td>
            <td class="num-col"><span class="xpts-val">${p.xpts1.toFixed(1)}</span></td>
            <td class="num-col">${p.xpts5.toFixed(1)}</td>
            <td class="num-col">${p.eo100}%</td>
            <td>${p.next}</td>
            <td><span class="verdict-tag">${verdict}</span></td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('[data-player-id]').forEach(tr => {
      tr.addEventListener('click', () => {
        openPlayerModal(Number(tr.getAttribute('data-player-id')));
      });
    });
  }

  function renderTransferStrips() {
    const box = document.getElementById('transferStripsContainer');
    box.innerHTML = TRANSFER_STRIPS.map(st => {
      const note = currentLang === 'sk' ? st.noteSk : st.noteEn;
      const chks = st.checks
        .map(v => `<span class="gw-chk ${v ? 'hit' : 'blank'}">${v ? '✓' : '✗'}</span>`)
        .join('');

      return `
        <div class="recap-strip ${st.highlight ? 'mint-highlight' : ''}">
          <span class="rs-title">${st.name}</span>
          <span class="rs-note">${note}</span>
          <span class="rs-gain">${st.gain}</span>
          <span class="gw-checks" aria-label="Posledných 5 kôl">${chks}</span>
        </div>
      `;
    }).join('');
  }

  function renderFdrMatrix() {
    const tbody = document.getElementById('fdrTableBody');
    const rows = FDR_TEAMS.map(t => {
      const ratings = t[currentFdrMode];
      const avg = ratings.reduce((s, n) => s + n, 0) / ratings.length;
      return { ...t, ratings, avg };
    }).sort((a, b) => a.avg - b.avg);

    tbody.innerHTML = rows
      .map(row => {
        const cells = row.fixtures
          .map((fx, i) => {
            const r = row.ratings[i];
            return `<td><span class="fdr-pill fdr-${r}">${fx}</span></td>`;
          })
          .join('');

        return `
          <tr>
            <td>${row.club}</td>
            ${cells}
            <td style="font-weight: 700; color: ${row.avg <= 2.1 ? 'var(--mint-300)' : 'var(--cyan-400)'};">${row.avg.toFixed(2)}</td>
          </tr>
        `;
      })
      .join('');
  }

  function renderDualTables() {
    const oddsBody = document.getElementById('oddsTableBody');
    oddsBody.innerHTML = BOOKIE_ODDS.map(
      o => `
        <tr>
          <td>${o.label}</td>
          <td style="font-weight:700; color:var(--cyan-400);">${o.goal}</td>
          <td>${o.assist}</td>
          <td style="color:var(--mint-300); font-weight:600;">${o.cs}</td>
        </tr>
      `
    ).join('');

    const topBody = document.getElementById('top100TableBody');
    topBody.innerHTML = TOP100_TRACKER.map(
      t => `
        <tr>
          <td>${t.name}</td>
          <td style="font-weight:700; color:var(--cyan-400);">${t.eo}</td>
          <td>${t.overall}</td>
          <td style="font-weight:700; color:${t.delta.startsWith('+') ? 'var(--mint-300)' : 'var(--text-muted)'};">${t.delta}</td>
        </tr>
      `
    ).join('');
  }

  /* ------------------------------------------------------------------------
     Player 5-GW Breakdown Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('playerDetailModal');

  function openPlayerModal(id) {
    const p = PLAYERS.find(x => x.id === id);
    if (!p) return;
    selectedPlayerId = id;

    document.getElementById('pmPosClub').textContent = `${p.pos} • ${p.club} • Top 100 EO: ${p.eo100}%`;
    document.getElementById('pmName').textContent = p.name;
    document.getElementById('pmRationale').textContent =
      currentLang === 'sk' ? p.rationaleSk : p.rationaleEn;

    document.getElementById('pmGwBreakdown').innerHTML = `
      <tr>
        ${p.gw5
          .map(
            g => `
            <td>
              <span class="fdr-pill fdr-${g.fdr}" style="margin-bottom:5px;">${g.opp}</span>
              <div style="font-weight:700; font-size:0.84rem; color:var(--text-white);">${g.xp.toFixed(1)} xPts</div>
            </td>
          `
          )
          .join('')}
      </tr>
    `;

    document.getElementById('pmPriceInfo').textContent =
      `${currentLang === 'sk' ? 'Cena' : 'Price'}: £${p.price.toFixed(1)}m • xGI/90: ${p.xgi90.toFixed(2)}`;
    document.getElementById('pmFiveGwTotal').textContent =
      `5-GW: ${p.xpts5.toFixed(1)} xPts`;

    modal.classList.add('open');
  }

  document.getElementById('closePlayerModalBtn').addEventListener('click', () => {
    modal.classList.remove('open');
  });
  modal.addEventListener('click', evt => {
    if (evt.target === modal) modal.classList.remove('open');
  });

  /* ------------------------------------------------------------------------
     Navigation, Desktop/Mobile Simulator & Language Switcher
     ------------------------------------------------------------------------ */
  function filterPortalSections(secKey) {
    document.querySelectorAll('[data-portal-sec]').forEach(sec => {
      const match = secKey === 'all' || sec.getAttribute('data-portal-sec') === secKey;
      sec.classList.toggle('mob-hidden-sec', !match);
    });
  }

  document.querySelectorAll('.dnav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dnav-btn').forEach(b => b.classList.toggle('active', b === btn));
      filterPortalSections(btn.getAttribute('data-sec-filter'));
    });
  });

  document.querySelectorAll('.mbnav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mbnav-btn').forEach(b => b.classList.toggle('active', b === btn));
      filterPortalSections(btn.getAttribute('data-mob-sec'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('#viewportModeSwitch button').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-vp-mode');
      document.querySelectorAll('#viewportModeSwitch button').forEach(b => b.classList.toggle('active', b === btn));
      const isMob = mode === 'mobile';
      document.body.classList.toggle('sim-mobile', isMob);

      if (isMob) {
        const activeMob = document.querySelector('.mbnav-btn.active');
        filterPortalSections(activeMob ? activeMob.getAttribute('data-mob-sec') : 'advisor');
      } else {
        const activeDesk = document.querySelector('.dnav-btn.active');
        filterPortalSections(activeDesk ? activeDesk.getAttribute('data-sec-filter') : 'all');
      }
    });
  });

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.getElementById('closePlayerModalBtn').textContent = lang === 'sk' ? 'Zavrieť' : 'Close';
    renderPlayersTable();
    renderTransferStrips();
  }

  document.querySelectorAll('#langSwitchBar button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#langSwitchBar button').forEach(b => b.classList.toggle('active', b === btn));
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  // Table Filters
  document.querySelectorAll('.pos-pills [data-pos]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pos-pills [data-pos]').forEach(b => b.classList.toggle('active', b === btn));
      currentPos = btn.getAttribute('data-pos');
      renderPlayersTable();
    });
  });

  document.getElementById('priceCapSelect').addEventListener('change', renderPlayersTable);
  document.getElementById('playerSortSelect').addEventListener('change', renderPlayersTable);
  document.getElementById('playerSearchInput').addEventListener('input', renderPlayersTable);

  document.querySelectorAll('#fdrModePills [data-fdr-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#fdrModePills [data-fdr-mode]').forEach(b => b.classList.toggle('active', b === btn));
      currentFdrMode = btn.getAttribute('data-fdr-mode');
      renderFdrMatrix();
    });
  });

  // Initial Render (on real mobile <= 768px start with the 1st bottom tab active)
  applyLanguage('sk');
  renderFdrMatrix();
  renderDualTables();
  if (window.innerWidth <= 768) {
    filterPortalSections('advisor');
  }
})();
