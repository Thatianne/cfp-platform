import { Injectable } from '@nestjs/common';
import { EventDTO } from '@cfp-platform/shared-types';

@Injectable()
export class EventsService {
  private readonly events: EventDTO[] = [];

  create({ name, address, capacity, date }: EventDTO): EventDTO {
    const event = { name: name.trim(), address: address.trim(), capacity, date };
    this.events.push(event);
    return event;
  }
}
