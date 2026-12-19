/* HelioGrid mock plant data — same shape as HTML/assets/js/data.js.
   Replace these values (or fetch from your SCADA historian) to connect
   real telemetry. Keys must stay stable: views and main.js read them. */
module.exports = {
  "plant": {
    "name": "Aurora Industrial Solar Plant",
    "shortName": "Aurora Plant",
    "capacityKwp": 1200,
    "inverterKw": 1000,
    "modules": 2400,
    "moduleWp": 500,
    "strings": 120,
    "mpptInputs": 48,
    "inverters": 4,
    "bessKwh": 500,
    "bessKw": 250,
    "commissioned": "March 2024",
    "timezoneLabel": "WIB (UTC+7)"
  },
  "snapshot": {
    "timeLabel": "11:42",
    "pvDcKw": 955.1,
    "pvAcKw": 942.8,
    "inverterEffPct": 98.7,
    "loadKw": 762.8,
    "bessChargeKw": 180,
    "gridExportKw": 0,
    "gridImportKw": 0,
    "irradiance": 982,
    "ambientC": 33.1,
    "moduleC": 48.6,
    "windMs": 2.4,
    "humidityPct": 58,
    "energyTodayKwh": 2568.4,
    "forecastTodayKwh": 5925,
    "energyYesterdayKwh": 5412,
    "prYesterdayPct": 83.4,
    "prTodayPct": 82.1,
    "co2TodayT": 2.05,
    "co2LifetimeT": 1284,
    "selfConsumptionPct": 94.2,
    "availabilityPct": 99.2
  },
  "bess": {
    "socPct": 86,
    "storedKwh": 430,
    "sohPct": 98.2,
    "cycles": 214,
    "cellTempC": 27.4,
    "hvacSupplyC": 24.5,
    "hvacReturnC": 29.8,
    "chillerLoadPct": 62,
    "racks": [
      {
        "id": "BESS-01",
        "soc": 87,
        "kwh": 108.8,
        "voltage": 768.4,
        "tempC": 26.8,
        "deltaMv": 18,
        "cycles": 212,
        "status": "Optimal"
      },
      {
        "id": "BESS-02",
        "soc": 86,
        "kwh": 107.5,
        "voltage": 768.1,
        "tempC": 27.1,
        "deltaMv": 21,
        "cycles": 214,
        "status": "Optimal"
      },
      {
        "id": "BESS-03",
        "soc": 84,
        "kwh": 105,
        "voltage": 767.6,
        "tempC": 28.9,
        "deltaMv": 42,
        "cycles": 219,
        "status": "Cell delta warning"
      },
      {
        "id": "BESS-04",
        "soc": 87,
        "kwh": 108.7,
        "voltage": 768.5,
        "tempC": 26.5,
        "deltaMv": 16,
        "cycles": 211,
        "status": "Optimal"
      }
    ],
    "socCurve": {
      "labels": [
        "00:00",
        "02:00",
        "04:00",
        "06:00",
        "08:00",
        "09:30",
        "11:42",
        "13:00",
        "14:30",
        "16:00",
        "18:00",
        "19:30",
        "21:00",
        "23:00"
      ],
      "actual": [
        41,
        39,
        37,
        32,
        48,
        67,
        86,
        null,
        null,
        null,
        null,
        null,
        null,
        null
      ],
      "forecast": [
        null,
        null,
        null,
        null,
        null,
        null,
        86,
        94,
        100,
        97,
        82,
        61,
        44,
        40
      ]
    }
  },
  "inverters": [
    {
      "id": "INV-01",
      "dcKw": 241.3,
      "acKw": 238.4,
      "effPct": 98.8,
      "tempC": 41.2,
      "mppt": "12 / 12",
      "status": "Optimal"
    },
    {
      "id": "INV-02",
      "dcKw": 239.5,
      "acKw": 236.1,
      "effPct": 98.6,
      "tempC": 42,
      "mppt": "12 / 12",
      "status": "Optimal"
    },
    {
      "id": "INV-03",
      "dcKw": 237.8,
      "acKw": 234.9,
      "effPct": 98.8,
      "tempC": 41.6,
      "mppt": "12 / 12",
      "status": "Optimal"
    },
    {
      "id": "INV-04",
      "dcKw": 236.5,
      "acKw": 233.4,
      "effPct": 98.7,
      "tempC": 43.1,
      "mppt": "12 / 12",
      "status": "Optimal"
    }
  ],
  "generationToday": {
    "labels": [
      "06:00",
      "07:00",
      "08:00",
      "09:00",
      "10:00",
      "11:00",
      "11:42",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00"
    ],
    "generationKw": [
      42,
      172,
      398,
      618,
      752,
      815,
      942.8,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "forecastKw": [
      null,
      null,
      null,
      null,
      null,
      null,
      942.8,
      798,
      672,
      468,
      252,
      88,
      8
    ],
    "irradiance": [
      118,
      342,
      618,
      806,
      912,
      958,
      982,
      905,
      812,
      618,
      398,
      164,
      22
    ]
  },
  "energyMixToday": {
    "labels": [
      "Direct load",
      "BESS charging",
      "Grid export"
    ],
    "kwh": [
      1984.4,
      584,
      0
    ]
  },
  "alerts": [
    {
      "id": "A-1042",
      "level": "warning",
      "icon": "bi-cloud-sun",
      "time": "11:18",
      "title": "Partial shading on STR-037 (Block B)",
      "detail": "Output 6.42 kW vs 7.96 kW expected (-19.3%). Bypass diodes active on modules P07–P09. Likely shadow from the new vent stack.",
      "action": "Open panel detail",
      "href": "panel-detail.html"
    },
    {
      "id": "A-1043",
      "level": "warning",
      "icon": "bi-droplet-half",
      "time": "10:47",
      "title": "Soiling loss rising on STR-058 (Block C)",
      "detail": "Deviation -11.8% against Block C median. Soiling sensor reads 3.1% (cleaning threshold 5%). Schedule inspection this week.",
      "action": "View strings",
      "href": "solar-arrays.html"
    },
    {
      "id": "A-1044",
      "level": "info",
      "icon": "bi-battery-half",
      "time": "09:32",
      "title": "Cell voltage delta 42 mV on BESS-03",
      "detail": "Above the 30 mV balancing threshold. BMS balancing is active; rack remains in service at full charge rate.",
      "action": "Open BESS",
      "href": "battery-storage.html"
    }
  ],
  "blocks": [
    {
      "id": "A",
      "name": "Rooftop Block A",
      "strings": 36,
      "kw": 289.4,
      "status": "Optimal"
    },
    {
      "id": "B",
      "name": "Rooftop Block B",
      "strings": 32,
      "kw": 248.7,
      "status": "1 shaded string"
    },
    {
      "id": "C",
      "name": "Carport Canopy C",
      "strings": 28,
      "kw": 219.8,
      "status": "Soiling watch"
    },
    {
      "id": "D",
      "name": "Ground Mount D",
      "strings": 24,
      "kw": 197.2,
      "status": "Optimal"
    }
  ],
  "billing": {
    "tariffName": "PLN I-3 (industrial, >200 kVA)",
    "tariffIdr": 1445,
    "exportCreditPct": 65,
    "fxIdrPerUsd": 16000,
    "months": [
      {
        "period": "August 2026",
        "consumption": 292400,
        "generated": 158900,
        "selfConsumed": 149200,
        "exported": 9700,
        "imported": 143200,
        "status": "Settled"
      },
      {
        "period": "September 2026",
        "consumption": 284100,
        "generated": 151300,
        "selfConsumed": 142600,
        "exported": 8700,
        "imported": 141500,
        "status": "Settled"
      },
      {
        "period": "October 2026",
        "consumption": 289600,
        "generated": 146800,
        "selfConsumed": 138900,
        "exported": 7900,
        "imported": 150700,
        "status": "Settled"
      },
      {
        "period": "November 2026",
        "consumption": 281300,
        "generated": 141200,
        "selfConsumed": 133400,
        "exported": 7800,
        "imported": 147900,
        "status": "Settled"
      },
      {
        "period": "December 2026 (1–19)",
        "consumption": 176800,
        "generated": 88450,
        "selfConsumed": 83620,
        "exported": 4830,
        "imported": 93180,
        "status": "In progress"
      }
    ]
  },
  "roiDefaults": {
    "capacityKwp": 1200,
    "capexPerKwpIdr": 12000000,
    "yieldKwhPerKwp": 1450,
    "tariffIdr": 1445,
    "selfConsumptionPct": 94,
    "exportCreditPct": 65,
    "degradationPct": 0.5,
    "omPctOfCapex": 1,
    "tariffEscalationPct": 3,
    "years": 25
  },
  "reports": {
    "dailyLabels": [
      "Dec 6",
      "Dec 7",
      "Dec 8",
      "Dec 9",
      "Dec 10",
      "Dec 11",
      "Dec 12",
      "Dec 13",
      "Dec 14",
      "Dec 15",
      "Dec 16",
      "Dec 17",
      "Dec 18",
      "Dec 19"
    ],
    "dailyKwh": [
      4520,
      4810,
      3980,
      5120,
      5340,
      4760,
      4410,
      5020,
      4890,
      5150,
      4620,
      4980,
      5412,
      2568
    ],
    "dailyForecastKwh": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      5925
    ],
    "prLabels": [
      "Week 46",
      "Week 47",
      "Week 48",
      "Week 49",
      "Week 50",
      "Week 51"
    ],
    "prPct": [
      82.6,
      83.9,
      81.8,
      84.2,
      83.4,
      82.9
    ],
    "monthlyLabels": [
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec (1–19)"
    ],
    "monthlyGenerated": [
      158900,
      151300,
      146800,
      141200,
      88450
    ],
    "monthlySelf": [
      149200,
      142600,
      138900,
      133400,
      83620
    ]
  }
};
