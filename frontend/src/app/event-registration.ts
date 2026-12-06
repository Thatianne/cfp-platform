import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EventDTO } from '@cfp-platform/shared-types';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-event-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './event-registration.html',
  styleUrl: './submission-form.css',
})
export class EventRegistration {
  private readonly http = inject(HttpClient);
  private readonly formBuilder = inject(FormBuilder);

  protected readonly form = this.formBuilder.group({
    name: this.formBuilder.nonNullable.control('', [Validators.required, Validators.pattern(/\S/)]),
    address: this.formBuilder.nonNullable.control('', [Validators.required, Validators.pattern(/\S/)]),
    capacity: this.formBuilder.control<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(Number.MAX_SAFE_INTEGER),
      control => Number.isInteger(control.value) ? null : { integer: true },
    ]),
    date: this.formBuilder.nonNullable.control('', [
      Validators.required,
      Validators.pattern(/^\d{4}-\d{2}-\d{2}$/),
    ]),
  });

  protected readonly fields = [
    { key: 'name', label: 'Nome', type: 'text', error: 'Informe o nome do local.' },
    { key: 'address', label: 'Endereço', type: 'text', error: 'Informe o endereço do local.' },
    { key: 'capacity', label: 'Capacidade', type: 'number', error: 'Informe um número inteiro positivo.' },
    { key: 'date', label: 'Data', type: 'date', error: 'Informe a data do evento.' },
  ] as const;

  private readonly formStatus = toSignal(this.form.statusChanges, {
    initialValue: this.form.status,
  });
  protected readonly isSubmitting = signal(false);
  protected readonly saved = signal(false);
  protected readonly submissionError = signal(false);
  protected readonly submitDisabled = computed(
    () => this.formStatus() !== 'VALID' || this.isSubmitting(),
  );

  protected submit(): void {
    if (this.submitDisabled()) return;

    const { name, address, capacity, date } = this.form.getRawValue();
    if (capacity === null) return;

    const event: EventDTO = { name: name.trim(), address: address.trim(), capacity, date };
    this.isSubmitting.set(true);
    this.saved.set(false);
    this.submissionError.set(false);

    this.http.post<EventDTO>('/api/events', event)
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: () => {
          this.form.reset();
          this.saved.set(true);
        },
        error: () => this.submissionError.set(true),
      });
  }
}
