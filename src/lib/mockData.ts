import { UserProfile, SavingsCircle, DreamGoal, TransactionRecord, NotificationItem } from './types';

export const INITIAL_USER: UserProfile = {
  id: 'user_google_10293',
  name: 'Ahmed Hassan',
  username: '@ahmed',
  email: 'ahmed.hassan@example.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
  authProvider: 'google',
  linkedWallet: '0x89205A3A3b2A69De6Dbf7f01ED13B2108B2c43e7',
  totalSaved: 2400,
  activeCirclesCount: 2,
  completedCirclesCount: 1,
  createdAt: '2026-01-15T10:00:00Z'
};

export const DEMO_MEMBERS = [
  {
    address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    username: '@ahmed',
    name: 'Ahmed Hassan',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  },
  {
    address: '0x3C44CdD47057926D11414733477f719f9220A70d',
    username: '@ali',
    name: 'Ali Raza',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  },
  {
    address: '0x90F79bf6EB2c4f870365E785982E1f101E93b906',
    username: '@sara',
    name: 'Sara Khan',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  },
  {
    address: '0x15d34AA5453848E35169A081457A05a41E2002f2',
    username: '@hamza',
    name: 'Hamza Farooq',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  },
  {
    address: '0x9965507D1a55bcC66A1804278069098864239f32',
    username: '@zain',
    name: 'Zainab Malik',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
  }
];

export const INITIAL_CIRCLES: SavingsCircle[] = [
  {
    id: 'circle-1',
    name: 'Family Emergency Fund',
    description: 'Trusted savings circle for immediate family emergency reserves.',
    savingsGoal: 5000,
    contributionAmount: 100, // 100 USDC per round
    frequency: 'Monthly',
    maxMembers: 5,
    currentRound: 4,
    totalRounds: 5,
    payoutMode: 'custom',
    status: 'active',
    creatorAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    creatorUsername: '@ahmed',
    nextPayoutDate: '2026-09-01T00:00:00Z',
    createdAt: '2026-05-01T00:00:00Z',
    members: [
      {
        address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
        username: '@ahmed',
        name: 'Ahmed Hassan',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        isCreator: true,
        joinedAt: '2026-05-01T00:00:00Z',
        status: 'joined',
        payoutPosition: 1
      },
      {
        address: '0x3C44CdD47057926D11414733477f719f9220A70d',
        username: '@ali',
        name: 'Ali Raza',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        isCreator: false,
        joinedAt: '2026-05-02T00:00:00Z',
        status: 'joined',
        payoutPosition: 2
      },
      {
        address: '0x90F79bf6EB2c4f870365E785982E1f101E93b906',
        username: '@sara',
        name: 'Sara Khan',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        isCreator: false,
        joinedAt: '2026-05-02T12:00:00Z',
        status: 'joined',
        payoutPosition: 3
      },
      {
        address: '0x15d34AA5453848E35169A081457A05a41E2002f2',
        username: '@hamza',
        name: 'Hamza Farooq',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        isCreator: false,
        joinedAt: '2026-05-03T09:00:00Z',
        status: 'joined',
        payoutPosition: 4
      },
      {
        address: '0x9965507D1a55bcC66A1804278069098864239f32',
        username: '@zain',
        name: 'Zainab Malik',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
        isCreator: false,
        joinedAt: '2026-05-03T15:00:00Z',
        status: 'joined',
        payoutPosition: 5
      }
    ],
    payoutOrder: [
      '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
      '0x3C44CdD47057926D11414733477f719f9220A70d',
      '0x90F79bf6EB2c4f870365E785982E1f101E93b906',
      '0x15d34AA5453848E35169A081457A05a41E2002f2',
      '0x9965507D1a55bcC66A1804278069098864239f32'
    ],
    contributionsByRound: {
      1: {
        '0x71C7656EC7ab88b098defB751B7401B5f6d8976F': true,
        '0x3C44CdD47057926D11414733477f719f9220A70d': true,
        '0x90F79bf6EB2c4f870365E785982E1f101E93b906': true,
        '0x15d34AA5453848E35169A081457A05a41E2002f2': true,
        '0x9965507D1a55bcC66A1804278069098864239f32': true,
      },
      2: {
        '0x71C7656EC7ab88b098defB751B7401B5f6d8976F': true,
        '0x3C44CdD47057926D11414733477f719f9220A70d': true,
        '0x90F79bf6EB2c4f870365E785982E1f101E93b906': true,
        '0x15d34AA5453848E35169A081457A05a41E2002f2': true,
        '0x9965507D1a55bcC66A1804278069098864239f32': true,
      },
      3: {
        '0x71C7656EC7ab88b098defB751B7401B5f6d8976F': true,
        '0x3C44CdD47057926D11414733477f719f9220A70d': true,
        '0x90F79bf6EB2c4f870365E785982E1f101E93b906': true,
        '0x15d34AA5453848E35169A081457A05a41E2002f2': true,
        '0x9965507D1a55bcC66A1804278069098864239f32': true,
      },
      4: {
        '0x71C7656EC7ab88b098defB751B7401B5f6d8976F': false, // Current user needs to pay!
        '0x3C44CdD47057926D11414733477f719f9220A70d': true,
        '0x90F79bf6EB2c4f870365E785982E1f101E93b906': true,
        '0x15d34AA5453848E35169A081457A05a41E2002f2': true,
        '0x9965507D1a55bcC66A1804278069098864239f32': false,
      }
    }
  },
  {
    id: 'circle-2',
    name: 'Tech Founders Pool',
    description: 'Monthly savings pool for software licenses, hardware upgrades & domain names.',
    savingsGoal: 1000,
    contributionAmount: 250,
    frequency: 'Monthly',
    maxMembers: 4,
    currentRound: 1,
    totalRounds: 4,
    payoutMode: 'automatic',
    status: 'active',
    creatorAddress: '0x3C44CdD47057926D11414733477f719f9220A70d',
    creatorUsername: '@ali',
    nextPayoutDate: '2026-08-25T00:00:00Z',
    createdAt: '2026-08-01T00:00:00Z',
    members: [
      {
        address: '0x3C44CdD47057926D11414733477f719f9220A70d',
        username: '@ali',
        name: 'Ali Raza',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        isCreator: true,
        joinedAt: '2026-08-01T00:00:00Z',
        status: 'joined',
        payoutPosition: 1
      },
      {
        address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
        username: '@ahmed',
        name: 'Ahmed Hassan',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        isCreator: false,
        joinedAt: '2026-08-02T00:00:00Z',
        status: 'joined',
        payoutPosition: 2
      },
      {
        address: '0x90F79bf6EB2c4f870365E785982E1f101E93b906',
        username: '@sara',
        name: 'Sara Khan',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        isCreator: false,
        joinedAt: '2026-08-03T00:00:00Z',
        status: 'joined',
        payoutPosition: 3
      },
      {
        address: '0x15d34AA5453848E35169A081457A05a41E2002f2',
        username: '@hamza',
        name: 'Hamza Farooq',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        isCreator: false,
        joinedAt: '2026-08-04T00:00:00Z',
        status: 'joined',
        payoutPosition: 4
      }
    ],
    payoutOrder: [
      '0x3C44CdD47057926D11414733477f719f9220A70d',
      '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
      '0x90F79bf6EB2c4f870365E785982E1f101E93b906',
      '0x15d34AA5453848E35169A081457A05a41E2002f2'
    ],
    contributionsByRound: {
      1: {
        '0x3C44CdD47057926D11414733477f719f9220A70d': true,
        '0x71C7656EC7ab88b098defB751B7401B5f6d8976F': true,
        '0x90F79bf6EB2c4f870365E785982E1f101E93b906': false,
        '0x15d34AA5453848E35169A081457A05a41E2002f2': false
      }
    }
  }
];

