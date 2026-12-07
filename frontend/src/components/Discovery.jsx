import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import discoverImg from '../assets/sunflower-discover.jpg';
import createImg from '../assets/sunflower-create.jpg';
import ScrollReveal from './ScrollReveal';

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

export default function Discovery() {
  const [active, setActive] = useState('discover'); // Discover is shown first
  const [seen, setSeen] = useState(false);          // starts the arrow once the section is on screen
  const visualRef = useRef(null);
  const current = STAGES.find((s) => s.id === active);

  useEffect(() => {
    const el = visualRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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

              <div
                className="sun-visual"
                data-stage={active}
                data-seen={seen ? 'yes' : 'no'}
                ref={visualRef}
              >
                {/* Discover: the seed on the soil and the sunflower */}
                <img
                  className="sun-layer sun-img-discover"
                  src={discoverImg}
                  alt="A sunflower in bloom beside a single sunflower seed resting on the soil"
                  aria-hidden={active !== 'discover'}
                  decoding="async"
                />

                {/* Create: the hand sowing a seed (fills the whole picture area) */}
                <img
                  className="sun-layer sun-img-create"
                  src={createImg}
                  alt="A hand sowing a sunflower seed into the soil, with a sunflower behind"
                  aria-hidden={active !== 'create'}
                  decoding="async"
                />

                {/* Discover: arrow from the seed to the flower, then the magnifier circle */}
                <svg className="sun-overlay" viewBox="0 0 100 36.11" preserveAspectRatio="none" aria-hidden="true">
                  <path className="ov-arrow" pathLength="1" d="M 22.5 29 C 31 22 42 20.5 52.4 17.3" />
                  <path className="ov-head" d="M0 0 L-2.6 -1.4 L-2.6 1.4 Z" transform="translate(54.7 16.7) rotate(-16)" />
                </svg>
                <div
                  className="sun-lens"
                  style={{ backgroundImage: `url(${discoverImg})` }}
                  aria-hidden="true"
                />

                {/* Connect: text and arrows built as separate website elements */}
                <div className="cx" aria-hidden={active !== 'connect'}>
                  {CONNECT.map((group, i) => (
                    <Fragment key={group.title}>
                      {i > 0 && (
                        <span className="cx-arrow cx-item" style={{ '--d': `${i * 0.5 - 0.25}s` }} aria-hidden="true">
                          <svg viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 10h18M14 3l8 7-8 7" />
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