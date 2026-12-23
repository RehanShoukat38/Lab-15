import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { bugApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import BugForm from '../components/BugForm';
import Loading from '../components/Loading';
import ErrorBox from '../components/ErrorBox';

export default function EditBugPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const { data: bug, loading, error, retry } = useFetch(
    (signal) => bugApi.get(id, signal),
    [id]
  );

  async function handleUpdate(payload) {
    setSubmitting(true);
    setSubmitError('');
    setFieldErrors({});
    try {
      await bugApi.update(id, payload);
      navigate(`/bugs/${id}`);
    } catch (err) {
      setSubmitError(err.message);
      if (err.errors) {
        setFieldErrors(err.errors);
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loading message="Loading bug for editing..." />;

  if (error?.status === 404) {
    return (
      <div className="card empty-state">
        <h2 style={{ marginBottom: '0.5rem' }}>Bug not found</h2>
        <p style={{ marginBottom: '1rem' }}>Cannot edit bug #{id} because it does not exist.</p>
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
          <h1 className="page-title">Edit Bug #{bug.id}</h1>
          <p className="page-subtitle">Update details, severity, status, or sprint assignment</p>
        </div>
        <Link to={`/bugs/${bug.id}`} className="btn btn-secondary">
          Back to Details
        </Link>
      </div>

      {submitError && <ErrorBox message={submitError} />}

      <div className="card">
        <BugForm
          initialValues={bug}
          onSubmit={handleUpdate}
          submitting={submitting}
          fieldErrors={fieldErrors}
          submitLabel="Update Bug"
        />
      </div>
    </div>
  );
}
