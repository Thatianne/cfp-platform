import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TalkSubmission } from './talk-submission';

@Component({
  imports: [TalkSubmission, RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'frontend';
}
