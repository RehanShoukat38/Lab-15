import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { createBugStore } from '../src/store.js';

describe('Bug Tracker REST API', () => {
  let app;

  beforeEach(() => {
    app = createApp({ store: createBugStore() });
  });

  it('GET /api/health returns 200 ok', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'ok');
  });

  it('GET /api/bugs filters by status, severity, and title search q', async () => {
    const res = await request(app).get('/api/bugs?status=open&severity=critical&q=Safari');
    assert.equal(res.status, 200);
    assert.equal(res.body.length, 1);
    assert.equal(res.body[0].id, 1);
  });

  it('POST /api/bugs creates a bug with 201 and returns the created item', async () => {
    const payload = {
      title: 'Search bar crashes on empty input',
      description: 'Submitting blank query throws TypeError',
      severity: 'medium',
      status: 'open',
      assignee: 'Sara Tariq',
      sprint: 2
    };
    const res = await request(app).post('/api/bugs').send(payload);
    assert.equal(res.status, 201);
    assert.equal(res.body.title, payload.title);
    assert.equal(res.body.sprint, 2);
    assert.ok(res.body.id);
    assert.ok(res.body.createdAt);
  });

  it('POST /api/bugs returns 400 with field errors for invalid input', async () => {
    const res = await request(app).post('/api/bugs').send({
      title: 'Bad',
      severity: 'urgent',
      status: 'closed',
      sprint: 99
    });
    assert.equal(res.status, 400);
    assert.equal(res.body.message, 'Validation failed');
    assert.ok(res.body.errors.title);
    assert.ok(res.body.errors.severity);
    assert.ok(res.body.errors.status);
    assert.ok(res.body.errors.sprint);
  });

  it('PATCH /api/bugs/:id updates status and DELETE returns 204', async () => {
    const patchRes = await request(app)
      .patch('/api/bugs/1')
      .send({ status: 'in-progress' });
    assert.equal(patchRes.status, 200);
    assert.equal(patchRes.body.status, 'in-progress');

    const delRes = await request(app).delete('/api/bugs/1');
    assert.equal(delRes.status, 204);

    const getRes = await request(app).get('/api/bugs/1');
    assert.equal(getRes.status, 404);
  });

  it('GET /api/bugs/9999 and unknown routes return JSON 404', async () => {
    const bugRes = await request(app).get('/api/bugs/9999');
    assert.equal(bugRes.status, 404);
    assert.equal(bugRes.body.message, 'Bug not found');

    const routeRes = await request(app).get('/api/unknown-endpoint');
    assert.equal(routeRes.status, 404);
    assert.match(routeRes.headers['content-type'], /application\/json/);
    assert.equal(routeRes.body.message, 'Route not found');
  });

  it('Invalid JSON body returns 400 JSON error', async () => {
    const res = await request(app)
      .post('/api/bugs')
      .set('Content-Type', 'application/json')
      .send('{"title": "broken json"');
    assert.equal(res.status, 400);
    assert.match(res.headers['content-type'], /application\/json/);
    assert.equal(res.body.message, 'Invalid JSON payload');
  });
});
