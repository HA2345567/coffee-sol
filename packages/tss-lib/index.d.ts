export type SolanaNetwork = "mainnet-beta" | "devnet" | "testnet";

export declare class TSSCli {
  constructor(network?: SolanaNetwork);
  generate(): Promise<{
    publicKey: string;
    secretKey: string;
  }>;
  balance(address: string): Promise<number>;
  airdrop(address: string, amount: number): Promise<string>;
  aggregateKeys(
    keyStrings: string[],
    threshold?: number
  ): {
    aggregatedPublicKey: string;
    participantKeys: string[];
    threshold: number;
  };
  recentBlockHash(): Promise<string>;
  switchNetwork(network: SolanaNetwork): void;
  getCurrentNetwork(): SolanaNetwork;
  static formatBalance(balance: number): string;
  static printHelp(): string;
}
