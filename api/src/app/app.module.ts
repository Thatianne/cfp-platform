import { Module, ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CfpController } from './cfp.controller';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { SpeakersController } from './speakers.controller';
import { SpeakersService } from './speakers.service';

@Module({
  imports: [],
  controllers: [AppController, SpeakersController, CfpController, EventsController],
  providers: [
    AppService,
    SpeakersService,
    EventsService,
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    },
  ],
})
export class AppModule {}
