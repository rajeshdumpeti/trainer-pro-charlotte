export const trainer = {
  name: 'Mason Reed',
  brand: 'Trainer Pro Charlotte',
  title: 'Personal Strength Coach',
  location: 'Charlotte, North Carolina',
  phone: '(704) 555-0148',
  phoneHref: 'tel:+17045550148',
  email: 'hello@trainerprocharlotte.com',
  emailHref: 'mailto:hello@trainerprocharlotte.com',
  instagram: 'https://instagram.com/',
  bookingUrl: 'mailto:hello@trainerprocharlotte.com?subject=Free%20Consultation',
  demoNotice: 'Demo identity and content — replace with verified trainer details.',
}

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Coaching', href: '#coaching' },
  { label: 'Results', href: '#results' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
]

export const goals = [
  ['01', 'Build strength', 'Progressive, technique-led training that makes every rep count.'],
  ['02', 'Lose body fat', 'A sustainable training rhythm designed to support body-composition goals.'],
  ['03', 'Move better', 'Build mobility, control, and confidence for life beyond the gym.'],
  ['04', 'Start with confidence', 'A welcoming on-ramp for beginners—without intimidation or guesswork.'],
  ['05', 'Build muscle', 'Focused programming with clear progression and purposeful recovery.'],
  ['06', 'Stay accountable', 'Simple structure, consistent check-ins, and a coach in your corner.'],
] as const

export const programs = [
  { number: '01', title: '1:1 Personal Training', text: 'Focused gym sessions shaped around your experience, goals, schedule, and ability.', tag: 'Most personal' },
  { number: '02', title: 'Strength Foundations', text: 'Master the core movement patterns and build lasting strength with sound technique.', tag: 'Beginner friendly' },
  { number: '03', title: 'Goal-Based Programming', text: 'A clear training plan for strength, body composition, or performance objectives.', tag: 'Built for progress' },
  { number: '04', title: 'Accountability Coaching', text: 'Check-ins, habit support, progress reviews, and the structure to keep showing up.', tag: 'Stay consistent' },
] as const

export const testimonials = [
  { quote: 'I stopped feeling lost in the gym. Every session had a purpose, and I finally felt confident enough to keep going.', outcome: 'Built a consistent weekly routine', label: 'Sample client story 01' },
  { quote: 'The biggest change was learning what progress actually looks like. Stronger, steadier, and no all-or-nothing mindset.', outcome: 'Improved strength and confidence', label: 'Sample client story 02' },
  { quote: 'The plan fit around work and family instead of competing with them. That made consistency possible for the first time.', outcome: 'Created sustainable habits', label: 'Sample client story 03' },
] as const

export const process = [
  ['01', 'Tell me your goal', 'Share where you are, what you want, and what has—or hasn’t—worked before.'],
  ['02', 'Free consultation', 'We talk through fit, availability, and the kind of support you need.'],
  ['03', 'Build your plan', 'Your training starts with a clear, realistic route forward.'],
  ['04', 'Train consistently', 'Focused sessions, coaching cues, and progressions meet you at your level.'],
  ['05', 'Measure progress', 'We review, refine, and keep momentum moving in the right direction.'],
] as const

export const faqs = [
  ['Is personal training good for beginners?', 'Absolutely. Coaching removes the guesswork and builds confidence with movements scaled to your current level.'],
  ['How often should I train?', 'Most clients benefit from two to four training days each week. Your plan will reflect your goals, schedule, and recovery.'],
  ['What happens during the first consultation?', 'We discuss your goals, experience, schedule, movement considerations, and whether the coaching approach feels like a good fit.'],
  ['Where do sessions take place?', 'The demo is configured for Charlotte, NC. Replace this answer with the trainer’s confirmed facility or service area.'],
  ['Do I need to already be fit?', 'Not at all. You start where you are. Exercises and training volume are adapted to your ability.'],
  ['How long are training sessions?', 'A typical session is about 50–60 minutes, though the final trainer can customize this detail.'],
  ['How do we track progress?', 'Through performance notes, strength markers, movement quality, consistency, and goals that matter to you.'],
  ['What should I bring?', 'Comfortable training clothes, supportive shoes, water, and any relevant information your coach requests.'],
  ['Do you offer online coaching?', 'Online coaching is a future-ready option in this demo. Confirm availability with the trainer before publishing.'],
] as const
