export interface BlacklistEntry {
  ip: string;
  attack: string;
  expires_at: number; // timestamp
}
