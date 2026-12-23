import { Link, useSearchParams } from 'react-router-dom';
import { bugApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import Loading from '../components/Loading';
import ErrorBox from '../components/ErrorBox';
import SeverityBadge from '../components/SeverityBadge';
import StatusBadge from '../components/StatusBadge';

export default function BugListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get('status') || '';
  const severity = searchParams.get('severity') || '';
  const q = searchParams.get('q') || '';

  const { data: bugs, loading, error, retry } = useFetch(
    (signal) => bugApi.list({ status, severity, q }, signal),
    [status, severity, q]
  );

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  }

  function clearFilters() {
    setSearchParams({});
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Bugs</h1>
          <p className="page-subtitle">Filter by status, severity, or search in title</p>
        </div>
        <Link to="/bugs/new" className="btn btn-primary">
          + Report Bug
        </Link>
      </div>

      <div className="filters-bar">
        <input
          type="search"
          className="input"
          placeholder="Search bug titles..."
          aria-label="Search bug titles"
          value={q}
          onChange={(e) => updateFilter('q', e.target.value)}
        />
        <select
          className="select"
          aria-label="Filter by status"
          value={status}
          onChange={(e) => updateFilter('status', e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
        <select
          className="select"
          aria-label="Filter by severity"
          value={severity}
          onChange={(e) => updateFilter('severity', e.target.value)}
        >
          <option value="">All Severities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
        {(status || severity || q) && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={clearFilters}>
            Clear Filters
          </button>
        )}
      </div>

      {loading && <Loading message="Fetching bugs..." />}
      {error && <ErrorBox message={error.message} onRetry={retry} />}

      {!loading && !error && (
        <div className="card">
          {!bugs || bugs.length === 0 ? (
            <div className="empty-state">
              <p>No bugs match the selected filters.</p>
            </div>
          ) : (
            <table className="bug-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Assignee</th>
                  <th>Sprint</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bugs.map((bug) => (
                  <tr key={bug.id}>
                    <td>#{bug.id}</td>
                    <td>
                      <Link to={`/bugs/${bug.id}`} className="bug-title-link">
                        {bug.title}
                      </Link>
                    </td>
                    <td><SeverityBadge severity={bug.severity} /></td>
                    <td><StatusBadge status={bug.status} /></td>
                    <td>{bug.assignee}</td>
                    <td>Sprint {bug.sprint}</td>
                    <td>
                      <Link to={`/bugs/${bug.id}/edit`} className="btn btn-secondary btn-sm">
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