export const INITIAL_DREAMS: DreamGoal[] = [
  {
    id: 'dream-1',
    name: 'New MacBook Pro M3',
    targetAmount: 1500,
    currentAmount: 650,
    targetDate: '2026-11-30',
    category: 'Tech',
    icon: 'Laptop',
    createdAt: '2026-03-10T00:00:00Z'
  },
  {
    id: 'dream-2',
    name: 'Istanbul Travel Fund',
    targetAmount: 3000,
    currentAmount: 1200,
    targetDate: '2026-12-15',
    category: 'Travel',
    icon: 'Plane',
    createdAt: '2026-02-01T00:00:00Z'
  },
  {
    id: 'dream-3',
    name: 'Emergency Cushion',
    targetAmount: 1000,
    currentAmount: 350,
    targetDate: '2026-10-01',
    category: 'Emergency',
    icon: 'Shield',
    createdAt: '2026-04-20T00:00:00Z'
  }
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'tx-101',
    amount: 100,
    type: 'contribution',
    circleId: 'circle-1',
    circleName: 'Family Emergency Fund',
    round: 3,
    date: '2026-08-01T14:32:00Z',
    status: 'confirmed',
    txHash: '0x8f3c7a2b9e1d4f6a5c8b3e2a1f4d9c7b5a8e2f1c4d9a6b3e8f1c4a2b9e1d4f6a',
    explorerUrl: 'https://sepolia.basescan.org/tx/0x8f3c7a2b9e1d4f6a5c8b3e2a1f4d9c7b5a8e2f1c4d9a6b3e8f1c4a2b9e1d4f6a',
    walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
  },
  {
    id: 'tx-100',
    amount: 500,
    type: 'payout',
    circleId: 'circle-1',
    circleName: 'Family Emergency Fund',
    round: 1,
    recipientName: 'Ahmed Hassan',
    date: '2026-06-01T10:15:00Z',
    status: 'confirmed',
    txHash: '0x3a2f9b1c4e7d5a8b2c6f1e4d8a7c9b3e5f2a1c4d8b6e3f9a1c4b7d2e5f8a3c6b',
    explorerUrl: 'https://sepolia.basescan.org/tx/0x3a2f9b1c4e7d5a8b2c6f1e4d8a7c9b3e5f2a1c4d8b6e3f9a1c4b7d2e5f8a3c6b',
    walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
  },
  {
    id: 'tx-99',
    amount: 1000,
    type: 'faucet',
    date: '2026-05-01T08:00:00Z',
    status: 'confirmed',
    txHash: '0x1d4f6a8e2f1c4d9a6b3e8f1c4a2b9e1d4f6a5c8b3e2a1f4d9c7b5a8e2f1c4d9a',
    explorerUrl: 'https://sepolia.basescan.org/tx/0x1d4f6a8e2f1c4d9a6b3e8f1c4a2b9e1d4f6a5c8b3e2a1f4d9c7b5a8e2f1c4d9a',
    walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Contribution Due Tomorrow',
    message: 'Round 4 contribution of 100 USDC for Family Emergency Fund is due.',
    date: '2026-08-19T10:00:00Z',
    read: false,
    type: 'due',
    link: '/circle/circle-1'
  },
  {
    id: 'notif-2',
    title: 'You joined Tech Founders Pool',
    message: 'Your slot #2 in Tech Founders Pool is confirmed.',
    date: '2026-08-02T09:30:00Z',
    read: true,
    type: 'join',
    link: '/circle/circle-2'
  }
];
