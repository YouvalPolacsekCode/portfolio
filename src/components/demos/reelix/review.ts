/**
 * The craft review of the sample reel, copied from Reelix's own
 * scripts/review-video.mjs output (ai-cafe-reel-final.review.json).
 */
export const REVIEW = {
  "duration": 25.03,
  "video": {
    "codec": "h264",
    "size": "1080x1920",
    "fps": "30/1",
    "pix": "yuv420p",
    "bitrateKbps": 8426
  },
  "findings": [],
  "shots": [
    {
      "start": 0,
      "len": 2.3,
      "light": 126
    },
    {
      "start": 2.3,
      "len": 2.3,
      "light": 105
    },
    {
      "start": 4.6,
      "len": 2.9,
      "light": 138
    },
    {
      "start": 7.5,
      "len": 2.13,
      "light": 127
    },
    {
      "start": 9.63,
      "len": 1.97,
      "light": 124
    },
    {
      "start": 11.6,
      "len": 2.4,
      "light": 101
    },
    {
      "start": 14,
      "len": 1.87,
      "light": 126
    },
    {
      "start": 15.87,
      "len": 2.53,
      "light": 104
    },
    {
      "start": 18.4,
      "len": 1.83,
      "light": 108
    },
    {
      "start": 20.23,
      "len": 4.8,
      "light": 146
    }
  ],
  "pacing": {
    "shots": 10,
    "avgShot": 2.5,
    "shortest": 1.83,
    "longest": 4.8,
    "cutsPerMin": 21.6
  },
  "sound": {
    "integratedLufs": -14.6,
    "truePeakDbfs": -2.2,
    "loudnessRangeLu": 1.3,
    "momentaryPerSecond": [
      -13.7,
      -14,
      -14.9,
      -13.7,
      -15.2,
      -14.2,
      -14.1,
      -16.8,
      -15.2,
      -15.1,
      -15.4,
      -15.1,
      -14.6,
      -14.6,
      -15.1,
      -15.4,
      -13.7,
      -13.8,
      -14.5,
      -14.4,
      -14.8,
      -14.3,
      -14.8,
      -14.6,
      -21.7,
      null
    ]
  },
  "captions": {
    "cards": 7,
    "preset": "bold",
    "maxWords": 3,
    "maxCharsPerSec": 15.2,
    "shortestCard": 0.66,
    "coverage": 0.31
  },
  "verdict": "no measurable problems"
} as const;

/** The raw test clips (ffprobe durations; mean luma by ffmpeg signalstats YAVG). */
export const CLIPS = [
  { name: "cafe-coffee-serving", sec: 5.5, luma: 116 },
  { name: "cafe-latte-art-pour", sec: 24.4, luma: 113 },
  { name: "cafe-pour-over-coffee", sec: 35, luma: 109 },
  { name: "host-take1", sec: 9.4, luma: 88 },
  { name: "host-take2", sec: 7.6, luma: 89 },
  { name: "latte-art-take2", sec: 18, luma: 109 },
  { name: "machine-dark", sec: 12, luma: 16 },
  { name: "plated-blurry", sec: 12.9, luma: 105 },
  { name: "restaurant-cheese-demo", sec: 23.7, luma: 126 },
  { name: "restaurant-grilling-skewers", sec: 15.2, luma: 94 },
  { name: "restaurant-plated-dish", sec: 12.9, luma: 105 },
] as const;
