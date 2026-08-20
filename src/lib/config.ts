export const BASE_SEPOLIA_CONFIG = {
  chainId: 84532,
  hexChainId: '0x14a34',
  chainName: 'Base Sepolia Testnet',
  nativeCurrency: {
    name: 'Base Sepolia Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrl: 'https://sepolia.base.org',
  blockExplorerUrl: 'https://sepolia.basescan.org',
  faucetUrl: 'https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet',
};

// Configurable Smart Contract Addresses (with default testnet fallback)
export const CONTRACT_ADDRESSES = {
  USDC: import.meta.env.VITE_USDC_CONTRACT_ADDRESS || '0x036CBD53842c5426634e7929541eC2318f3dCF7e', // Base Sepolia USDC address
  SAVINGS_CIRCLE: import.meta.env.VITE_SAVINGS_CIRCLE_ADDRESS || '0x4200000000000000000000000000000000000021',
};

export const MOCK_EXPLORER_PREFIX = 'https://sepolia.basescan.org/tx/';
