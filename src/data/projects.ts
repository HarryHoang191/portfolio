// Case studies. Each one is a row in the index on the homepage and a page at /work/:slug.
// Copy is drafted from the project sources. What Hieu still has to check is in notes.local.ts
// (see notes.ts), which stays on his machine.

import { asset } from './asset'

/** `wide` takes the full width (desktop screens); `half` sits two to a row beside other wide or half shots. */
export type Shot = { src: string; alt: string; caption?: string; wide?: boolean; half?: boolean }

export type Metric = { value: number; decimals?: number; suffix?: string; from?: number; label: string }

export type Point = { title: string; body: string }

/** A table cell is text, or text led by a colour swatch. */
export type Cell = string | { swatch: string; text: string }
export type Table = { caption: string; head: string[]; rows: { label: string; cells: Cell[] }[] }


export type Project = {
  slug: string
  title: string
  /** The type column of the index, a few words. */
  short: string
  kind: string
  client: string
  role: string
  year: string
  status: string
  platforms: string
  /** The product's own colour. Only ever a small mark (the dot before the title), never text. */
  color: string
  /** 'desk' for a desktop product: its loop is 16:10 instead of a 4:5 phone card. */
  device?: 'desk'
  /** Colour of the loop card (it is baked into the video). */
  stage: string
  loop: { src: string; note: string }
  /**
   * What the index shows when the row is pointed at. Without it, the loop's poster on `stage`.
   * Several screens take turns, each on its own ground.
   */
  preview?: { src: string; bg: string; alt: string }[]
  /** The page title in two parts: the second is set in grey. */
  headline: [string, string]
  summary: string
  lede: string
  /** Screens shown side by side at the top of the page in place of the loop. */
  hero?: { shots: Shot[]; note: string }
  context?: { title: string; body: string[] }
  myRole?: string[]
  problem: { title: string; body: string; points: Point[] }
  compare?: { title: string; body: string; pairs: { label: string; before: Shot; after: Shot }[] }
  decisions: { title: string; body: string; shots: Shot[]; table?: Table }[]
  /** A second story inside the project. `loop` puts the project's loop beside it. */
  chapter?: { label: string; title: string; body: string; points: Point[]; loop?: boolean }
  moments?: { title: string; body: string; items: { id: string; title: string; body: string; src: string }[] }
  gallery?: { label: string; title: string; body: string; shots: Shot[] }
  made: { title: string; body: string; steps: { tool: string; title: string; body: string }[] }
  outcome: { title: string; body: string[]; metrics?: Metric[] }
  reflection?: { title: string; points: Point[] }
}

const w = (slug: string, name: string) => asset(`/work/${slug}/${name}.webp`)
const lc = (name: string) => asset(`/images/lc-${name}-1600.webp`)

