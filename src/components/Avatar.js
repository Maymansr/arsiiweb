export default function Avatar({ professional, large = false }) {
  return (
    <div className={`pro-avatar${large ? ' avatar-large' : ''}`} style={{ '--avatar-color': professional.color }} aria-hidden="true">
      <span>{professional.initials}</span>
      <i>{professional.emoji}</i>
    </div>
  );
}
