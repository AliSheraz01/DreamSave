import { UserProfile, SavingsCircle, DreamGoal, TransactionRecord, NotificationItem, CircleMember } from './types';
import { INITIAL_USER, INITIAL_CIRCLES, INITIAL_DREAMS, INITIAL_TRANSACTIONS, INITIAL_NOTIFICATIONS, DEMO_MEMBERS } from './mockData';
import { MOCK_EXPLORER_PREFIX } from './config';

const STORAGE_KEYS = {
  USER: 'dreamsave_user',
  CIRCLES: 'dreamsave_circles',
  DREAMS: 'dreamsave_dreams',
  TRANSACTIONS: 'dreamsave_transactions',
  NOTIFICATIONS: 'dreamsave_notifications',
  USDC_BALANCE: 'dreamsave_usdc_balance',
};

export class MockDatabase {
  // User Profile
  static getUser(): UserProfile {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(INITIAL_USER));
      return INITIAL_USER;
    }
    return JSON.parse(data);
  }

  static updateUser(updates: Partial<UserProfile>): UserProfile {
    const current = this.getUser();
    const updated = { ...current, ...updates };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
    return updated;
  }

  // USDC Balance (defaults to 1,500 testnet USDC)
  static getUsdcBalance(): number {
    const data = localStorage.getItem(STORAGE_KEYS.USDC_BALANCE);
    if (data === null) {
      localStorage.setItem(STORAGE_KEYS.USDC_BALANCE, '1500');
      return 1500;
    }
    return parseFloat(data);
  }

  static updateUsdcBalance(delta: number): number {
    const current = this.getUsdcBalance();
    const updated = Math.max(0, current + delta);
    localStorage.setItem(STORAGE_KEYS.USDC_BALANCE, updated.toString());
    return updated;
  }

  // Circles
  static getCircles(): SavingsCircle[] {
    const data = localStorage.getItem(STORAGE_KEYS.CIRCLES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.CIRCLES, JSON.stringify(INITIAL_CIRCLES));
      return INITIAL_CIRCLES;
    }
    return JSON.parse(data);
  }

  static getCircleById(id: string): SavingsCircle | undefined {
    return this.getCircles().find(c => c.id === id);
  }

  static saveCircle(circle: SavingsCircle): SavingsCircle {
    const circles = this.getCircles();
    const index = circles.findIndex(c => c.id === circle.id);
    if (index >= 0) {
      circles[index] = circle;
    } else {
      circles.unshift(circle);
    }
    localStorage.setItem(STORAGE_KEYS.CIRCLES, JSON.stringify(circles));
    return circle;
  }

  static createCircle(newCircle: Omit<SavingsCircle, 'id' | 'createdAt' | 'contributionsByRound'>): SavingsCircle {
    const id = `circle-${Date.now().toString().slice(-6)}`;
    const fullCircle: SavingsCircle = {
      ...newCircle,
      id,
      createdAt: new Date().toISOString(),
      contributionsByRound: {
        1: {}
      }
    };
    // Initialize contribution matrix for round 1
    fullCircle.members.forEach(m => {
      fullCircle.contributionsByRound[1][m.address] = false;
    });

    this.saveCircle(fullCircle);
    
    // Add tx log
    const hash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
    this.addTransaction({
      amount: fullCircle.contributionAmount * fullCircle.maxMembers,
      type: 'create_circle',
      circleId: id,
      circleName: fullCircle.name,
      date: new Date().toISOString(),
      status: 'confirmed',
      txHash: hash,
      explorerUrl: MOCK_EXPLORER_PREFIX + hash,
      walletAddress: newCircle.creatorAddress
    });

    return fullCircle;
  }

  static joinCircle(circleId: string, member: CircleMember): SavingsCircle {
    const circle = this.getCircleById(circleId);
    if (!circle) throw new Error('Circle not found');
    
    if (circle.members.some(m => m.address === member.address)) {
      return circle;
    }

    circle.members.push(member);
    
    // If full, start circle & lock payout order
    if (circle.members.length === circle.maxMembers) {
      circle.status = 'active';
      if (circle.payoutMode === 'automatic' || !circle.payoutOrder || circle.payoutOrder.length !== circle.maxMembers) {
        circle.payoutOrder = circle.members.map(m => m.address);
      }
      circle.members.forEach((m, idx) => {
        m.payoutPosition = idx + 1;
      });
    }

    this.saveCircle(circle);

    const hash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
    this.addTransaction({
      amount: circle.contributionAmount,
      type: 'join_circle',
      circleId,
      circleName: circle.name,
      date: new Date().toISOString(),
      status: 'confirmed',
      txHash: hash,
      explorerUrl: MOCK_EXPLORER_PREFIX + hash,
      walletAddress: member.address
    });

    return circle;
  }

  static recordContribution(circleId: string, memberAddress: string): { circle: SavingsCircle; tx: TransactionRecord } {
    const circle = this.getCircleById(circleId);
    if (!circle) throw new Error('Circle not found');

    const round = circle.currentRound;
    if (!circle.contributionsByRound[round]) {
      circle.contributionsByRound[round] = {};
    }

    circle.contributionsByRound[round][memberAddress] = true;
    
    // Deduct user balance if it is current user
    const user = this.getUser();
    if (memberAddress.toLowerCase() === user.walletAddress.toLowerCase() || memberAddress.toLowerCase() === user.linkedWallet?.toLowerCase()) {
      this.updateUsdcBalance(-circle.contributionAmount);
      this.updateUser({ totalSaved: user.totalSaved + circle.contributionAmount });
    }

    // Check if all members in round contributed -> auto advance round or claim payout
    const roundContributions = circle.contributionsByRound[round];
    const totalPaidInRound = circle.members.filter(m => roundContributions[m.address]).length;

    let payoutTx: TransactionRecord | null = null;

    if (totalPaidInRound === circle.members.length) {
      // Determine payout recipient
      const recipientAddress = circle.payoutOrder[round - 1];
      const recipientMember = circle.members.find(m => m.address.toLowerCase() === recipientAddress.toLowerCase());
      const recipientName = recipientMember ? recipientMember.name : 'Member';
      const poolAmount = circle.contributionAmount * circle.members.length;

      // Credit recipient if current user
      if (recipientAddress.toLowerCase() === user.walletAddress.toLowerCase() || recipientAddress.toLowerCase() === user.linkedWallet?.toLowerCase()) {
        this.updateUsdcBalance(poolAmount);
      }

      // Record Payout Tx
      const hash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
      payoutTx = this.addTransaction({
        amount: poolAmount,
        type: 'payout',
        circleId,
        circleName: circle.name,
        round,
        recipientName,
        date: new Date().toISOString(),
        status: 'confirmed',
        txHash: hash,
        explorerUrl: MOCK_EXPLORER_PREFIX + hash,
        walletAddress: recipientAddress
      });

      // Advance round or mark completed
      if (circle.currentRound < circle.totalRounds) {
        circle.currentRound += 1;
        circle.contributionsByRound[circle.currentRound] = {};
      } else {
        circle.status = 'completed';
        const user = this.getUser();
        this.updateUser({ completedCirclesCount: user.completedCirclesCount + 1 });
      }
    }

    this.saveCircle(circle);

    // Record Contribution Tx
    const contribHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
    const contribTx = this.addTransaction({
      amount: circle.contributionAmount,
      type: 'contribution',
      circleId,
      circleName: circle.name,
      round,
      date: new Date().toISOString(),
      status: 'confirmed',
      txHash: contribHash,
      explorerUrl: MOCK_EXPLORER_PREFIX + contribHash,
      walletAddress: memberAddress
    });

    return { circle, tx: contribTx };
  }

  // Dreams
  static getDreams(): DreamGoal[] {
    const data = localStorage.getItem(STORAGE_KEYS.DREAMS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.DREAMS, JSON.stringify(INITIAL_DREAMS));
      return INITIAL_DREAMS;
    }
    return JSON.parse(data);
  }

  static saveDream(dream: DreamGoal): DreamGoal {
    const dreams = this.getDreams();
    const idx = dreams.findIndex(d => d.id === dream.id);
    if (idx >= 0) {
      dreams[idx] = dream;
    } else {
      dreams.unshift(dream);
    }
    localStorage.setItem(STORAGE_KEYS.DREAMS, JSON.stringify(dreams));
    return dream;
  }

  static createDream(newDream: Omit<DreamGoal, 'id' | 'createdAt'>): DreamGoal {
    const dream: DreamGoal = {
      ...newDream,
      id: `dream-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString()
    };
    return this.saveDream(dream);
  }

  // Transactions
  static getTransactions(): TransactionRecord[] {
    const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(INITIAL_TRANSACTIONS));
      return INITIAL_TRANSACTIONS;
    }
    return JSON.parse(data);
  }

  static addTransaction(tx: Omit<TransactionRecord, 'id'>): TransactionRecord {
    const txs = this.getTransactions();
    const fullTx: TransactionRecord = {
      ...tx,
      id: `tx-${Date.now().toString().slice(-6)}`
    };
    txs.unshift(fullTx);
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(txs));
    return fullTx;
  }

  // Notifications
  static getNotifications(): NotificationItem[] {
    const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(INITIAL_NOTIFICATIONS));
      return INITIAL_NOTIFICATIONS;
    }
    return JSON.parse(data);
  }

  static markNotificationRead(id: string): void {
    const notifs = this.getNotifications();
    const notif = notifs.find(n => n.id === id);
    if (notif) {
      notif.read = true;
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
    }
  }

  // Faucet claim
  static claimFaucet(): { amount: number; tx: TransactionRecord } {
    const amount = 1000;
    this.updateUsdcBalance(amount);

    const user = this.getUser();
    const hash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
    const tx = this.addTransaction({
      amount,
      type: 'faucet',
      date: new Date().toISOString(),
      status: 'confirmed',
      txHash: hash,
      explorerUrl: MOCK_EXPLORER_PREFIX + hash,
      walletAddress: user.walletAddress
    });

    return { amount, tx };
  }
}
