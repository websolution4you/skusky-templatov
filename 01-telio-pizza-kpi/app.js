/* ==========================================================================
   TELIO Pizza & New Bookings KPI Dashboard — Interactive Data & Charts
   ========================================================================== */

(function () {
  'use strict';

  const tooltip = document.getElementById('chartTooltip');

  function showTooltip(evt, html) {
    if (!tooltip) return;
    tooltip.innerHTML = html;
    tooltip.style.opacity = '1';
    moveTooltip(evt);
  }

  function moveTooltip(evt) {
    if (!tooltip) return;
    const x = Math.min(window.innerWidth - 220, evt.clientX + 14);
    const y = Math.max(12, evt.clientY - 38);
    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';
  }

  function hideTooltip() {
    if (!tooltip) return;
    tooltip.style.opacity = '0';
  }

  function formatEuro(val) {
    return val
      .toFixed(2)
      .replace('.', ',')
      .replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €';
  }

  /* ------------------------------------------------------------------------
     Period Datasets (Dnes / 7 dní / 30 dní) — Realistic Populated Statistics
     ------------------------------------------------------------------------ */
  const PERIOD_DATA = {
    today: {
      labelSuffix: 'dnes',
      chartTitle: 'Predaj (Dnes po hodinách)',
      hourlySub: 'Heatmapa – dnešná špička',
      orders: '26',
      ordersTrend: '+18,2%',
      revenue: '318,40 €',
      revenueTrend: '+21,5%',
      avg: '12,25 €',
      avgSub: 'dnešný priemer',
      avgTrend: '+4,8%',
      topCust: '421232408736',
      topCustOrders: '3 objednávky dnes',
      upsell: '34,50 €',
      upsellTrend: '+29,0%',
      voiceRev: '214,60 €',
      voiceSub: '18 AI hovorov vybavených bez čakania',
      bookingsCount: '9 termínov',
      bookingsSub: '32 hostí dnes večer • 100% potvrdených',
      savedHours: '2,4 hod.',
      bestDay: '18:00 – 19:00 (74,80 €)',
      channels: [64, 19, 12, 5],
      sliders: [96.2, 92.3, 88.0],
      donuts: [
        { title: 'Konverzia hovorov', sub: '18 z 22 hovorov', pct: 82, color: '#13243a' },
        { title: 'Spokojnosť AI', sub: 'hodnotenie klientov', pct: 95, color: '#25466f' },
        { title: 'Opakovaní klienti', sub: 'verní zákazníci', pct: 68, color: '#4f75a4' },
        { title: 'AI Upsell nápojov', sub: 'úspešná ponuka', pct: 42, color: '#7395be' }
      ],
      salesSeries: [
        { label: '10:00', rev: 14.4, ai: 1 },
        { label: '11:00', rev: 36.8, ai: 3 },
        { label: '12:00', rev: 58.5, ai: 5 },
        { label: '13:00', rev: 42.9, ai: 3 },
        { label: '14:00', rev: 19.8, ai: 2 },
        { label: '15:00', rev: 15.4, ai: 1 },
        { label: '16:00', rev: 22.8, ai: 2 },
        { label: '17:00', rev: 33.0, ai: 3 },
        { label: '18:00', rev: 74.8, ai: 6 }
      ],
      heatmapScale: 0.16,
      streets: [
        { name: 'Rozvoj', count: 7, x: 82, y: 53, level: 'high' },
        { name: 'Dlhá', count: 5, x: 72, y: 74, level: 'high' },
        { name: 'Nová', count: 4, x: 23, y: 52, level: 'medium' },
        { name: 'Námestie Majstra Pavla', count: 3, x: 49, y: 51, level: 'medium' },
        { name: 'Francisciho', count: 3, x: 38, y: 63, level: 'medium' },
        { name: 'Sídlisko Pri Prameni', count: 2, x: 33, y: 37, level: 'low' },
        { name: 'Baštová', count: 2, x: 34, y: 23, level: 'low' }
      ]
    },
    '7d': {
      labelSuffix: '7 dní',
      chartTitle: 'Predaj (Posledných 7 dní)',
      hourlySub: 'Heatmapa – posledných 7 dní',
      orders: '128',
      ordersTrend: '+16,4%',
      revenue: '1 548,90 €',
      revenueTrend: '+14,9%',
      avg: '12,10 €',
      avgSub: 'posledných 7 dní',
      avgTrend: '+5,2%',
      topCust: '421232408736',
      topCustOrders: '6 objednávok',
      upsell: '132,00 €',
      upsellTrend: '+31,5%',
      voiceRev: '982,40 €',
      voiceSub: '84 AI hovorov vybavených automaticky',
      bookingsCount: '27 termínov',
      bookingsSub: '98 hostí • 96,3% potvrdených cez SMS',
      savedHours: '11,2 hod.',
      bestDay: 'Piatok (312,50 €)',
      channels: [61, 22, 11, 6],
      sliders: [95.1, 90.4, 86.5],
      donuts: [
        { title: 'Konverzia hovorov', sub: '84 zo 106 hovorov', pct: 79, color: '#13243a' },
        { title: 'Spokojnosť AI', sub: 'hodnotenie klientov', pct: 93, color: '#25466f' },
        { title: 'Opakovaní klienti', sub: 'verní zákazníci', pct: 65, color: '#4f75a4' },
        { title: 'AI Upsell nápojov', sub: 'úspešná ponuka', pct: 38, color: '#7395be' }
      ],
      salesSeries: [
        { label: 'Po', rev: 164.2, ai: 11 },
        { label: 'Ut', rev: 178.5, ai: 12 },
        { label: 'St', rev: 205.8, ai: 14 },
        { label: 'Št', rev: 218.4, ai: 15 },
        { label: 'Pi', rev: 312.5, ai: 22 },
        { label: 'So', rev: 289.0, ai: 19 },
        { label: 'Ne', rev: 180.5, ai: 13 }
      ],
      heatmapScale: 0.35,
      streets: [
        { name: 'Rozvoj', count: 34, x: 82, y: 53, level: 'high' },
        { name: 'Dlhá', count: 26, x: 72, y: 74, level: 'high' },
        { name: 'Nová', count: 21, x: 23, y: 52, level: 'medium' },
        { name: 'Francisciho', count: 16, x: 38, y: 63, level: 'medium' },
        { name: 'Námestie Majstra Pavla', count: 13, x: 49, y: 51, level: 'medium' },
        { name: 'Sídlisko Pri Prameni', count: 10, x: 33, y: 37, level: 'low' },
        { name: 'Baštová', count: 8, x: 34, y: 23, level: 'low' }
      ]
    },
    '30d': {
      labelSuffix: '30 dní',
      chartTitle: 'Predaj (30 dní)',
      hourlySub: 'Heatmapa – posledných 30 dní',
      orders: '486',
      ordersTrend: '+24,8%',
      revenue: '5 892,40 €',
      revenueTrend: '+19,3%',
      avg: '12,12 €',
      avgSub: 'posledných 30 dní',
      avgTrend: '+6,4%',
      topCust: '421232408736',
      topCustOrders: '14 objednávok',
      upsell: '487,50 €',
      upsellTrend: '+34,2%',
      voiceRev: '3 640,80 €',
      voiceSub: '312 hovorov vybavených bez čakania',
      bookingsCount: '94 termínov',
      bookingsSub: '348 hostí • 96,8% potvrdených cez SMS',
      savedHours: '42,5 hod.',
      bestDay: 'Piatok 12.12. (418,90 €)',
      channels: [62, 21, 11, 6],
      sliders: [94.6, 89.2, 84.0],
      donuts: [
        { title: 'Konverzia hovorov', sub: '312 z 398 hovorov', pct: 78, color: '#13243a' },
        { title: 'Spokojnosť AI', sub: 'hodnotenie 4,8 / 5', pct: 92, color: '#25466f' },
        { title: 'Opakovaní klienti', sub: 'verní zákazníci', pct: 64, color: '#4f75a4' },
        { title: 'AI Upsell nápojov', sub: 'úspešná ponuka', pct: 39, color: '#7395be' }
      ],
      salesSeries: [
        { label: '20.11.', rev: 182.4, ai: 12 },
        { label: '22.11.', rev: 245.0, ai: 16 },
        { label: '24.11.', rev: 168.5, ai: 11 },
        { label: '26.11.', rev: 214.2, ai: 14 },
        { label: '28.11.', rev: 328.6, ai: 22 },
        { label: '30.11.', rev: 276.0, ai: 18 },
        { label: '02.12.', rev: 194.8, ai: 13 },
        { label: '04.12.', rev: 236.5, ai: 16 },
        { label: '06.12.', rev: 362.0, ai: 25 },
        { label: '08.12.', rev: 208.4, ai: 14 },
        { label: '10.12.', rev: 254.9, ai: 17 },
        { label: '12.12.', rev: 418.9, ai: 29 },
        { label: '14.12.', rev: 339.2, ai: 23 },
        { label: '16.12.', rev: 229.0, ai: 15 },
        { label: '18.12.', rev: 318.4, ai: 21 }
      ],
      heatmapScale: 1,
      streets: [
        { name: 'Rozvoj', count: 128, x: 82, y: 53, level: 'high' },
        { name: 'Dlhá', count: 96, x: 72, y: 74, level: 'high' },
        { name: 'Nová', count: 74, x: 23, y: 52, level: 'medium' },
        { name: 'Francisciho', count: 58, x: 38, y: 63, level: 'medium' },
        { name: 'Námestie Majstra Pavla', count: 52, x: 49, y: 51, level: 'medium' },
        { name: 'Sídlisko Pri Prameni', count: 43, x: 33, y: 37, level: 'low' },
        { name: 'Baštová', count: 35, x: 34, y: 23, level: 'low' }
      ]
    }
  };

  /* Base 30-day Hourly Matrix: 7 days (Po..Ne) x 13 hours (10:00..22:00) */
  const BASE_HOURLY_MATRIX = [
    { day: 'Po', vals: [1, 4, 8, 6, 3, 2, 3, 5, 8, 7, 4, 2, 0] },
    { day: 'Ut', vals: [1, 5, 9, 7, 4, 2, 3, 6, 9, 8, 4, 2, 1] },
    { day: 'St', vals: [2, 6, 11, 8, 6, 3, 5, 7, 11, 9, 5, 3, 1] },
    { day: 'Št', vals: [2, 6, 10, 9, 5, 4, 5, 8, 12, 10, 6, 3, 1] },
    { day: 'Pi', vals: [3, 8, 13, 11, 6, 5, 7, 13, 19, 18, 12, 7, 3] },
    { day: 'So', vals: [2, 5, 9, 10, 8, 6, 8, 14, 21, 19, 14, 8, 4] },
    { day: 'Ne', vals: [1, 4, 8, 9, 7, 5, 6, 11, 15, 13, 8, 4, 1] }
  ];
  const HOURS_HEADER = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

  /* ------------------------------------------------------------------------
     Orders & New Bookings Dataset (Preserving Telio Items + Rich Records)
     ------------------------------------------------------------------------ */
  let ordersData = [
    {
      id: 101,
      time: '09:53',
      customer: 'Tomáš Hruška',
      phone: '421232408736',
      items: '1x Prosciutto Cotto, 1x Miešaný šalát s paradajkou',
      channel: 'AI Hovor',
      amount: 11.70,
      status: 'Vybavená',
      address: 'Rozvoj 14, Levoča',
      note: 'AI asistent (hovor 42s) • Upsell: pridaný miešaný šalát (+3,20 €)'
    },
    {
      id: 102,
      time: '09:41',
      customer: 'Rezervácia stola • 4 osoby',
      phone: '+421 907 614 220',
      items: 'New Booking: Dnes 18:30 • Stôl č. 4 (nefajčiarska zóna)',
      channel: 'New Booking',
      amount: 0.00,
      status: 'Vybavená',
      address: 'Prevádzka Námestie Majstra Pavla, Levoča',
      note: 'Potvrdené SMS pripomienkou • Predobjednávka: 2x Bresaola, 1x Quattro Formaggi'
    },
    {
      id: 103,
      time: '09:27',
      customer: 'Martin Kováč',
      phone: '421232408736',
      items: '1x Margherita, 1x Royal Crown Cola',
      channel: 'AI Hovor',
      amount: 9.70,
      status: 'Na rozvoze',
      address: 'Dlhá 28, Levoča',
      note: 'AI asistent (hovor 36s) • Upsell: Royal Crown Cola (+3,20 €)'
    },
    {
      id: 104,
      time: '09:24',
      customer: 'Jana Poláková',
      phone: '421232408736',
      items: '1x Funghi',
      channel: 'AI Hovor',
      amount: 7.70,
      status: 'Vybavená',
      address: 'Nová 9, Levoča',
      note: 'AI asistent (hovor 29s) • Bez cibuľky, platba kartou kuriérovi'
    },
    {
      id: 105,
      time: '08:55',
      customer: 'Lukáš Varga',
      phone: '+421 911 408 392',
      items: '1x Ventricina, 1x Mortadella E Pistacio',
      channel: 'Web Online',
      amount: 24.80,
      status: 'V príprave',
      address: 'Francisciho 7, Levoča',
      note: 'Online platba Stripe • Odhadované doručenie 25 min.'
    },
    {
      id: 106,
      time: '00:08',
      customer: 'Peter Šoltés',
      phone: '421232408736',
      items: '1x Hawai',
      channel: 'AI Hovor',
      amount: 11.10,
      status: 'Vybavená',
      address: 'Sídlisko Pri Prameni 12, Levoča',
      note: 'AI nočný príjem objednávky • Extra ananás (+1,50 €)'
    },
    {
      id: 107,
      time: '16:27',
      customer: 'Michal Urban',
      phone: '421232408736',
      items: '1x Tonno',
      channel: 'AI Hovor',
      amount: 8.40,
      status: 'Vybavená',
      address: 'Baštová 5, Levoča',
      note: 'AI asistent (hovor 31s) • Opakovaná obľúbená objednávka zákazníka'
    },
    {
      id: 108,
      time: '16:24',
      customer: 'Zuzana Kráľová',
      phone: '+421 903 882 119',
      items: '1x Panchetta Gorgonzola, 1x Carbonara',
      channel: 'AI Hovor',
      amount: 21.80,
      status: 'Vybavená',
      address: 'Rozvoj 31, Levoča',
      note: 'AI asistent (hovor 51s) • Rozvoz zdarma nad 20 €'
    },
    {
      id: 109,
      time: '16:08',
      customer: 'Dávid Molnár',
      phone: '421232408736',
      items: '1x Tonno',
      channel: 'AI Hovor',
      amount: 8.40,
      status: 'Vybavená',
      address: 'Dlhá 11, Levoča',
      note: 'AI asistent (hovor 27s) • Platba v hotovosti'
    },
    {
      id: 110,
      time: '15:42',
      customer: 'Rezervácia stola • 6 osôb',
      phone: '+421 948 310 504',
      items: 'New Booking: Pi 19:30 • Salónik (narodeninová večera)',
      channel: 'New Booking',
      amount: 0.00,
      status: 'Vybavená',
      address: 'Prevádzka Námestie Majstra Pavla, Levoča',
      note: 'Prijaté cez AI hlasového asistenta • Odoslaná WhatsApp vizitka s menu'
    },
    {
      id: 111,
      time: '14:23',
      customer: 'Web zákazník',
      phone: 'client:web-user-1796073015',
      items: '1x Tonno',
      channel: 'Web Online',
      amount: 8.40,
      status: 'Vybavená',
      address: 'Námestie Majstra Pavla 42, Levoča',
      note: 'Osobný odber na prevádzke • Vybavené za 14 minút'
    },
    {
      id: 112,
      time: '13:50',
      customer: 'Simona Beňová',
      phone: '+421 905 741 628',
      items: '2x Prosciutto Parmigiano, 2x San Pellegrino',
      channel: 'AI Hovor',
      amount: 29.60,
      status: 'Vybavená',
      address: 'Rozvoj 6, Levoča',
      note: 'AI asistent (hovor 48s) • Upsell: 2x nápoj (+5,80 €)'
    },
    {
      id: 113,
      time: '12:35',
      customer: 'Róbert Kmeť',
      phone: '+421 915 229 874',
      items: '1x Milano Napoli, 1x Pepperoni',
      channel: 'Web Online',
      amount: 20.80,
      status: 'Vybavená',
      address: 'Nová 18, Levoča',
      note: 'Obedové menu špička • Doručené za 28 minút'
    },
    {
      id: 114,
      time: '11:48',
      customer: 'Katarína Horváthová',
      phone: '+421 908 553 190',
      items: '1x Quatro Formaggio, 1x Margarita',
      channel: 'AI Hovor',
      amount: 20.80,
      status: 'Vybavená',
      address: 'Francisciho 19, Levoča',
      note: 'AI asistent (hovor 44s) • Požiadavka na nakrájanie na 8 trojuholníkov'
    }
  ];

  let upcomingBookings = [
    { name: 'Tomáš & 3 hostia', time: 'Dnes 18:30', badge: 'Stôl č. 4 • AI Hovor' },
    { name: 'Ing. Petra Líšková (6 osôb)', time: 'Dnes 19:30', badge: 'Salónik • SMS Potvrdené' },
    { name: 'Miroslav Danko (2 osoby)', time: 'Zajtra 12:30', badge: 'Terasa • Web Booking' },
    { name: 'Firemný obed • SpišNet (8 osôb)', time: 'Pi 13:00', badge: 'VIP Stôl • AI Hovor' }
  ];

  /* ------------------------------------------------------------------------
     All 14 Menu Pizzas from Telio Screenshots
     ------------------------------------------------------------------------ */
  let pizzasData = [
    { id: 1, name: 'Margherita', price: 6.50, weight: '500g', orders30d: 68, desc: 'tomat, mozzarella, čerstvá bazalka' },
    { id: 2, name: 'Hawaii', price: 7.90, weight: '500g', orders30d: 44, desc: 'tomat, mozzarella, šunka, ananás' },
    { id: 3, name: 'Salami', price: 7.50, weight: '500g', orders30d: 51, desc: 'tomat, mozzarella, talianska saláma, oregano' },
    { id: 4, name: 'Quattro Formaggi', price: 9.50, weight: '500g', orders30d: 39, desc: 'smotanový základ, mozzarella, gorgonzola, parmezán, eidam' },
    { id: 5, name: 'Bresaola', price: 12.90, weight: '500g', orders30d: 26, desc: 'tomat, mozzarella, sušená hovädzia šunka Bresaola, rukola, sušené paradajky, parmezán' },
    { id: 6, name: 'Prosciutto Parmigiano', price: 11.90, weight: '500g', orders30d: 47, desc: 'tomat, mozzarella, prosciutto crudo, rukola, cherry paradajky, hobliny parmezánu' },
    { id: 7, name: 'Panchetta Gorgonzola', price: 10.90, weight: '500g', orders30d: 31, desc: 'smotanový základ, mozzarella, talianska slanina pancetta, gorgonzola, červená cibuľa' },
    { id: 8, name: 'Pepperoni', price: 9.90, weight: '500g', orders30d: 53, desc: 'tomat, mozzarella, pikantná saláma pepperoni, jalapeno, oregano' },
    { id: 9, name: 'Milano Napoli', price: 10.90, weight: '500g', orders30d: 29, desc: 'tomat, mozzarella fior di latte, saláma Milano, saláma Napoli, čerstvá bazalka' },
    { id: 10, name: 'Ventricina', price: 12.90, weight: '500g', orders30d: 36, desc: 'tomat, mozzarella fior di latte, pikantná saláma Ventricina, chilli, červená cibuľa, oregano' },
    { id: 11, name: 'Carbonara', price: 10.90, weight: '500g', orders30d: 24, desc: 'smotanový základ, mozzarella, slanina guanciale, syr pecorino, vajíčko, čierne korenie' },
    { id: 12, name: 'Margarita', price: 8.90, weight: '500g', orders30d: 19, desc: 'paradajkový základ San Marzano, mozzarella fior di latte, čerstvá bazalka, extra panenský olivový olej' },
    { id: 13, name: 'Quatro Formaggio', price: 11.90, weight: '500g', orders30d: 22, desc: 'smotanový základ, mozzarella fior di latte, gorgonzola, pecorino, parmezán Parmigiano Reggiano' },
    { id: 14, name: 'Mortadella E Pistacio', price: 11.90, weight: '500g', orders30d: 33, desc: 'smotanový základ, pistáciové pesto, mozzarella fior di latte, talianska mortadella, drvené pistácie' }
  ];

  let currentPeriod = '30d';
  let currentPage = 1;
  const PAGE_SIZE = 7;
  let expandedOrderId = null;

  /* ------------------------------------------------------------------------
     1. Render KPI Cards & Stacked Tiers & Sliders
     ------------------------------------------------------------------------ */
  function renderKPIs(periodKey) {
    const d = PERIOD_DATA[periodKey];
    document.getElementById('lblOrders').textContent = 'Objednávky ' + d.labelSuffix;
    document.getElementById('lblRevenue').textContent = 'Obrat ' + d.labelSuffix;
    document.getElementById('lblTopCust').textContent = 'Top zákazník ' + d.labelSuffix;
    document.getElementById('lblUpsell').textContent = 'Upsell ' + d.labelSuffix + ' (AI)';

    document.getElementById('kpiOrders').textContent = d.orders;
    document.getElementById('kpiOrdersTrend').textContent = d.ordersTrend;
    document.getElementById('kpiRevenue').textContent = d.revenue;
    document.getElementById('kpiRevenueTrend').textContent = d.revenueTrend;
    document.getElementById('kpiAvg').textContent = d.avg;
    document.getElementById('lblAvgSub').textContent = d.avgSub;
    document.getElementById('kpiAvgTrend').textContent = d.avgTrend;
    document.getElementById('kpiTopCustomer').textContent = d.topCust;
    document.getElementById('kpiTopCustomerOrders').textContent = d.topCustOrders;
    document.getElementById('kpiUpsell').textContent = d.upsell;
    document.getElementById('kpiUpsellTrend').textContent = d.upsellTrend;

    document.getElementById('salesChartTitle').textContent = d.chartTitle;
    document.getElementById('hourlySub').textContent = d.hourlySub;
    document.getElementById('bestDayLabel').textContent = d.bestDay;

    document.getElementById('tierVoiceRevenue').textContent = d.voiceRev;
    document.getElementById('tierVoiceSub').textContent = d.voiceSub;
    document.getElementById('tierBookingsCount').textContent = d.bookingsCount;
    document.getElementById('tierBookingsSub').textContent = d.bookingsSub;
    document.getElementById('tierSavedHours').textContent = d.savedHours;

    // Channel badges
    const [v, w, b, s] = d.channels;
    document.getElementById('chVoicePct').textContent = v + '%';
    document.getElementById('chWebPct').textContent = w + '%';
    document.getElementById('chBookPct').textContent = b + '%';
    document.getElementById('chSmsPct').textContent = s + '%';

    // Sliders
    d.sliders.forEach((pct, idx) => {
      const n = idx + 1;
      document.getElementById('slVal' + n).textContent = pct.toFixed(1).replace('.', ',') + '%';
      document.getElementById('slBar' + n).style.width = pct + '%';
    });
  }

  /* ------------------------------------------------------------------------
     2. Render Envato-Style Bar + Trend Line Chart (SVG)
     ------------------------------------------------------------------------ */
  function renderDailySalesChart(periodKey) {
    const svg = document.getElementById('dailySalesSvg');
    const series = PERIOD_DATA[periodKey].salesSeries;
    const W = 720;
    const H = 245;
    const padL = 46;
    const padR = 18;
    const padT = 18;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxRev = Math.max(...series.map(s => s.rev)) * 1.15;
    const stepX = plotW / series.length;
    const barW = Math.min(28, Math.max(14, stepX * 0.48));

    let html = '';

    // Horizontal gridlines & Y labels
    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const val = (maxRev / ticks) * (ticks - i);
      const y = padT + (plotH / ticks) * i;
      html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e7edf5" stroke-dasharray="4 4" stroke-width="1"/>`;
      html += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-size="11" font-weight="600" fill="#8796aa">${Math.round(val)} €</text>`;
    }

    // Bars (alternating Envato Deep Navy #13243a and Steel Slate #3b6394 for visual rhythm)
    const linePoints = [];
    series.forEach((pt, i) => {
      const cx = padL + stepX * i + stepX / 2;
      const barH = Math.max(6, (pt.rev / maxRev) * plotH);
      const x = cx - barW / 2;
      const y = padT + plotH - barH;
      const fill = pt.rev >= maxRev * 0.72 ? '#13243a' : (i % 2 === 0 ? '#25466f' : '#567ba9');

      linePoints.push({ x: cx, y: y - 8, pt });

      html += `
        <g class="sales-bar-group" data-idx="${i}" style="cursor:pointer;">
          <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="6" fill="${fill}" opacity="0.93"></rect>
          <text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7a8a9e">${pt.label}</text>
        </g>
      `;
    });

    // Trend polyline + nodes (Envato Data Analysis line overlay)
    if (linePoints.length > 1) {
      const poly = linePoints.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
      html += `<polyline points="${poly}" fill="none" stroke="#13243a" stroke-width="2" stroke-opacity="0.45"/>`;
      linePoints.forEach((p, idx) => {
        html += `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#ffffff" stroke="#13243a" stroke-width="2.2" data-idx="${idx}" class="sales-node" style="cursor:pointer;"/>`;
      });
    }

    svg.innerHTML = html;

    svg.querySelectorAll('[data-idx]').forEach(el => {
      const idx = Number(el.getAttribute('data-idx'));
      const item = series[idx];
      el.addEventListener('mouseenter', evt => {
        showTooltip(evt, `${item.label} • Obrat: ${formatEuro(item.rev)}<br/><span style="opacity:0.8;font-weight:600;">AI hovory: ${item.ai} objednávok</span>`);
      });
      el.addEventListener('mousemove', moveTooltip);
      el.addEventListener('mouseleave', hideTooltip);
    });
  }

  /* ------------------------------------------------------------------------
     3. Render Envato Stepped-Radius Nightingale Rose / Pie Chart
     ------------------------------------------------------------------------ */
  function renderChannelRose(periodKey) {
    const svg = document.getElementById('channelRoseSvg');
    const vals = PERIOD_DATA[periodKey].channels;
    const labels = ['AI Hovor', 'Web Online', 'New Bookings', 'SMS Upsell'];
    const colors = ['#13243a', '#25466f', '#4f75a4', '#9eb7d6'];
    const radii = [86, 76, 68, 60]; // Stepped radius just like Envato "Cashflow" slide!

    const cx = 100;
    const cy = 100;
    const total = vals.reduce((a, b) => a + b, 0);
    let startAngle = -Math.PI / 2;
    let paths = '';

    vals.forEach((val, idx) => {
      const sliceAngle = (val / total) * Math.PI * 2;
      const endAngle = startAngle + sliceAngle;
      const r = radii[idx];

      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      const largeArc = sliceAngle > Math.PI ? 1 : 0;

      const d = [
        `M ${cx} ${cy}`,
        `L ${x1.toFixed(2)} ${y1.toFixed(2)}`,
        `A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
        'Z'
      ].join(' ');

      const midAngle = startAngle + sliceAngle / 2;
      const labelR = r * 0.62;
      const lx = cx + labelR * Math.cos(midAngle);
      const ly = cy + labelR * Math.sin(midAngle);
      const textColor = idx === 3 ? '#13243a' : '#ffffff';

      paths += `
        <g class="rose-slice" data-idx="${idx}" style="cursor:pointer;">
          <path d="${d}" fill="${colors[idx]}" stroke="#ffffff" stroke-width="2.5"></path>
          ${val >= 10 ? `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${textColor}">${val}%</text>` : ''}
        </g>
      `;

      startAngle = endAngle;
    });

    svg.innerHTML = paths;
    svg.querySelectorAll('.rose-slice').forEach(el => {
      const i = Number(el.getAttribute('data-idx'));
      el.addEventListener('mouseenter', evt => {
        showTooltip(evt, `${labels[i]}: ${vals[i]}% podiel`);
      });
      el.addEventListener('mousemove', moveTooltip);
      el.addEventListener('mouseleave', hideTooltip);
    });
  }

  /* ------------------------------------------------------------------------
     4. Render 4-Column Mini Donut Rings (Envato "HR KPI" Slide Style)
     ------------------------------------------------------------------------ */
  function renderMiniDonuts(periodKey) {
    const container = document.getElementById('miniDonutsRow');
    const items = PERIOD_DATA[periodKey].donuts;
    const r = 38;
    const circ = 2 * Math.PI * r;

    container.innerHTML = items
      .map(item => {
        const dash = ((item.pct / 100) * circ).toFixed(1);
        return `
          <article class="card mini-donut-card">
            <div class="mini-donut-title">${item.title}</div>
            <div class="mini-donut-sub">${item.sub}</div>
            <div class="ring-wrap">
              <svg viewBox="0 0 98 98">
                <circle cx="49" cy="49" r="${r}" fill="none" stroke="#e8eff8" stroke-width="11"></circle>
                <circle cx="49" cy="49" r="${r}" fill="none" stroke="${item.color}" stroke-width="11"
                  stroke-linecap="round" stroke-dasharray="${dash} ${circ.toFixed(1)}"></circle>
              </svg>
              <div class="ring-center">${item.pct}%</div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     5. Render Hourly Orders Heatmap (Po-Ne x 10:00-22:00)
     ------------------------------------------------------------------------ */
  function renderHourlyHeatmap(periodKey) {
    const grid = document.getElementById('hourlyHeatmapGrid');
    const scale = PERIOD_DATA[periodKey].heatmapScale;

    let html = '<div></div>';
    HOURS_HEADER.forEach(h => {
      html += `<div class="hm-hour-label">${h}</div>`;
    });

    BASE_HOURLY_MATRIX.forEach(row => {
      html += `<div class="hm-day-label">${row.day}</div>`;
      row.vals.forEach((baseVal, hIdx) => {
        const v = Math.round(baseVal * scale);
        let lvl = 0;
        if (v >= 14) lvl = 4;
        else if (v >= 8) lvl = 3;
        else if (v >= 4) lvl = 2;
        else if (v >= 1) lvl = 1;

        html += `<div class="hm-cell hm-lvl-${lvl}" data-day="${row.day}" data-hour="${HOURS_HEADER[hIdx]}" data-val="${v}">${v > 0 ? v : ''}</div>`;
      });
    });

    grid.innerHTML = html;

    grid.querySelectorAll('.hm-cell').forEach(cell => {
      cell.addEventListener('mouseenter', evt => {
        const day = cell.getAttribute('data-day');
        const hour = cell.getAttribute('data-hour');
        const val = cell.getAttribute('data-val');
        showTooltip(evt, `${day} ${hour} • ${val} objednávok`);
      });
      cell.addEventListener('mousemove', moveTooltip);
      cell.addEventListener('mouseleave', hideTooltip);
    });
  }

  /* ------------------------------------------------------------------------
     6. Render Levoča Delivery Street Heatmap
     ------------------------------------------------------------------------ */
  function renderLevocaMap(periodKey) {
    const container = document.getElementById('levocaPinsContainer');
    const streets = PERIOD_DATA[periodKey].streets;

    document.getElementById('mapTotalLoc').textContent = String(streets.length);
    document.getElementById('mapTopLoc').textContent = streets[0].name;

    container.innerHTML = streets
      .map((st, idx) => `
        <div class="map-hotspot ${st.level}" style="left: ${st.x}%; top: ${st.y}%;" data-idx="${idx}">
          <span class="hotspot-tag">${st.name} <strong>${st.count}×</strong></span>
          <span class="hotspot-pulse"></span>
        </div>
      `)
      .join('');

    container.querySelectorAll('.map-hotspot').forEach(pin => {
      const st = streets[Number(pin.getAttribute('data-idx'))];
      pin.addEventListener('mouseenter', evt => {
        showTooltip(evt, `Ulica ${st.name}, Levoča<br/><span style="opacity:0.82;">Počet rozvozov: ${st.count}×</span>`);
      });
      pin.addEventListener('mousemove', moveTooltip);
      pin.addEventListener('mouseleave', hideTooltip);
    });
  }

  /* ------------------------------------------------------------------------
     7. Render Orders & Bookings Table with Search, Filter, Expand & Pagination
     ------------------------------------------------------------------------ */
  function getFilteredOrders() {
    const q = (document.getElementById('orderSearchInput').value || '').trim().toLowerCase();
    const status = document.getElementById('orderStatusFilter').value;

    return ordersData.filter(o => {
      const matchesStatus = status === 'all' || o.status === status;
      const matchesQuery =
        !q ||
        o.customer.toLowerCase().includes(q) ||
        o.phone.toLowerCase().includes(q) ||
        o.items.toLowerCase().includes(q) ||
        o.address.toLowerCase().includes(q) ||
        o.channel.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }

  function statusClass(status) {
    if (status === 'Na rozvoze') return 'rozvoz';
    if (status === 'V príprave') return 'priprava';
    return 'vybavena';
  }

  function renderOrdersTable() {
    const tbody = document.getElementById('ordersTableBody');
    const pagination = document.getElementById('ordersPagination');
    const filtered = getFilteredOrders();

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * PAGE_SIZE;
    const pageItems = filtered.slice(start, start + PAGE_SIZE);

    document.getElementById('ordersCountLabel').textContent =
      `Zobrazujem ${pageItems.length} z ${filtered.length} záznamov`;

    if (pageItems.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 28px; color: var(--text-muted);">Žiadne objednávky pre zvolený filter.</td></tr>`;
    } else {
      tbody.innerHTML = pageItems
        .map(order => {
          const isExp = expandedOrderId === order.id;
          const amountStr = order.amount > 0 ? formatEuro(order.amount) : 'Rezervácia';
          return `
            <tr class="order-row ${isExp ? 'expanded' : ''}" data-order-id="${order.id}">
              <td class="order-time">${order.time}</td>
              <td>
                <div class="customer-cell">
                  <span class="customer-name">${order.customer}</span>
                  <span class="customer-phone">${order.phone}</span>
                </div>
              </td>
              <td class="pizza-items">${order.items}</td>
              <td><span class="channel-tag">${order.channel}</span></td>
              <td class="order-price">${amountStr}</td>
              <td><span class="status-badge ${statusClass(order.status)}">${order.status}</span></td>
              <td style="text-align:right;"><span class="expand-chevron">▾</span></td>
            </tr>
            ${
              isExp
                ? `<tr class="order-detail-row">
                     <td colspan="7">
                       <div class="detail-flex">
                         <span><strong>Adresa / Stôl:</strong> ${order.address}</span>
                         <span><strong>Detail AI systému:</strong> ${order.note}</span>
                       </div>
                     </td>
                   </tr>`
                : ''
            }
          `;
        })
        .join('');
    }

    tbody.querySelectorAll('.order-row').forEach(row => {
      row.addEventListener('click', () => {
        const id = Number(row.getAttribute('data-order-id'));
        expandedOrderId = expandedOrderId === id ? null : id;
        renderOrdersTable();
      });
    });

    // Pagination buttons
    let pagHtml = `<button class="page-btn" type="button" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>Predošlé</button>`;
    for (let p = 1; p <= totalPages; p++) {
      pagHtml += `<button class="page-btn ${p === currentPage ? 'active' : ''}" type="button" data-page="${p}">${p}</button>`;
    }
    pagHtml += `<button class="page-btn" type="button" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Ďalšie</button>`;
    pagination.innerHTML = pagHtml;

    pagination.querySelectorAll('.page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        currentPage = Number(btn.getAttribute('data-page'));
        renderOrdersTable();
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Render All 14 Pizza Menu Cards + Edit / Add / Delete Interactions
     ------------------------------------------------------------------------ */
  function renderPizzaMenu() {
    const grid = document.getElementById('pizzaMenuGrid');
    grid.innerHTML = pizzasData
      .map(
        p => `
        <article class="card pizza-card">
          <div>
            <div class="pizza-head">
              <h3 class="pizza-name">${p.name}</h3>
              <span class="pizza-price">${formatEuro(p.price)}</span>
            </div>
            <div class="pizza-badges-row">
              <span class="weight-pill">${p.weight}</span>
              <span class="orders-count-pill">${p.orders30d}× za 30 dní</span>
            </div>
            <p class="pizza-ingredients" style="margin-top: 12px;">${p.desc}</p>
          </div>

          <div class="pizza-actions">
            <button class="btn-icon-del" type="button" data-del-id="${p.id}" title="Odstrániť položku" aria-label="Odstrániť ${p.name}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                <path d="M10 11v6M14 11v6"></path>
              </svg>
            </button>
            <button class="btn-edit" type="button" data-edit-id="${p.id}">Upraviť</button>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('[data-edit-id]').forEach(btn => {
      btn.addEventListener('click', () => openPizzaModal(Number(btn.getAttribute('data-edit-id'))));
    });

    grid.querySelectorAll('[data-del-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-del-id'));
        pizzasData = pizzasData.filter(item => item.id !== id);
        renderPizzaMenu();
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Modals: Pizza Add/Edit & New Bookings System
     ------------------------------------------------------------------------ */
  const pizzaModal = document.getElementById('pizzaModal');
  const bookingModal = document.getElementById('bookingModal');

  function openPizzaModal(editId) {
    const titleEl = document.getElementById('pizzaModalTitle');
    const idInput = document.getElementById('pizzaEditId');
    const nameInput = document.getElementById('pizzaNameInput');
    const priceInput = document.getElementById('pizzaPriceInput');
    const weightInput = document.getElementById('pizzaWeightInput');
    const descInput = document.getElementById('pizzaDescInput');

    if (editId) {
      const item = pizzasData.find(p => p.id === editId);
      if (!item) return;
      titleEl.innerHTML = 'Upraviť <span class="accent">Položku</span>';
      idInput.value = String(item.id);
      nameInput.value = item.name;
      priceInput.value = item.price.toFixed(2);
      weightInput.value = item.weight;
      descInput.value = item.desc;
    } else {
      titleEl.innerHTML = 'Pridať <span class="accent">Novú Položku</span>';
      idInput.value = '';
      nameInput.value = '';
      priceInput.value = '9.90';
      weightInput.value = '500g';
      descInput.value = '';
    }
    pizzaModal.classList.add('open');
  }

  document.getElementById('addPizzaBtn').addEventListener('click', () => openPizzaModal(null));
  document.getElementById('closePizzaModalBtn').addEventListener('click', () => pizzaModal.classList.remove('open'));

  document.getElementById('pizzaForm').addEventListener('submit', evt => {
    evt.preventDefault();
    const editId = Number(document.getElementById('pizzaEditId').value);
    const name = document.getElementById('pizzaNameInput').value.trim();
    const price = parseFloat(document.getElementById('pizzaPriceInput').value) || 0;
    const weight = document.getElementById('pizzaWeightInput').value.trim() || '500g';
    const desc = document.getElementById('pizzaDescInput').value.trim();

    if (editId) {
      pizzasData = pizzasData.map(p => (p.id === editId ? { ...p, name, price, weight, desc } : p));
    } else {
      const nextId = pizzasData.reduce((m, p) => Math.max(m, p.id), 0) + 1;
      pizzasData.unshift({ id: nextId, name, price, weight, orders30d: 1, desc });
    }
    pizzaModal.classList.remove('open');
    renderPizzaMenu();
  });

  function renderUpcomingBookingsModal() {
    const list = document.getElementById('upcomingBookingsList');
    list.innerHTML = upcomingBookings
      .map(
        b => `
        <div class="pill-row">
          <span class="pill-row-left"><span class="pill-chevron">›</span> ${b.name} <span style="color:var(--text-muted);font-weight:600;">(${b.time})</span></span>
          <span class="pill-badge">${b.badge}</span>
        </div>
      `
      )
      .join('');
  }

  document.getElementById('openBookingModalBtn').addEventListener('click', () => {
    renderUpcomingBookingsModal();
    bookingModal.classList.add('open');
  });

  document.getElementById('closeBookingModalBtn').addEventListener('click', () => {
    bookingModal.classList.remove('open');
  });

  document.getElementById('newBookingForm').addEventListener('submit', evt => {
    evt.preventDefault();
    const name = document.getElementById('bkName').value.trim();
    const time = document.getElementById('bkTime').value.trim();
    const guests = Number(document.getElementById('bkGuests').value) || 2;

    upcomingBookings.unshift({
      name: `${name} (${guests} os.)`,
      time: `Dnes ${time}`,
      badge: 'Nová • Potvrdená'
    });

    ordersData.unshift({
      id: Date.now(),
      time: time,
      customer: `Rezervácia • ${name}`,
      phone: `${guests} osôb`,
      items: `New Booking: Dnes ${time} • Rezervácia stola pre ${guests} hostí`,
      channel: 'New Booking',
      amount: 0,
      status: 'Vybavená',
      address: 'Prevádzka Námestie Majstra Pavla, Levoča',
      note: 'Vytvorené manuálne v dashboarde • SMS potvrdenie odoslané'
    });

    document.getElementById('bkName').value = '';
    renderUpcomingBookingsModal();
    currentPage = 1;
    renderOrdersTable();
  });

  [pizzaModal, bookingModal].forEach(modal => {
    modal.addEventListener('click', evt => {
      if (evt.target === modal) modal.classList.remove('open');
    });
  });

  /* ------------------------------------------------------------------------
     10. Global Period Sync, Section Tabs & Live Clock
     ------------------------------------------------------------------------ */
  function setPeriod(periodKey) {
    currentPeriod = periodKey;

    document.querySelectorAll('[data-period]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-period') === periodKey);
    });

    renderKPIs(periodKey);
    renderDailySalesChart(periodKey);
    renderChannelRose(periodKey);
    renderMiniDonuts(periodKey);
    renderHourlyHeatmap(periodKey);
    renderLevocaMap(periodKey);
  }

  document.querySelectorAll('[data-period]').forEach(btn => {
    btn.addEventListener('click', () => setPeriod(btn.getAttribute('data-period')));
  });

  document.querySelectorAll('.tab-btn[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view');
      document.querySelectorAll('.tab-btn[data-view]').forEach(b => b.classList.toggle('active', b === btn));

      document.querySelectorAll('[data-section]').forEach(sec => {
        const secType = sec.getAttribute('data-section');
        const visible = view === 'all' || secType === view;
        sec.classList.toggle('view-hidden', !visible);
      });
    });
  });

  document.getElementById('orderSearchInput').addEventListener('input', () => {
    currentPage = 1;
    renderOrdersTable();
  });

  document.getElementById('orderStatusFilter').addEventListener('change', () => {
    currentPage = 1;
    renderOrdersTable();
  });

  document.querySelectorAll('#langSwitch span').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('#langSwitch span').forEach(s => s.classList.toggle('active', s === el));
    });
  });

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const el = document.getElementById('liveTimestamp');
    if (el) el.textContent = `${hh}:${mm}:${ss}`;
  }

  // Initial render
  updateClock();
  setInterval(updateClock, 15000);
  setPeriod('30d');
  renderOrdersTable();
  renderPizzaMenu();
})();
