export type AuthProvider = 'google' | 'wallet';

export interface UserProfile {
  id: string;
  name: string;
  username: string; // e.g. @ali
  email?: string;
  avatar: string;
  walletAddress: string;
  authProvider: AuthProvider;
  linkedWallet?: string;
  totalSaved: number; // in USDC
  activeCirclesCount: number;
  completedCirclesCount: number;
  createdAt: string;
}

export type PayoutMode = 'automatic' | 'custom';
export type CircleStatus = 'pending' | 'active' | 'completed';

export interface CircleMember {
  address: string;
  username: string;
  name: string;
  avatar: string;
  isCreator: boolean;
  joinedAt: string;
  status: 'joined' | 'pending' | 'declined';
  payoutPosition?: number; // 1-indexed
}

export interface SavingsCircle {
  id: string;
  name: string;
  description: string;
  savingsGoal: number;
  contributionAmount: number; // USDC per round
  frequency: 'Weekly' | 'Biweekly' | 'Monthly';
  maxMembers: number;
  currentRound: number;
  totalRounds: number;
  payoutMode: PayoutMode;
  status: CircleStatus;
  creatorAddress: string;
  creatorUsername: string;
  members: CircleMember[];
  payoutOrder: string[]; // List of wallet addresses in exact payout order
  contractAddress?: string;
  onchainCircleId?: number;
  createdAt: string;
  nextPayoutDate: string;
  contributionsByRound: Record<number, Record<string, boolean>>; // round -> walletAddress -> boolean
}

export interface DreamGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  category: 'Tech' | 'Travel' | 'Emergency' | 'Education' | 'Other';
  icon: string;
  createdAt: string;
}

export type TxType = 'contribution' | 'payout' | 'faucet' | 'create_circle' | 'join_circle';
export type TxStatus = 'pending' | 'confirmed' | 'failed';

export interface TransactionRecord {
  id: string;
  amount: number;
  type: TxType;
  circleId?: string;
  circleName?: string;
  round?: number;
  recipientName?: string;
  date: string;
  status: TxStatus;
  txHash: string;
  explorerUrl: string;
  walletAddress: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'due' | 'payout' | 'join' | 'complete';
  link?: string;
}
