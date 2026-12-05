import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AppModule } from './app.module';

describe('POST /api/speakers', () => {
  let app: INestApplication;
  let baseUrl: string;

  const validPayload = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    talkTitle: 'Computing machines',
    isGDE: true,
  };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    await app.listen(0, '127.0.0.1');
    baseUrl = await app.getUrl();
  });

  afterAll(async () => {
    await app.close();
  });

  async function submit(payload: unknown): Promise<Response> {
    return fetch(`${baseUrl}/api/speakers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  }

  it.each([
    ['missing required fields', {}],
    ['invalid email format', { ...validPayload, email: 'not-an-email' }],
    ['invalid GDE type', { ...validPayload, isGDE: 'true' }],
    ['additional properties', { ...validPayload, id: 'client-provided-id' }],
  ])('returns 400 for %s', async (_scenario, payload) => {
    const response = await submit(payload);

    expect(response.status).toBe(400);
  });

  it('creates a speaker with an API-assigned identifier', async () => {
    const response = await submit(validPayload);
    const speaker = await response.json();

    expect(response.status).toBe(201);
    expect(speaker).toMatchObject(validPayload);
    expect(speaker.id).toEqual(expect.any(String));
  });
});
