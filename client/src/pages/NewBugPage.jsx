import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { bugApi } from '../services/api';
import BugForm from '../components/BugForm';
import ErrorBox from '../components/ErrorBox';

export default function NewBugPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  async function handleCreate(payload) {
    setSubmitting(true);
    setErrorMessage('');
    setFieldErrors({});
    try {
      const created = await bugApi.create(payload);
      navigate(`/bugs/${created.id}`);
    } catch (err) {
      setErrorMessage(err.message);
      if (err.errors) {
        setFieldErrors(err.errors);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Report a Bug</h1>
          <p className="page-subtitle">Log a new defect for triage and sprint planning</p>
        </div>
        <Link to="/bugs" className="btn btn-secondary">
          Back to Bugs
        </Link>
      </div>

      {errorMessage && <ErrorBox message={errorMessage} />}

      <div className="card">
        <BugForm
          onSubmit={handleCreate}
          submitting={submitting}
          fieldErrors={fieldErrors}
          submitLabel="Submit Bug"
        />
      </div>
    </div>
  );
}
