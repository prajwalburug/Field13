import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import PageHero from '../components/f13/PageHero';
import Guarantees from '../components/f13/Guarantees';
import Team from '../components/f13/Team';
import FinalCta from '../components/f13/FinalCta';
import Footer from '../components/layout/Footer';
import { calProps } from '../data/site';
import { verticals } from '../data/verticals';

/*
 * One landing page per vertical at /for/<slug>, built from src/data/verticals.jsx.
 * Not linked from the main site. Same styles as the homepage, one action: book a call.
 * Order: hero, problem, systems, steps, promises or guarantees, team, FAQ, call.
 */

const Head = ({ label, heading, lede }) => (
  <div className="sp-head">
    <div>
      <div className="f13-label">{label}</div>
      <h2 className="f13-h2">{heading}</h2>
    </div>
    {lede && <p className="f13-lede">{lede}</p>}
  </div>
);

const Cards = ({ items, parts = false }) => (
  <div className={`f13-cards ${items.length === 4 ? 'f13-cards-4' : 'hm-cards-3'}`}>
    {items.map((it, i) => (
      <div className={`f13-card${parts ? ' hm-system' : ''}`} key={it.name}>
        <span className="f13-card-n">{String(i + 1).padStart(2, '0')}</span>
        <h3 className="f13-h3">{it.name}</h3>
        <p>{it.body}</p>
        {parts && it.parts && (
          <ul className="hm-parts">
            {it.parts.map((p) => <li key={p}>{p}</li>)}
          </ul>
        )}
      </div>
    ))}
  </div>
);

const usePageMeta = (title, description) => {
  useEffect(() => {
    if (!title) return undefined;
    const prevTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute('content');
    document.title = title;
    meta?.setAttribute('content', description);
    return () => {
      document.title = prevTitle;
      if (meta && prevDesc != null) meta.setAttribute('content', prevDesc);
    };
  }, [title, description]);
};

const VerticalPage = () => {
  const { slug } = useParams();
  const v = verticals[slug];
  usePageMeta(v?.title, v?.description);
  if (!v) return <Navigate to="/" replace />;

  return (
    <div className={`vp vp-${v.slug}`}>
      <PageHero tag={v.hero.tag} eyebrow={v.hero.eyebrow} title={v.hero.title} lede={v.hero.lede}>
        <div className="f13-actions">
          <a {...calProps} className="f13-btn f13-btn-blue">See the system we’d build</a>
        </div>
        <p className="f13-cta-note">{v.hero.note}</p>
      </PageHero>

      <section className="f13-sheet f13-sheet-bone hm-problem">
        <div className="f13-wrap">
          <Head label="The problem" heading={v.problems.heading} />
          <Cards items={v.problems.items} />
          <p className="vp-check"><span className="f13-label">Try this</span>{v.problems.check}</p>
        </div>
      </section>

      <section className="f13-sheet f13-sheet-graphite" id="systems">
        <div className="f13-wrap">
          <Head label="What we build" heading={v.systems.heading} lede={v.systems.lede} />
          <Cards items={v.systems.items} parts />
          <p className="hm-note">{v.systems.note}</p>
        </div>
      </section>

      <section className="f13-sheet f13-sheet-bone" id="how">
        <div className="f13-wrap">
          <Head label="How it works" heading={v.steps.heading} />
          <ol className="sp-steps hm-steps vp-steps">
            {v.steps.items.map((st, i) => (
              <li key={st.name}>
                <span className="sp-step-n">0{i + 1}</span>
                <strong>{st.name}</strong>
                <span>{st.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {v.promises && (
        <section className="f13-sheet f13-sheet-black" id="promises">
          <div className="f13-wrap">
            <Head label="Our promise" heading={v.promises.heading} />
            <Cards items={v.promises.items} />
          </div>
        </section>
      )}

      {v.showGuarantees && <Guarantees />}
      <Team />

      <section className="f13-sheet f13-sheet-bone" id="faq">
        <div className="f13-wrap sp-faq-grid">
          <div>
            <div className="f13-label">Questions</div>
            <h2 className="f13-h2">What people <em>ask first.</em></h2>
          </div>
          <div className="sp-faq-list">
            {v.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCta heading={v.cta.heading} lede={v.cta.lede} note={v.cta.note} />
      <Footer />
    </div>
  );
};

export default VerticalPage;