export const projects: Project[] = [
  {
    slug: 'hamlet',
    title: 'Hamlet',
    short: 'Coworking platform, web',
    kind: 'Coworking operations · admin dashboard and member booking on the web',
    platforms: 'Web: desktop, tablet, phone',
    color: '#2448d8',
    client: 'Hamlet, with Mystic Lab',
    role: 'UI/UX Designer',
    year: '2024–2026',
    status: 'Launched',
    device: 'desk',
    summary:
      'A coworking platform where space owners run desks, rooms and memberships, and members book them. I designed the admin scheduling, the checkout, recurring bookings, conflict checks, inventory and check-in.',
    stage: '#f5f5f5',
    loop: { src: asset('/media/hamlet'), note: 'Real screens from the design file' },
    headline: ['Every desk, room and booking', 'in one place, for staff and members'],
    lede: 'Hamlet is a coworking platform. Space owners use it to run their spaces, and members use it to reserve a desk or a room, register a membership and manage their bookings. Every gap the founders brought sat somewhere between a member’s booking and the staff who make it happen.',
    myRole: [
      'I designed Hamlet’s flows and screens at Mystic Lab, from research and the user flow to high-fidelity screens, the design system and usability testing.',
    ],
    problem: {
      title: 'One platform, two very different users',
      body: 'A first-time member booking a desk for the morning and an operations manager who lives in the platform all day use the same product. Both were losing time to it.',
      points: [
        { title: 'No single view', body: 'Teams ran desks, rooms and offices without one view of every resource and its bookings.' },
        { title: 'Long, opaque booking', body: 'Members gave up on reservations because the flow felt long and they could not see where it ended.' },
        { title: 'Phone and web drifted apart', body: 'The same booking behaved differently on a phone.' },
        { title: 'The manual work still exists', body: 'Staff already had routines for check-in and clashes. The screens had to fit them, not replace them.' },
      ],
    },
    decisions: [
      {
        title: 'Every desk on one grid.',
        body: 'The bookings view lists each resource down the side and the days across the top, with every booking as a block in its row. Staff see who sits where today and what is free this week without opening a single booking.',
        shots: [{ src: w('hamlet', 'bookings'), alt: 'Bookings grid with desks down the side, weekdays across and bookings as blocks', caption: 'Desk passes, a week at a glance', wide: true }],
      },
      {
        title: 'A booking is a sheet, not a page.',
        body: 'Booking a desk opens a sheet over the calendar: a photo of the space, the date, hourly, half-day or full-day, and the total before the button. Repeating the booking is a switch in the same sheet, and the member’s remaining membership days sit next to the total, so they see what the booking will use.',
        shots: [
          { src: w('hamlet', 'book-desk'), alt: 'Book a daily flexi desk sheet with date, duration and membership days left', caption: 'Book a flexi desk', half: true },
          { src: w('hamlet', 'book-repeat'), alt: 'The same sheet with repeat booking switched on: every two weeks on chosen days', caption: 'Repeat, in the same sheet', half: true },
        ],
      },
      {
        title: 'Checkout in three steps.',
        body: 'Information, payment, done, with the order summary beside every step. The last step offers to add the booking to Google Calendar, Outlook or iCal and says what happens next.',
        shots: [
          { src: w('hamlet', 'checkout-details'), alt: 'Checkout step one: your information, with the order summary on the right', caption: 'Step one of three', wide: true },
          { src: w('hamlet', 'checkout-payment'), alt: 'Checkout step two: payment details', caption: 'Payment', half: true },
          { src: w('hamlet', 'checkout-done'), alt: 'Checkout done: order summary and add to calendar', caption: 'Done, and into the calendar', half: true },
        ],
      },
      {
        title: 'A series can be changed one day at a time.',
        body: 'Staff add a single day or a weekly series and pick the days of the week. Editing a booking in a series asks first: this instance, or the whole series.',
        shots: [
          { src: w('hamlet', 'add-weekly'), alt: 'Add booking sheet with weekly recurring selected and days of the week', caption: 'Weekly, on chosen days', half: true },
          { src: w('hamlet', 'edit-instance'), alt: 'Edit booking sheet with tabs for this instance and the whole series', caption: 'This instance or the series', half: true },
        ],
      },
      {
        title: 'Clashes are found before they land.',
        body: 'When a repeat booking runs into dates that are already taken, a conflict view marks every clash on a month calendar and offers to resolve them automatically. When none are left, it says so.',
        shots: [
          { src: w('hamlet', 'conflicts'), alt: 'Conflict dates calendar with clashing bookings marked in red', caption: 'Clashes marked', half: true },
          { src: w('hamlet', 'conflicts-resolved'), alt: 'The same calendar after the clashes are resolved', caption: 'None left', half: true },
        ],
      },
      {
        title: 'Inventory with the controls an owner needs.',
        body: 'Offices, desks, passes, meeting rooms, parking and more, each with occupancy, revenue and target at the top. Adding an item is a four-step wizard: details, controls for leasing, booking, day passes and purchase, what members see on the portal, and settings.',
        shots: [
          { src: w('hamlet', 'inventory'), alt: 'Inventory of offices by floor with occupancy, revenue and target figures', caption: 'Inventory', wide: true },
          { src: w('hamlet', 'item-leasing'), alt: 'Add new item wizard, controls step with leasing controls expanded', caption: 'Controls', half: true },
          { src: w('hamlet', 'item-portal'), alt: 'Add new item wizard, portal step with images and features', caption: 'What members see', half: true },
        ],
      },
      {
        title: 'Check-in in one menu.',
        body: 'The check-in list shows every member booked for the day with their desk and time. One menu per row checks them in or marks a no-show.',
        shots: [
          { src: w('hamlet', 'check-ins'), alt: 'Flexi desk check-ins for the day, one row per member', caption: 'Today’s check-ins', half: true },
          { src: w('hamlet', 'check-ins-no-show'), alt: 'A row’s menu set to no show', caption: 'A no-show, marked', half: true },
        ],
      },
    ],
    gallery: {
      label: 'Calendars',
      title: 'A calendar for each kind of resource',
      body: 'Day passes, flexi desks and meeting rooms each get the view that suits them: cards for passes, a month for a member’s own bookings, and a week per resource for staff.',
      shots: [
        { src: w('hamlet', 'day-passes'), alt: 'Day passes as cards with photos and prices', caption: 'Day passes', wide: true },
        { src: w('hamlet', 'month'), alt: 'Month calendar of a member’s flexi desk bookings', caption: 'My bookings, by month', wide: true },
        { src: w('hamlet', 'resources'), alt: 'Resource management week view with bookings per day', caption: 'Resources, by week', wide: true },
      ],
    },
    made: {
      title: 'From discovery to a design system',
      body: 'The work moved from research to the user flow, concepts, wireframes, high-fidelity screens, a design system and usability testing.',
      steps: [
        { tool: 'Research', title: 'How spaces are run', body: 'Competitor analysis and time with how flexible workspaces operate, so the flows matched the manual work teams already did.' },
        { tool: 'Figma', title: 'Flows before screens', body: 'User flows and concepts for each booking path, then wireframes, before any high-fidelity screen.' },
        { tool: 'shadcn/ui', title: 'Design system V2', body: 'Hamlet’s design system extends shadcn/ui tokens, components and patterns to fit the brand and the way the spaces work.' },
        { tool: 'Responsive', title: 'Desktop, tablet, phone', body: 'Every booking screen was laid out for all three, so a member books the same way on any device.' },
      ],
    },
    outcome: {
      title: 'What launched',
      body: [
        'Membership and day-pass management, and self-service booking for members.',
        'Members and operators now book through the same flow, on desktop, tablet and phone.',
      ],
    },
  },

  {
    slug: 'talent-hub',
    title: 'Talent Hub',
    short: 'Hiring dashboard, web',
    kind: 'HR platform · hiring and team dashboard on the web',
    platforms: 'Web',
    color: '#3d5afe',
    client: 'Mystic Lab',
    role: 'UI/UX Designer',
    year: '2020–2021',
    status: 'MVP design',
    device: 'desk',
    summary:
      'The hiring module of an HR platform: openings, candidates moved through five stages, one panel per person, and the team as cards or a table. I took it from research to the MVP screens.',
    stage: '#f5f5f5',
    loop: { src: asset('/media/talenthub'), note: 'Real screens from the design file' },
    headline: ['From discovery to hire,', 'in one place'],
    lede: 'Talent Hub is the hiring module of an HR platform. Recruiters were screening résumés by hand, running every interview a little differently and chasing candidates across email and chat. The goal was one place to see every opening, every candidate and what to do next.',
    problem: {
      title: 'Hiring by hand',
      body: 'Recruiting ran on manual work, and four things kept slowing it down.',
      points: [
        { title: 'Too many applications', body: 'Screening résumés by hand took too long and risked missing the best people.' },
        { title: 'Uneven interviews', body: 'Without a standard process, candidates were not compared on the same terms.' },
        { title: 'Scattered conversations', body: 'Messages and documents lived on several platforms, and things waited.' },
        { title: 'Lost track of progress', body: 'It was hard to see where each candidate stood and what came first.' },
      ],
    },
    decisions: [
      {
        title: 'Start the day with what needs doing.',
        body: 'The dashboard greets the recruiter and puts the day first: team numbers with the change since last month, upcoming interviews, things to do, the schedule and the open jobs with their new candidates.',
        shots: [{ src: w('talent-hub', 'dashboard'), alt: 'Dashboard with team numbers, upcoming interviews, to-dos, a schedule and the job list', caption: 'Dashboard', wide: true }],
      },
      {
        title: 'Every candidate in a column.',
        body: 'Each opening shows its new and total candidates. Its candidates sit in five stages, new, phone screen, interview, offered and rejected, and move on by dragging the card.',
        shots: [{ src: w('talent-hub', 'candidates-slide'), alt: 'Candidates board: openings on the left, candidate cards in stage columns, one card being dragged', caption: 'Candidates management', wide: true }],
      },
      {
        title: 'One candidate, one panel.',
        body: 'Quickview opens over the board: the current stage with buttons to move the candidate on or back, their details, education, experience and résumé, and the comments and status history underneath.',
        shots: [{ src: w('talent-hub', 'quickview'), alt: 'Quickview panel for a candidate with stage, details and comments', caption: 'Quickview', wide: true }],
      },
      {
        title: 'The team as cards or a table.',
        body: 'The same people as a grid of cards or a table with ID, role, phone and join date, switched with one control.',
        shots: [{ src: w('talent-hub', 'employees-slide'), alt: 'Employees as a grid of cards and as a table', caption: 'Two views of the same list', wide: true }],
      },
      {
        title: 'A job in three steps.',
        body: 'Opening a role is three short steps instead of one long form.',
        shots: [{ src: w('talent-hub', 'create-job'), alt: 'Three steps to create a job', caption: 'Create a job', wide: true }],
      },
    ],
    gallery: {
      label: 'Process',
      title: 'Research before screens',
      body: 'A benchmark of three HR platforms and the key findings from it came before the interface, then user stories with acceptance criteria, flows and wireframes.',
      shots: [
        { src: w('talent-hub', 'benchmark'), alt: 'Benchmark table comparing three HR platforms', caption: 'Benchmark', wide: true },
        { src: w('talent-hub', 'findings'), alt: 'Key findings: talent and candidate record, employee dashboard, registration and login', caption: 'Key findings', wide: true },
      ],
    },
    made: {
      title: 'A grid, one typeface and reusable parts',
      body: 'The MVP screens sit on a 12-column grid, use one typeface in three weights, and are built from components shared by the dashboard, the board and the team list.',
      steps: [
        { tool: 'Benchmark', title: 'Three platforms compared', body: 'Product, audience, pricing, marketing, satisfaction, strengths and weaknesses, side by side.' },
        { tool: 'User stories', title: 'Stories with acceptance criteria', body: 'Each feature was written as user stories with acceptance criteria before it was drawn.' },
        { tool: 'Figma', title: 'Flows, then wireframes', body: 'A flow for each task, then wireframes of the dashboard and the candidate board.' },
        { tool: 'Manrope', title: 'Grid, type, components', body: 'A 12-column grid, Manrope in medium, semibold and bold, and parts reused from screen to screen.' },
      ],
    },
    outcome: {
      title: 'Where it stands',
      body: ['The screens on this page are the MVP design.'],
    },
  },

  {
    slug: 'club-lime',
    title: 'Club Lime',
    short: 'Gym member app',
    kind: 'Gym member app · iOS and Android',
    platforms: 'iOS, Android',
    color: '#c7f600',
    client: 'Viva Leisure',
    role: 'Product Designer',
    year: '2026',
    status: 'In design',
    summary:
      'Club Lime members already knew where everything was in their app. I kept every screen’s structure and fixed how it read, in four rounds, then designed a weekly streak for it.',
    stage: '#151515',
    loop: { src: asset('/media/clublime'), note: 'Screens from the design canvas, with a sample member' },
    preview: [
      { src: w('clublime', 'club'), bg: '#151515', alt: 'Club Lime club screen with a capacity ring' },
      { src: w('clublime', 'streak-home'), bg: '#151515', alt: 'Club Lime home with the weekly streak card' },
    ],
    headline: ['Same app, same places,', 'clearer at a glance'],
    lede: 'Club Lime is one of Viva Leisure’s gym brands, and its member app worked: members knew where to book a class, open the door and check their club. The brief was to keep every screen’s structure, order and positions, and fix how the app read.',
    problem: {
      title: 'Everything in its place, nothing standing out',
      body: 'The app already had its lime on near-black, Montserrat and uppercase headlines. What it lacked was contrast between layers and a job for each colour.',
      points: [
        { title: 'Sheets melted into the page', body: 'Sheets and cards relied on borders to stand apart from the background.' },
        { title: 'The tab bar was easy to miss', body: 'The active tab barely stood out from the other four.' },
        { title: 'Colour without a job', body: 'Icons came in blue, orange and purple, and none of the colours meant anything.' },
        { title: 'Too many type sizes', body: 'Screens mixed sizes and weights without a clear order.' },
      ],
    },
    decisions: [
      {
        title: 'Keep the map members already know.',
        body: 'Every screen kept its structure, its order and the position of each element. The five tabs kept their order, and lime stayed on near-black. A member should find the same thing in the same place on the first day.',
        shots: [],
      },
      {
        title: 'One fix, everywhere.',
        body: 'One neutral surface scale, base, sheet and raised, so sheets and cards separate from the background without borders doing the work. Icons in one tone. Three type sizes per screen: one headline, one row title, one label.',
        shots: [
          { src: w('clublime', 'health'), alt: 'Health insights with rings for activity and mental score on raised cards', caption: 'Coach Health' },
          { src: w('clublime', 'edit-profile'), alt: 'Edit profile sheet over the coach screen', caption: 'A sheet that stands apart' },
        ],
      },
      {
        title: 'Three directions on the same five screens.',
        body: 'Round one tried three ways: Layered, with tone and hairlines, the safest; Tiles, with solid blocks, square corners and a lime block for the active tab; and Club glow, with charcoal walls and lime neon taken from photos of the clubs. Round two kept Club glow without the glow, and saved lime for section headings, the active tab, the main action and progress.',
        shots: [
          { src: w('clublime', 'round-1a'), alt: 'Home in the Layered direction', caption: '1 · Layered' },
          { src: w('clublime', 'round-1b'), alt: 'Home in the Tiles direction with a lime membership card', caption: '1 · Tiles' },
          { src: w('clublime', 'round-1c'), alt: 'Home in the Club glow direction', caption: '1 · Club glow' },
          { src: w('clublime', 'round-2a'), alt: 'Home in round two with a halftone header', caption: '2 · No glow' },
        ],
      },
      {
        title: 'Round three: the iOS layouts, and the corners.',
        body: 'Club detail, Classes and Class detail were rebuilt in the round-two language. The coloured side border on cards was clipped by the corner radius, so it became a rounded bar inside the padding that never meets the corner.',
        shots: [
          { src: w('clublime', 'classes-3a'), alt: 'Classes with upcoming bookings and a timetable', caption: 'Classes' },
          { src: w('clublime', 'class-detail'), alt: 'Class detail with available spots and class facts', caption: 'Class detail' },
          { src: w('clublime', 'workouts'), alt: 'Workouts with a profile card marked by an inset accent bar', caption: 'The inset accent bar' },
        ],
      },
      {
        title: 'Round four: the campaign’s voice.',
        body: 'The last round brings in Club Lime’s poster campaign: heavy condensed italic headlines, in the closest free typeface to the posters’ own, a working green with lime kept for the active tab, booked states, the chosen date and the main button, square 6-pixel corners, and a standard tab bar flush to the bottom.',
        shots: [
          { src: w('clublime', 'home'), alt: 'Home with promotions, quick actions, music and nearby clubs', caption: 'Home' },
          { src: w('clublime', 'classes'), alt: 'Book classes with a date strip and class cards', caption: 'Book classes' },
          { src: w('clublime', 'club'), alt: 'Club detail with a capacity ring and opening facts', caption: 'Club detail' },
        ],
      },
    ],
    chapter: {
      label: 'Chapter',
      title: 'A weekly streak, counted honestly',
      body: 'Club Lime’s streak counts weeks, not days: one confirmed visit between Monday and Sunday earns the week. Every screen was designed around one worked example, seven weeks in a row with this week already complete, so every figure and date agrees from screen to screen.',
      points: [
        { title: 'Segments count weeks', body: 'An eight-week milestone is eight segments: seven filled, one outlined for the week still to come.' },
        { title: 'A booking is not a visit', body: 'The next-booking card sits under the streak and says plainly that booking does not complete a week. A confirmed visit does.' },
        { title: 'A protected week says so', body: 'It keeps the count without pretending the member came. When a streak ends, the history and the best streak stay.' },
        { title: 'Never zero by accident', body: 'Loading shows no figure, syncing keeps the last confirmed count, and an error says progress has not been lost.' },
      ],
    },
    gallery: {
      label: 'Streak',
      title: 'The streak, screen by screen',
      body: 'From the homepage card to the record of each visit, and the moments around it.',
      shots: [
        { src: w('clublime', 'streak-home'), alt: 'Home with the weekly streak card: seven weeks in a row, this week complete', caption: 'Home' },
        { src: w('clublime', 'streak-detail'), alt: 'Weekly streak detail with progress to eight weeks and attendance', caption: 'Streak detail' },
        { src: w('clublime', 'streak-week'), alt: 'All weeks, one selected to show its recorded visits', caption: 'A week’s visits' },
        { src: w('clublime', 'streak-milestones'), alt: 'Milestone history at four, eight, twelve, twenty-six and fifty-two weeks', caption: 'Milestones' },
        { src: w('clublime', 'streak-celebration'), alt: 'Eight weeks straight celebration sheet', caption: 'Eight weeks straight' },
        { src: w('clublime', 'streak-push'), alt: 'Lock screen notifications for a confirmed visit and a milestone', caption: 'After the visit' },
        { src: w('clublime', 'streak-empty'), alt: 'A new member’s streak: start your first week', caption: 'A new member' },
        { src: w('clublime', 'streak-states'), alt: 'The streak card while loading, syncing, out of date and unavailable', caption: 'Card states' },
      ],
    },
    made: {
      title: 'Every round on one canvas',
      body: 'All four rounds live on one design canvas as real screens at phone size, so directions are compared on the same screens rather than in separate files.',
      steps: [
        { tool: 'Claude · HTML design canvas', title: 'Screens as live pages', body: 'Each direction is a set of real screens at iPhone size on one set of tokens.' },
        { tool: 'Club Lime campaign', title: 'From the posters', body: 'Halftone dots, italic headlines and stat blocks came from the brand’s posters, with a free typeface standing in for the poster face.' },
        { tool: 'Round notes', title: 'What to try next', body: 'Each round ends with what changed and two or three things to try next, so feedback lands on a specific screen.' },
        { tool: 'Streak canvas', title: 'One worked example', body: 'The streak screens and every state of the card share one example, so a reviewer can check that the dates add up.' },
      ],
    },
    outcome: {
      title: 'Where it stands',
      body: [
        'Round four is the current direction. The streak’s open rules, such as what earns a protected week and which visits count, are written down as questions for the business rather than guessed on a screen.',
        'Nothing here has shipped yet, so there are no numbers to show.',
      ],
    },
  },

  {
    slug: 'viva-echarge',
    title: 'Viva eCharge',
    short: 'EV charging, iOS and web',
    kind: 'EV charging · iOS app and guest web flow',
    platforms: 'iOS, web',
    color: '#0a10d6',
    client: 'Viva Leisure',
    role: 'Product Designer',
    year: '2026',
    status: 'Concept and spec, in development',
    summary:
      'A driver with no app and no account scans the bay, sees the price, pays and walks into the gym. I designed the main flows and every state where charging goes wrong.',
    stage: '#f5f5f5',
    loop: { src: asset('/media/echarge'), note: 'Real UI, captured from the prototype' },
    headline: ['Charging a car should take one scan,', 'not one more account'],
    lede: 'Viva Leisure is putting EV chargers in its gym car parks. The brief for the driver was three words long: plug in, pay, train. Everything hard about it sits between those words.',
    problem: {
      title: 'Money moves before energy does',
      body: 'A charging session starts with a hold on your card and ends with a reading from hardware that can be late, repeated or missing. The design has to earn trust at the moment a stranger is standing in a car park with a cable in their hand.',
      points: [
        { title: 'Most drivers arrive without the app', body: 'The first session cannot depend on an install, a sign-up or a password.' },
        { title: 'A hold feels like a charge', body: 'Unless the amount, the reason and the release are spelled out before the driver pays.' },
        { title: 'Chargers do not always tell the truth', body: 'Updates arrive late or not at all, some chargers cannot read the battery, and cars pause on their own.' },
        { title: 'Idle fees feel like a trap', body: 'A fee for staying plugged in is fair only if the driver saw it coming.' },
      ],
    },
    decisions: [
      {
        title: 'Guest by default. Signing in is optional.',
        body: 'Scanning the code on the bay with the phone camera opens the session in the browser: no install, no account. The app is suggested only afterwards, on the receipt, with the one reason that matters. Next time, skip the scan.',
        shots: [
          { src: w('echarge', 'scan'), alt: 'iPhone camera reading the QR code on a charger', caption: 'Scan with the camera' },
          { src: w('echarge', 'web-confirm'), alt: 'Web page showing charger price and Apple Pay button', caption: 'Pay in the browser' },
          { src: w('echarge', 'web-receipt'), alt: 'Web receipt suggesting the app for next time', caption: 'App offered after, not before' },
        ],
      },
      {
        title: 'The price comes before the payment.',
        body: 'Energy rate, minimum fee and idle fee sit above the pay button. The hold is explained in plain words: charging stops at the limit and whatever is unused is released.',
        shots: [
          { src: w('echarge', 'confirm'), alt: 'Confirm screen listing energy rate, minimum fee, idle fee and a $25 card hold', caption: 'Rates and the hold, up front' },
          { src: w('echarge', 'starting'), alt: 'Screen showing payment authorised and a prompt to plug in the cable', caption: 'What happens next, in order' },
        ],
      },
      {
        title: 'Two charging screens, because there are two kinds of charger.',
        body: 'A DC fast charger can read the battery, so its screen leads with a percentage. An AC charger cannot, so its screen leads with cost and says why, instead of showing a number it would have to invent.',
        shots: [
          { src: w('echarge', 'charging'), alt: 'Charging screen showing battery at 30 percent', caption: 'DC fast: battery level' },
          { src: w('echarge', 'charging-ac'), alt: 'Charging screen showing cost so far with no battery percentage', caption: 'AC: cost, no invented percentage' },
        ],
      },
      {
        title: 'When the data goes quiet, say so.',
        body: 'If the charger stops answering, the screen keeps the last figures, says how old they are, and names the one thing the driver can still do: stop at the charger. A paused car and a charger fault each get their own screen and their own next step.',
        shots: [
          { src: w('echarge', 'stale'), alt: 'Reconnecting screen saying the last update was 3 minutes ago', caption: 'Reconnecting' },
          { src: w('echarge', 'paused'), alt: 'Screen explaining the car has paused charging', caption: 'Paused by the car' },
          { src: w('echarge', 'fault'), alt: 'Screen explaining a charger fault and that only delivered energy is charged', caption: 'Charger fault' },
        ],
      },
      {
        title: 'Idle fees are warned, never sprung.',
        body: 'A countdown starts when charging finishes. The lock screen carries the session as a Live Activity, and a notification gives the driver ten minutes to move before any fee begins.',
        shots: [
          { src: w('echarge', 'lock-screen'), alt: 'Lock screen with a charging Live Activity and two notifications', caption: 'Live Activity and notifications' },
          { src: w('echarge', 'idle-fee'), alt: 'Screen showing idle fees running with a button to confirm the car is unplugged', caption: 'Idle fees, after the warning' },
        ],
      },
    ],
    gallery: {
      label: 'Before the bay',
      title: 'Finding a free charger',
      body: 'The map suggests the nearest site with a free bay, and the site page shows each charger and its price before the drive.',
      shots: [
        { src: w('echarge', 'map'), alt: 'Map of chargers with the nearest free site suggested', caption: 'Map' },
        { src: w('echarge', 'site'), alt: 'Site details listing four chargers with status and price', caption: 'Site and chargers' },
        { src: w('echarge', 'charging'), alt: 'Charging screen', caption: 'Session' },
        { src: w('echarge', 'receipt'), alt: 'Receipt with tax invoice and released hold', caption: 'Receipt' },
      ],
    },
    made: {
      title: 'Every screen is a real page',
      body: 'The flow was designed as live HTML screens rather than static frames: 38 states on one set of design tokens. AI wrote the markup. I directed every decision above it. That is why the charging animation on this page is the real one.',
      steps: [
        { tool: 'Claude · HTML design canvas', title: 'Design in the medium', body: 'Each state is a real screen at phone size, so type, spacing and motion are judged as a driver would see them.' },
        { tool: 'Design-system bundle', title: 'One source for every screen', body: 'Components and tokens live in one bundle. Change the pay button once and all 38 screens follow.' },
        { tool: 'Puppeteer · ffmpeg', title: 'A walkthrough film from the same screens', body: 'The stakeholder walkthrough was rendered frame by frame from those screens, so the film cannot drift from the design.' },
        { tool: 'This page', title: 'Captured, not mocked', body: 'The loop at the top is recorded from the prototype on a stepped clock: real interface, real animation.' },
      ],
    },
    outcome: {
      title: 'Where it stands',
      body: [
        'Concept and specification, October 2026. The app is in development and nothing has shipped, so there are no usage numbers to show yet.',
        'What I would watch after launch: time from scan to charging, the share of sessions completed as a guest, and how many support contacts mention the card hold.',
      ],
    },
  },

  {
    slug: 'supp-society',
    title: 'Supp Society',
    short: 'Supplement shop, Flutter',
    kind: 'Supplement shop · iOS, Android and web in Flutter',
    platforms: 'iOS, Android, web',
    color: '#7bf1df',
    client: 'Supp Society',
    role: 'Design and Flutter build',
    year: '2026',
    status: 'In development',
    summary:
      'I rebuilt thirteen screens of a Shopify-backed shop to a new design in Flutter, held every accessibility number, and designed a Coach concept for what comes next.',
    stage: '#f5f5f5',
    loop: { src: asset('/media/supp'), note: 'Design screens, concept flow' },
    headline: ['A supplement shop', 'that only shows what is real'],
    lede: 'Supp Society is a standalone shopping app on top of Shopify. The new design was drawn for the happy path. My job was to rebuild the app to match it, and to decide what happens everywhere the drawing was silent.',
    problem: {
      title: 'A good-looking design, drawn for one state',
      body: 'The new look arrived as thirteen screens with everything in stock, signed in and loaded. A real shop also has sold-out flavours, empty carts, slow networks and people who read at the largest text size. And one promised feature, an AI Coach, had no data to stand on yet.',
      points: [
        { title: 'Shopify owns identity', body: 'The app must never see a password.' },
        { title: 'Nothing pretend in production', body: 'No buttons for features that do not exist, no invented ratings or match scores.' },
        { title: 'The brand colour fails contrast', body: 'Mint on white measures 1.36 to 1.' },
        { title: 'Coach has no data yet', body: 'Recommending supplements from health data is a privacy decision before it is a design one.' },
      ],
    },
    compare: {
      title: 'From design to Flutter, checked to the point',
      body: 'I rebuilt the screens from the design’s own HTML, not from screenshots, then compared a render of the design with a render of the Flutter widget, region by region. They match within 0.5 to 1.5 points. Left: the development build. Right: the rebuilt screen.',
      pairs: [
        {
          label: 'Welcome',
          before: { src: w('supp', 'before-welcome'), alt: 'Old welcome screen with product packs in a mint circle' },
          after: { src: w('supp', 'after-welcome'), alt: 'New welcome screen with full-bleed photography' },
        },
        {
          label: 'Shop',
          before: { src: w('supp', 'before-shop'), alt: 'Old shop home with a mint promotional card' },
          after: { src: w('supp', 'after-shop'), alt: 'New shop home with a photographic hero and featured product' },
        },
        {
          label: 'Product',
          before: { src: w('supp', 'before-product'), alt: 'Old product page with outlined flavour options' },
          after: { src: w('supp', 'after-product'), alt: 'New product page with flavour chips and a Coach pick' },
        },
      ],
    },
    decisions: [
      {
        title: 'Sign-in belongs to Shopify.',
        body: 'There is no password field, no “forgot password” and no social buttons in the app. Sign-in opens Shopify’s hosted login, so the app never handles a credential.',
        shots: [{ src: w('supp', 'sign-in'), alt: 'Sign-in screen with a single continue button and no password field', caption: 'No password field' }],
      },
      {
        title: 'Accessibility overrides the palette.',
        body: 'The brand mint is 1.36 to 1 on white, so it is a fill only: never text, never an icon, never an edge. The tab-bar marker moved from cyan at 1.8 to 1 to an accent at 6.4 to 1. Tap targets are 48 points, and every screen was checked at the largest text size and at 320 points wide.',
        shots: [{ src: w('supp', 'after-shop'), alt: 'Shop home showing mint used only as a fill', caption: 'Mint as a fill, never as text' }],
      },
      {
        title: 'A sample says it is a sample.',
        body: 'Coach picks, match scores and ratings appear only in development builds and carry a Preview label. Production shows none of them, and there is no Add to cart button until the cart exists. Product rules are just as plain: nothing is preselected, and a sold-out flavour stays selectable so the shopper can see why.',
        shots: [{ src: w('supp', 'after-product'), alt: 'Product page with a struck-through sold-out flavour', caption: 'Sold out stays visible' }],
      },
      {
        title: 'Coach, as a concept.',
        body: 'What I designed next: four onboarding questions (goal, days a week, time of day, ingredients to avoid) and a Coach that uses the answers. A pick on the product page, a suggestion in the cart, and a chat that says it gives general guidance, not medical advice. Coach is not built, and will not be until the privacy question is answered.',
        shots: [
          { src: w('supp', 'onboarding-goal'), alt: 'Onboarding question asking what you are training for', caption: 'Four questions' },
          { src: w('supp', 'coach'), alt: 'Ask Coach chat recommending a product with an Add button', caption: 'Ask Coach' },
          { src: w('supp', 'cart'), alt: 'Cart with a Coach suggestion row', caption: 'Coach in the cart' },
        ],
      },
    ],
    made: {
      title: 'Design, build and QA in one week',
      body: 'This project shows the pipeline most clearly. The design is HTML, the build is Flutter, and the check between them is automated.',
      steps: [
        { tool: 'HTML design canvas', title: 'Old and new, side by side', body: 'Each of the thirteen screens exists as a live page next to the build it replaces.' },
        { tool: 'Flutter · Bloc · go_router', title: 'Rebuilt in the app', body: 'Thirty-four commits over five days, from the welcome pages to the cart.' },
        { tool: 'Widget tests · headless Chrome', title: 'Compared by machine', body: 'A render of the design and a render of the widget are measured against each other, region by region.' },
        { tool: 'iOS Simulator', title: 'Two QA rounds in a day', body: 'Fourteen bugs in the first round, thirteen fixed by the retest, including the largest text size.' },
      ],
    },
    outcome: {
      title: 'Where it stands',
      body: [
        'In development. The rebuilt screens have been handed over. The app has not launched, so there are no store or sales numbers yet.',
        'Still to design: favourites, loyalty, help, the filter sheet, and the loading, empty and error styles for the new look.',
      ],
    },
  },

  {
    slug: 'lc-pharmacy',
    title: 'LC Pharmacy',
    short: 'Pharmacy app and web',
    kind: 'Pharmacy retail · mobile app and web',
    platforms: 'iOS, Android, web',
    color: '#1e6bff',
    client: 'FPT Software',
    role: 'Product Designer',
    year: '2023–2024',
    status: 'Shipped',
    summary:
      'A dense pharmacy app made effortless: checkout in three steps, prescriptions without a pharmacist’s help, and task success up from 37.5% to 95.9%.',
    stage: '#000000',
    loop: { src: asset('/media/lc'), note: 'Measured in usability tests' },
    headline: ['From complexity to clarity', 'for a pharmacy chain'],
    lede: 'LC Pharmacy is a retail chain whose app gives customers medicine, round-the-clock consultations and care. My mission was simple: make a complex pharmacy app feel effortless, so people feel supported and confident when they use it.',
    problem: {
      title: 'Four heuristics the old app broke',
      body: 'A heuristic evaluation against Jakob Nielsen’s ten usability principles surfaced the issues holding the experience back.',
      points: [
        { title: 'Consistency and standards', body: 'Inconsistent spacing, style and colour made a poor visual hierarchy and added cognitive load.' },
        { title: 'Aesthetic and minimalist design', body: 'The design felt dated and content was not logically organised, so screens were dense.' },
        { title: 'Match with the real world', body: 'Information was not shown in a natural order, and internal jargon was hard for customers to follow.' },
        { title: 'Flexibility and efficiency', body: 'Unclear data visualisation and poor colour choices slowed people down.' },
      ],
    },
    decisions: [
      {
        title: 'Checkout in three steps, not one crowded screen.',
        body: 'Products, customer details, delivery and payment used to share one screen, and items that could not be bought straight away could only be deleted. Checkout now runs in three short steps, and a customer can ask for a pharmacist consultation on an unavailable item without leaving the cart.',
        shots: [{ src: lc('cart'), alt: 'Redesigned LC Pharmacy cart and checkout screens', wide: true }],
      },
      {
        title: 'Prescriptions without a pharmacist’s help.',
        body: 'The app and the website behaved differently, and the hierarchy made the feature hard to use alone. One flow now serves both, and customers finish it without someone guiding them.',
        shots: [{ src: lc('prescription'), alt: 'Redesigned prescription ordering screens on app and web', wide: true }],
      },
      {
        title: 'A livelier interface, with a clear hierarchy.',
        body: 'A mascot with real expressions (care, happiness and the occasional frustration), motion at the key moments, and a content hierarchy people can scan.',
        shots: [{ src: lc('redesign'), alt: 'Redesigned LC Pharmacy home, onboarding and prescription screens', wide: true }],
      },
    ],
    gallery: {
      label: 'Process',
      title: 'Listen, map, evaluate',
      body: 'I planned the work in rounds so each insight could feed the next prototype, mapped the flow with the product manager, and scored the existing interface before designing anything.',
      shots: [
        { src: lc('timeline'), alt: 'Project timeline planned in iterative rounds', caption: 'Timeline', wide: true },
        { src: lc('user-flow'), alt: 'User flow for buying medicine', caption: 'User flow', wide: true },
        { src: lc('heuristics'), alt: 'Heuristic evaluation of the old interface', caption: 'Heuristic analysis', wide: true },
      ],
    },
    made: {
      title: 'Research first, then rounds',
      body: 'The final design went through several iterations, shaped by usability tests, A/B tests and surveys.',
      steps: [
        { tool: 'Interviews', title: 'Listening', body: 'Time with real customers, business stakeholders and technical experts before any screen was drawn.' },
        { tool: 'Figma', title: 'Flow and prototype', body: 'The user flow was mapped with the product manager, then prototyped round by round.' },
        { tool: 'Nielsen’s ten heuristics', title: 'Evaluation', body: 'The existing interface was scored to pinpoint problems before solutions.' },
        { tool: 'Usability and A/B tests', title: 'Measure', body: 'Task success and time on task were measured on the old and new flows.' },
      ],
    },
    outcome: {
      title: 'The numbers',
      body: ['Launching was only the first step. Drop rate, task success, time on task, error rate and completion now guide the roadmap.'],
      metrics: [
        { from: 37.5, value: 95.9, decimals: 1, suffix: '%', label: 'Prescription task success' },
        { from: 50.1, value: 7.1, decimals: 1, suffix: 's', label: 'Prescription time on task' },
        { value: 96.8, decimals: 1, suffix: '%', label: 'Cart task success' },
        { value: 7.6, decimals: 1, suffix: 's', label: 'Cart time on task' },
      ],
    },
  },
]

export const getProject = (slug?: string) => projects.find((p) => p.slug === slug)
