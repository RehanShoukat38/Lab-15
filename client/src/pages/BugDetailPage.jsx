import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { bugApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import Loading from '../components/Loading';
import ErrorBox from '../components/ErrorBox';
import SeverityBadge from '../components/SeverityBadge';
import StatusBadge from '../components/StatusBadge';

export default function BugDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const { data: bug, loading, error, retry } = useFetch(
    (signal) => bugApi.get(id, signal),
    [id]
  );

  async function handleDelete() {
    if (!window.confirm('Are you sure you want to delete this bug?')) {
      return;
    }
    setDeleting(true);
    setDeleteError('');
    try {
      await bugApi.remove(id);
      navigate('/bugs');
    } catch (err) {
      setDeleteError(err.message);
      setDeleting(false);
    }
  }

  if (loading) return <Loading message="Loading bug details..." />;

  if (error?.status === 404) {
    return (
      <div className="card empty-state">
        <h2 style={{ marginBottom: '0.5rem' }}>Bug not found</h2>
        <p style={{ marginBottom: '1rem' }}>No bug exists with ID #{id}.</p>
        <Link to="/bugs" className="btn btn-primary">
          Back to Bugs
        </Link>
      </div>
    );
  }

  if (error) return <ErrorBox message={error.message} onRetry={retry} />;
  if (!bug) return null;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            #{bug.id}: {bug.title}
          </h1>
          <p className="page-subtitle">
            Reported on {new Date(bug.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link to="/bugs" className="btn btn-secondary">
            Back to Bugs
          </Link>
          <Link to={`/bugs/${bug.id}/edit`} className="btn btn-primary">
            Edit Bug
          </Link>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      {deleteError && <ErrorBox message={deleteError} />}

      <div className="card">
        <div className="detail-meta">
          <div>
            <div className="stat-label">Severity</div>
            <div style={{ marginTop: '0.35rem' }}>
              <SeverityBadge severity={bug.severity} />
            </div>
          </div>
          <div>
            <div className="stat-label">Status</div>
            <div style={{ marginTop: '0.35rem' }}>
              <StatusBadge status={bug.status} />
            </div>
          </div>
          <div>
            <div className="stat-label">Assignee</div>
            <div style={{ marginTop: '0.35rem', fontWeight: 600 }}>{bug.assignee}</div>
          </div>
          <div>
            <div className="stat-label">Sprint</div>
            <div style={{ marginTop: '0.35rem', fontWeight: 600 }}>Sprint {bug.sprint}</div>
          </div>
        </div>

        <h2 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Description</h2>
        <p style={{ color: 'var(--text-muted)', whiteSpace: 'pre-wrap' }}>
          {bug.description || 'No description provided.'}
        </p>
      </div>
    </div>
  );
}
