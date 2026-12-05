import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';

// Previews are layout placeholders. Set to false to hide them, or replace them
// with approved CWN materials, before public launch.
const SHOW_PREVIEWS = false;

const CHILDREN = [
  'Illustrated stories and short, age-appropriate videos introducing the Laws',
  'Nature explorations and hands-on discoveries',
  'Visual reflection prompts and creative journal pages',
  'Creative activities, picture cards and printable pages',
  'Posters, games and exploration cards to keep Nature and its Laws alive in children’s everyday lives',
];

const ADULTS = [
  'Guidance on the Laws and their spiritual meaning',
  'Preparation notes and practical instructions',
  'Conversation starters and guided reflections',
  'Support for connecting discoveries to character and everyday life',
  'Suggestions for exploring at home, in schools and with children’s groups',
];

const PETALS = [0, 45, 90, 135, 180, 225, 270, 315];

function List({ label, items }) {
  return (
    <div className="idx-col">
      <h3 className="idx-label">{label}</h3>
      <ul className="idx-list">
        {items.map((text, i) => (
          <li key={text}>
            <span className="idx-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <span className="idx-title">{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Resources() {
  return (
    <section className="guidance" aria-labelledby="guidance-title">
      <div className="wrap">
        <ScrollReveal>
          <div className="guide-intro">
            <header className="section-head">
              <h2 id="guidance-title">
                <span className="h-line">A growing library for discovery,</span>{' '}
                <span className="h-line">reflection and everyday life.</span>
              </h2>
              <p>
                We’re developing stories, videos, nature explorations and creative resources that
                help children discover spiritual principles through Nature and bring their
                understanding into everyday choices—with guidance for the adults alongside them.
              </p>
            </header>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={60}>
          <div className="idx guide-lists">
            <List label="For children" items={CHILDREN} />
            <List label="For parents and educators" items={ADULTS} />
          </div>
        </ScrollReveal>

        {SHOW_PREVIEWS && (
          <ScrollReveal delay={100}>
            <p className="previews-label">A first look at the resources</p>
            <div className="previews">
              {/* Story preview */}
              <article className="pv" aria-label="Sample illustrated story page">
                <span className="pv-sample">Sample preview</span>
                <svg viewBox="0 0 300 120" className="pv-svg" role="img" aria-label="Illustration of a sunflower growing beside a seed">
                  <rect width="300" height="120" fill="#f6e7b8" />
                  <circle cx="238" cy="30" r="16" fill="#f3b53f" opacity=".85" />
                  <path d="M0 92 C60 80 120 84 180 92 S270 96 300 88 V120 H0Z" fill="#6b4a2e" />
                  <path d="M84 92 V50" stroke="#3f7a3a" strokeWidth="4" strokeLinecap="round" />
                  <path d="M84 72 C66 68 60 58 62 52 C74 54 82 62 84 72Z" fill="#4d8f45" />
                  <g transform="translate(84 38)">
                    {PETALS.map((a) => (
                      <ellipse key={a} cx="0" cy="-13" rx="5" ry="10" fill="#f3b53f" transform={`rotate(${a})`} />
                    ))}
                    <circle r="8" fill="#5a3b1e" />
                  </g>
                  <ellipse cx="170" cy="98" rx="10" ry="4.5" fill="#2b2a28" />
                  <path d="M162 98 C168 96 174 96 179 98" stroke="#d9d4c8" strokeWidth="1.6" fill="none" />
                </svg>
                <div className="pv-body">
                  <span className="pv-type">Illustrated story</span>
                  <strong className="pv-title">One becomes many</strong>
                  <span className="pv-text">
                    A single seed went into the soil. Look closely at the centre…
                  </span>
                </div>
              </article>

              {/* Exploration preview */}
              <article className="pv" aria-label="Sample nature exploration card">
                <span className="pv-sample">Sample preview</span>
                <div className="pv-card-top">
                  <span className="pv-type">Nature exploration</span>
                  <strong className="pv-title">Look closer at a seed</strong>
                </div>
                <ol className="pv-steps">
                  <li>Find a seed or a seed head outdoors.</li>
                  <li>Look closely. What do you notice?</li>
                  <li>Draw it in your journal.</li>
                </ol>
              </article>

              {/* Adult guide preview */}
              <article className="pv" aria-label="Sample parent and educator guide page">
                <span className="pv-sample">Sample preview</span>
                <div className="pv-doc-head">Parent &amp; educator guide</div>
                <div className="pv-body">
                  <strong className="pv-title">The unseen law of sowing</strong>
                  <div className="pv-lines" aria-hidden="true"><i /><i /><i /></div>
                  <span className="pv-sub">Preparation notes</span>
                  <div className="pv-lines" aria-hidden="true"><i /><i /></div>
                  <span className="pv-sub">Conversation starters</span>
                  <div className="pv-lines" aria-hidden="true"><i /><i /></div>
                </div>
              </article>
            </div>
          </ScrollReveal>
        )}

        <ScrollReveal delay={140}>
          <Link to="/guidance" className="btn btn-gold">
            Explore Parent &amp; Educator Guidance
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}