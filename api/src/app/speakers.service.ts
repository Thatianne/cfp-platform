import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { SpeakerDTO } from '@cfp-platform/shared-types';
import { CreateSpeakerDto } from './create-speaker.dto';

@Injectable()
export class SpeakersService {
  private readonly speakers: SpeakerDTO[] = [];

  create(payload: CreateSpeakerDto): SpeakerDTO {
    const speaker: SpeakerDTO = {
      ...payload,
      id: randomUUID(),
    };

    this.speakers.push(speaker);
    return speaker;
  }

  findAll(): SpeakerDTO[] {
    return [...this.speakers];
  }
}
