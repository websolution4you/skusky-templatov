/* ==========================================================================
   Money S3 Auto — Mobile Accounting App Logic (Device Mobile Template)
   ========================================================================== */

(function () {
  'use strict';

  function fmtEur(num) {
    return Number(num || 0)
      .toFixed(2)
      .replace('.', ',')
      .replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €';
  }

  function showToast(msg) {
    const el = document.getElementById('appToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ------------------------------------------------------------------------
     14 Realistic Slovak Accounting Receipts & Invoices
     (First 3 match the exact Money S3 Auto screenshots!)
     ------------------------------------------------------------------------ */
  let docsData = [
    {
      id: 1,
      docNum: '2553',
      vs: '2553',
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'MILK-AGRO, spol. s r.o.',
      address: 'Čapajevova 36, 080 46 Prešov • Predajňa Levoča',
      ico: '17147786',
      dic: '2020518962',
      icDph: 'SK2020518962',
      dkp: '88820205189620041',
      date: '18. 12. 2026',
      time: '08:42:19',
      payment: '', // Unknown -> requires confirmation!
      vatRate: 19,
      base: 2.13,
      vat: 0.40,
      total: 2.53,
      status: 'review',
      predkontacia: '',
      suggestedPred: 'PV002',
      clenenie: '',
      suggestedClen: '21P R20_21',
      okp: '9A4F8C12-7E31B409-55D219A4-C018E7B2-41F903D6',
      uid: 'O-784A91F28C4147E39A1255D219A4C018',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'CITRONY II.TR', qty: 0.635, unit: 'kg', unitPrice: 3.98, vatRate: 19, base: 2.13, vat: 0.40, total: 2.53 }
      ]
    },
    {
      id: 2,
      docNum: '400',
      vs: '400',
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'Ondrej Dunčko',
      address: 'Námestie Majstra Pavla 12, 054 01 Levoča',
      ico: '37891425',
      dic: '1045829104',
      icDph: '',
      dkp: '88810458291040001',
      date: '18. 12. 2026',
      time: '09:15:04',
      payment: '',
      vatRate: 0,
      base: 2.00,
      vat: 0.00,
      total: 2.00,
      status: 'review',
      predkontacia: '',
      suggestedPred: 'PV002',
      clenenie: '',
      suggestedClen: '21N_BEZ',
      okp: '3C71E840-12AF904B-88E1204C-99A4B110-7D21E509',
      uid: 'O-3C71E84012AF904B88E1204C99A4B110',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'PARKOVNÉ CENTRUM 2 HOD.', qty: 1, unit: 'ks', unitPrice: 2.00, vatRate: 0, base: 2.00, vat: 0.00, total: 2.00 }
      ]
    },
    {
      id: 3,
      docNum: '9287',
      vs: '9287',
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'Lidl Slovenská republika, s.r.o.',
      address: 'Ružinovská 1E, Bratislava • Predajňa Spišská Nová Ves',
      ico: '35793783',
      dic: '2020279415',
      icDph: 'SK2020279415',
      dkp: '88820202794150214',
      date: '17. 12. 2026',
      time: '16:38:51',
      payment: 'Platobná karta',
      vatRate: 19,
      base: 26.01,
      vat: 4.94,
      total: 30.95,
      status: 'ready',
      predkontacia: 'PV002',
      suggestedPred: 'PV002',
      clenenie: '21P R20_21',
      suggestedClen: '21P R20_21',
      okp: '7F19D302-4B88C109-E42190AF-3180BC74-90E11A5C',
      uid: 'O-7F19D3024B88C109E42190AF3180BC74',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'BELLAROM ZRNKOVÁ KÁVA 1KG', qty: 1, unit: 'ks', unitPrice: 14.99, vatRate: 19, base: 12.60, vat: 2.39, total: 14.99 },
        { desc: 'MAGNESIA NEPERLIVÁ BALENIE 6×1,5L', qty: 1, unit: 'bal', unitPrice: 4.74, vatRate: 19, base: 3.98, vat: 0.76, total: 4.74 },
        { desc: 'KUCHYNSKÉ UTIERKY XXL 4-VRSTV.', qty: 2, unit: 'ks', unitPrice: 3.49, vatRate: 23, base: 5.67, vat: 1.31, total: 6.98 },
        { desc: 'MLIEKO TRVANLIVÉ 1,5% KARTÓN', qty: 4, unit: 'ks', unitPrice: 1.06, vatRate: 19, base: 3.76, vat: 0.48, total: 4.24 }
      ]
    },
    {
      id: 4,
      docNum: '6412',
      vs: '6412',
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'OMV Slovensko, s.r.o.',
      address: 'ČS OMV Poprad - Západ, Diaľnica D1',
      ico: '31322832',
      dic: '2020312498',
      icDph: 'SK2020312498',
      dkp: '88820203124980088',
      date: '17. 12. 2026',
      time: '11:20:12',
      payment: 'Platobná karta',
      vatRate: 23,
      base: 52.68,
      vat: 12.12,
      total: 64.80,
      status: 'ready',
      predkontacia: 'PV014',
      suggestedPred: 'PV014',
      clenenie: '21P R02_03',
      suggestedClen: '21P R02_03',
      okp: '4E82C901-A9012B77-61D49E20-8B310F44-1290CE81',
      uid: 'O-4E82C901A9012B7761D49E208B310F44',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'OMV DIESEL MAXXMOTION', qty: 39.51, unit: 'l', unitPrice: 1.64, vatRate: 23, base: 52.68, vat: 12.12, total: 64.80 }
      ]
    },
    {
      id: 5,
      docNum: '1084',
      vs: '1084',
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'OBI Slovakia s.r.o.',
      address: 'Svitská cesta 3, 058 01 Poprad',
      ico: '47921088',
      dic: '2024148821',
      icDph: 'SK2024148821',
      dkp: '88820241488210019',
      date: '16. 12. 2026',
      time: '14:09:33',
      payment: '',
      vatRate: 23,
      base: 39.02,
      vat: 8.98,
      total: 48.00,
      status: 'review',
      predkontacia: 'PV002',
      suggestedPred: 'PV002',
      clenenie: '21P R02_03',
      suggestedClen: '21P R02_03',
      okp: '1B90F432-77D20E18-4C91A830-5F02E117-83D1C904',
      uid: 'O-1B90F43277D20E184C91A8305F02E117',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'LED PANEL STROPNÝ 24W NEUTRÁLNA', qty: 2, unit: 'ks', unitPrice: 19.50, vatRate: 23, base: 31.71, vat: 7.29, total: 39.00 },
        { desc: 'PREDLŽOVACÍ KÁBEL 5M S PREPÄTÍM', qty: 1, unit: 'ks', unitPrice: 9.00, vatRate: 23, base: 7.31, vat: 1.69, total: 9.00 }
      ]
    },
    {
      id: 6,
      docNum: '20268841',
      vs: '20268841',
      source: 'PDF OCR',
      docType: 'Prijatá faktúra',
      partner: 'Alza.sk s. r. o.',
      address: 'Bottova 7, 811 09 Bratislava',
      ico: '36562939',
      dic: '2022184355',
      icDph: 'SK2022184355',
      dkp: 'FAKTÚRA-ONLINE',
      date: '16. 12. 2026',
      time: '10:04:00',
      payment: 'Platobná karta',
      vatRate: 23,
      base: 73.09,
      vat: 16.81,
      total: 89.90,
      status: 'ready',
      predkontacia: 'PV002',
      suggestedPred: 'PV002',
      clenenie: '21P R02_03',
      suggestedClen: '21P R02_03',
      okp: 'ALZA-OCR-VERIFIED-20268841',
      uid: 'INV-SK2022184355-20268841',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'ALZAPOWER USB-C DOCK STATION 8v1', qty: 1, unit: 'ks', unitPrice: 69.90, vatRate: 23, base: 56.83, vat: 13.07, total: 69.90 },
        { desc: 'KÁBEL HDMI 2.1 ULTRA HIGH SPEED 2M', qty: 2, unit: 'ks', unitPrice: 10.00, vatRate: 23, base: 16.26, vat: 3.74, total: 20.00 }
      ]
    },
    {
      id: 7,
      docNum: '5190',
      vs: '5190',
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'Slovenská pošta, a.s.',
      address: 'Partizánska cesta 9, Banská Bystrica • Pošta Levoča 1',
      ico: '36631124',
      dic: '2021879959',
      icDph: 'SK2021879959',
      dkp: '88820218799590412',
      date: '15. 12. 2026',
      time: '13:18:45',
      payment: '',
      vatRate: 0,
      base: 4.80,
      vat: 0.00,
      total: 4.80,
      status: 'review',
      predkontacia: 'PF102',
      suggestedPred: 'PF102',
      clenenie: '21N_BEZ',
      suggestedClen: '21N_BEZ',
      okp: '8D21A409-33F90E11-7C1209BA-45E1109F-22A8B301',
      uid: 'O-8D21A40933F90E117C1209BA45E1109F',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'DOPORUČENÝ LIST 1. TRIEDA DO 500G', qty: 2, unit: 'ks', unitPrice: 2.40, vatRate: 0, base: 4.80, vat: 0.00, total: 4.80 }
      ]
    },
    {
      id: 8,
      docNum: '3391',
      vs: '3391',
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'Martinus, s.r.o.',
      address: 'Obchodná 26, Bratislava • Kníhkupectvo Poprad Forum',
      ico: '36391000',
      dic: '2021621390',
      icDph: 'SK2021621390',
      dkp: '88820216213900012',
      date: '15. 12. 2026',
      time: '17:05:29',
      payment: 'Platobná karta',
      vatRate: 5,
      base: 23.33,
      vat: 1.17,
      total: 24.50,
      status: 'ready',
      predkontacia: 'PV002',
      suggestedPred: 'PV002',
      clenenie: '21P R20_21',
      suggestedClen: '21P R20_21',
      okp: '6A40E812-90B14C22-18D4E901-77F20A19-55C108E2',
      uid: 'O-6A40E81290B14C2218D4E90177F20A19',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'DAŇOVÉ A ÚČTOVNÉ ZÁKONY 2026 (PORADCA)', qty: 1, unit: 'ks', unitPrice: 24.50, vatRate: 5, base: 23.33, vat: 1.17, total: 24.50 }
      ]
    },
    {
      id: 9,
      docNum: '842019',
      vs: '842019',
      source: 'PDF OCR',
      docType: 'Prijatá faktúra',
      partner: 'Slovak Telekom, a.s.',
      address: 'Bajkalská 28, 817 62 Bratislava',
      ico: '35763469',
      dic: '2020273893',
      icDph: 'SK2020273893',
      dkp: 'FAKTÚRA-TELEKOM',
      date: '14. 12. 2026',
      time: '07:30:00',
      payment: 'Bankový prevod',
      vatRate: 23,
      base: 34.15,
      vat: 7.85,
      total: 42.00,
      status: 'ready',
      predkontacia: 'PF102',
      suggestedPred: 'PF102',
      clenenie: '21P R02_03',
      suggestedClen: '21P R02_03',
      okp: 'OCR-EXTRACTED-ST-842019',
      uid: 'INV-SK2020273893-842019',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'BIZNIS PAUŠÁL + OPTICKÝ INTERNET PREVÁDZKA', qty: 1, unit: 'mes', unitPrice: 42.00, vatRate: 23, base: 34.15, vat: 7.85, total: 42.00 }
      ]
    },
    {
      id: 10,
      docNum: '7741',
      vs: '7741',
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'Tesco Stores SR, a.s.',
      address: 'Cesta na Senec 2, Bratislava • Hypermarket Kežmarok',
      ico: '31321828',
      dic: '2020301140',
      icDph: 'SK2020301140',
      dkp: '88820203011400305',
      date: '13. 12. 2026',
      time: '15:44:10',
      payment: 'Hotovosť',
      vatRate: 23,
      base: 15.00,
      vat: 3.45,
      total: 18.45,
      status: 'ready',
      predkontacia: 'PV002',
      suggestedPred: 'PV002',
      clenenie: '21P R02_03',
      suggestedClen: '21P R02_03',
      okp: '5E19A744-80C31D02-92A4F108-64B20E91-10F48A33',
      uid: 'O-5E19A74480C31D0292A4F10864B20E91',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'KANCELÁRSKY PAPIER A4 80G 5×500 LISTOV', qty: 1, unit: 'bal', unitPrice: 18.45, vatRate: 23, base: 15.00, vat: 3.45, total: 18.45 }
      ]
    },
    {
      id: 11,
      docNum: '219',
      vs: '219',
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'Kaviareň U Leva, s.r.o.',
      address: 'Námestie Majstra Pavla 24, 054 01 Levoča',
      ico: '50412890',
      dic: '2120319480',
      icDph: 'SK2120319480',
      dkp: '88821203194800002',
      date: '12. 12. 2026',
      time: '10:52:08',
      payment: 'Hotovosť',
      vatRate: 19,
      base: 12.27,
      vat: 2.33,
      total: 14.60,
      status: 'ready',
      predkontacia: 'PV021',
      suggestedPred: 'PV021',
      clenenie: '21N_BEZ',
      suggestedClen: '21N_BEZ',
      okp: '2F88C104-51A90E33-7D41B802-19E04C66-88A31F09',
      uid: 'O-2F88C10451A90E337D41B80219E04C66',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'ESPRESSO LUNGO', qty: 4, unit: 'ks', unitPrice: 2.40, vatRate: 19, base: 8.07, vat: 1.53, total: 9.60 },
        { desc: 'MINERÁLNA VODA BONAQUA 0,25L', qty: 2, unit: 'ks', unitPrice: 2.50, vatRate: 19, base: 4.20, vat: 0.80, total: 5.00 }
      ]
    },
    {
      id: 12,
      docNum: '4902',
      vs: '4902',
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'NAY a.s.',
      address: 'Tuhovská 15, Bratislava • Elektrodom Poprad',
      ico: '35739487',
      dic: '2020272295',
      icDph: 'SK2020272295',
      dkp: '88820202722950054',
      date: '11. 12. 2026',
      time: '18:03:41',
      payment: 'Platobná karta',
      vatRate: 23,
      base: 42.93,
      vat: 9.87,
      total: 52.80,
      status: 'ready',
      predkontacia: 'PV002',
      suggestedPred: 'PV002',
      clenenie: '21P R02_03',
      suggestedClen: '21P R02_03',
      okp: '9C01E734-62B18D90-33A4F120-8E71C045-41D90B22',
      uid: 'O-9C01E73462B18D9033A4F1208E71C045',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'LOGITECH MX ANYWHERE 3S BEZDRÔTOVÁ MYŠ', qty: 1, unit: 'ks', unitPrice: 52.80, vatRate: 23, base: 42.93, vat: 9.87, total: 52.80 }
      ]
    },
    {
      id: 13,
      docNum: '9100452',
      vs: '9100452',
      source: 'PDF OCR',
      docType: 'Prijatá faktúra',
      partner: 'SPP, a.s. (Archivovaný mesiac)',
      address: 'Mlynské nivy 44/a, 825 11 Bratislava',
      ico: '35815256',
      dic: '2020259802',
      icDph: 'SK2020259802',
      dkp: 'FAKTÚRA-ENERGIE',
      date: '30. 11. 2026',
      time: '08:00:00',
      payment: 'Bankový prevod',
      vatRate: 23,
      base: 132.92,
      vat: 30.57,
      total: 163.49,
      status: 'ready',
      predkontacia: 'PF110',
      suggestedPred: 'PF110',
      clenenie: '21P R02_03',
      suggestedClen: '21P R02_03',
      okp: 'ARCHIVED-S3-EXPORTED',
      uid: 'INV-SK2020259802-9100452',
      archived: true,
      testDoc: false,
      items: [
        { desc: 'DODÁVKA ZEMNÉHO PLYNU – ZÁLOHA 11/2026', qty: 1, unit: 'mes', unitPrice: 163.49, vatRate: 23, base: 132.92, vat: 30.57, total: 163.49 }
      ]
    },
    {
      id: 14,
      docNum: 'TEST-01',
      vs: '9999',
      source: 'eKasa QR',
      docType: 'Testovací doklad',
      partner: 'DEMO Testovacia prevádzka s.r.o.',
      address: 'Testovacia 1, 040 01 Košice',
      ico: '12345678',
      dic: '2020000001',
      icDph: 'SK2020000001',
      dkp: '88820200000010001',
      date: '10. 12. 2026',
      time: '12:00:00',
      payment: 'Hotovosť',
      vatRate: 23,
      base: 0.98,
      vat: 0.22,
      total: 1.20,
      status: 'ready',
      predkontacia: 'PV002',
      suggestedPred: 'PV002',
      clenenie: '21P R02_03',
      suggestedClen: '21P R02_03',
      okp: 'DEMO-TEST-OKP-0001',
      uid: 'O-DEMOTESTOKP000123456789',
      archived: false,
      testDoc: true,
      items: [
        { desc: 'TESTOVACIA POLOŽKA EKASA SANDBOX', qty: 1, unit: 'ks', unitPrice: 1.20, vatRate: 23, base: 0.98, vat: 0.22, total: 1.20 }
      ]
    }
  ];

  let learnedRules = [
    { vendor: 'MILK-AGRO, spol. s r.o.', ico: '17147786', pred: 'PV002', clen: '21P R20_21', hits: 18 },
    { vendor: 'Lidl Slovenská republika, s.r.o.', ico: '35793783', pred: 'PV002', clen: '21P R20_21', hits: 34 },
    { vendor: 'OMV Slovensko, s.r.o.', ico: '31322832', pred: 'PV014', clen: '21P R02_03', hits: 22 },
    { vendor: 'Slovak Telekom, a.s.', ico: '35763469', pred: 'PF102', clen: '21P R02_03', hits: 12 },
    { vendor: 'Alza.sk s. r. o.', ico: '36562939', pred: 'PV002', clen: '21P R02_03', hits: 9 }
  ];

  let currentStatusFilter = 'all';
  let activeDocId = 1;

  /* ------------------------------------------------------------------------
     Deterministic Crisp Vector QR Code Generator for Each eKasa UID
     ------------------------------------------------------------------------ */
  function generateQrSvg(seedStr) {
    const size = 17;
    let hash = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      hash ^= seedStr.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    function isFinder(r, c) {
      const topL = r < 5 && c < 5;
      const topR = r < 5 && c >= size - 5;
      const botL = r >= size - 5 && c < 5;
      return topL || topR || botL;
    }

    function finderBit(r, c, r0, c0) {
      const lr = r - r0;
      const lc = c - c0;
      if (lr === 0 || lr === 4 || lc === 0 || lc === 4) return true;
      if (lr === 2 && lc === 2) return true;
      return false;
    }

    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        let on = false;
        if (isFinder(r, c)) {
          if (r < 5 && c < 5) on = finderBit(r, c, 0, 0);
          else if (r < 5) on = finderBit(r, c, 0, size - 5);
          else on = finderBit(r, c, size - 5, 0);
        } else {
          hash ^= (r * 31 + c * 17) & 0xff;
          hash = Math.imul(hash, 16777619);
          on = (hash >>> 3) % 2 === 0;
        }
        if (on) {
          rects += `<rect x="${c * 4 + 4}" y="${r * 4 + 4}" width="3.7" height="3.7" rx="0.6" fill="#191825"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 76 76" width="74" height="74" aria-label="eKasa QR kód">${rects}</svg>`;
  }

  /* ------------------------------------------------------------------------
     Summary Counters, Bottom Nav Badges & Operations Feed
     ------------------------------------------------------------------------ */
  function updateSummaryAndBadges() {
    const showArch = document.getElementById('chkArchived').checked;
    const showTest = document.getElementById('chkTestDocs').checked;

    const pool = docsData.filter(d => (showArch || !d.archived) && (showTest || !d.testDoc));
    const reviewDocs = pool.filter(d => d.status === 'review');
    const readyDocs = pool.filter(d => d.status === 'ready');

    const revSum = reviewDocs.reduce((acc, d) => acc + d.total, 0);
    const rdySum = readyDocs.reduce((acc, d) => acc + d.total, 0);
    const totalSum = revSum + rdySum;

    const totalAllEl = document.getElementById('sumTotalAllEur');
    if (totalAllEl) totalAllEl.textContent = fmtEur(totalSum);
    const totalChipEl = document.getElementById('totalDocsChip');
    if (totalChipEl) totalChipEl.textContent = `${pool.length} dokladov`;

    document.getElementById('sumReviewEur').textContent = fmtEur(revSum);
    document.getElementById('sumReviewCount').textContent =
      `${reviewDocs.length} ${reviewDocs.length === 1 ? 'doklad čaká' : (reviewDocs.length >= 2 && reviewDocs.length <= 4 ? 'doklady čakajú' : 'dokladov čaká')}`;

    document.getElementById('sumReadyEur').textContent = fmtEur(rdySum);
    document.getElementById('sumReadyCount').textContent = `${readyDocs.length} dokladov do S3`;

    document.getElementById('navBadgeReview').textContent = String(reviewDocs.length);
    document.getElementById('navBadgeReview').style.display = reviewDocs.length > 0 ? 'inline-block' : 'none';
    document.getElementById('navBadgeReady').textContent = String(readyDocs.length);

    document.querySelector('[data-status-filter="all"]').textContent = `Všetky (${pool.length})`;
    document.querySelector('[data-status-filter="review"]').textContent = `Na kontrolu (${reviewDocs.length})`;
    document.querySelector('[data-status-filter="ready"]').textContent = `Do S3 (${readyDocs.length})`;

    document.getElementById('cardFilterReview').classList.toggle('active-filter', currentStatusFilter === 'review');
    document.getElementById('cardFilterReady').classList.toggle('active-filter', currentStatusFilter === 'ready');

    // Update Wallet Apps vertical bar percentages in Export S3
    const pct = pool.length > 0 ? Math.round((readyDocs.length / pool.length) * 100) : 100;
    const expPctEl = document.getElementById('expCompletionPct');
    if (expPctEl) expPctEl.textContent = `${pct}% hotovo`;
    ['barReadyFill', 'barXmlFill'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.height = `${pct}%`;
    });
    ['barReadyPct', 'barXmlPct'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = `${pct}%`;
    });

    renderXmlExportScreen(readyDocs);
  }

  function renderDocsFeed() {
    updateSummaryAndBadges();

    const q = (document.getElementById('docSearchInput').value || '').trim().toLowerCase();
    const showArch = document.getElementById('chkArchived').checked;
    const showTest = document.getElementById('chkTestDocs').checked;

    const filtered = docsData.filter(d => {
      if (!showArch && d.archived) return false;
      if (!showTest && d.testDoc) return false;
      if (currentStatusFilter !== 'all' && d.status !== currentStatusFilter) return false;
      if (!q) return true;
      return (
        d.partner.toLowerCase().includes(q) ||
        d.docNum.toLowerCase().includes(q) ||
        d.vs.toLowerCase().includes(q) ||
        d.ico.toLowerCase().includes(q) ||
        d.uid.toLowerCase().includes(q)
      );
    });

    document.getElementById('visibleDocsCount').textContent = String(filtered.length);
    const list = document.getElementById('docsFeedList');

    if (filtered.length === 0) {
      list.innerHTML = `<div class="form-card" style="text-align:center; padding: 26px; color: var(--text-muted); font-size: 0.85rem;">Žiadne doklady nezodpovedajú filtru.</div>`;
      return;
    }

    list.innerHTML = filtered
      .map(doc => {
        const isRev = doc.status === 'review';
        const statusLabel = isRev ? 'Vyžaduje kontrolu' : '✓ XML pripravené';
        const predInfo = doc.predkontacia ? ` • <strong>${doc.predkontacia}</strong>` : '';

        return `
          <article class="doc-card" data-open-doc="${doc.id}">
            <div class="doc-row-top">
              <div class="doc-id-group">
                <span class="doc-number">${doc.docNum}</span>
                <span class="source-tag">${doc.source}</span>
              </div>
              <span class="doc-amount">${fmtEur(doc.total)}</span>
            </div>

            <h3 class="doc-partner">${doc.partner}</h3>
            <div class="doc-submeta">
              <span>${doc.docType}</span>
              <span>•</span>
              <span>${doc.date}</span>
              <span>${predInfo}</span>
            </div>

            <div class="doc-row-bottom">
              <span class="status-pill">${statusLabel}</span>
              <button type="button" class="receipt-preview-chip" data-open-blocek="${doc.id}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z"></path>
                  <line x1="8" y1="9" x2="16" y2="9"></line>
                  <line x1="8" y1="13" x2="16" y2="13"></line>
                </svg>
                <span>Bloček &amp; detail</span>
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    list.querySelectorAll('[data-open-doc]').forEach(card => {
      card.addEventListener('click', evt => {
        const id = Number(card.getAttribute('data-open-doc'));
        const preferForm = evt.target.closest('.status-pill.review');
        openDocumentDetail(id, preferForm ? 'udaje' : 'blocek');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Render Gorgeous Tactile Slovak eKasa Thermal Receipt ("Digitálny bloček")
     ------------------------------------------------------------------------ */
  function renderThermalReceipt(doc) {
    const container = document.getElementById('thermalReceiptContainer');
    const initials = doc.partner
      .split(/[\s,.-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join('');

    const itemsHtml = doc.items
      .map(
        it => `
        <div class="rcp-item">
          <div class="rcp-item-name">
            <span>${it.desc}</span>
            <span>${fmtEur(it.total)}</span>
          </div>
          <div class="rcp-item-calc">
            <span>${String(it.qty).replace('.', ',')} ${it.unit || 'ks'} × ${fmtEur(it.unitPrice || it.total / (it.qty || 1))}</span>
            <span>DPH ${it.vatRate}%</span>
          </div>
        </div>
      `
      )
      .join('');

    const payText = doc.payment || 'Neznámy (vyžaduje potvrdenie)';

    container.innerHTML = `
      <div style="text-align:center;">
        <span class="rcp-verified-ribbon">✓ Overené cez Finančnú správu eKasa</span>
      </div>

      <div class="rcp-header">
        <div class="rcp-merchant-badge">${initials}</div>
        <h3 class="rcp-merchant-name">${doc.partner}</h3>
        <p class="rcp-address">${doc.address}</p>
        <div class="rcp-tax-ids">
          <span>IČO: ${doc.ico}</span>
          <span>DIČ: ${doc.dic || '—'}</span>
          ${doc.icDph ? `<span>IČ DPH: ${doc.icDph}</span>` : '<span>Neplatiteľ DPH</span>'}
        </div>
      </div>

      <div class="rcp-meta-strip">
        <span>Doklad: <strong>#${doc.docNum}</strong></span>
        <span>${doc.date} ${doc.time}</span>
      </div>

      <div class="rcp-items-list">
        ${itemsHtml}
      </div>

      <div class="rcp-total-block">
        <div class="rcp-total-line">
          <span>CELKOM K ÚHRADE</span>
          <span>${fmtEur(doc.total)}</span>
        </div>
        <div class="rcp-payment-line">
          <span>Spôsob úhrady:</span>
          <span style="color: var(--ink-primary); font-weight: 600;">${payText}</span>
        </div>
      </div>

      <table class="rcp-vat-table" aria-label="Rozpis DPH">
        <thead>
          <tr>
            <th>Sadzba</th>
            <th>Základ</th>
            <th>DPH</th>
            <th>Spolu</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>${doc.vatRate} %</td>
            <td>${fmtEur(doc.base)}</td>
            <td>${fmtEur(doc.vat)}</td>
            <td><strong>${fmtEur(doc.total)}</strong></td>
          </tr>
        </tbody>
      </table>

      <div class="rcp-ekasa-footer">
        <div class="ekasa-qr-box">
          ${generateQrSvg(doc.uid + doc.docNum)}
          <div class="ekasa-qr-caption">OVERTE DOKLAD</div>
        </div>
        <div class="ekasa-codes">
          <div><strong>DKP:</strong> ${doc.dkp}</div>
          <div><strong>OKP:</strong> ${doc.okp.slice(0, 27)}...</div>
          <div><strong>UID:</strong> ${doc.uid}</div>
        </div>
      </div>
    `;

    document.getElementById('rcpPredkontaciaChip').textContent =
      doc.predkontacia || `Návrh: ${doc.suggestedPred}`;
    document.getElementById('rcpClenenieChip').textContent =
      doc.clenenie || `Návrh: ${doc.suggestedClen}`;
  }

  /* ------------------------------------------------------------------------
     Open Detail Screen & Populate Accounting Form
     ------------------------------------------------------------------------ */
  function setDetailTab(tabName) {
    document.querySelectorAll('.detail-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-det-tab') === tabName);
    });
    document.getElementById('paneBlocek').classList.toggle('active', tabName === 'blocek');
    document.getElementById('paneUdaje').classList.toggle('active', tabName === 'udaje');
  }

  function updatePaymentWarningUI(paymentVal) {
    const sel = document.getElementById('fPayment');
    const warn = document.getElementById('fPaymentWarn');
    const missing = !paymentVal;
    sel.classList.toggle('needs-confirm', missing);
    warn.style.display = missing ? 'block' : 'none';

    document.querySelectorAll('[data-set-pay]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-set-pay') === paymentVal);
    });
  }

  function renderFormLineItems(doc) {
    const box = document.getElementById('formItemsContainer');
    box.innerHTML = doc.items
      .map(
        (it, idx) => `
        <div class="line-item-box">
          <div class="f-group" style="margin-bottom: 8px;">
            <label class="f-label">Položka #${idx + 1} – Popis</label>
            <input type="text" class="f-input item-desc-in" data-idx="${idx}" value="${it.desc}" />
          </div>
          <div class="f-grid-2">
            <div>
              <label class="f-label">Množstvo (${it.unit || 'ks'})</label>
              <input type="number" step="0.001" class="f-input item-qty-in" data-idx="${idx}" value="${it.qty}" />
            </div>
            <div>
              <label class="f-label">Spolu s DPH (€)</label>
              <input type="number" step="0.01" class="f-input item-tot-in" data-idx="${idx}" value="${it.total.toFixed(2)}" />
            </div>
          </div>
        </div>
      `
      )
      .join('');

    box.querySelectorAll('input').forEach(inp => {
      inp.addEventListener('input', () => {
        const i = Number(inp.getAttribute('data-idx'));
        const item = doc.items[i];
        if (!item) return;
        if (inp.classList.contains('item-desc-in')) item.desc = inp.value;
        if (inp.classList.contains('item-qty-in')) item.qty = parseFloat(inp.value) || 1;
        if (inp.classList.contains('item-tot-in')) {
          item.total = parseFloat(inp.value) || 0;
          item.unitPrice = item.total / (item.qty || 1);
          recalcDocTotalsFromItems(doc);
        }
        renderThermalReceipt(doc);
      });
    });
  }

  function recalcDocTotalsFromItems(doc) {
    const sumTotal = doc.items.reduce((s, it) => s + Number(it.total || 0), 0);
    const rate = Number(document.getElementById('fVatRate').value || doc.vatRate || 0);
    const base = rate > 0 ? sumTotal / (1 + rate / 100) : sumTotal;
    const vat = sumTotal - base;

    doc.total = Number(sumTotal.toFixed(2));
    doc.base = Number(base.toFixed(2));
    doc.vat = Number(vat.toFixed(2));
    doc.vatRate = rate;

    document.getElementById('fTotal').value = doc.total.toFixed(2);
    document.getElementById('fBase').value = doc.base.toFixed(2);
    document.getElementById('fVat').value = doc.vat.toFixed(2);
    document.getElementById('detSubtitle').textContent = `${doc.partner} • ${fmtEur(doc.total)}`;
  }

  function openDocumentDetail(docId, initialTab) {
    const doc = docsData.find(d => d.id === docId);
    if (!doc) return;
    activeDocId = docId;

    document.getElementById('detTitle').textContent = `Doklad ${doc.docNum}`;
    document.getElementById('detSubtitle').textContent = `${doc.partner} • ${fmtEur(doc.total)}`;

    const badge = document.getElementById('detStatusBadge');
    badge.textContent = doc.status === 'review' ? 'Vyžaduje kontrolu' : '✓ XML pripravené';
    badge.className = 'status-pill';

    // Fill Form
    document.getElementById('fPartner').value = doc.partner;
    document.getElementById('fIco').value = doc.ico;
    document.getElementById('fIcDph').value = doc.icDph;
    document.getElementById('fDocNum').value = doc.docNum;
    document.getElementById('fVs').value = doc.vs;
    document.getElementById('fDate').value = doc.date;
    document.getElementById('fPayment').value = doc.payment;
    document.getElementById('fBase').value = doc.base.toFixed(2);
    document.getElementById('fVatRate').value = String(doc.vatRate);
    document.getElementById('fVat').value = doc.vat.toFixed(2);
    document.getElementById('fTotal').value = doc.total.toFixed(2);
    document.getElementById('fPredkontacia').value = doc.predkontacia;
    document.getElementById('fClenenie').value = doc.clenenie;

    document.getElementById('btnApplySuggestedPred').textContent = doc.suggestedPred || 'PV002';
    document.getElementById('btnApplySuggestedClen').textContent = doc.suggestedClen || '21P R20_21';

    updatePaymentWarningUI(doc.payment);
    renderFormLineItems(doc);
    renderThermalReceipt(doc);

    switchMainScreen('screenDetail');
    setDetailTab(initialTab || 'blocek');
    document.getElementById('appScrollBody').scrollTop = 0;
  }

  /* Live sync form edits -> Digital Receipt */
  ['fPartner', 'fIco', 'fIcDph', 'fDocNum', 'fVs', 'fDate', 'fPayment', 'fVatRate', 'fTotal', 'fPredkontacia', 'fClenenie'].forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
      const doc = docsData.find(d => d.id === activeDocId);
      if (!doc) return;
      doc.partner = document.getElementById('fPartner').value;
      doc.ico = document.getElementById('fIco').value;
      doc.icDph = document.getElementById('fIcDph').value;
      doc.docNum = document.getElementById('fDocNum').value;
      doc.vs = document.getElementById('fVs').value;
      doc.date = document.getElementById('fDate').value;
      doc.payment = document.getElementById('fPayment').value;
      doc.predkontacia = document.getElementById('fPredkontacia').value;
      doc.clenenie = document.getElementById('fClenenie').value;

      if (id === 'fTotal' || id === 'fVatRate') {
        const tot = parseFloat(document.getElementById('fTotal').value) || 0;
        const rate = Number(document.getElementById('fVatRate').value) || 0;
        doc.total = tot;
        doc.vatRate = rate;
        doc.base = Number((rate > 0 ? tot / (1 + rate / 100) : tot).toFixed(2));
        doc.vat = Number((tot - doc.base).toFixed(2));
        document.getElementById('fBase').value = doc.base.toFixed(2);
        document.getElementById('fVat').value = doc.vat.toFixed(2);
      }

      updatePaymentWarningUI(doc.payment);
      renderThermalReceipt(doc);
    });
  });

  document.querySelectorAll('[data-set-pay]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-set-pay');
      const sel = document.getElementById('fPayment');
      sel.value = val;
      sel.dispatchEvent(new Event('input'));
    });
  });

  document.getElementById('btnApplySuggestedPred').addEventListener('click', () => {
    const doc = docsData.find(d => d.id === activeDocId);
    if (!doc) return;
    const sel = document.getElementById('fPredkontacia');
    sel.value = doc.suggestedPred || 'PV002';
    sel.dispatchEvent(new Event('input'));
    showToast(`Priradená predkontácia ${sel.value}`);
  });

  document.getElementById('btnApplySuggestedClen').addEventListener('click', () => {
    const doc = docsData.find(d => d.id === activeDocId);
    if (!doc) return;
    const sel = document.getElementById('fClenenie');
    sel.value = doc.suggestedClen || '21P R20_21';
    sel.dispatchEvent(new Event('input'));
    showToast(`Priradené členenie DPH ${sel.value}`);
  });

  document.getElementById('btnAddReceiptItem').addEventListener('click', () => {
    const doc = docsData.find(d => d.id === activeDocId);
    if (!doc) return;
    doc.items.push({
      desc: 'NOVÁ POLOŽKA DOKLADU',
      qty: 1,
      unit: 'ks',
      unitPrice: 2.50,
      vatRate: doc.vatRate,
      base: 2.10,
      vat: 0.40,
      total: 2.50
    });
    recalcDocTotalsFromItems(doc);
    renderFormLineItems(doc);
    renderThermalReceipt(doc);
  });

  document.getElementById('btnJumpToForm').addEventListener('click', () => {
    setDetailTab('udaje');
  });

  document.getElementById('docEditForm').addEventListener('submit', evt => {
    evt.preventDefault();
    const doc = docsData.find(d => d.id === activeDocId);
    if (!doc) return;

    if (!doc.payment) {
      updatePaymentWarningUI('');
      document.getElementById('fPayment').focus();
      showToast('Prosím vyberte spôsob platby (Hotovosť / Karta)');
      return;
    }

    if (!doc.predkontacia) doc.predkontacia = doc.suggestedPred || 'PV002';
    if (!doc.clenenie) doc.clenenie = doc.suggestedClen || '21P R20_21';
    doc.status = 'ready';

    renderDocsFeed();

    // Check if there is another document waiting for review
    const nextReview = docsData.find(d => d.status === 'review' && d.id !== doc.id);
    if (nextReview) {
      showToast(`Doklad #${doc.docNum} schválený do S3 ✓ • Otváram ďalší na kontrolu`);
      openDocumentDetail(nextReview.id, 'blocek');
    } else {
      showToast(`Doklad #${doc.docNum} schválený • Všetky doklady sú pripravené na XML export!`);
      switchMainScreen('screenDoklady');
    }
  });

  /* ------------------------------------------------------------------------
     Screen 2: Money S3 XML Generator & Download
     ------------------------------------------------------------------------ */
  function renderXmlExportScreen(readyDocs) {
    document.getElementById('expReadyHeadline').textContent =
      `${readyDocs.length} dokladov pripravených na XML export`;
    document.getElementById('xmlBatchCountBadge').textContent = `${readyDocs.length} dokladov`;

    const sample = readyDocs.slice(0, 2);
    const xmlSnippet = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<MoneyData JazykVerze="SK" ICO="36421988">',
      '  <SeznamPoklDokl>',
      ...sample.map(
        d =>
          `    <PoklDokl>\n` +
          `      <Doklad>${d.docNum}</Doklad>\n` +
          `      <Datum>${d.date}</Datum>\n` +
          `      <PrKont>${d.predkontacia || 'PV002'}</PrKont>\n` +
          `      <Cleneni>${d.clenenie || '21P R20_21'}</Cleneni>\n` +
          `      <DodOdb><ObchNaz>${d.partner}</ObchNaz><ICO>${d.ico}</ICO></DodOdb>\n` +
          `      <Celkem>${d.total.toFixed(2)}</Celkem>\n` +
          `      <Poznamka>eKasa UID: ${d.uid}</Poznamka>\n` +
          `    </PoklDokl>`
      ),
      readyDocs.length > 2 ? `    <!-- + ďalších ${readyDocs.length - 2} dokladov v dávke -->` : '',
      '  </SeznamPoklDokl>',
      '</MoneyData>'
    ]
      .filter(Boolean)
      .join('\n');

    document.getElementById('xmlPreviewBox').textContent = xmlSnippet;
  }

  document.getElementById('btnDownloadXml').addEventListener('click', () => {
    const readyDocs = docsData.filter(d => d.status === 'ready');
    const xmlFull = document.getElementById('xmlPreviewBox').textContent;
    const blob = new Blob([xmlFull], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MoneyS3_Export_ACME_2026.xml';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Stiahnutá XML dávka (${readyDocs.length} dokladov) pre Money S3 ✓`);
  });

  /* ------------------------------------------------------------------------
     Screen 3: Účtovné Znalosti (Learned Vendor Rules)
     ------------------------------------------------------------------------ */
  function renderRulesList() {
    const box = document.getElementById('rulesListContainer');
    box.innerHTML = learnedRules
      .map(
        r => `
        <div class="rule-card">
          <div>
            <div style="font-size: 0.88rem; font-weight: 800; color: var(--text-ink);">${r.vendor}</div>
            <div style="font-size: 0.74rem; color: var(--text-muted); margin-top: 2px;">
              IČO: ${r.ico} • Použité ${r.hits}×
            </div>
          </div>
          <div class="acct-chip-pair">
            <span class="acct-code-badge">${r.pred}</span>
            <span class="source-tag">${r.clen}</span>
          </div>
        </div>
      `
      )
      .join('');
  }

  document.getElementById('newRuleForm').addEventListener('submit', evt => {
    evt.preventDefault();
    const vendor = document.getElementById('rVendor').value.trim();
    const pred = document.getElementById('rPred').value;
    const clen = document.getElementById('rClen').value;
    if (!vendor) return;

    learnedRules.unshift({
      vendor,
      ico: '35' + Math.floor(100000 + Math.random() * 899999),
      pred,
      clen,
      hits: 1
    });
    document.getElementById('rVendor').value = '';
    renderRulesList();
    showToast(`Pravidlo pre "${vendor}" uložené do Znalostí ✓`);
  });

  /* ------------------------------------------------------------------------
     Navigation: Sticky Bottom 3-Switch Bar, Filters & QR Scanner
     ------------------------------------------------------------------------ */
  function switchMainScreen(screenId) {
    document.querySelectorAll('.screen').forEach(sc => {
      sc.classList.toggle('active', sc.id === screenId);
    });

    const navMap = {
      screenDoklady: 'doklady',
      screenDetail: 'doklady',
      screenExport: 'export',
      screenZnalosti: 'znalosti'
    };
    const activeNav = navMap[screenId];
    document.querySelectorAll('.bnav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-nav') === activeNav);
    });
  }

  document.querySelectorAll('.bnav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-nav');
      if (target === 'doklady') switchMainScreen('screenDoklady');
      if (target === 'export') switchMainScreen('screenExport');
      if (target === 'znalosti') switchMainScreen('screenZnalosti');
      document.getElementById('appScrollBody').scrollTop = 0;
    });
  });

  document.getElementById('btnBackToList').addEventListener('click', () => {
    switchMainScreen('screenDoklady');
  });

  document.querySelectorAll('.detail-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => setDetailTab(btn.getAttribute('data-det-tab')));
  });

  function applyStatusFilter(filterKey) {
    currentStatusFilter = filterKey;
    document.querySelectorAll('[data-status-filter]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-status-filter') === filterKey);
    });
    renderDocsFeed();
  }

  document.querySelectorAll('[data-status-filter]').forEach(btn => {
    btn.addEventListener('click', () => applyStatusFilter(btn.getAttribute('data-status-filter')));
  });

  document.getElementById('cardFilterReview').addEventListener('click', () => {
    applyStatusFilter(currentStatusFilter === 'review' ? 'all' : 'review');
  });

  document.getElementById('cardFilterReady').addEventListener('click', () => {
    applyStatusFilter(currentStatusFilter === 'ready' ? 'all' : 'ready');
  });

  document.getElementById('docSearchInput').addEventListener('input', renderDocsFeed);
  document.getElementById('chkArchived').addEventListener('change', renderDocsFeed);
  document.getElementById('chkTestDocs').addEventListener('change', renderDocsFeed);

  document.getElementById('btnQuickGoExport').addEventListener('click', () => {
    switchMainScreen('screenExport');
  });

  const btnQuickFilterRev = document.getElementById('btnQuickFilterReview');
  if (btnQuickFilterRev) {
    btnQuickFilterRev.addEventListener('click', () => {
      applyStatusFilter(currentStatusFilter === 'review' ? 'all' : 'review');
    });
  }

  // QR Scanner Modal & Simulated OCR Upload
  const qrSheet = document.getElementById('qrScannerSheet');
  document.getElementById('btnOpenQrModal').addEventListener('click', () => qrSheet.classList.add('open'));
  document.getElementById('btnCloseQrModal').addEventListener('click', () => qrSheet.classList.remove('open'));
  qrSheet.addEventListener('click', evt => {
    if (evt.target === qrSheet) qrSheet.classList.remove('open');
  });

  document.getElementById('btnSimulateQrScan').addEventListener('click', () => {
    qrSheet.classList.remove('open');
    const newId = docsData.reduce((m, d) => Math.max(m, d.id), 0) + 1;
    const num = String(Math.floor(7100 + Math.random() * 1900));
    const scannedDoc = {
      id: newId,
      docNum: num,
      vs: num,
      source: 'eKasa QR',
      docType: 'Pokladničný doklad',
      partner: 'Kaufland Slovenská republika v.o.s.',
      address: 'Trnavská cesta 41/A, Bratislava • Predajňa Poprad',
      ico: '35790164',
      dic: '2020278852',
      icDph: 'SK2020278852',
      dkp: '88820202788520107',
      date: '19. 12. 2026',
      time: '13:49:22',
      payment: '',
      vatRate: 19,
      base: 11.43,
      vat: 2.17,
      total: 13.60,
      status: 'review',
      predkontacia: '',
      suggestedPred: 'PV002',
      clenenie: '',
      suggestedClen: '21P R20_21',
      okp: 'E418A920-7B30D119-52C90E41-19A8F302-66D20B11',
      uid: 'O-E418A9207B30D11952C90E4119A8F302',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'KÁVA DALLMAYR PRODOMO 500G', qty: 1, unit: 'ks', unitPrice: 7.90, vatRate: 19, base: 6.64, vat: 1.26, total: 7.90 },
        { desc: 'SMOTANA DO KÁVY 10×10G', qty: 3, unit: 'bal', unitPrice: 0.90, vatRate: 19, base: 2.27, vat: 0.43, total: 2.70 },
        { desc: 'ČAJ BYLINNÝ TATRANSKÝ VÝBER', qty: 1, unit: 'ks', unitPrice: 3.00, vatRate: 19, base: 2.52, vat: 0.48, total: 3.00 }
      ]
    };

    docsData.unshift(scannedDoc);
    renderDocsFeed();
    openDocumentDetail(newId, 'blocek');
    showToast(`eKasa QR #${num} načítaný z Finančnej správy ✓`);
  });

  document.getElementById('btnSimulateUpload').addEventListener('click', () => {
    const newId = docsData.reduce((m, d) => Math.max(m, d.id), 0) + 1;
    const num = '20269912';
    const uploadedDoc = {
      id: newId,
      docNum: num,
      vs: num,
      source: 'PDF OCR',
      docType: 'Pokladničný doklad',
      partner: 'Shell Slovakia s.r.o.',
      address: 'Einsteinova 23, Bratislava • ČS Shell Levoča',
      ico: '31361081',
      dic: '2020315211',
      icDph: 'SK2020315211',
      dkp: '88820203152110042',
      date: '19. 12. 2026',
      time: '12:14:05',
      payment: 'Platobná karta',
      vatRate: 23,
      base: 44.55,
      vat: 10.25,
      total: 54.80,
      status: 'review',
      predkontacia: '',
      suggestedPred: 'PV014',
      clenenie: '',
      suggestedClen: '21P R02_03',
      okp: 'A129F803-44C19E70-89B21A04-32E90D11-77C04A88',
      uid: 'O-A129F80344C19E7089B21A0432E90D11',
      archived: false,
      testDoc: false,
      items: [
        { desc: 'SHELL V-POWER DIESEL', qty: 32.62, unit: 'l', unitPrice: 1.68, vatRate: 23, base: 44.55, vat: 10.25, total: 54.80 }
      ]
    };

    docsData.unshift(uploadedDoc);
    renderDocsFeed();
    openDocumentDetail(newId, 'blocek');
    showToast('Doklad vyťažený cez AI OCR • Skontrolujte predkontáciu');
  });

  // Live Pastel Tone Switcher (Mint & Lime, Sage, Sky, Sand, Mono)
  const VALID_THEMES = ['mint', 'sage', 'sky', 'sand', 'mono'];
  function applyTheme(themeKey) {
    const cleanTheme = VALID_THEMES.includes(themeKey) ? themeKey : 'mint';
    document.documentElement.setAttribute('data-theme', cleanTheme);
    document.querySelectorAll('[data-set-theme]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-set-theme') === cleanTheme);
    });
    try {
      localStorage.setItem('moneys3_wallet_theme', cleanTheme);
    } catch (_) {}
  }

  document.querySelectorAll('[data-set-theme]').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.getAttribute('data-set-theme')));
  });

  try {
    const savedTheme = localStorage.getItem('moneys3_wallet_theme');
    if (savedTheme && VALID_THEMES.includes(savedTheme)) applyTheme(savedTheme);
  } catch (_) {}

  // Desktop Preview Switcher (430px Mobile vs Wide Split-View)
  document.querySelectorAll('.vp-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-vp');
      document.querySelectorAll('.vp-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('appShell').classList.toggle('wide-mode', mode === 'wide');
    });
  });

  // Initial Render
  renderDocsFeed();
  renderRulesList();
})();
