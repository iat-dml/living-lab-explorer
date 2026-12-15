// Generated from data-pipeline/sources/sources.yaml (chelsa-climate) and data/climate_color_breaks.json.
// Do not edit by hand; run `python data-pipeline/sync.py` after changing sources.yaml.
export const CLIMATE_VARIABLES = [
  {
    "id": "gdd",
    "family": "heat",
    "unit": {
      "en": "°C·d",
      "de": "°C·d"
    },
    "deltaUnit": {
      "en": "°C·d",
      "de": "°C·d"
    },
    "labelKey": "climate.variable.gdd",
    "legendNoteKey": "legend.climate.note.gdd"
  },
  {
    "id": "bio1",
    "family": "heat",
    "unit": {
      "en": "°C",
      "de": "°C"
    },
    "deltaUnit": {
      "en": "°C",
      "de": "°C"
    },
    "labelKey": "climate.variable.bio1",
    "legendNoteKey": "legend.climate.note.bio1"
  },
  {
    "id": "bio12",
    "family": "water",
    "unit": {
      "en": "mm",
      "de": "mm"
    },
    "deltaUnit": {
      "en": "%",
      "de": "%"
    },
    "labelKey": "climate.variable.bio12",
    "legendNoteKey": "legend.climate.note.bio12"
  },
  {
    "id": "bio18",
    "family": "water",
    "unit": {
      "en": "mm",
      "de": "mm"
    },
    "deltaUnit": {
      "en": "%",
      "de": "%"
    },
    "labelKey": "climate.variable.bio18",
    "legendNoteKey": "legend.climate.note.bio18"
  }
]

