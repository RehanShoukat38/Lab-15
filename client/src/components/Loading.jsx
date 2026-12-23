export default function Loading({ message = 'Loading...' }) {
  return (
    <div className="loading-box" role="status" aria-live="polite">
      <span className="spinner" />
      <span>{message}</span>
    </div>
  );
}
