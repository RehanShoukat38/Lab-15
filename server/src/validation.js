export const ALLOWED_SEVERITIES = ['low', 'medium', 'high', 'critical'];
export const ALLOWED_STATUSES = ['open', 'in-progress', 'resolved'];

/**
 * Validate bug payload for POST/PUT (full) or PATCH (partial).
 * Returns an object mapping field names to error messages, or null if valid.
 */
export function validateBugPayload(body, { partial = false } = {}) {
  const errors = {};

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== 'string') {
      errors.title = 'Title is required and must be a string';
    } else {
      const trimmed = body.title.trim();
      if (trimmed.length < 5 || trimmed.length > 100) {
        errors.title = 'Title must be between 5 and 100 characters';
      }
    }
  }

  if (!partial || body.description !== undefined) {
    if (body.description !== undefined && typeof body.description !== 'string') {
      errors.description = 'Description must be a string';
    }
  }

  if (!partial || body.severity !== undefined) {
    if (!ALLOWED_SEVERITIES.includes(body.severity)) {
      errors.severity = `Severity must be one of: ${ALLOWED_SEVERITIES.join(', ')}`;
    }
  }

  if (!partial || body.status !== undefined) {
    if (!ALLOWED_STATUSES.includes(body.status)) {
      errors.status = `Status must be one of: ${ALLOWED_STATUSES.join(', ')}`;
    }
  }

  if (!partial || body.assignee !== undefined) {
    if (body.assignee !== undefined && typeof body.assignee !== 'string') {
      errors.assignee = 'Assignee must be a string';
    }
  }

  if (!partial || body.sprint !== undefined) {
    const sprintNum = Number(body.sprint);
    if (!Number.isInteger(sprintNum) || sprintNum < 1 || sprintNum > 52) {
      errors.sprint = 'Sprint must be a whole number between 1 and 52';
    }
  }

  return Object.keys(errors).length > 0 ? errors : null;
}
