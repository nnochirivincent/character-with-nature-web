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
                A growing library for discovery, reflection and everyday life.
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

       

        <ScrollReveal delay={140}>
          <Link to="/guidance" className="btn btn-gold">
            Explore Parent &amp; Educator Guidance
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}