import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, SavingsCircle, DreamGoal, TransactionRecord, NotificationItem, CircleMember } from '../lib/types';
import { MockDatabase } from '../lib/mockDb';
import { connectInjectedWallet, generateEmbeddedWallet } from '../lib/wallet';
import { BASE_SEPOLIA_CONFIG } from '../lib/config';

interface AppContextType {
  user: UserProfile | null;
  circles: SavingsCircle[];
  dreams: DreamGoal[];
  transactions: TransactionRecord[];
  notifications: NotificationItem[];
  usdcBalance: number;
  isLoggedIn: boolean;
  activeNetwork: typeof BASE_SEPOLIA_CONFIG;
  loginWithGoogle: () => void;
  connectWallet: () => Promise<void>;
  unlinkWallet: () => void;
  logout: () => void;
  createCircle: (data: Omit<SavingsCircle, 'id' | 'createdAt' | 'contributionsByRound'>) => SavingsCircle;
  joinCircle: (circleId: string) => SavingsCircle;
  contributeToCircle: (circleId: string) => Promise<TransactionRecord>;
  createDream: (data: Omit<DreamGoal, 'id' | 'createdAt'>) => DreamGoal;
  claimFaucet: () => void;
  markNotificationRead: (id: string) => void;
  refreshData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [circles, setCircles] = useState<SavingsCircle[]>([]);
  const [dreams, setDreams] = useState<DreamGoal[]>([]);
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [usdcBalance, setUsdcBalance] = useState<number>(1500);

  const refreshData = () => {
    setUser(MockDatabase.getUser());
    setCircles(MockDatabase.getCircles());
    setDreams(MockDatabase.getDreams());
    setTransactions(MockDatabase.getTransactions());
    setNotifications(MockDatabase.getNotifications());
    setUsdcBalance(MockDatabase.getUsdcBalance());
  };

  useEffect(() => {
    refreshData();
  }, []);

  const loginWithGoogle = () => {
    // Check if user already exists
    let existingUser = MockDatabase.getUser();
    if (!existingUser || existingUser.authProvider !== 'google') {
      const embedded = generateEmbeddedWallet();
      existingUser = MockDatabase.updateUser({
        id: `google_${Date.now()}`,
        name: 'Ahmed Hassan',
        username: '@ahmed',
        email: 'ahmed.hassan@example.com',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        walletAddress: embedded.address,
        authProvider: 'google'
      });
    }
    setUser(existingUser);
    refreshData();
  };

  const connectWallet = async () => {
    try {
      const res = await connectInjectedWallet();
      if (!res) return;

      const current = MockDatabase.getUser();
      if (user && user.authProvider === 'google') {
        // Link wallet to existing Google user
        const updated = MockDatabase.updateUser({ linkedWallet: res.address });
        setUser(updated);
      } else {
        // Log in directly with wallet
        const updated = MockDatabase.updateUser({
          id: `wallet_${res.address.slice(-6)}`,
          name: `${res.address.slice(0, 6)}...${res.address.slice(-4)}`,
          username: `@user_${res.address.slice(-4).toLowerCase()}`,
          avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${res.address}`,
          walletAddress: res.address,
          authProvider: 'wallet'
        });
        setUser(updated);
      }
      refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to connect wallet');
    }
  };

  const unlinkWallet = () => {
    if (user && user.linkedWallet) {
      const updated = MockDatabase.updateUser({ linkedWallet: undefined });
      setUser(updated);
      refreshData();
    }
  };

  const logout = () => {
    localStorage.removeItem('dreamsave_user');
    setUser(null);
    refreshData();
  };

  const createCircle = (data: Omit<SavingsCircle, 'id' | 'createdAt' | 'contributionsByRound'>): SavingsCircle => {
    const newCircle = MockDatabase.createCircle(data);
    refreshData();
    return newCircle;
  };

  const joinCircle = (circleId: string): SavingsCircle => {
    if (!user) throw new Error('Must be logged in to join circle');
    const member: CircleMember = {
      address: user.walletAddress,
      username: user.username,
      name: user.name,
      avatar: user.avatar,
      isCreator: false,
      joinedAt: new Date().toISOString(),
      status: 'joined'
    };
    const updated = MockDatabase.joinCircle(circleId, member);
    refreshData();
    return updated;
  };

  const contributeToCircle = async (circleId: string): Promise<TransactionRecord> => {
    if (!user) throw new Error('Must be logged in to contribute');
    const result = MockDatabase.recordContribution(circleId, user.walletAddress);
    refreshData();
    return result.tx;
  };

  const createDream = (data: Omit<DreamGoal, 'id' | 'createdAt'>): DreamGoal => {
    const dream = MockDatabase.createDream(data);
    refreshData();
    return dream;
  };

  const claimFaucet = () => {
    MockDatabase.claimFaucet();
    refreshData();
  };

  const markNotificationRead = (id: string) => {
    MockDatabase.markNotificationRead(id);
    refreshData();
  };

  return (
    <AppContext.Provider
      value={{
        user,
        circles,
        dreams,
        transactions,
        notifications,
        usdcBalance,
        isLoggedIn: !!user,
        activeNetwork: BASE_SEPOLIA_CONFIG,
        loginWithGoogle,
        connectWallet,
        unlinkWallet,
        logout,
        createCircle,
        joinCircle,
        contributeToCircle,
        createDream,
        claimFaucet,
        markNotificationRead,
        refreshData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
