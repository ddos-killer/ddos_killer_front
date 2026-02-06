import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DefenseService } from '../../core/services/defense.service';
import { EngineStatus } from '../../core/models/engine-status.model';
import { BlacklistEntry } from '../../core/models/blacklist.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  status: EngineStatus | null = null;
  blacklist: BlacklistEntry[] = [];

  constructor(private defense: DefenseService) {}

  ngOnInit(): void {
    this.refresh();
    setInterval(() => this.refresh(), 3000); // rafraîchissement toutes les 3s
  }

  refresh() {
    this.defense.getStatus().subscribe(s => this.status = s);
    this.defense.getBlacklist().subscribe(b => this.blacklist = b);
  }

  start() {
    this.defense.startEngine().subscribe(() => this.refresh());
  }

  stop() {
    this.defense.stopEngine().subscribe(() => this.refresh());
  }

  remainingTime(entry: BlacklistEntry): string {
    const ms = entry.expires_at * 1000 - Date.now();
    return ms > 0 ? Math.floor(ms / 1000) + 's' : '0s';
  }
}
