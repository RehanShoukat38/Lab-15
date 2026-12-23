import { useState } from 'react';
import { Link } from 'react-router-dom';
import { bugApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import Loading from '../components/Loading';
import ErrorBox from '../components/ErrorBox';
import SeverityBadge from '../components/SeverityBadge';
import BurndownChart from '../components/BurndownChart';

const COLUMNS = [
  { key: 'open', label: 'Open' },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'resolved', label: 'Resolved' }
];

export default function SprintBoardPage() {
  const [selectedSprint, setSelectedSprint] = useState(1);
  const [movingId, setMovingId] = useState(null);
  const [moveError, setMoveError] = useState('');

  const { data: bugs, loading, error, retry, setData } = useFetch(
    (signal) => bugApi.list({}, signal),
    []
  );

  async function handleMove(bugId, nextStatus) {
    setMovingId(bugId);
    setMoveError('');
    try {
      const updated = await bugApi.patch(bugId, { status: nextStatus });
      setData((prev) => (prev || []).map((b) => (b.id === bugId ? updated : b)));
    } catch (err) {
      setMoveError(err.message);
    } finally {
      setMovingId(null);
    }
  }

  if (loading) return <Loading message="Loading sprint board..." />;
  if (error) return <ErrorBox message={error.message} onRetry={retry} />;

  const allBugs = bugs || [];
  const sprintOptions = Array.from(new Set([1, 2, ...allBugs.map((b) => b.sprint)])).sort(
    (a, b) => a - b
  );
  const sprintBugs = allBugs.filter((b) => b.sprint === selectedSprint);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Sprint Board</h1>
          <p className="page-subtitle">Move bugs across workflow stages using PATCH updates</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <label htmlFor="sprint-select" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            Sprint:
          </label>
          <select
            id="sprint-select"
            className="select"
            style={{ width: 'auto' }}
            value={selectedSprint}
            onChange={(e) => setSelectedSprint(Number(e.target.value))}
          >
            {sprintOptions.map((s) => (
              <option key={s} value={s}>
                Sprint {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {moveError && <ErrorBox message={moveError} />}

      <BurndownChart bugs={sprintBugs} />

      {sprintBugs.length === 0 ? (
        <div className="card empty-state">No bugs assigned to Sprint {selectedSprint}.</div>
      ) : (
        <div className="board-grid">
          {COLUMNS.map((col) => {
            const items = sprintBugs.filter((b) => b.status === col.key);
            return (
              <div key={col.key} className="board-column">
                <div className="board-column-header">
                  <span>{col.label}</span>
                  <span className="badge badge-low">{items.length}</span>
                </div>
                {items.length === 0 ? (
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>No items</p>
                ) : (
                  items.map((bug) => (
                    <div key={bug.id} className="board-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>#{bug.id}</span>
                        <SeverityBadge severity={bug.severity} />
                      </div>
                      <Link to={`/bugs/${bug.id}`} className="bug-title-link" style={{ display: 'block', marginBottom: '0.35rem' }}>
                        {bug.title}
                      </Link>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Assignee: {bug.assignee}
                      </div>
                      <div className="board-card-actions">
                        {COLUMNS.filter((target) => target.key !== bug.status).map((target) => (
                          <button
                            key={target.key}
                            type="button"
                            className="btn btn-secondary btn-sm"
                            disabled={movingId === bug.id}
                            onClick={() => handleMove(bug.id, target.key)}
                          >
                            Move to {target.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
