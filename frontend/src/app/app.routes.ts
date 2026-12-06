import { Route } from '@angular/router';
import { CfpDashboardComponent } from './cfp-dashboard';
import { EventRegistration } from './event-registration';
import { TalkSubmission } from './talk-submission';

export const appRoutes: Route[] = [
  { path: '', pathMatch: 'full', redirectTo: 'talks/new' },
  { path: 'event/new', component: EventRegistration },
  { path: 'talks/new', component: TalkSubmission },
  { path: 'dashboard', component: CfpDashboardComponent },
];
