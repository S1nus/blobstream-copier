import { createPublicClient, createWalletClient, defineChain, getContract, http } from 'viem'

const RpcURL = "https://rpc.era-gateway-stage.zksync.dev";
import blobstreamAbi from './Sp1Blobstream.json'

export const gatewayStaging = defineChain({
  id: 123,
  name: 'Gateway Staging',
  nativeCurrency: {
    decimals: 18,
    name: 'Ether',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.era-gateway-stage.zksync.dev'],
      webSocket: ['wss://rpc.era-gateway-stage.zksync.dev'],
    },
  },
  blockExplorers: {
    default: { name: 'Explorer', url: 'https://explorer.era-gateway-stage.zksync.dev/' },
  },
  /*contracts: {
    blobstream: {
      address: '0x3a038D77A9b4eBBc8A7482B438BCff11c3591792',
      blockCreated: 147407,
    }
  }
  contracts: {
    multicall3: {
      address: '0xcA11bde05977b3631167028862bE2a173976CA11',
      blockCreated: 5882,
    },
  },*/
})

const publicClient = createPublicClient({
  chain: gatewayStaging,
  transport: http(RpcURL),
});

const blobstreamContract = getContract({
  address: '0x3a038D77A9b4eBBc8A7482B438BCff11c3591792',
  abi: blobstreamAbi.abi,
  client: {
    public: publicClient,
  }
})

const verifierAddress = await blobstreamContract.read.verifier({});



while (true) {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const latestBlock = await blobstreamContract.read.latestBlock({});
  console.log(latestBlock);
}