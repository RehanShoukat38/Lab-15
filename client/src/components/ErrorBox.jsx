export default function ErrorBox({ message, onRetry }) {
  return (
    <div className="alert-error" role="alert">
      <span>{message || 'Something went wrong.'}</span>
      {onRetry && (
        <button type="button" className="btn btn-secondary btn-sm" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
