import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EngineStatus } from '../models/engine-status.model';
import { BlacklistEntry } from '../models/blacklist.model';
import { AttackEvent } from '../models/event.model';
import { Config } from '../models/config.model';

@Injectable({
  providedIn: 'root'
})
export class DefenseService {
  private api = 'http://localhost:8000'; // mettre l’URL de ton API

  constructor(private http: HttpClient) {}

  startEngine(): Observable<{ started: boolean }> {
    return this.http.post<{ started: boolean }>(`${this.api}/engine/start`, {});
  }

  stopEngine(): Observable<{ stopped: boolean }> {
    return this.http.post<{ stopped: boolean }>(`${this.api}/engine/stop`, {});
  }

  getStatus(): Observable<EngineStatus> {
    return this.http.get<EngineStatus>(`${this.api}/engine/status`);
  }

  getConfig(): Observable<Config> {
    return this.http.get<Config>(`${this.api}/config`);
  }

  updateConfig(config: Config): Observable<{ status: string }> {
    return this.http.post<{ status: string }>(`${this.api}/config`, config);
  }

  getBlacklist(): Observable<BlacklistEntry[]> {
    return this.http.get<BlacklistEntry[]>(`${this.api}/blacklist`);
  }

  getEvents(): Observable<AttackEvent[]> {
    return this.http.get<AttackEvent[]>(`${this.api}/events`);
  }
}
