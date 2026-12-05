import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import sunflower from '../assets/sunflower-hd.jpg';
import zoomImg from '../assets/sunflower-zoom.jpg';
import ScrollReveal from './ScrollReveal';

// Optional images: the section works until these files are added to src/assets
// (seed.png / seed.webp / seed.jpg and sowing.png / sowing.webp / sowing.jpg).
const seedFiles = import.meta.glob('../assets/seed.{png,webp,jpg}', { eager: true, import: 'default' });
const sowFiles = import.meta.glob('../assets/sowing.{png,webp,jpg}', { eager: true, import: 'default' });
const seedSrc = Object.values(seedFiles)[0];
const sowSrc = Object.values(sowFiles)[0];

// Approved wording for each stage.
const STAGES = [
  {
    id: 'discover',
    label: 'Discover',
    heading: 'One becomes many.',
    body:
      'A single seed went into the soil. Look closely at the centre: hundreds of the exact sunflower seeds have grown. In nature every harvest multiples what was originally planted.',
  },
  {
    id: 'connect',
    label: 'Connect',
    heading: 'The unseen law of sowing.',
    body:
      'Just as the earth multiplies a physical seed, human life responds to the quiet seeds of our thoughts, words, and actions. What we release into the world bears fruit according to its own nature—and returns multiplied.',
  },
  {
    id: 'create',
    label: 'Create',
    heading: 'What will you sow?',
    body:
      'Unlike a seed, you get to choose what you plant. Think of one moment you will face today: if your response were to return to you a hundredfold, what would you choose to bring to it?',
  },
];

// Connect: three groups that fade in about half a second apart.
const CONNECT = [
  { title: 'What we sow', items: ['Thoughts', 'Words', 'Deeds'] },
  { title: 'What we shape', items: ['Our character', 'Our relationships'] },
  { title: 'What returns to us', items: ['The consequences'] },
];

function SeedPlaceholder() {
  return (
    <svg className="sun-seed" viewBox="0 0 120 60" aria-hidden="true">
      <path d="M6 30 C26 6 80 4 114 30 C80 56 26 54 6 30 Z" fill="#2b2a28" />
      <path d="M22 30 C46 22 76 22 100 30" stroke="#d9d4c8" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".9" />
    </svg>
  );
}

export default function Discovery() {
  const [active, setActive] = useState('discover'); // Discover is shown first
  const current = STAGES.find((s) => s.id === active);

  return (
    <section className="sun" aria-labelledby="sun-title">
      <div className="wrap">
        <ScrollReveal>
          <header className="sun-head">
            <h2 id="sun-title">
              <span>A discovery in Nature.</span>
              <span className="sun-h-second">A deeper discovery within.</span>
            </h2>
            <div className="sun-copy">
              <p className="sun-intro">
                Look closer. What might the visible world help children discover about the
                unseen—and how it shapes their lives?
              </p>
              <p className="sun-explain">
                See how children discover a pattern in Nature, connect it to their inner lives,
                and explore how to live in harmony with the principle it reveals.
              </p>
              <p className="sun-instruction">
                Pause and notice. Choose a discovery point and see where it leads.
              </p>
            </div>
          </header>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="sun-grid">
            <div className="sun-left">
              {/* Buttons above the visual; the active one is dark green */}
              <div className="sun-tabs" role="group" aria-label="Discovery points">
                {STAGES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`sun-tab${active === s.id ? ' on' : ''}`}
                    aria-pressed={active === s.id}
                    onClick={() => setActive(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="sun-visual" data-stage={active}>
                {/* Sunflower: full in Discover, faint in Connect, behind the hand in Create */}
                <div className="sun-stage">
                  <img
                    src={sunflower}
                    alt="A sunflower in bloom with a bee, growing in the soil"
                    className="sun-img"
                    decoding="async"
                  />
                </div>

                {/* Discover: the seed, an arrow to the flower's centre, then the magnified seed detail */}
                {seedSrc ? (
                  <img
                    className="sun-seed"
                    src={seedSrc}
                    alt="A single sunflower seed resting on the soil"
                    aria-hidden={active !== 'discover'}
                    decoding="async"
                  />
                ) : (
                  <SeedPlaceholder />
                )}
                <svg className="sun-overlay" viewBox="0 0 100 66.67" preserveAspectRatio="none" aria-hidden="true">
                  <path className="ov-arrow" pathLength="1" d="M 19 52 C 24 41 32 34 40.6 30.4" />
                  <path className="ov-head" d="M0 0 L-3.4 -1.8 L-3.4 1.8 Z" transform="translate(41.8 29.9) rotate(-22)" />
                  <circle className="ov-ring" cx="44.3" cy="28.9" r="1.7" />
                  <path className="ov-link" pathLength="1" d="M 46 28.3 L 52.2 25.7" />
                </svg>
                <div
                  className="sun-lens"
                  style={{ backgroundImage: `url(${zoomImg})` }}
                  aria-hidden="true"
                />

                {/* Connect: text and arrows built as separate website elements */}
                <div className="cx" aria-hidden={active !== 'connect'}>
                  {CONNECT.map((group, i) => (
                    <Fragment key={group.title}>
                      {i > 0 && (
                        <span className="cx-arrow cx-item" style={{ '--d': `${i * 0.5 - 0.25}s` }} aria-hidden="true">
                          <svg viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M10 2v18M3 14l7 8 7-8" />
                          </svg>
                        </span>
                      )}
                      <div className="cx-group cx-item" style={{ '--d': `${i * 0.5}s` }}>
                        <span className="cx-title">{group.title}</span>
                        <span className="cx-items">
                          {group.items.map((item, j) => (
                            <Fragment key={item}>
                              {j > 0 && <i aria-hidden="true">·</i>}
                              <b>{item}</b>
                            </Fragment>
                          ))}
                        </span>
                      </div>
                    </Fragment>
                  ))}
                </div>

                {/* Create: the hand sowing a seed, with the sunflower behind it */}
                {sowSrc ? (
                  <img
                    className="sun-sow"
                    src={sowSrc}
                    alt="A hand sowing a seed"
                    aria-hidden={active !== 'create'}
                    decoding="async"
                  />
                ) : (
                  <p className="sun-sow-note">Hand sowing a seed (image to be added)</p>
                )}
              </div>
            </div>

            <div className="sun-panel" aria-live="polite">
              <div className="sun-panel-inner">
                <div className="sun-kicker">{current.label}</div>
                <h3>{current.heading}</h3>
                <p>{current.body}</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <p className="sun-more">
          <Link to="/approach">More About Discover → Connect → Create</Link>
        </p>
      </div>
    </section>
  );
}