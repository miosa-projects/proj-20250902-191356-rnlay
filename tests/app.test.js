const request = require('supertest');
const http = require('http');
const app = require('../app'); // We’ll refactor app.js slightly to export the server

describe('GET /hello', () => {
  let server;

  beforeAll((done) => {
    server = http.createServer(app).listen(0, done);
  });

  afterAll((done) => {
    server.close(done);
  });

  it('should return 200 and a JSON greeting', async () => {
    const res = await request(server).get('/hello');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ message: 'Hello, world!' });
  });

  it('should return 404 for unknown routes', async () => {
    const res = await request(server).get('/unknown');
    expect(res.statusCode).toEqual(404);
  });
});