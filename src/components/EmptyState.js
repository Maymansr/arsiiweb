export default function EmptyState({ title, description }) {
  return (
    <div className="empty-state">
      <span aria-hidden="true">⌕</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
