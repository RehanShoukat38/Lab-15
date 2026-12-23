import { Router } from 'express';
import { validateBugPayload } from '../validation.js';

export function createBugsRouter(store) {
  const router = Router();

  function parseId(rawId) {
    const id = Number(rawId);
    return Number.isInteger(id) && id > 0 ? id : null;
  }

  router.get('/', (req, res) => {
    const { status, severity, q, page, limit } = req.query;
    const bugs = store.list({ status, severity, q, page, limit });
    res.status(200).json(bugs);
  });

  router.get('/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    const bug = store.getById(id);
    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    return res.status(200).json(bug);
  });

  router.post('/', (req, res) => {
    const errors = validateBugPayload(req.body || {});
    if (errors) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    const created = store.create(req.body);
    return res.status(201).json(created);
  });

  router.put('/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (!id || !store.getById(id)) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    const errors = validateBugPayload(req.body || {});
    if (errors) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    const updated = store.update(id, req.body);
    return res.status(200).json(updated);
  });

  router.patch('/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (!id || !store.getById(id)) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    const errors = validateBugPayload(req.body || {}, { partial: true });
    if (errors) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    const patched = store.patch(id, req.body);
    return res.status(200).json(patched);
  });

  router.delete('/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (!id || !store.remove(id)) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    return res.status(204).send();
  });

  return router;
}
