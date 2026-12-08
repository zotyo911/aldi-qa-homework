import { expect, test, APIRequestContext } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import taskData from '../../test-data/tasks.json';

const endpoint = '/todos';

async function createTask(request: APIRequestContext) {
  const payload = {
    ...taskData.create,
    title: `${taskData.create.title} - ${randomUUID()}`
  };

  const response = await request.post(endpoint, {
    data: payload
  });

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.id).toEqual(expect.any(Number));

  return { id: body.id as number, payload, body };
}

test.describe('Task Management API', () => {

  let taskId: number | undefined;

  test.afterEach(async ({ request }) => {
    if (taskId !== undefined) {
      const response = await request.delete(`${endpoint}/${taskId}`);
      expect([204, 404]).toContain(response.status());
      taskId = undefined;
    }
  });

  test('TC01 - creates a new task', async ({ request }) => {
    const task = await createTask(request);
    taskId = task.id;

    expect(task.body).toMatchObject(task.payload);

    const response = await request.get(`${endpoint}/${taskId}`);

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({
      id: taskId,
      ...task.payload
    });
  });

  test('TC02 - retrieves an existing task', async ({ request }) => {
    const task = await createTask(request);
    taskId = task.id;

    const response = await request.get(`${endpoint}/${taskId}`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toMatchObject({
      id: taskId,
      ...task.payload
    });
  });

  test('TC03 - updates an existing task', async ({ request }) => {
    const task = await createTask(request);
    taskId = task.id;

    const payload = {
        ...taskData.update,
        title: `${taskData.update.title} - ${randomUUID()}`
    };

    const response = await request.put(`${endpoint}/${taskId}`, {
      data: payload
    });

    expect(response.status()).toBe(200);

    expect(await response.json()).toMatchObject({
      id: taskId,
      ...payload
    });

    const getResponse = await request.get(`${endpoint}/${taskId}`);

    expect(getResponse.status()).toBe(200);

    expect(await getResponse.json()).toMatchObject({
      id: taskId,
      ...payload
    });
  });

  test('TC04 - deletes an existing task', async ({ request }) => {
    const task = await createTask(request);
    taskId = task.id;

    const response = await request.delete(`${endpoint}/${taskId}`);

    expect(response.status()).toBe(204);
    expect(await response.text()).toBe('');

    const getResponse = await request.get(`${endpoint}/${taskId}`);

    expect(getResponse.status()).toBe(404);

    expect(await getResponse.json()).toMatchObject({
      error: 'Not Found',
      message: `todo with id ${taskId} not found`
    });

    taskId = undefined;
  });
});