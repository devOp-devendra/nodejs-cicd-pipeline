const { test } = require('node:test');
const assert = require('node:assert');
const createServer = require('../app');

test('Application should return success response', async (t) => {
    const server = createServer();

    await new Promise(resolve => server.listen(0, resolve));

    t.after(() => server.close());

    const response = await fetch(`http://localhost:${server.address().port}`);

    assert.strictEqual(response.status, 200);

    const body = await response.text();

    assert.strictEqual(
        body,
        'Hello! My Node.js CI/CD Pipeline is Working!'
    );
});
