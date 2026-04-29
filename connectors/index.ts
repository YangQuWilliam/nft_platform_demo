import { configureChains } from 'wagmi';
import { bsc, bscTestnet, mainnet, polygon, linea, lineaTestnet } from 'wagmi/chains';
import { jsonRpcProvider } from 'wagmi/providers/jsonRpc';
import { publicProvider } from 'wagmi/providers/public';
import { MetaMaskConnector } from 'wagmi/connectors/metaMask';
import { InjectedConnector } from 'wagmi/connectors/injected';
import { WalletConnectConnector } from 'wagmi/connectors/walletConnect';
import { ParticleAuthConnector } from './particalAuth';
import { PARTICLE_APP_ID, PARTICLE_CLIENT_KEY, PARTICLE_PROJECT_ID } from '@/constants';

export const { chains, publicClient, webSocketPublicClient } = configureChains(
  [mainnet, bsc, bscTestnet, polygon, linea, lineaTestnet],
  [
    jsonRpcProvider({
      rpc: (chain) => {
        const urls: Record<number, string> = {
          [mainnet.id]: '/api/rpc/eth',
          [polygon.id]: '/api/rpc/polygon',
          [bsc.id]: '/api/rpc/bsc',
        };
        return urls[chain.id] ? { http: urls[chain.id] } : null;
      },
    }),
    publicProvider(),
  ],
);

export const metaMaskConnector = new MetaMaskConnector({ chains });

export const injectedConnector = new InjectedConnector({
  chains,
  options: { name: 'Browser Wallet', shimDisconnect: true },
});

export const walletConnectConnector = new WalletConnectConnector({
  chains,
  options: { projectId: 'af716327386d5071687fc3727a00e321' },
});

export const bitKeepConnector = new InjectedConnector({
  chains,
  options: {
    name: 'BitKeep',
    getProvider: () => {
      if (typeof window !== 'undefined') {
        return window.bitkeep?.ethereum;
      }
    },
    shimDisconnect: true,
  },
});

export const particleAuthConnector = new ParticleAuthConnector({
  options: {
    projectId: PARTICLE_PROJECT_ID,
    clientKey: PARTICLE_CLIENT_KEY,
    appId: PARTICLE_APP_ID,
  },
});

export const tokenPocketConnector = new InjectedConnector({
  chains,
  options: {
    name: 'TokenPocket',
    getProvider: () => {
      if (typeof window !== 'undefined' && window.ethereum?.isTokenPocket) {
        return window.ethereum;
      }
    },
    shimDisconnect: true,
  },
});
