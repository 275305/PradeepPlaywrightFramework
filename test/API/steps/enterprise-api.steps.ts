import { Before, When, Then, Given } from '@cucumber/cucumber';
import { ApiWorld } from '../../../support/apiWorld';
import { LoggerManager } from '../../../src/framework/logging/LoggerManager';
import { AllureManager } from '../../../src/framework/reporting/AllureManager';
import { AttachmentManager } from '../../../src/framework/reporting/AttachmentManager';
import { TestDataManager } from '../../../UtilityLibrary/testDataManager';
import { RandomUtils } from '../../../UtilityLibrary/randomUtils';

type ApiSchemaName = 'health' | 'user' | 'users' | 'error';

let createdUserId = '';
let lastPayload: Record<string, unknown> = {};

Before(function () {
  createdUserId = '';
  lastPayload = {};
});

const schemaPaths: Record<ApiSchemaName, string> = {
  health: 'test/API/schema/health.schema.json',
  user: 'test/API/schema/user.schema.json',
  users: 'test/API/schema/users.schema.json',
  error: 'test/API/schema/error.schema.json'
};

const renderPayload = (template: string, values: Record<string, string>): Record<string, unknown> => {
  const rendered = Object.entries(values).reduce((current, [key, value]) => {
    return current.replace(new RegExp(`{{${key}}}`, 'g'), value);
  }, template);

  return JSON.parse(rendered) as Record<string, unknown>;
};

const expectApiFixture = (world: ApiWorld) => {
  if (!world.apiFixture) {
    throw new Error('API fixture not initialized');
  }

  return world.apiFixture;
};

Given('the API service is available', function (this: ApiWorld) {
  const apiFixture = expectApiFixture(this);
  LoggerManager.info('API service is available', 'API Steps');
  AllureManager.tag('api');
  AttachmentManager.attachJson('api_base_url', { baseUrl: process.env.API_BASE_URL || 'http://localhost:3001' });
  apiFixture.getLastRequest();
});

When('I request the health endpoint', async function (this: ApiWorld) {
  const apiFixture = expectApiFixture(this);
  await apiFixture.get('/health');
});

When('I request {string} {string}', async function (this: ApiWorld, method: string, endpoint: string) {
  const apiFixture = expectApiFixture(this);
  const normalizedMethod = method.toUpperCase();

  switch (normalizedMethod) {
    case 'GET':
      await apiFixture.get(endpoint);
      break;
    case 'DELETE':
      await apiFixture.delete(endpoint);
      break;
    default:
      throw new Error(`Unsupported generic API method: ${method}`);
  }
});

When('I create a user from payload {string}', async function (this: ApiWorld, fileName: string) {
  const apiFixture = expectApiFixture(this);
  const template = TestDataManager.readJson<Record<string, string>>(`test/API/payloads/${fileName}`);
  const payload = renderPayload(JSON.stringify(template), {
    name: `User ${RandomUtils.firstName()}`,
    email: `${RandomUtils.email().toLowerCase()}`,
    role: 'user'
  });
  lastPayload = payload;
  const response = await apiFixture.post('/users', payload);
  const responseBody = response.body as Record<string, unknown>;
  createdUserId = typeof responseBody.id === 'string' ? responseBody.id : '';
});

When('I update the created user from payload {string}', async function (this: ApiWorld, fileName: string) {
  const apiFixture = expectApiFixture(this);
  if (!createdUserId) {
    throw new Error('Created user id is not available');
  }
  const template = TestDataManager.readJson<Record<string, string>>(`test/API/payloads/${fileName}`);
  const payload = renderPayload(JSON.stringify(template), {
    name: `Updated ${RandomUtils.firstName()}`,
    email: `${RandomUtils.email().toLowerCase()}`,
    role: 'admin'
  });
  lastPayload = payload;
  await apiFixture.put(`/users/${createdUserId}`, payload);
});

When('I delete the created user', async function (this: ApiWorld) {
  const apiFixture = expectApiFixture(this);
  if (!createdUserId) {
    throw new Error('Created user id is not available');
  }
  await apiFixture.delete(`/users/${createdUserId}`);
});

When('I request the secure profile without credentials', async function (this: ApiWorld) {
  const apiFixture = expectApiFixture(this);
  await apiFixture.get('/secure/profile');
});

When('I request the forbidden endpoint', async function (this: ApiWorld) {
  const apiFixture = expectApiFixture(this);
  await apiFixture.get('/forbidden');
});

When('I create the same user again', async function (this: ApiWorld) {
  const apiFixture = expectApiFixture(this);
  if (!lastPayload.email) {
    throw new Error('Original payload not available');
  }
  await apiFixture.post('/users', lastPayload);
});

When('I create a user with an invalid payload', async function (this: ApiWorld) {
  const apiFixture = expectApiFixture(this);
  await apiFixture.post('/users', { name: '', email: '' });
});

When('I request the rate limit endpoint', async function (this: ApiWorld) {
  const apiFixture = expectApiFixture(this);
  await apiFixture.get('/rate-limit');
});

Then('the response status should be {int}', function (this: ApiWorld, expectedStatus: number) {
  const apiFixture = expectApiFixture(this);
  apiFixture.assertStatus(expectedStatus);
});

Then('the response should contain header {string} with value {string}', function (this: ApiWorld, header: string, expectedValue: string) {
  const apiFixture = expectApiFixture(this);
  apiFixture.assertHeader(header.toLowerCase(), expectedValue);
});

Then('the response body should contain property {string}', function (this: ApiWorld, propertyPath: string) {
  const apiFixture = expectApiFixture(this);
  apiFixture.assertJsonPath(propertyPath);
});

Then('the response should match schema {string}', function (this: ApiWorld, schemaName: ApiSchemaName) {
  const apiFixture = expectApiFixture(this);
  const schema = TestDataManager.readJson<Record<string, unknown>>(schemaPaths[schemaName]);
  apiFixture.assertSchema(schema);
});

Then('the response time should be less than {int} ms', function (this: ApiWorld, maxMs: number) {
  const apiFixture = expectApiFixture(this);
  apiFixture.assertResponseTime(maxMs);
});
