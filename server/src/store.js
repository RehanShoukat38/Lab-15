const initialBugs = [
  {
    id: 1,
    title: 'Login button unresponsive on Safari mobile',
    description: 'Tapping the primary Sign In button on iOS Safari 17 does not trigger form submission.',
    severity: 'critical',
    status: 'open',
    assignee: 'Ayesha Khan',
    sprint: 1,
    createdAt: '2026-12-15T09:30:00.000Z'
  },
  {
    id: 2,
    title: 'Pagination offset skips last item on page 2',
    description: 'When limit=10 and page=2, the 11th record is omitted from the JSON response.',
    severity: 'high',
    status: 'in-progress',
    assignee: 'Bilal Ahmed',
    sprint: 1,
    createdAt: '2026-12-16T11:15:00.000Z'
  },
  {
    id: 3,
    title: 'Dark mode contrast too low on secondary badges',
    description: 'Low-severity badge text fails WCAG AA contrast ratio against muted background.',
    severity: 'low',
    status: 'resolved',
    assignee: 'Sara Tariq',
    sprint: 1,
    createdAt: '2026-12-17T14:20:00.000Z'
  },
  {
    id: 4,
    title: 'CSV export drops UTF-8 characters in bug titles',
    description: 'Non-ASCII characters are garbled when opening exported reports in Excel.',
    severity: 'medium',
    status: 'open',
    assignee: 'Usman Ali',
    sprint: 1,
    createdAt: '2026-12-18T16:45:00.000Z'
  },
  {
    id: 5,
    title: 'WebSocket reconnect loop floods server logs',
    description: 'Disconnected clients retry every 50ms without exponential backoff.',
    severity: 'high',
    status: 'in-progress',
    assignee: 'Ayesha Khan',
    sprint: 2,
    createdAt: '2026-12-19T10:05:00.000Z'
  },
  {
    id: 6,
    title: 'Tooltip remains stuck after modal closes',
    description: 'Hovering the delete icon before pressing Escape leaves the tooltip visible.',
    severity: 'low',
    status: 'resolved',
    assignee: 'Bilal Ahmed',
    sprint: 1,
    createdAt: '2026-12-20T08:50:00.000Z'
  }
];

export function createBugStore(seed = initialBugs) {
  let bugs = seed.map((b) => ({ ...b }));
  let nextId = bugs.reduce((max, b) => Math.max(max, b.id), 0) + 1;

  return {
    list({ status, severity, q, page, limit } = {}) {
      let result = bugs.filter((bug) => {
        if (status && bug.status !== status) return false;
        if (severity && bug.severity !== severity) return false;
        if (q && !bug.title.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      });

      if (page !== undefined || limit !== undefined) {
        const pageNum = Math.max(1, parseInt(page, 10) || 1);
        const limitNum = Math.max(1, parseInt(limit, 10) || 10);
        const start = (pageNum - 1) * limitNum;
        result = result.slice(start, start + limitNum);
      }

      return result;
    },

    getById(id) {
      return bugs.find((b) => b.id === id) || null;
    },

    create(data) {
      const bug = {
        id: nextId++,
        title: data.title.trim(),
        description: (data.description || '').trim(),
        severity: data.severity,
        status: data.status,
        assignee: (data.assignee || 'Unassigned').trim() || 'Unassigned',
        sprint: Number(data.sprint),
        createdAt: new Date().toISOString()
      };
      bugs.push(bug);
      return bug;
    },

    update(id, data) {
      const index = bugs.findIndex((b) => b.id === id);
      if (index === -1) return null;
      const existing = bugs[index];
      const updated = {
        ...existing,
        title: data.title.trim(),
        description: (data.description || '').trim(),
        severity: data.severity,
        status: data.status,
        assignee: (data.assignee || 'Unassigned').trim() || 'Unassigned',
        sprint: Number(data.sprint)
      };
      bugs[index] = updated;
      return updated;
    },

    patch(id, data) {
      const index = bugs.findIndex((b) => b.id === id);
      if (index === -1) return null;
      const existing = bugs[index];
      const patched = {
        ...existing,
        ...(data.title !== undefined ? { title: data.title.trim() } : {}),
        ...(data.description !== undefined ? { description: data.description.trim() } : {}),
        ...(data.severity !== undefined ? { severity: data.severity } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
        ...(data.assignee !== undefined
          ? { assignee: data.assignee.trim() || 'Unassigned' }
          : {}),
        ...(data.sprint !== undefined ? { sprint: Number(data.sprint) } : {})
      };
      bugs[index] = patched;
      return patched;
    },

    remove(id) {
      const index = bugs.findIndex((b) => b.id === id);
      if (index === -1) return false;
      bugs.splice(index, 1);
      return true;
    }
  };
}
