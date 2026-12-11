const express = require('express');
const client = require('prom-client');

const app = express();
const PORT = process.env.PORT || 3000;

// Регистрируем сборщик метрик по умолчанию
client.collectDefaultMetrics();

// Счётчик HTTP-запросов
const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'path', 'status_code'],
});

// Middleware для подсчёта запросов
app.use((req, res, next) => {
  res.on('finish', () => {
    httpRequestCounter.inc({
      method: req.method,
      path: req.path,
      status_code: res.statusCode,
    });
  });
  next();
});

// Маршрут 1: главная страница
app.get('/', (req, res) => {
  res.send('DevOps Final Project');
});

// Маршрут 2: health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Маршрут 3: метрики Prometheus
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
}

module.exports = app;
