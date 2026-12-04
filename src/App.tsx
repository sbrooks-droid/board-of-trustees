import React, { useState } from 'react';
import { Header } from './components/Header';

/**
 * BOARD OF TRUSTEES — Flint Hill School (2026 website design)
 * Recreation of https://www.flinthill.org/board-of-trustees/ built on the
 * shared Apply & Engage design system (design.css): brand palette, typography
 * scale, section scaffolding (.fh-* classes), the Visit Campus hero treatment
 * (.us-hero), and the full-page site menu (Header.tsx).
 *
 * Sections (top → bottom):
 *   1. Hero — navy field, 48%/52% two-column, campus photo right with
 *      circular left-edge clip; Board of Trustees title + mission copy.
 *   2. The Board Chair — Eric Hemmer's statement, full width (white).
 *   3. Shaping Flint Hill's Future — vertical accordion + photo crossfade
 *      (blue field), ported from Upper School's Pathway section (.bot-shape*).
 *   4. Meet Our Board of Trustees — profile panel + clickable thumbnail grid
 *      (Eric Hemmer first, then alpha order) on a #efefef field.
 *   5. Board Committees — seven committees in our FAQ format (.bot-faq*,
 *      ported from student-success's .sst-faq*) with navy accents (white).
 *   6. Chairman Emeritus / Trustees Emeriti / Board Chairs — two-column
 *      mockup layout: blue field + emeriti & chairs lists left, photo right
 *      with green "Chairman Emeritus" box (.bot-legacy*, user request 2026-12-04).
 */

const IMG = 'https://www.flinthill.org/wp-content/uploads';

/* ---------- Hero photo (user swap 2026-12-04) ---------- */
const HERO_IMG = `${IMG}/2025/08/54580194655_265442c541_o-r-w.jpg`;

/* ---------- The Board Chair ---------- */
const CHAIR_QUOTE =
  'As trustees, our deepest commitment is to serve as the stewards of Flint Hill’s mission, core values, and student-centered learning. Our Board is charged not just with overseeing the present, but with advancing our Strategic Vision and securing Flint Hill’s legacy for future generations. Through thoughtful policy-making, rigorous financial oversight, and generous support, we ensure that our school continues to thrive as a dynamic environment of academic excellence, innovative teaching and learning, and character.';

const CHAIR_PHOTO = `${IMG}/2026/07/Eric-Hemmer-Edit2.jpg`;

/* ---------- Meet the Board — 22 trustees (live-site order: alphabetical) ---------- */
type Trustee = { name: string; img: string; roles: string[]; parent?: string; employer: string };

