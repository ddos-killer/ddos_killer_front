export interface Config {
  BLOCK_TIME: number;
  DEFENSE: { icmp: boolean; syn: boolean; dns_amplifier: boolean; udp: boolean };
  TARGETED_SWITCH: string;
  FW_PRIORITY: string;
}