export const CLIMATE_LEGEND = {
  "gdd": {
    "baseline": [
      {
        "value": "b0",
        "en": "< 1758.0 °C·d",
        "de": "< 1758,0 °C·d",
        "color": "#fce3da"
      },
      {
        "value": "b1",
        "en": "1758.0 – 1939.0 °C·d",
        "de": "1758,0 – 1939,0 °C·d",
        "color": "#eb5b25"
      },
      {
        "value": "b2",
        "en": "1939.0 – 2043.0 °C·d",
        "de": "1939,0 – 2043,0 °C·d",
        "color": "#dc4b14"
      },
      {
        "value": "b3",
        "en": "> 2043.0 °C·d",
        "de": "> 2043,0 °C·d",
        "color": "#bb3f11"
      }
    ],
    "change": {
      "2041_2070": [
        {
          "value": "b0",
          "en": "< +620.0 °C·d",
          "de": "< +620,0 °C·d",
          "color": "#fce3da"
        },
        {
          "value": "b1",
          "en": "+620.0 – +634.0 °C·d",
          "de": "+620,0 – +634,0 °C·d",
          "color": "#eb5b25"
        },
        {
          "value": "b2",
          "en": "+634.0 – +650.0 °C·d",
          "de": "+634,0 – +650,0 °C·d",
          "color": "#dc4b14"
        },
        {
          "value": "b3",
          "en": "+650.0 – +668.0 °C·d",
          "de": "+650,0 – +668,0 °C·d",
          "color": "#bb3f11"
        },
        {
          "value": "b4",
          "en": "> +668.0 °C·d",
          "de": "> +668,0 °C·d",
          "color": "#9f350e"
        }
      ],
      "2071_2100": [
        {
          "value": "b0",
          "en": "< +1080.0 °C·d",
          "de": "< +1080,0 °C·d",
          "color": "#fce3da"
        },
        {
          "value": "b1",
          "en": "+1080.0 – +1105.0 °C·d",
          "de": "+1080,0 – +1105,0 °C·d",
          "color": "#eb5b25"
        },
        {
          "value": "b2",
          "en": "+1105.0 – +1133.0 °C·d",
          "de": "+1105,0 – +1133,0 °C·d",
          "color": "#dc4b14"
        },
        {
          "value": "b3",
          "en": "+1133.0 – +1151.0 °C·d",
          "de": "+1133,0 – +1151,0 °C·d",
          "color": "#bb3f11"
        },
        {
          "value": "b4",
          "en": "> +1151.0 °C·d",
          "de": "> +1151,0 °C·d",
          "color": "#9f350e"
        }
      ]
    }
  },
  "bio1": {
    "baseline": [
      {
        "value": "b0",
        "en": "< 8.6 °C",
        "de": "< 8,6 °C",
        "color": "#fce3da"
      },
      {
        "value": "b1",
        "en": "8.6 – 9.1 °C",
        "de": "8,6 – 9,1 °C",
        "color": "#eb5b25"
      },
      {
        "value": "b2",
        "en": "9.1 – 9.4 °C",
        "de": "9,1 – 9,4 °C",
        "color": "#dc4b14"
      },
      {
        "value": "b3",
        "en": "> 9.4 °C",
        "de": "> 9,4 °C",
        "color": "#bb3f11"
      }
    ],
    "change": {
      "2041_2070": [
        {
          "value": "b0",
          "en": "< +2.4 °C",
          "de": "< +2,4 °C",
          "color": "#fce3da"
        },
        {
          "value": "b1",
          "en": "+2.4 – +2.5 °C",
          "de": "+2,4 – +2,5 °C",
          "color": "#eb5b25"
        },
        {
          "value": "b2",
          "en": "+2.5 – +2.6 °C",
          "de": "+2,5 – +2,6 °C",
          "color": "#dc4b14"
        },
        {
          "value": "b3",
          "en": "+2.6 – +2.7 °C",
          "de": "+2,6 – +2,7 °C",
          "color": "#bb3f11"
        },
        {
          "value": "b4",
          "en": "> +2.7 °C",
          "de": "> +2,7 °C",
          "color": "#9f350e"
        }
      ],
      "2071_2100": [
        {
          "value": "b0",
          "en": "< +3.9 °C",
          "de": "< +3,9 °C",
          "color": "#fce3da"
        },
        {
          "value": "b1",
          "en": "+3.9 – +4.0 °C",
          "de": "+3,9 – +4,0 °C",
          "color": "#eb5b25"
        },
        {
          "value": "b2",
          "en": "+4.0 – +4.1 °C",
          "de": "+4,0 – +4,1 °C",
          "color": "#dc4b14"
        },
        {
          "value": "b3",
          "en": "+4.1 – +4.2 °C",
          "de": "+4,1 – +4,2 °C",
          "color": "#bb3f11"
        },
        {
          "value": "b4",
          "en": "> +4.2 °C",
          "de": "> +4,2 °C",
          "color": "#9f350e"
        }
      ]
    }
  },
  "bio12": {
    "baseline": [
      {
        "value": "b0",
        "en": "< 594.0 mm",
        "de": "< 594,0 mm",
        "color": "#00b3ad"
      },
      {
        "value": "b1",
        "en": "594.0 – 706.0 mm",
        "de": "594,0 – 706,0 mm",
        "color": "#008581"
      },
      {
        "value": "b2",
        "en": "706.0 – 806.0 mm",
        "de": "706,0 – 806,0 mm",
        "color": "#005754"
      },
      {
        "value": "b3",
        "en": "> 806.0 mm",
        "de": "> 806,0 mm",
        "color": "#00413f"
      }
    ],
    "change": {
      "2041_2070": [
        {
          "value": "b0",
          "en": "< +0.5 %",
          "de": "< +0,5 %",
          "color": "#00b3ad"
        },
        {
          "value": "b1",
          "en": "+0.5 – +1.0 %",
          "de": "+0,5 – +1,0 %",
          "color": "#008581"
        },
        {
          "value": "b2",
          "en": "+1.0 – +1.5 %",
          "de": "+1,0 – +1,5 %",
          "color": "#005754"
        },
        {
          "value": "b3",
          "en": "+1.5 – +2.0 %",
          "de": "+1,5 – +2,0 %",
          "color": "#00413f"
        },
        {
          "value": "b4",
          "en": "> +2.0 %",
          "de": "> +2,0 %",
          "color": "#00312f"
        }
      ],
      "2071_2100": [
        {
          "value": "b0",
          "en": "< +2.0 %",
          "de": "< +2,0 %",
          "color": "#00b3ad"
        },
        {
          "value": "b1",
          "en": "+2.0 – +2.5 %",
          "de": "+2,0 – +2,5 %",
          "color": "#008581"
        },
        {
          "value": "b2",
          "en": "+2.5 – +3.0 %",
          "de": "+2,5 – +3,0 %",
          "color": "#005754"
        },
        {
          "value": "b3",
          "en": "+3.0 – +3.5 %",
          "de": "+3,0 – +3,5 %",
          "color": "#00413f"
        },
        {
          "value": "b4",
          "en": "> +3.5 %",
          "de": "> +3,5 %",
          "color": "#00312f"
        }
      ]
    }
  },
  "bio18": {
    "baseline": [
      {
        "value": "b0",
        "en": "< 185.0 mm",
        "de": "< 185,0 mm",
        "color": "#00b3ad"
      },
      {
        "value": "b1",
        "en": "185.0 – 197.0 mm",
        "de": "185,0 – 197,0 mm",
        "color": "#008581"
      },
      {
        "value": "b2",
        "en": "197.0 – 217.0 mm",
        "de": "197,0 – 217,0 mm",
        "color": "#005754"
      },
      {
        "value": "b3",
        "en": "> 217.0 mm",
        "de": "> 217,0 mm",
        "color": "#00413f"
      }
    ],
    "change": {
      "2041_2070": [
        {
          "value": "b0",
          "en": "< -7.0 %",
          "de": "< -7,0 %",
          "color": "#00b3ad"
        },
        {
          "value": "b1",
          "en": "-7.0 – -5.5 %",
          "de": "-7,0 – -5,5 %",
          "color": "#008581"
        },
        {
          "value": "b2",
          "en": "-5.5 – -5.0 %",
          "de": "-5,5 – -5,0 %",
          "color": "#005754"
        },
        {
          "value": "b3",
          "en": "-5.0 – -4.5 %",
          "de": "-5,0 – -4,5 %",
          "color": "#00413f"
        },
        {
          "value": "b4",
          "en": "> -4.5 %",
          "de": "> -4,5 %",
          "color": "#00312f"
        }
      ],
      "2071_2100": [
        {
          "value": "b0",
          "en": "< -9.5 %",
          "de": "< -9,5 %",
          "color": "#00b3ad"
        },
        {
          "value": "b1",
          "en": "-9.5 – -8.5 %",
          "de": "-9,5 – -8,5 %",
          "color": "#008581"
        },
        {
          "value": "b2",
          "en": "-8.5 – -8.0 %",
          "de": "-8,5 – -8,0 %",
          "color": "#005754"
        },
        {
          "value": "b3",
          "en": "-8.0 – -5.5 %",
          "de": "-8,0 – -5,5 %",
          "color": "#00413f"
        },
        {
          "value": "b4",
          "en": "> -5.5 %",
          "de": "> -5,5 %",
          "color": "#00312f"
        }
      ]
    }
  }
}

export const CLIMATE_RAMP_SHAPE = {
  "gdd": {
    "baseline": "sequential",
    "change": {
      "2041_2070": "sequential",
      "2071_2100": "sequential"
    }
  },
  "bio1": {
    "baseline": "sequential",
    "change": {
      "2041_2070": "sequential",
      "2071_2100": "sequential"
    }
  },
  "bio12": {
    "baseline": "sequential",
    "change": {
      "2041_2070": "sequential",
      "2071_2100": "sequential"
    }
  },
  "bio18": {
    "baseline": "sequential",
    "change": {
      "2041_2070": "sequential",
      "2071_2100": "sequential"
    }
  }
}
