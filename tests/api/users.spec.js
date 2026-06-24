import { test, expect } from '@playwright/test';
import { UsersAPI } from '../../pages/UsersAPI';

test.describe('ReqRes API Tests with POM Framework', () => {
  let reqResApi;

  test.beforeEach(async ({ request }) => {
    reqResApi = new UsersAPI(request);
  });

  test('GET /api/users?page=2 - Verify structure and required properties', async () => {
    const response = await reqResApi.getUsers(2);
    
    expect(response.status()).toBe(200);
    const body = await response.json();

 
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);

    body.data.forEach((user) => {
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('email');
      expect(user).toHaveProperty('first_name');
      expect(user).toHaveProperty('last_name');
    });
  });

  test('POST /api/users - Create user and verify response echo', async () => {
    const payload = { name: 'morpheus', job: 'leader' };
    const response = await reqResApi.createUser(payload);

    expect(response.status()).toBe(201);
    const body = await response.json();

    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('createdAt');
  });

  test('Create-then-Verify Flow Pattern', async () => {
    const createPayload = { name: 'neo', job: 'the one' };
    const createResponse = await reqResApi.createUser(createPayload);
    
    expect(createResponse.status()).toBe(201);
    const createBody = await createResponse.json();
    const newUserId = createBody.id;

    const verifyResponse = await reqResApi.getUsers(newUserId);
    
    expect(newUserId).toBeDefined();
    expect(verifyResponse.ok()).toBe(true);
  });
});