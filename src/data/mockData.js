export const user = {
  name: 'Sofia',
  cycleDay: 14,
  cycleLength: 28,
  phase: 'Ovulatory',
  lastLog: 'Yesterday',
}

export const todayInsight = {
  text: "You've logged cramps a few times this week — your body might be telling you something.",
  type: 'pattern',
}

export const focusItems = [
  { id: 1, label: 'Track Daily Pain', done: false },
  { id: 2, label: 'Drink 12 oz water daily', done: true },
]

export const reminders = [
  { id: 1, text: 'Keep logging when you feel off' },
  { id: 2, text: 'Pay attention to fatigue after lunch' },
]

export const recentLogs = [
  {
    date: 'Yesterday · Day 13',
    mood: 'Okay',
    energy: 6,
    sleep: '7h',
    flow: 'Light',
    symptoms: ['Cramps', 'Fatigue'],
  },
  {
    date: 'Apr 17 · Day 12',
    mood: 'Good',
    energy: 8,
    sleep: '8h',
    flow: 'None',
    symptoms: ['Headache'],
  },
  {
    date: 'Apr 16 · Day 11',
    mood: 'Tired',
    energy: 4,
    sleep: '6h',
    flow: 'Light',
    symptoms: ['Fatigue', 'Bloating'],
  },
]

export const appointment = {
  doctor: 'Dr. Emily Chen',
  specialty: 'OB/GYN',
  date: 'Apr 22',
  time: '2:30 PM',
  daysAway: 3,
}

export const moods = [
  { emoji: '😔', label: 'Low' },
  { emoji: '😐', label: 'Meh' },
  { emoji: '🙂', label: 'Okay' },
  { emoji: '😊', label: 'Good' },
  { emoji: '✨', label: 'Great' },
]

export const symptomOptions = [
  'Cramps', 'Headache', 'Bloating', 'Fatigue',
  'Back pain', 'Nausea', 'Tender breasts', 'Brain fog',
  'Mood swings', 'Acne', 'Hot flashes', 'Spotting',
]

export const energyTrend = [
  5, 6, 7, 8, 8, 7, 6, 5, 4, 5, 7, 8, 9, 8, 7, 6, 5, 4, 4, 5,
  6, 7, 6, 5, 4, 3, 4, 5, 6, 7,
]

export const symptomFrequency = [
  { name: 'Cramps', count: 12 },
  { name: 'Fatigue', count: 9 },
  { name: 'Headache', count: 7 },
  { name: 'Bloating', count: 5 },
  { name: 'Back pain', count: 3 },
]

export const aiInsights = [
  {
    title: 'Energy peaks mid-cycle',
    body: 'Your energy scores are consistently higher around days 10–14, aligning with your ovulatory phase. This is a great window for high-focus work.',
  },
  {
    title: 'Sleep affects your mood',
    body: 'On days you log under 7 hours, your mood scores are 1.8 points lower on average. Small sleep changes have a big effect for you.',
  },
]

export const appointmentSummary = {
  overview: `Over the past 30 days, Sofia has logged consistently, tracking mood, energy, flow, and symptoms across 24 of 30 days. Overall energy averaged 6.2/10, with a notable dip during the luteal phase (days 18–26).`,
  patterns: [
    'Cramps most frequent on days 1–3 of cycle',
    'Energy reliably peaks around days 10–14 (ovulatory phase)',
    'Sleep quality tends to drop 5–7 days before period',
    'Fatigue and mood dips co-occur premenstrually',
  ],
  questions: [
    'Is my cycle length (28 days) within a healthy range?',
    'What can help with premenstrual mood swings?',
    'Should I start tracking basal body temperature?',
    'Are my cramp levels typical or worth investigating?',
  ],
}

export const calendarDays = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1
  const hasFlow = day <= 5
  const hasSymptom = [1, 2, 3, 8, 14, 19, 23, 24, 25].includes(day)
  const isToday = day === 19
  return { day, hasFlow, hasSymptom, isToday }
})

// Symptom Detail / History — cramps across 3 cycles
export const symptomHistory = {
  symptom: 'Cramps',
  occurrences: 12,
  window: 'past 3 cycles',
  summary: "Cramps cluster reliably in the first 3 days of each cycle. Intensity has held steady (avg 6/10); duration trending slightly shorter.",
  cycles: [
    { label: 'Current cycle', days: [1, 2, 3, 14], intensities: [7, 6, 4, 3] },
    { label: 'Last cycle', days: [1, 2, 3, 4], intensities: [8, 7, 5, 3] },
    { label: 'Two cycles ago', days: [1, 2, 3, 5], intensities: [7, 7, 6, 4] },
  ],
  triggers: [
    { label: 'Low sleep (<7h) the night before', correlation: 72 },
    { label: 'High caffeine day', correlation: 45 },
    { label: 'Skipped meals', correlation: 38 },
  ],
}

// Chat with Nura — short sample thread
export const chatMessages = [
  { from: 'nura', text: "Hi Sofia — I noticed your cramps cluster in the first 3 days of each cycle. Want to explore why?" },
  { from: 'user', text: "Yeah. Is there anything that makes them worse?" },
  { from: 'nura', text: "Looking at your logs, low-sleep nights (under 7 hours) are followed by more intense cramps 72% of the time. Caffeine shows a weaker link." },
  { from: 'user', text: "Could I bring this to my doctor?" },
  { from: 'nura', text: "Yes — I can add it to your pre-visit summary along with the pattern data and 4 draft questions. Want me to?" },
]
export const chatSuggestions = [
  'Add to pre-visit summary',
  'Explain this in plain terms',
  'Show the data',
]

// Post-Visit Breakdown — last visit's notes
export const postVisit = {
  doctor: 'Dr. Emily Chen',
  date: 'Apr 15',
  specialty: 'OB/GYN',
  rawNotes: "Pt reports dysmenorrhea w/ consistent onset d1-3. NSAID prn. R/o endometriosis if progressive. Consider TVUS if sx worsen. Continue tracking 2 cycles. F/u 8wk.",
  plainTerms: [
    { term: 'Dysmenorrhea', plain: 'Painful periods — the medical word for cramps that interfere with daily life.' },
    { term: 'NSAID prn', plain: 'Take an over-the-counter anti-inflammatory (like ibuprofen) as needed when cramps start.' },
    { term: 'R/o endometriosis', plain: '"Rule out" endometriosis — Dr. Chen wants to keep an eye on whether cramps worsen, since that can be a sign.' },
    { term: 'TVUS', plain: 'Transvaginal ultrasound — a scan that can check for endometriosis or fibroids.' },
    { term: 'F/u 8wk', plain: 'Follow-up appointment in 8 weeks.' },
  ],
  followUps: [
    { id: 1, label: 'Log cramp intensity each day for next 2 cycles', done: false },
    { id: 2, label: 'Try NSAID at first sign of cramping', done: false },
    { id: 3, label: 'Schedule follow-up for June 10', done: true },
  ],
}
