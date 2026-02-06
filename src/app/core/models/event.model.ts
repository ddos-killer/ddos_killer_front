export interface AttackEvent {
  time: number; // timestamp
  ip: string;
  attack: string;
  value: number; // volume ou nombre d'invites/sec
}
