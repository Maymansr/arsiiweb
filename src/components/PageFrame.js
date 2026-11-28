export default function PageFrame({ eyebrow, title, highlight, intro, children }) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}<br /><span>{highlight}</span></h1>
          <p>{intro}</p>
        </div>
      </section>
      {children}
    </>
  );
}
