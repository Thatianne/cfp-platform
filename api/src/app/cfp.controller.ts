import { Controller, Get } from '@nestjs/common';
import { SpeakerDTO } from '@cfp-platform/shared-types';
import { SpeakersService } from './speakers.service';

@Controller('cfp')
export class CfpController {
  constructor(private readonly speakersService: SpeakersService) {}

  @Get()
  findAll(): SpeakerDTO[] {
    return this.speakersService.findAll();
  }
}
