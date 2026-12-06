import { EventDTO } from '@cfp-platform/shared-types';
import axios from 'axios';

describe('POST /api/events', () => {
  const event: EventDTO = {
    name: ' Auditório Central ',
    address: ' Rua das Flores, 100 ',
    capacity: 120,
    date: '2027-05-10',
  };

  it('creates an event with normalized venue fields', async () => {
    const response = await axios.post('/api/events', event);

    expect(response.status).toBe(201);
    expect(response.data).toEqual({
      ...event,
      name: 'Auditório Central',
      address: 'Rua das Flores, 100',
    });
  });

  it.each([
    { name: '   ' },
    { capacity: 0 },
    { capacity: 1.5 },
    { date: '2027-02-30' },
  ])('rejects an invalid event field (%j)', async overrides => {
    const response = await axios.post('/api/events', { ...event, ...overrides }, {
      validateStatus: () => true,
    });

    expect(response.status).toBe(400);
  });
});
