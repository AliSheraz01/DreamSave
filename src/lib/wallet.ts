import { BASE_SEPOLIA_CONFIG } from './config';

export function shortenAddress(address: string, chars = 4): string {
  if (!address) return '';
  return `${address.substring(0, chars + 2)}...${address.substring(address.length - chars)}`;
}

export function shortenHash(hash: string, chars = 6): string {
  if (!hash) return '';
  return `${hash.substring(0, chars)}...${hash.substring(hash.length - chars)}`;
}

export async function checkEthereumAvailable(): Promise<boolean> {
  return typeof window !== 'undefined' && typeof (window as any).ethereum !== 'undefined';
}

export async function switchToBaseSepolia(): Promise<boolean> {
  if (!await checkEthereumAvailable()) return false;
  const ethereum = (window as any).ethereum;

  try {
    await ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: BASE_SEPOLIA_CONFIG.hexChainId }],
    });
    return true;
  } catch (switchError: any) {
    if (switchError.code === 4902) {
      try {
        await ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [
            {
              chainId: BASE_SEPOLIA_CONFIG.hexChainId,
              chainName: BASE_SEPOLIA_CONFIG.chainName,
              nativeCurrency: BASE_SEPOLIA_CONFIG.nativeCurrency,
              rpcUrls: [BASE_SEPOLIA_CONFIG.rpcUrl],
              blockExplorerUrls: [BASE_SEPOLIA_CONFIG.blockExplorerUrl],
            },
          ],
        });
        return true;
      } catch (addError) {
        console.error('Error adding Base Sepolia network:', addError);
        return false;
      }
    }
    console.error('Error switching network to Base Sepolia:', switchError);
    return false;
  }
}

export async function connectInjectedWallet(): Promise<{ address: string; chainId: number } | null> {
  if (!await checkEthereumAvailable()) {
    throw new Error('No EVM wallet detected. Please install MetaMask or use Google Login.');
  }

  const ethereum = (window as any).ethereum;
  const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
  const chainIdHex = await ethereum.request({ method: 'eth_chainId' });
  const chainId = parseInt(chainIdHex, 16);

  if (chainId !== BASE_SEPOLIA_CONFIG.chainId) {
    await switchToBaseSepolia();
  }

  return {
    address: accounts[0],
    chainId,
  };
}

export function generateEmbeddedWallet(): { address: string; privateKey: string } {
  // Generate random deterministic wallet address for embedded session
  const randomAddress = '0x' + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('');
  const randomPrivKey = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
  return {
    address: randomAddress,
    privateKey: randomPrivKey
  };
}
