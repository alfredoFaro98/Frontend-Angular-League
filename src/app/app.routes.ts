import { Routes } from '@angular/router';
import { TeamsList } from './features/teams/teams-list/teams-list';

export const routes: Routes = [
  { path: '', redirectTo: 'teams', pathMatch: 'full' },
  { path: 'teams', component: TeamsList },
  { path: '**', redirectTo: 'teams' }
];
