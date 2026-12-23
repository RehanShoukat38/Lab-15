import { useState } from 'react';

const SEVERITIES = ['low', 'medium', 'high', 'critical'];
const STATUSES = ['open', 'in-progress', 'resolved'];

export default function BugForm({
  initialValues = {
    title: '',
    description: '',
    severity: 'medium',
    status: 'open',
    assignee: '',
    sprint: 1
  },
  onSubmit,
  submitting = false,
  fieldErrors = {},
  submitLabel = 'Save Bug'
}) {
  const [form, setForm] = useState({
    title: initialValues.title ?? '',
    description: initialValues.description ?? '',
    severity: initialValues.severity ?? 'medium',
    status: initialValues.status ?? 'open',
    assignee: initialValues.assignee ?? '',
    sprint: initialValues.sprint ?? 1
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'sprint' ? Number(value) : value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit} noValidate>
      <div>
        <label className="field-label" htmlFor="bug-title">
          Title
        </label>
        <input
          id="bug-title"
          name="title"
          className="input"
          value={form.title}
          onChange={handleChange}
          placeholder="Short summary (5-100 characters)"
        />
        {fieldErrors.title && <p className="field-error">{fieldErrors.title}</p>}
      </div>

      <div>
        <label className="field-label" htmlFor="bug-description">
          Description
        </label>
        <textarea
          id="bug-description"
          name="description"
          className="textarea"
          rows={4}
          value={form.description}
          onChange={handleChange}
          placeholder="Steps to reproduce, expected vs actual behavior..."
        />
        {fieldErrors.description && <p className="field-error">{fieldErrors.description}</p>}
      </div>

      <div className="form-row-2">
        <div>
          <label className="field-label" htmlFor="bug-severity">
            Severity
          </label>
          <select
            id="bug-severity"
            name="severity"
            className="select"
            value={form.severity}
            onChange={handleChange}
          >
            {SEVERITIES.map((sev) => (
              <option key={sev} value={sev}>
                {sev}
              </option>
            ))}
          </select>
          {fieldErrors.severity && <p className="field-error">{fieldErrors.severity}</p>}
        </div>

        <div>
          <label className="field-label" htmlFor="bug-status">
            Status
          </label>
          <select
            id="bug-status"
            name="status"
            className="select"
            value={form.status}
            onChange={handleChange}
          >
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
          {fieldErrors.status && <p className="field-error">{fieldErrors.status}</p>}
        </div>
      </div>

      <div className="form-row-2">
        <div>
          <label className="field-label" htmlFor="bug-assignee">
            Assignee
          </label>
          <input
            id="bug-assignee"
            name="assignee"
            className="input"
            value={form.assignee}
            onChange={handleChange}
            placeholder="e.g. Ayesha Khan"
          />
          {fieldErrors.assignee && <p className="field-error">{fieldErrors.assignee}</p>}
        </div>

        <div>
          <label className="field-label" htmlFor="bug-sprint">
            Sprint (1-52)
          </label>
          <input
            id="bug-sprint"
            name="sprint"
            type="number"
            min={1}
            max={52}
            className="input"
            value={form.sprint}
            onChange={handleChange}
          />
          {fieldErrors.sprint && <p className="field-error">{fieldErrors.sprint}</p>}
        </div>
      </div>

      <div>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