const TRUSTEES: Trustee[] = [
  { name: 'Eric Hemmer', img: `${IMG}/2026/07/Eric-Hemmer-Edit2.jpg`, roles: ['Executive Committee', 'Board Chair'], parent: 'Parent ’23', employer: 'Praxis Solutions, President' },
  { name: 'Keith Anderson', img: `${IMG}/2026/07/bot-webKeith-Anderson.jpg`, roles: ['Finance Committee', 'Investment Committee'], parent: 'Parent ’28', employer: 'CBG Building Company, President' },
  { name: 'Stephanie Anderson', img: `${IMG}/2026/07/BOT-Stephanie-Anderson.jpg`, roles: ['2026–27 Parents’ Association President'], parent: 'Parent ’28', employer: 'CRC Companies, Former Creative Director and Strategic Advisor' },
  { name: 'AJ Andreas', img: `${IMG}/2025/08/AJ-Andreas-1.jpg`, roles: ['Development Committee', 'Finance Committee'], parent: 'Parent ’29, ’31', employer: 'Andreas Enterprises, Vice President' },
  { name: 'Omar Balkissoon', img: `${IMG}/2026/12/omarnewOmarB-Crop220-circle-30212b7319fe6d5cdddc647e07e4f984-rca27fpi9goy.avif`, roles: ['Audit Committee', 'Investment Committee'], parent: 'Parent ’28, ’29, ’30', employer: 'Geospark Analytics, Founder and CEO' },
  { name: 'Taylor Chess', img: `${IMG}/2023/05/Chess-CROP220.jpg`, roles: ['Finance Committee', 'Development Committee'], parent: 'Parent ’13, ’14, ’18, ’21', employer: 'Peterson Companies, President, Development' },
  { name: 'Nate Davis', img: `${IMG}/2023/05/Davis-CROP.jpg`, roles: ['Executive Committee', 'Finance Committee', 'Committee on Trustees'], parent: 'Parent ’03, H’05, ’08 · Grandparent ’30', employer: 'Stride, Former CEO and Chairman' },
  { name: 'Viny Frontin, CPA', img: `${IMG}/2025/08/Viny-Frontin-board.jpeg`, roles: ['Audit Committee', 'Development Committee', 'Institutional Equity & Inclusion Committee'], parent: 'Parent H’26, ’31', employer: 'Frontec Financial, Former President and CEO' },
  { name: 'Lauren Vanni Kinard', img: `${IMG}/2025/08/Lauren-Kinard-board.jpeg`, roles: ['Development Committee', 'Finance Committee'], parent: 'Parent ’32, ’33', employer: 'First Excel Title, President' },
  { name: 'Miki Toliver King', img: `${IMG}/bb-plugin/cache/MTKing_ver2-240x300-circle-44a98f7bf2ef5bd414d37deba5782552-rca27fpi9goy.jpg`, roles: ['Audit Committee', 'Institutional Equity & Inclusion Committee'], parent: 'Parent ’24, ’28', employer: 'Google, Managing Director' },
  { name: 'Lisa Lisker', img: `${IMG}/2025/08/Lisa-Lisker.jpg`, roles: ['Audit Committee', 'Committee on Trustees Chair'], parent: 'Parent ’15, ’16', employer: 'Huckaby Davis Lisker Inc., President and CEO' },
  { name: 'Patrick McHonett', img: `${IMG}/2023/08/patrick-bot.jpg`, roles: [], parent: 'Parent ’35, ’31', employer: 'Flint Hill School, Head of School' },
  { name: 'Richard Moxley', img: `${IMG}/2023/05/Richard-Moxley.jpg`, roles: ['Executive Committee', 'Finance Committee', 'Committee on Trustees', 'Board Vice Chair'], parent: 'Parent ’16, ’18, ’21', employer: 'Razor’s Edge Ventures, Managing Partner' },
  { name: 'Joe Musella', img: `${IMG}/2023/05/Musella-CROP220.jpg`, roles: ['Investment Committee Chair', 'Committee on Trustees', 'Institutional Equity & Inclusion Committee'], parent: 'Parent ’25, ’27', employer: 'Vistage, CEO Board Chair' },
  { name: 'Kelly Nakamato', img: `${IMG}/2023/08/Kcrop.jpg`, roles: ['Audit Committee', 'Executive Committee', 'Development Committee Chair'], parent: 'Parent ’25', employer: 'PwC, Partner' },
  { name: 'Barbara O’Reilly', img: `${IMG}/2025/08/Barbara-O_Reilly2.jpg`, roles: ['Development Committee', 'Finance Committee'], parent: 'Parent ’27', employer: 'Windmill Hill Consulting, Founder and Principal' },
  { name: 'Tanaia Parker', img: `${IMG}/2023/05/Parker-CROP.png`, roles: ['Audit Committee Chair', 'Investment Committee', 'Institutional Equity & Inclusion Committee'], parent: 'Parent ’23, ’30', employer: 'T. White Parker, President and CEO' },
  { name: 'Lauren Rabbitt Aiello', img: `${IMG}/2026/07/BOT-webpage-Lauren-Rabbitt-Aiello-Headshot.jpg`, roles: ['Finance Committee', 'Development Committee'], parent: 'Parent ’33, ’34', employer: 'Waterview Capital Management, Principal · Roadside Development, Partner' },
  { name: 'Russ Reeder', img: `${IMG}/2025/08/Russ-Reeder2.jpg`, roles: ['Finance Committee', 'Investment Committee'], parent: 'Parent ’24, ’26, ’28', employer: 'KeyDelta, Founder & CEO' },
  { name: 'Darryl Schaffer', img: `${IMG}/2026/07/Darryl.jpg`, roles: ['Finance Committee', 'Investment Committee'], parent: 'Parent ’27', employer: 'Microsoft US Commercial, CTO' },
  { name: 'Mahesh Shenai', img: `${IMG}/2023/08/M2crop.jpg`, roles: ['Finance Committee', 'Institutional Equity & Inclusion Committee Chair', 'Investment Committee'], parent: 'Parent ’30, ’37', employer: 'Inova Health System, Neurosurgeon' },
  { name: 'Dave White', img: `${IMG}/2023/08/Dcrop3.jpg`, roles: ['Finance Committee Chair', 'Executive Committee'], parent: 'Parent ’27', employer: 'Independent Consultant' },
];

/* ---------- Meet Our Board — lorem bios (user request 2026-12-04: "the bio text can be lorem ipsum") ---------- */
const LOREM_BIO_1 = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';
const LOREM_BIO_2 = 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

