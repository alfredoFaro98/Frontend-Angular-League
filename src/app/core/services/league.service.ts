import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Team } from '../../core/models/team';

@Injectable({ providedIn: 'root' })
export class LeagueService {
  private http = inject(HttpClient);
  private base = 'https://localhost:5290/api';

  getTeams() {
    return this.http.get<Team[]>(`${this.base}/teams`);
  }
}
