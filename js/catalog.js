/* ============================================================
   Каталог моделей «ВиК»
   Цены — рекомендуемая розничная (РРЦ). Монтаж считается отдельно.
   Поля:
     kind  — split (сплит-система), multi-out (наружный блок мульти),
             multi-in (внутренний блок мульти), vent (вентиляция)
     klass — класс мощности для сплитов (7, 9, 12, 18, 24), иначе null
   ============================================================ */
window.VIK_CATALOG = [
  /* --- Ferrum --- */
  { brand: 'Ferrum', series: 'TITAN inverter (завод AUX)', kind: 'split', klass: 7, model: 'IFIS07VR1', price: 35100 },

  /* --- Ballu --- */
  { brand: 'Ballu', series: 'Lagoon ION DC inverter (завод Midea)', kind: 'split', klass: 7, model: 'BSDI-07HN8', price: 32390 },
  { brand: 'Ballu', series: 'Lagoon ION DC inverter (завод Midea)', kind: 'split', klass: 9, model: 'BSDI-09HN8', price: 33990 },
  { brand: 'Ballu', series: 'Lagoon ION DC inverter (завод Midea)', kind: 'split', klass: 12, model: 'BSDI-12HN8', price: 41690 },
  { brand: 'Ballu', series: 'Lagoon ION DC inverter (завод Midea)', kind: 'split', klass: 18, model: 'BSDI-18HN8', price: 76690 },

  /* --- ISHIMATSU --- */
  { brand: 'ISHIMATSU', series: 'Osaka on/off', kind: 'split', klass: 7, model: 'AVK-07H', price: 25800 },
  { brand: 'ISHIMATSU', series: 'Osaka on/off', kind: 'split', klass: 9, model: 'AVK-09H', price: 30300 },
  { brand: 'ISHIMATSU', series: 'Osaka on/off', kind: 'split', klass: 12, model: 'AVK-12H', price: 40500 },
  { brand: 'ISHIMATSU', series: 'Osaka on/off', kind: 'split', klass: 18, model: 'AVK-18H', price: 65000 },

  /* --- Energolux: Basel --- */
  { brand: 'Energolux', series: 'Basel on/off', kind: 'split', klass: 7, model: 'ESAS07B_A', price: 24800 },
  { brand: 'Energolux', series: 'Basel on/off', kind: 'split', klass: 9, model: 'ESAS09B_A', price: 26700 },
  { brand: 'Energolux', series: 'Basel on/off', kind: 'split', klass: 12, model: 'ESAS12B_A', price: 36500 },
  { brand: 'Energolux', series: 'Basel on/off', kind: 'split', klass: 18, model: 'ESAS18B_A', price: 59400 },

  /* --- Energolux: Zurich 6 --- */
  { brand: 'Energolux', series: 'ZURICH 6 DC inverter', kind: 'split', klass: 7, model: 'SAS07Z6-AI', price: 32800 },
  { brand: 'Energolux', series: 'ZURICH 6 DC inverter', kind: 'split', klass: 9, model: 'SAS09Z6-AI', price: 36300 },
  { brand: 'Energolux', series: 'ZURICH 6 DC inverter', kind: 'split', klass: 12, model: 'SAS12Z6-AI', price: 43600 },
  { brand: 'Energolux', series: 'ZURICH 6 DC inverter', kind: 'split', klass: 18, model: 'SAS18Z6-AI', price: 78100 },

  /* --- Energolux: Davos Pro --- */
  { brand: 'Energolux', series: 'DAVOS PRO (завод Midea)', kind: 'split', klass: 7, model: 'SAS07R2-AI', price: 37700 },
  { brand: 'Energolux', series: 'DAVOS PRO (завод Midea)', kind: 'split', klass: 9, model: 'SAS09R2-AI', price: 40800 },
  { brand: 'Energolux', series: 'DAVOS PRO (завод Midea)', kind: 'split', klass: 12, model: 'SAS12R2-AI', price: 49800 },

  /* --- Energolux: Geneva G5 --- */
  { brand: 'Energolux', series: 'Geneva G4/G5', kind: 'split', klass: 7, model: 'SAS07G4', price: 47500 },
  { brand: 'Energolux', series: 'Geneva G4/G5', kind: 'split', klass: 7, model: 'SAS07G5', price: 51700 },
  { brand: 'Energolux', series: 'Geneva G4/G5', kind: 'split', klass: 9, model: 'SAS09G5', price: 53100 },
  { brand: 'Energolux', series: 'Geneva G4/G5', kind: 'split', klass: 12, model: 'SAS12G5', price: 56700 },
  { brand: 'Energolux', series: 'Geneva G4/G5', kind: 'split', klass: 18, model: 'SAS18G5', price: 92400 },

  /* --- Energolux: Glarus --- */
  { brand: 'Energolux', series: 'Glarus DC inverter, A', kind: 'split', klass: 7, model: 'ESAS07GL1_HDC', price: 33500 },
  { brand: 'Energolux', series: 'Glarus DC inverter, A', kind: 'split', klass: 9, model: 'ESAS09GL1_HDC', price: 37500 },
  { brand: 'Energolux', series: 'Glarus DC inverter, A', kind: 'split', klass: 12, model: 'ESAS12GL1_HDC', price: 44900 },
  { brand: 'Energolux', series: 'Glarus DC inverter, A', kind: 'split', klass: 18, model: 'ESAS18GL1_HDC', price: 77700 },

  /* --- Energolux: Bern LE --- */
  { brand: 'Energolux', series: 'Bern LE inverter, A++', kind: 'split', klass: 24, model: 'SAS24BN3-AI', price: 82500 },

  /* --- Haier: Spirit on/off --- */
  { brand: 'Haier', series: 'SPIRIT on/off', kind: 'split', klass: 7, model: 'HSU-07HSL', price: 29800 },
  { brand: 'Haier', series: 'SPIRIT on/off', kind: 'split', klass: 9, model: 'HSU-09HSL', price: 32900 },
  { brand: 'Haier', series: 'SPIRIT on/off', kind: 'split', klass: 12, model: 'HSU-12HSL', price: 41800 },
  { brand: 'Haier', series: 'SPIRIT on/off', kind: 'split', klass: 18, model: 'HSU-18HSL', price: 67700 },

  /* --- Haier: Quantum on/off --- */
  { brand: 'Haier', series: 'QUANTUM on/off', kind: 'split', klass: 7, model: 'HSU-07HQJ103/R3-W', price: 26900 },
  { brand: 'Haier', series: 'QUANTUM on/off', kind: 'split', klass: 9, model: 'HSU-09HQJ103/R3-W', price: 29900 },
  { brand: 'Haier', series: 'QUANTUM on/off', kind: 'split', klass: 12, model: 'HSU-12HQJ103/R3-W', price: 39700 },
  { brand: 'Haier', series: 'QUANTUM on/off', kind: 'split', klass: 18, model: 'HSU-18HQJ103/R3-W', price: 62900 },

  /* --- Haier: Quantum DC --- */
  { brand: 'Haier', series: 'QUANTUM DC inverter', kind: 'split', klass: 7, model: 'AS20HQJ2-W', price: 41200 },
  { brand: 'Haier', series: 'QUANTUM DC inverter', kind: 'split', klass: 9, model: 'AS25HQJ2-W', price: 44700 },
  { brand: 'Haier', series: 'QUANTUM DC inverter', kind: 'split', klass: 12, model: 'AS35HQJ2-W', price: 51300 },
  { brand: 'Haier', series: 'QUANTUM DC inverter', kind: 'split', klass: 18, model: 'AS50HQJ2-W', price: 78600 },

  /* --- Haier: Spirit inverter --- */
  { brand: 'Haier', series: 'SPIRIT DC inverter', kind: 'split', klass: 7, model: 'AS20HSL', price: 43700 },
  { brand: 'Haier', series: 'SPIRIT DC inverter', kind: 'split', klass: 9, model: 'AS25HSL', price: 46600 },
  { brand: 'Haier', series: 'SPIRIT DC inverter', kind: 'split', klass: 12, model: 'AS35HSL', price: 53400 },
  { brand: 'Haier', series: 'SPIRIT DC inverter', kind: 'split', klass: 18, model: 'AS50HSL', price: 84000 },

  /* --- Haier: Flexis --- */
  { brand: 'Haier', series: 'Flexis DC inverter', kind: 'split', klass: 9, model: 'AS25S2SF3-W', price: 87800 },
  { brand: 'Haier', series: 'Flexis DC inverter', kind: 'split', klass: 12, model: 'AS35S2SF3-W', price: 100500 },

  /* --- Hisense: Zoom 2.0 --- */
  { brand: 'Hisense', series: 'ZOOM 2.0 DC inverter, Wi-Fi', kind: 'split', klass: 7, model: 'AS-07UW4RYRKB01', price: 30490 },
  { brand: 'Hisense', series: 'ZOOM 2.0 DC inverter, Wi-Fi', kind: 'split', klass: 9, model: 'AS-09UW4RYRKB06', price: 34290 },
  { brand: 'Hisense', series: 'ZOOM 2.0 DC inverter, Wi-Fi', kind: 'split', klass: 12, model: 'AS-13UW4RYRKB05', price: 42190 },
  { brand: 'Hisense', series: 'ZOOM 2.0 DC inverter, Wi-Fi', kind: 'split', klass: 18, model: 'AS-18UW4RMSKB02', price: 70790 },

  /* --- Hisense: Vibe --- */
  { brand: 'Hisense', series: 'VIBE', kind: 'split', klass: 7, model: 'AS-07UW4RYRHB00', price: 34490 },
  { brand: 'Hisense', series: 'VIBE', kind: 'split', klass: 9, model: 'AS-10UW4RYRHB05', price: 37890 },
  { brand: 'Hisense', series: 'VIBE', kind: 'split', klass: 12, model: 'AS-13UW4RYRHB04', price: 45890 },

  /* --- Мультисплит Energolux --- */
  { brand: 'Energolux', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: 'ESAM14M2 (2 комнаты)', price: 70600 },
  { brand: 'Energolux', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: 'ESAM18M2 (2 комнаты)', price: 78200 },
  { brand: 'Energolux', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: 'ESAM21M3 (3 комнаты)', price: 98400 },
  { brand: 'Energolux', series: 'Мультисплит — внутренние блоки', kind: 'multi-in', klass: 7, model: 'ESAS07M3', price: 19000 },
  { brand: 'Energolux', series: 'Мультисплит — внутренние блоки', kind: 'multi-in', klass: 9, model: 'ESAS09M3', price: 19300 },
  { brand: 'Energolux', series: 'Мультисплит — внутренние блоки', kind: 'multi-in', klass: 12, model: 'ESAS12M3', price: 20600 },
  { brand: 'Energolux', series: 'Мультисплит — внутренние блоки', kind: 'multi-in', klass: 18, model: 'ESAS18M3', price: 27700 },

  /* --- Мультисплит Haier --- */
  { brand: 'Haier', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: '2U40S2SM2FA (2 комнаты)', price: 73300 },
  { brand: 'Haier', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: '2U50S2SM2FA (2 комнаты)', price: 89300 },
  { brand: 'Haier', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: '3U55S2SR5FA (3 комнаты)', price: 130100 },
  { brand: 'Haier', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: '3U70S2SR5FA (3 комнаты)', price: 143900 },
  { brand: 'Haier', series: 'Мультисплит — внутренние блоки SPIRIT-M', kind: 'multi-in', klass: 7, model: 'AS20SS1HRA-M', price: 22600 },
  { brand: 'Haier', series: 'Мультисплит — внутренние блоки SPIRIT-M', kind: 'multi-in', klass: 9, model: 'AS25SS1HRA-M', price: 23800 },
  { brand: 'Haier', series: 'Мультисплит — внутренние блоки SPIRIT-M', kind: 'multi-in', klass: 12, model: 'AS35SS1HRA-M', price: 25500 },

  /* --- Мультисплит Hisense --- */
  { brand: 'Hisense', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: 'AMW2-14U4RGC (2 комнаты)', price: 67990 },
  { brand: 'Hisense', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: 'AMW2-18U4RXC (2 комнаты)', price: 73790 },
  { brand: 'Hisense', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: 'AMW3-18U4RJC (3 комнаты)', price: 101490 },
  { brand: 'Hisense', series: 'Мультисплит — наружные блоки', kind: 'multi-out', klass: null, model: 'AMW3-24U4RJC (3 комнаты)', price: 104900 },
  { brand: 'Hisense', series: 'Мультисплит — внутренние блоки ZOOM FM, Wi-Fi', kind: 'multi-in', klass: 7, model: 'AMS-07UW4RMRKB00', price: 18690 },
  { brand: 'Hisense', series: 'Мультисплит — внутренние блоки ZOOM FM, Wi-Fi', kind: 'multi-in', klass: 9, model: 'AMS-09UW4RMRKB00', price: 19090 },
  { brand: 'Hisense', series: 'Мультисплит — внутренние блоки ZOOM FM, Wi-Fi', kind: 'multi-in', klass: 12, model: 'AMS-12UW4RXRKB00', price: 20790 },
  { brand: 'Hisense', series: 'Мультисплит — внутренние блоки ZOOM FM, Wi-Fi', kind: 'multi-in', klass: 18, model: 'AMS-18UW4RXSKB01', price: 25490 },

  /* --- Приточные установки BREEZART --- */
  { brand: 'BREEZART', series: 'Lux — приточные установки', kind: 'vent', klass: null, model: '300 Lux EZ3-PF', price: 224200 },
  { brand: 'BREEZART', series: 'Lux — приточные установки', kind: 'vent', klass: null, model: '550 Lux EZP5,4-PF', price: 260400 },
  { brand: 'BREEZART', series: 'Lite — приточные установки', kind: 'vent', klass: null, model: '300 Lite EZP5,4-PF', price: 184500 },
  { brand: 'BREEZART', series: 'Lite — приточные установки', kind: 'vent', klass: null, model: '550 Lite EZP5,4-PF', price: 194300 }
];
