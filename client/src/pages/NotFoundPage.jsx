import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="card empty-state">
      <h1 style={{ fontSize: '2.2rem', marginBottom: '0.4rem' }}>404</h1>
      <p style={{ marginBottom: '1rem' }}>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Back to Dashboard
      </Link>
    </div>
  );
}
