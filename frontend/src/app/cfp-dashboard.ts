import { HttpClient } from '@angular/common/http';
import { Component, WritableSignal, inject, signal } from '@angular/core';
import { SpeakerDTO } from '@cfp-platform/shared-types';

@Component({
  selector: 'app-cfp-dashboard',
  standalone: true,
  templateUrl: './cfp-dashboard.html',
  styleUrl: './cfp-dashboard.css',
})
export class CfpDashboardComponent {
  private readonly http = inject(HttpClient);

  readonly submissions: WritableSignal<SpeakerDTO[]> = signal([]);
  readonly loading = signal(true);
  readonly loadError = signal(false);

  constructor() {
    this.http.get<SpeakerDTO[]>('/api/cfp').subscribe({
      next: (submissions) => {
        this.submissions.set(submissions);
        this.loading.set(false);
      },
      error: () => {
        this.loadError.set(true);
        this.loading.set(false);
      },
    });
  }
}
