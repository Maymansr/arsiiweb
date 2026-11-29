export default function Avatar({ professional, large = false }) {
  return (
    <div className={`pro-avatar${large ? ' avatar-large' : ''}`} style={{ '--avatar-color': professional.color }}>
      {professional.image
        ? <img src={`/images/${professional.image}`} alt={`Portrait de ${professional.name}`} />
        : <span>{professional.initials}</span>}
      <i aria-hidden="true">{professional.emoji}</i>
    </div>
  );
}