/* ---------- Chairman Emeritus + Trustees Emeriti (live-site copy) ---------- */
const CHAIRMAN_EMERITUS = 'John T. “Til” Hazel Jr. (deceased)';

const TRUSTEES_EMERITI = [
  'Sister Martha Carpenter, OSF',
  'Edward R. Carr',
  'Otis D. Coston Jr.',
  'John M. Dowd',
  'The Honorable Johanna L. Fitzpatrick',
  'Richard J. Hendrix',
  'Paul C. Kincheloe Jr. (deceased)',
  'Michael C. McCarey',
  'William N. Melton',
  'Norris E. Mitchell',
  'John M. Thomas',
  'Lucia “Pia” Trigiani',
  'Reverend Edwin M. Ward (deceased)',
];

/* ---------- Board Chairs — timeline since 1990 ---------- */
const BOARD_CHAIRS = [
  { name: 'Til Hazel', years: '1990 – 2010' },
  { name: 'Skip Coston', years: '2010 – 2016' },
  { name: 'Rick Hendrix', years: '2016 – 2020' },
  { name: 'Pia Trigiani', years: '2020 – 2026' },
  { name: 'Eric Hemmer', years: '2026 – Present', current: true },
];

/* ---------- Board Committees (live-site copy) ---------- */
const COMMITTEES = [
  {
    name: 'Audit Committee',
    body: 'The Audit Committee recommends the independent auditor for Board approval and works with the auditor to establish the scope of the audit. This committee has oversight over the School’s major business and operational risks to assure the Board that the risks are identified and managed appropriately.',
  },
  {
    name: 'Committee on Trustees',
    body: 'The Committee on Trustees coordinates the identification, cultivation, recruitment and orientation of new trustees; re-nominates sitting trustees; nominates officers; and facilitates the annual Board and head of school assessment.',
  },
  {
    name: 'Development Committee',
    body: 'The Development Committee coordinates the School’s fundraising activities and advises the Board on the financial goals of the annual campaign and on any capital or endowment campaign.',
  },
  {
    name: 'Executive Committee',
    body: 'The Executive Committee consists of the chair, vice chair, and the chairs of the Finance Committee, Committee on Trustees and Development Committee, as well as the secretary of the Corporation and up to one additional member of the Board of Trustees. This committee coordinates the work of the Board with the Board Chair; serves as a sounding board for the head of school; acts in place of the Board between Board meetings in the manner prescribed by the bylaws and as expressly delegated by the Board, and reports any actions to the Board in a timely fashion.',
  },
  {
    name: 'Finance Committee',
    body: 'The Finance Committee develops the long-range financial plan and yearly operational budget, including setting tuition levels for Board approval and monitors the implementation of the budget.',
  },
  {
    name: 'Investment Committee',
    body: 'The Investment Committee develops recommendations for how the School will invest its endowment and what amount of return on investment the School will use in its yearly operating budget. The committee also monitors the investment portfolio’s return.',
  },
  {
    name: 'Institutional Equity and Inclusion Committee',
    body: 'The Institutional Equity and Inclusion Committee ensures continued institutional progress in developing and executing strategic equity and inclusion initiatives.',
  },
];



/* ---------- Shaping Flint Hill's Future — vertical accordion + photo crossfade.
   Ported 1:1 from Upper School's "A Pathway to Challenge, Independence, and
   Purpose" section (E:\UpperSchool\src .us-belong pattern), classes re-prefixed
   bot-shape*. Blue field #0066a6 like the US original. Photos = Upper School's
   Pathway section images (user request 2026-12-04). ---------- */
const SHAPE_ITEMS: { title: string; body: string; image: string }[] = [
  {
    title: 'Guardian of the Mission',
    body: "Trustees protect Flint Hill’s mission, core values, and student-centered learning environment. By adopting clear strategic goals and establishing policies that reinforce them, the Board ensures every decision keeps students at the center of a thriving culture of academic excellence and character.",
    /* Upper School Pathway photos (user request 2026-12-04 — no outside placeholders) */
    image: 'https://www.flinthill.org/wp-content/uploads/2026/11/Driving-Student-Excellence.avif',
  },
  {
    title: 'Champion of Strategic Vision',
    body: "The Board looks beyond day-to-day operations to advance Flint Hill’s Strategic Vision and secure the school's legacy for future generations. Through forward-thinking leadership, trustees foster an environment of innovative teaching and learning that prepares Huskies to lead and succeed.",
    image: 'https://www.flinthill.org/wp-content/uploads/2026/11/Empowering-Independent-Learners.avif',
  },
  {
    title: 'Steward of Financial Strength',
    body: "Trustees accept accountability for Flint Hill’s long-term financial stability and sustainability. Through rigorous financial oversight and generous philanthropic support, the Board ensures the school has the resources needed to invest in people, programs, and campus spaces for years to come.",
    image: 'https://www.flinthill.org/wp-content/uploads/2026/11/Cultivating-Identity.avif',
  },
  {
    title: 'Partner in School Leadership',
    body: "The Board is responsible for hiring, supporting, and evaluating the Head of School. By maintaining a strong, collaborative partnership with school leadership, trustees ensure consistent accountability and empower the Head of School to bring Flint Hill’s mission and vision to life.",
    image: 'https://www.flinthill.org/wp-content/uploads/2026/11/Inspiring-Exceptional-Growth.avif',
  },
];

