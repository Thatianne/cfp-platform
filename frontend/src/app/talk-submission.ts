import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SpeakerDTO } from '@cfp-platform/shared-types';

type SpeakerSubmission = Omit<SpeakerDTO, 'id'>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  selector: 'app-talk-submission',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './talk-submission.html',
  styleUrl: './submission-form.css',
})
export class TalkSubmission {
  private readonly http = inject(HttpClient);

  readonly name = signal('');
  readonly email = signal('');
  readonly talkTitle = signal('');
  readonly isGDE = signal<boolean | null>(null);
  readonly isSubmitting = signal(false);
  readonly submissionAttempted = signal(false);
  readonly nameTouched = signal(false);
  readonly emailTouched = signal(false);
  readonly talkTitleTouched = signal(false);
  readonly isGDETouched = signal(false);
  readonly submissionError = signal('');
  readonly submittedSpeaker = signal<SpeakerDTO | null>(null);

  readonly nameError = computed(() =>
    this.nameTouched() || this.submissionAttempted()
      ? this.name().trim()
        ? ''
        : 'Informe seu nome.'
      : ''
  );
  readonly emailError = computed(() => {
    if (!this.emailTouched() && !this.submissionAttempted()) {
      return '';
    }

    const email = this.email().trim();
    if (!email) {
      return 'Informe seu e-mail.';
    }

    return EMAIL_PATTERN.test(email) ? '' : 'Informe um e-mail válido.';
  });
  readonly talkTitleError = computed(() =>
    this.talkTitleTouched() || this.submissionAttempted()
      ? this.talkTitle().trim()
        ? ''
        : 'Informe o título da palestra.'
      : ''
  );
  readonly isGDEError = computed(() =>
    (this.isGDETouched() || this.submissionAttempted()) &&
    this.isGDE() === null
      ? 'Selecione uma opção.'
      : ''
  );
  readonly isValid = computed(
    () =>
      this.name().trim().length > 0 &&
      EMAIL_PATTERN.test(this.email().trim()) &&
      this.talkTitle().trim().length > 0 &&
      this.isGDE() !== null
  );
  readonly isSubmitDisabled = computed(
    () => !this.isValid() || this.isSubmitting()
  );

  submit(event: Event): void {
    event.preventDefault();
    this.submissionAttempted.set(true);

    const isGDE = this.isGDE();
    if (!this.isValid() || isGDE === null || this.isSubmitting()) {
      return;
    }

    const submission: SpeakerSubmission = {
      name: this.name().trim(),
      email: this.email().trim(),
      talkTitle: this.talkTitle().trim(),
      isGDE,
    };

    this.isSubmitting.set(true);
    this.submissionError.set('');
    this.submittedSpeaker.set(null);

    this.http.post<SpeakerDTO>('/api/speakers', submission).subscribe({
      next: (speaker) => {
        this.submittedSpeaker.set(speaker);
        this.isSubmitting.set(false);
      },
      error: () => {
        this.submissionError.set('Não foi possível enviar. Tente novamente.');
        this.isSubmitting.set(false);
      },
    });
  }
}
