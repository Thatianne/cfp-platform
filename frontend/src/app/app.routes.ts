import { Route } from '@angular/router';
import { CfpDashboardComponent } from './cfp-dashboard';
import { TalkSubmission } from './talk-submission';

export const appRoutes: Route[] = [
  { path: '', component: TalkSubmission },
  { path: 'dashboard', component: CfpDashboardComponent },
];
