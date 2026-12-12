const request = require('supertest');
const app = require('../index');

describe('Маршруты приложения', () => {
  test('GET / возвращает DevOps Final Project', async () => {
    const res = await request(app).get('/');
    expect(res.text).toBe('DevOps Final Project');
  });

  test('GET /health возвращает status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.body.status).toBe('ok');
  });

  test('GET /metrics возвращает метрики Prometheus', async () => {
    const res = await request(app).get('/metrics');
    expect(res.status).toBe(200);
    expect(res.text).toContain('http_requests_total');
  });
});
