import { Link } from 'react-router-dom';
import { bugApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import Loading from '../components/Loading';
import ErrorBox from '../components/ErrorBox';
import SeverityBadge from '../components/SeverityBadge';
import StatusBadge from '../components/StatusBadge';

export default function DashboardPage() {
  const { data: bugs, loading, error, retry } = useFetch(
    (signal) => bugApi.list({}, signal),
    []
  );

  if (loading) return <Loading message="Loading dashboard summary..." />;
  if (error) return <ErrorBox message={error.message} onRetry={retry} />;

  const list = bugs || [];
  const openCount = list.filter((b) => b.status === 'open').length;
  const inProgressCount = list.filter((b) => b.status === 'in-progress').length;
  const resolvedCount = list.filter((b) => b.status === 'resolved').length;
  const criticalBugs = list.filter((b) => b.severity === 'critical' || b.severity === 'high');

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of active bugs across all sprints</p>
        </div>
        <Link to="/bugs/new" className="btn btn-primary">
          + Report Bug
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-label">Total Bugs</div>
          <div className="stat-value">{list.length}</div>
        </div>
        <div className="stat-card open">
          <div className="stat-label">Open</div>
          <div className="stat-value">{openCount}</div>
        </div>
        <div className="stat-card in-progress">
          <div className="stat-label">In Progress</div>
          <div className="stat-value">{inProgressCount}</div>
        </div>
        <div className="stat-card resolved">
          <div className="stat-label">Resolved</div>
          <div className="stat-value">{resolvedCount}</div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>High &amp; Critical Bugs</h2>
          <Link to="/bugs" className="btn btn-secondary btn-sm">
            View All Bugs
          </Link>
        </div>
        {criticalBugs.length === 0 ? (
          <div className="empty-state">No high or critical bugs reported.</div>
        ) : (
          <table className="bug-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Assignee</th>
                <th>Sprint</th>
              </tr>
            </thead>
            <tbody>
              {criticalBugs.map((bug) => (
                <tr key={bug.id}>
                  <td>
                    <Link to={`/bugs/${bug.id}`} className="bug-title-link">
                      {bug.title}
                    </Link>
                  </td>
                  <td><SeverityBadge severity={bug.severity} /></td>
                  <td><StatusBadge status={bug.status} /></td>
                  <td>{bug.assignee}</td>
                  <td>Sprint {bug.sprint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
