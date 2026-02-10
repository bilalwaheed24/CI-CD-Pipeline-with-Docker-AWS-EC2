const request = require('supertest');
const app = require('../index');

describe('GET /', () => {
    it('respond with Hello from CI/CD Pipeline!', (done) => {
        request(app)
            .get('/')
            .expect('Hello from CI/CD Pipeline!', done);
    });

    after(() => {
        app.close();
    });
});
