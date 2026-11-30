const founders = [
  {
    name: 'Subhajit Dutta',
    role: 'Founder',
    title: 'Runs paid acquisition and funnels',
    photo: '/media/subhajit.jpg',
    alt: 'Subhajit Dutta speaking at a desk during an event',
    lead: 'Seven figures of Meta spend since 2023. Knows which creative pays back and which only collects likes.',
    points: [
      { text: '7-figure Meta ad spend managed since 2023' },
      { text: 'FlexiFunnels Achievers Award' }
    ]
  }
];

const Founders = () => {
  return (
    <section className="founders-section" id="founders">
      <div className="container">
        <div className="founders-intro">
          <div>
            <div className="section-label">Who you work with</div>
            <h2 className="problem-headline">
              One founder. <em>Named on every account.</em>
            </h2>
          </div>
          <p className="founders-lede">
            Subhajit leads every engagement, from the systems we build to the ad spend they have to pay back.
          </p>
        </div>

        <div className="founders-grid">
          {founders.map((f) => (
            <article className="founder" key={f.name}>
              <div className="founder-photo">
                <img src={f.photo} alt={f.alt} loading="lazy" width="640" height="800" />
              </div>
              <div className="founder-body">
                <div className="founder-head">
                  <h3 className="founder-name">{f.name}</h3>
                  <span className="founder-role">{f.role}</span>
                </div>
                <div className="founder-title">{f.title}</div>
                <p className="founder-lead">{f.lead}</p>
                <ul className="founder-points">
                  {f.points.map((p) => (
                    <li key={p.text}>
                      <span>{p.text}</span>
                      {p.note && <span className="founder-note">{p.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Founders;
