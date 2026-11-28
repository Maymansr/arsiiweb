import { Link } from 'react-router-dom';

export default function SectionHeading({ eyebrow, title, description, link, linkLabel }) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {link && <Link className="text-link" to={link}>{linkLabel} <span aria-hidden="true">→</span></Link>}
    </div>
  );
}
