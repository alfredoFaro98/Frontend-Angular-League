import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeagueService } from '../../../core/services/league.service';
import { Team } from '../../../core/models/team';

@Component({
  selector: 'app-teams-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teams-list.html',
  styleUrl: './teams-list.scss'
})
export class TeamsList {
  private svc = inject(LeagueService);

  teams = signal<Team[]>([]);
  q = '';                                  // <— mancava

  filtered = computed(() => {
    const k = this.q.trim().toLowerCase();
    if (!k) return this.teams();
    return this.teams().filter(t => t.name.toLowerCase().includes(k));
  });

  constructor() {
  this.svc.getTeams().subscribe({
    next: (rows: Team[]) => this.teams.set(rows),
    error: (err: unknown) => console.error('Errore caricamento teams', err)
  });
}

}
