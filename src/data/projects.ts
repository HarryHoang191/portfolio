// Case studies. Each one is a row in the index on the homepage and a page at /work/:slug.
// Copy is drafted from the project sources. What Hieu still has to check is in notes.local.ts
// (see notes.ts), which stays on his machine.

import { asset } from './asset'

export type Shot = { src: string; alt: string; caption?: string; wide?: boolean }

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
const brand = (id: string) => w('zoofit', `brand-${id}`)

export const projects: Project[] = [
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
    slug: 'zoo-fit',
    title: 'Zoo Fit',
    short: 'Member app, five brands',
    kind: 'Multibrand gym member app · iOS, Android and web',
    platforms: 'iOS, Android, web',
    color: '#e2f76c',
    client: 'Viva Leisure',
    role: 'Lead Product Designer',
    year: '2026',
    status: 'Five brands on one codebase',
    summary:
      'Viva Leisure runs several gym brands, and each had its own member app. I led the design system that folded them into one Flutter app, where a brand is a short list of differences on top of a shared base.',
    stage: '#151515',
    loop: { src: asset('/media/zoofit'), note: 'Real UI, captured from the prototype' },
    preview: [
      { src: brand('zoo'), bg: '#1a1a1a', alt: 'Zoo Fit sign-in screen' },
      { src: brand('plus'), bg: '#0b2d7a', alt: 'Plus Fitness sign-in screen' },
      { src: brand('clublime'), bg: '#e3e6df', alt: 'Club Lime sign-in screen' },
      { src: brand('hiit'), bg: '#101012', alt: 'HIIT Republic sign-in screen' },
      { src: brand('worldgym'), bg: '#e6e4e1', alt: 'World Gym sign-in screen' },
    ],
    headline: ['One app, five brands,', 'and none of them looks borrowed'],
    lede: 'A Zoo Fit member and a Club Lime member do the same things in their gym’s app: open the door, check their membership, sort out a payment. They used to do it in separate apps, designed, built and fixed one brand at a time. The job was one app that every brand could call its own.',
    hero: {
      shots: [
        { src: brand('zoo'), alt: 'Zoo Fit sign-in: yellow on charcoal', caption: 'Zoo Fit' },
        { src: brand('plus'), alt: 'Plus Fitness sign-in: blue mesh with volt buttons', caption: 'Plus Fitness' },
        { src: brand('clublime'), alt: 'Club Lime sign-in: light ground, lime button with a black label', caption: 'Club Lime' },
        { src: brand('hiit'), alt: 'HIIT Republic sign-in: near-black with orange buttons', caption: 'HIIT Republic' },
        { src: brand('worldgym'), alt: 'World Gym sign-in: light ground with red buttons', caption: 'World Gym' },
      ],
      note: 'The same sign-in screen in five brands, captured from the current build',
    },
    context: {
      title: 'Five apps doing one job',
      body: [
        'Each brand shipped its own member app. Zoo Fit’s was written in SwiftUI for iPhone, and Android needed its own work. Every fix had to be designed and built again for the next brand, and the apps drifted apart.',
        'Plus Fitness shows how far. Its app had one “primary” colour doing two jobs, so the brand blue landed on buttons where the volt belonged, and the app read blue-on-black in some places and volt-on-black in others.',
      ],
    },
    myRole: [
      'I led the multibrand design system: the token architecture, how each brand sits on the shared base, and the review of every brand’s screens.',
      'The engineering team rebuilt the app in Flutter. The code is theirs.',
    ],
    problem: {
      title: 'Five brand books that disagree',
      body: 'Brand guidelines are written one brand at a time, mostly for posters and websites. Put five of them on the same screens and they argue: one brand is dark only, one is light only, one can use its colour as text and another cannot. The system had to let each brand be itself without a single screen asking which brand it is in.',
      points: [
        { title: 'No screen asks which brand it is in', body: 'A brand is data. A new need becomes a new role in the system, never an “if Plus Fitness” in a screen.' },
        { title: 'Each platform feels like itself', body: 'iPhone members expect iOS. Android members expect Android.' },
        { title: 'A theme never changes what a member can do', body: 'Nor which account they are signed in to.' },
        { title: 'Guidelines move', body: 'Club Lime received new brand guidelines in November 2026, in the middle of the project.' },
      ],
    },
    decisions: [
      {
        title: 'Zoo is the base. Every other brand is a list of differences.',
        body: 'The shared design language was drawn on Zoo Fit first, so Zoo’s own brand file is almost empty: its yellow, its two typefaces, and a pink and mint pair kept for chips. Every other brand states only what it changes and inherits whatever it leaves out. A new brand is a working app from the first day and becomes itself one decision at a time.',
        shots: [],
        table: {
          caption: 'What each brand states. Everything else comes from the base.',
          head: ['Zoo Fit', 'Plus Fitness', 'Club Lime', 'HIIT Republic', 'World Gym'],
          rows: [
            {
              label: 'Identity',
              cells: [
                { swatch: '#E2F76C', text: 'Yellow' },
                { swatch: '#2533D5', text: 'PF Blue' },
                { swatch: '#17350D', text: 'Avocado' },
                { swatch: '#F53D13', text: 'Orange' },
                { swatch: '#ED334A', text: 'Red' },
              ],
            },
            {
              label: 'Buttons',
              cells: [
                { swatch: '#E2F76C', text: 'Yellow' },
                { swatch: '#D6FF00', text: 'Volt' },
                { swatch: '#82FA00', text: 'Lime, black label' },
                { swatch: '#F53D13', text: 'Orange, white label' },
                { swatch: '#CC092F', text: 'Deep red' },
              ],
            },
            { label: 'Display type', cells: ['WS Modern Ephemera', 'Bicyclette', 'HAL Gap', 'Unbounded', 'Libre Baskerville'] },
            { label: 'Text type', cells: ['System', 'Gilroy', 'Hanken Grotesk', 'Inter', 'Montserrat'] },
            { label: 'Card corners', cells: ['22 px', '12 px', '24 px', '6 px', '4 px'] },
            { label: 'Schemes', cells: ['Dark only', 'Dark and light', 'Light only', 'Dark only', 'Dark and light'] },
          ],
        },
      },
      {
        title: 'Split who you are from what you press.',
        body: 'Every brand used to have one primary colour, asked to be both the logo and the button. I split the slot into identity and action, and every brand now states both, even when they are the same colour. On Plus Fitness the blue marks the brand and volt marks every button.',
        shots: [{ src: brand('plus'), alt: 'Plus Fitness sign-in with a blue mesh and volt buttons', caption: 'Plus Fitness: blue identity, volt action' }],
      },
      {
        title: 'A brand colour is a fill, unless it passes as text.',
        body: 'Club Lime’s lime is the loudest thing in its guidelines, and as text on its light ground it reads at 1.2 to 1. So lime is only ever a fill: the wedge behind the tab bar, the main button under a black label. Text is black or avocado. Across every brand, text on a fill is worked out from the fill itself and coloured text gets its own contrast check. Where a brand gives its own answer, the answer wins: Zoo’s ink on yellow is a warm near-black, and HIIT Republic sets white on its orange where the formula would pick black.',
        shots: [{ src: brand('clublime'), alt: 'Club Lime sign-in with a lime button under a black label', caption: 'Club Lime: lime as a fill only' }],
      },
      {
        title: 'Light and dark belong to the brand, not the phone.',
        body: 'Every brand inherits a complete light and dark palette, but not every brand ships both. Zoo Fit’s design language is dark and has no signed-off light version, so the app never shows Zoo in light, whatever the phone or a saved setting says. HIIT Republic is a near-black screen with a photograph behind the greeting; on a pale screen it would be a different brand, so it stays dark too. Club Lime’s new guidelines are light only. Where a brand ships both, members choose in Settings.',
        shots: [
          { src: brand('zoo'), alt: 'Zoo Fit sign-in in its dark scheme', caption: 'Zoo Fit: dark only' },
          { src: brand('hiit'), alt: 'HIIT Republic sign-in in its dark scheme', caption: 'HIIT Republic: dark only' },
        ],
      },
      {
        title: 'One set of screens, each platform’s own frame.',
        body: 'The screens are shared; the frame around them is not. On iPhone the tab bar and back button use Apple’s Liquid Glass, with blur and refraction set per brand. On Android the same screens sit in Material 3. A brand can turn glass off with one switch and use Material everywhere.',
        shots: [],
      },
      {
        title: 'A brand changes how the app looks, never what it does.',
        body: 'Look, features and account are decided in three separate places. The brand file sets the look. Features come from the brand’s build and the gym’s own settings: Zoo Fit has no class timetable, and HIIT Republic has no streaks and no Coach. Sign-in and the connection to the gym’s systems are never touched by a theme, so a brand sent from the server can change a colour but can never redirect a member’s account.',
        shots: [],
      },
      {
        title: 'Layouts from the server, with the built-in screen as the floor.',
        body: 'Brands want their own home screen, not just their own colours. Some screens can now take a layout from the server that places the screen’s own sections and fills them with the member’s data. A layout can place things but never unlock them, and if anything in it fails, the built-in screen appears instead. The test is World Gym, an experimental fifth brand: its server-driven pages name no colour and no typeface, so the same document that would arrive in Zoo’s yellow arrives in World Gym’s red.',
        shots: [{ src: brand('worldgym'), alt: 'World Gym sign-in on a light ground with red buttons', caption: 'World Gym: the experimental fifth brand' }],
      },
    ],
    chapter: {
      label: 'Chapter',
      title: 'Recognition, in every brand’s colours',
      body: 'Streaks and tiers were the first large feature designed on the shared system, so they had to work in every brand from the start. The brief asked for the opposite of most habit trackers: recognise the habit, protect it when a week is missed, and never show a broken chain.',
      points: [
        { title: 'A missed week is protected, not punished', body: 'Milestones award freezes, and a freeze is spent automatically on the week a member misses.' },
        { title: 'Tier follows lifetime visits, and never drops', body: 'Tier colours are the same in every brand: the tier is a programme, not a brand.' },
        { title: 'The year view has to be earned', body: 'Below twelve weeks the card is a short road. The full year appears once there is something to see.' },
        { title: 'Never zero by accident', body: 'While loading, the card shows no figure. While syncing, it shows the last confirmed count.' },
      ],
      loop: true,
    },
    moments: {
      title: 'Celebrations queue, and each has its own weight',
      body: 'Streak started, milestone, tier, badge: one at a time, in that order. The count runs for 1.2 seconds, cells light in step with it and the flame ignites last. With Reduce Motion on, every screen is complete on its final frame. These are captures of the prototype, not re-animations.',
      items: [
        { id: 'started', title: 'Streak started', body: 'Week one. An ember, then a flame: kindled, not exploded.', src: asset('/work/zoofit/moment-started') },
        { id: 'milestone', title: '24 weeks in a row', body: 'The count runs up, the weeks light in order, the flame ignites last.', src: asset('/work/zoofit/moment-milestone') },
        { id: 'badge', title: 'Badge unlocked', body: 'Drops in and lands with a ring. Lighter than a tier, because badges come often.', src: asset('/work/zoofit/moment-badge') },
      ],
    },
    gallery: {
      label: 'Screens',
      title: 'The streak work, screen by screen',
      body: 'From the prototype the Flutter screens were built from, themed by the same tokens the app uses.',
      shots: [
        { src: w('zoofit', 'home'), alt: 'Home screen with member card and a weekly streak card', caption: 'Home: your progress' },
        { src: w('zoofit', 'streak'), alt: 'Weekly streak page with weeks, visits, freezes and a calendar', caption: 'Weekly streak' },
        { src: w('zoofit', 'tier'), alt: 'Your tier page showing a silver medal and the tier ladder', caption: 'Your tier' },
        { src: w('zoofit', 'achievements'), alt: 'Achievements page with earned and locked badges', caption: 'Achievements' },
      ],
    },
    made: {
      title: 'Tokens first, screens second',
      body: 'The prototypes and the app read the same token file, so a decision about a brand is made once and shows up everywhere.',
      steps: [
        { tool: 'Claude · HTML prototypes', title: 'Screens as code', body: 'Home, streak, tier, achievements and the celebration moments as live pages, each switchable between brands with one parameter.' },
        { tool: 'Design tokens', title: 'The same tokens as the app', body: 'Colour, type and radius in the prototypes come from the token file the Flutter app uses, so a brand switch in the prototype matches the build.' },
        { tool: 'Brand preview', title: 'Every brand on every screen', body: 'A development build switches the whole app to any brand without a rebuild, so each brand was reviewed in the real app, not in a mock-up.' },
        { tool: 'Flutter', title: 'Built from the screens', body: 'The engineering team built the app from these prototypes, with notes on what to drop on older Android phones.' },
      ],
    },
    outcome: {
      title: 'Where it stands',
      body: [
        'One Flutter codebase builds the member app for iOS, Android and the web. Five brands are bundled in it, and World Gym is an experiment.',
        'There are no results I can share yet.',
      ],
    },
    reflection: {
      title: 'What I would do earlier',
      points: [
        { title: 'Decide what belongs to the brand before drawing a brand', body: 'In the first pass, other brands came out with Zoo’s buttons and status colours, because tokens only Zoo needed had been put in the base. Next time I would sort every token into “system” or “brand” before drawing a single brand screen.' },
        { title: 'Guidelines are not written for apps', body: 'Club Lime’s new guidelines arrived mid-project. Because identity, action and fill were already separate, they changed one brand file rather than the screens.' },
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
