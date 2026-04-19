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
