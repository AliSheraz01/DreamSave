export const BASE_SEPOLIA_CONFIG = {
  chainId: 84532,
  hexChainId: '0x14a34',
  chainName: 'Base Sepolia',
  nativeCurrency: {
    name: 'Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrl: 'https://sepolia.base.org',
  blockExplorerUrl: 'https://sepolia.basescan.org',
  faucetUrl: 'https://docs.base.org/base-chain/network-information/network-faucets',
  docsUrl: 'https://docs.base.org/get-started/base',
  color: '#0052FF',
};

export const ARC_TESTNET_CONFIG = {
  chainId: 1338,           // Arc Testnet Chain ID (from docs.arc.io)
  hexChainId: '0x53a',
  chainName: 'Arc Testnet',
  nativeCurrency: {
    name: 'Arc Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrl: 'https://rpc.arc.io',
  blockExplorerUrl: 'https://testnet.arcscan.app',
  faucetUrl: 'https://faucet.circle.com',     // Circle USDC faucet for Arc
  docsUrl: 'https://docs.arc.io',
  color: '#3E74BB',
};

// All supported networks
export const SUPPORTED_NETWORKS = [BASE_SEPOLIA_CONFIG, ARC_TESTNET_CONFIG];

// Configurable Smart Contract Addresses (with default testnet fallback)
export const CONTRACT_ADDRESSES = {
  USDC: import.meta.env.VITE_USDC_CONTRACT_ADDRESS || '0x036CBD53842c5426634e7929541eC2318f3dCF7e', // Base Sepolia USDC address
  SAVINGS_CIRCLE: import.meta.env.VITE_SAVINGS_CIRCLE_ADDRESS || '0x4200000000000000000000000000000000000021',
};

export const MOCK_EXPLORER_PREFIX = 'https://sepolia.basescan.org/tx/';
