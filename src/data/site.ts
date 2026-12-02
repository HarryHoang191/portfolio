import { asset } from './asset'

// Personal info shown across the site. Edit here — every page reads from this file.

export const site = {
  name: 'Harry Hoang',
  short: 'Harry',
  role: 'Product Designer',
  location: 'Sydney, Australia',
  timezone: 'Australia/Sydney',
  resumeUrl: 'https://drive.google.com/file/d/1IQAsgT5tb16dx85Szm_vfam2WX92dl-6/view?usp=sharing',
  portrait: asset('/images/portrait-800.webp'),

  // TODO(Hieu): placeholders — replace with the real address and profile links.
  email: 'hello@harry.design',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Dribbble', href: 'https://dribbble.com/' },
    { label: 'Behance', href: 'https://www.behance.net/' },
  ],
  placeholders: ['email address', 'LinkedIn, Dribbble and Behance links'],

  lead: 'I take a product from first idea to working prototype, shipped screens and the film that explains it. AI does the heavy lifting. I make the calls.',

  pipeline: [
    {
      title: 'Design in the medium',
      body: 'Screens start as real, responsive pages on a token set, not as pictures of pages.',
    },
    {
      title: 'Prototype every state',
      body: 'Loading, stale, paused, sold out. If a person can land there, it gets a screen.',
    },
    {
      title: 'Build and check',
      body: 'Flutter and web, measured against the design by machine, then tested at the largest text size.',
    },
    {
      title: 'Film from the source',
      body: 'Demos are captured from the product UI itself, so they never drift from the design.',
    },
  ],

  story: [
    "I'm Harry, a product designer in Sydney. I started in logistics software in 2019, moved through HR platforms and a pharmacy chain, and now design the member apps and new products at Viva Leisure, a gym group.",
    'What changed my work most is how far one designer can now carry an idea. I no longer hand over a file and wait. I build the prototype, write the motion into it, rebuild the screen in the app, and cut the film that explains it to the people who fund it.',
  ],

  principles: [
    {
      title: 'AI drafts. I decide.',
      body: 'Models write markup, tokens and first passes fast. Which rule protects the user, and what the product must never fake, is my job.',
    },
    {
      title: 'Nothing pretend in production.',
      body: 'Sample content says it is a sample. A feature that does not exist does not get a button.',
    },
    {
      title: 'Real UI or nothing.',
      body: 'Every loop on this site is recorded from the product screens. If the interface moves here, it moves like that in the prototype.',
    },
  ],

  experience: [
    { role: 'Product Designer', company: 'Viva Leisure', period: 'Now' },
    { role: 'Senior Designer', company: 'Mystic Lab', period: '2022 — 2024' },
    { role: 'Junior Designer', company: 'FPT Software', period: '2022 — 2023' },
    { role: 'UX/UI Designer', company: 'Bee Logistics', period: '2019 — 2022' },
  ],

  tools: ['Figma', 'Claude', 'HTML and CSS', 'Flutter', 'Remotion', 'Framer'],
}