/* Click-to-open accordion — state lives in App so the section photo can crossfade with it. */
type ShapeProps = { open: number | null; setOpen: (i: number | null) => void };
const ShapeAccordion: React.FC<ShapeProps> = ({ open, setOpen }) => {
  return (
    <div className="bot-shape__acc">
      {SHAPE_ITEMS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title} className={`bot-shape__item${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="bot-shape__head"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="bot-shape__icon" aria-hidden="true">
                {/* plus that rotates into a minus when open */}
                <i />
                <i />
              </span>
              <span className="bot-shape__title">{item.title}</span>
            </button>
            <div className="bot-shape__panel">
              <div className="bot-shape__body">
                <p>{item.body}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const App: React.FC = () => {
  // Board Committees FAQ — all closed on load (matches our FAQ pattern)
  const [commOpen, setCommOpen] = useState<number | null>(null);
  // Shaping Flint Hill's Future — first item open on load (US Pathway behavior)
  const [shapeOpen, setShapeOpen] = useState<number | null>(0);
  // Meet Our Board — active trustee in the profile panel; Eric Hemmer is index 0
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    /* .fhs-fpt-root scopes the ported site-header CSS */
    <div className="fhs-fpt-root">
      {/* Site header — full menu, ported 1:1 from the financial-aid project
          (E:\financial-aid\src\components/Header.tsx + design.css SITE HEADER /
          FULL-PAGE MENU OVERLAY block). */}
      <Header />

      {/* Desktop only: clearance under the fixed site header (see design.css) */}
      <div className="us-header-band" aria-hidden="true" />

      {/* ============ 1. HERO — Visit Campus hero treatment (48%/52% two-column,
          campus photo right with circular left-edge clip), Board of Trustees
          content from the live page. ============ */}
      <section className="us-hero">
        <div className="us-hero__inner">
          <div className="us-hero__col-a">
            <h1 className="fh-title">Board of<br />Trustees</h1>
            <p>The Board of Trustees’ primary responsibility is to guard the School’s mission. The Board adopts the School’s mission, vision, and strategic goals and then establishes policies that reinforce them.</p>
            <p>In addition, the Board accepts accountability for the School’s financial stability and is responsible for hiring and evaluating the head of school.</p>
          </div>
          <div className="us-hero__col-b">
            <img
              className="us-hero__photo"
              src={HERO_IMG}
              alt="Flint Hill graduates in academic regalia at a ceremony"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* ============ 2. THE BOARD CHAIR — Eric Hemmer's statement + headshot ============ */}
      <section className="fh-section bot-chair">
        <div className="fh-inner bot-chair__grid">
          <div>
            <h2 className="fh-title">A Message From Our Board Chair</h2>
            <blockquote className="bot-chair__quote">“{CHAIR_QUOTE}”</blockquote>
          </div>
          {/* Headshot removed for now (user request 2026-12-04) — quote takes full width.
              Restore by re-adding the .bot-chair__photo-wrap block + two-column grid. */}
        </div>
      </section>

      {/* ============ 2b. SHAPING FLINT HILL'S FUTURE — accordion + photo crossfade
          (ported from Upper School's Pathway section; blue field like US) ============ */}
      <section className="fh-section bot-shape">
        <div className="bot-shape__grid">
          <div className="bot-shape__col">
            <h2 className="fh-title">Shaping Flint Hill’s Future</h2>
            <ShapeAccordion open={shapeOpen} setOpen={setShapeOpen} />
          </div>
          {/* Crossfade stack — default photo when all closed, item photo when its accordion is open */}
          <figure className="bot-shape__photo">
            <img
              src={SHAPE_ITEMS[0].image}
              alt="Flint Hill campus"
              className={shapeOpen === null ? 'is-active' : ''}
            />
            {SHAPE_ITEMS.map((item, i) => (
              <img
                key={i}
                src={item.image}
                alt=""
                aria-hidden={shapeOpen !== i}
                className={shapeOpen === i ? 'is-active' : ''}
              />
            ))}
          </figure>
        </div>
      </section>

      {/* ============ 3. MEET OUR BOARD OF TRUSTEES — profile panel + thumb grid (user request 2026-12-04, mockup) ============ */}
      <section className="fh-section bot-meet" id="bot-meet">
        <div className="fh-inner">
          <h2 className="fh-title">Meet Our Board of Trustees</h2>
          {/* Body copy size + full width (user request 2026-12-04; was .fh-subtitle) */}
          <p className="fh-body bot-meet__intro">All committees appointed by the Board of Trustees follow the National Association of Independent Schools (NAIS) Principles of Good Practice.</p>

          {/* Active trustee profile — click a thumbnail below to swap (Eric Hemmer first, then alpha order) */}
          <div className="bot-profile">
            <div className="bot-profile__text">
              <h3 className="bot-profile__name">{TRUSTEES[activeIdx].name}</h3>
              {TRUSTEES[activeIdx].roles.length > 0 && (
                <div className="bot-profile__roles">
                  {TRUSTEES[activeIdx].roles.map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </div>
              )}
              {TRUSTEES[activeIdx].parent && <p className="bot-profile__parent">{TRUSTEES[activeIdx].parent}</p>}
              <p className="bot-profile__employer">{TRUSTEES[activeIdx].employer}</p>
              <div className="bot-profile__bio">
                <p>{LOREM_BIO_1}</p>
                <p>{LOREM_BIO_2}</p>
              </div>
            </div>
            <figure className="bot-profile__photo">
              <img src={TRUSTEES[activeIdx].img} alt={`Portrait of ${TRUSTEES[activeIdx].name}`} />
            </figure>
          </div>

          {/* Thumbnail grid — click a trustee to load them into the profile above */}
          <div className="bot-thumbs">
            {TRUSTEES.map((t, i) => (
              <button
                key={t.name}
                type="button"
                className={`bot-thumb${i === activeIdx ? ' is-active' : ''}`}
                onClick={() => {
                  setActiveIdx(i);
                  // Pop back up so the profile panel update is visible (user request 2026-12-04)
                  document.getElementById('bot-meet')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                aria-label={`View ${t.name}`}
              >
                <img src={t.img} alt="" loading="lazy" />
                <span className="bot-thumb__name">{t.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 5. BOARD COMMITTEES — FAQ format (user request 2026-12-04) ============
          Same structure/sizes as our FAQs (.sst-faq* on student-success), navy in
          place of the green accents; old vertical accordion + photos removed.
          Moved directly under "Meet Our Board" per user request 2026-12-04. */}
      <section className="fh-section bot-comm">
        <div className="fh-inner">
          <h2 className="fh-title">Board Committees</h2>
          <div className="bot-faq__list">
            {COMMITTEES.map((c, i) => {
              const isOpen = commOpen === i;
              return (
                <div key={c.name} className={`bot-faq-item${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="bot-faq-head"
                    aria-expanded={isOpen}
                    onClick={() => setCommOpen(isOpen ? null : i)}
                  >
                    <span className="bot-faq-q">{c.name}</span>
                    <span className="bot-faq-icon" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </button>
                  <div className="bot-faq-panel">
                    <div className="bot-faq-body">
                      <div className="bot-faq-box">
                        <p>{c.body}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 6. CHAIRMAN EMERITUS / TRUSTEES EMERITI / BOARD CHAIRS — mockup layout (user request 2026-12-04) ============ */}
      <section className="fh-section bot-legacy">
        <div className="bot-legacy__grid">
          <div className="bot-legacy__left">
            <h3 className="bot-legacy__title">Trustees Emeriti</h3>
            <ul className="bot-legacy__list">
              {TRUSTEES_EMERITI.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <h3 className="bot-legacy__title bot-legacy__title--chairs">Board Chairs</h3>
            <div className="bot-legacy__chairs">
              {BOARD_CHAIRS.map((c) => (
                <p key={c.name}>{c.name}: {c.years}</p>
              ))}
            </div>
          </div>
          <div className="bot-legacy__right">
            <img src={`${IMG}/2026/12/2026-Website-Design7.avif`} alt="John T. “Til” Hazel Jr." />
            <div className="bot-legacy__chair-box">
              <span className="bot-legacy__label">Chairman Emeritus</span>
              <p>{CHAIRMAN_EMERITUS}</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default App;
