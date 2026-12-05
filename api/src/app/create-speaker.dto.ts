import { IsBoolean, IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { SpeakerDTO } from '@cfp-platform/shared-types';

export class CreateSpeakerDto implements Omit<SpeakerDTO, 'id'> {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @IsNotEmpty()
  talkTitle!: string;

  @IsBoolean()
  isGDE!: boolean;
}
