import {
    createWalletClient,
    createPublicClient,
    custom,
    http
  } from "viem";
  import { sepolia } from "viem/chains";
  import "viem/window";
  
  const SEPOLIA_CHAIN_ID = "0xaa36a7"; // 11155111 hex
  
  export function ConnectPublicClient() {
    const transport = window.ethereum
      ? custom(window.ethereum)
      : http();
    
    return createPublicClient({
      chain: sepolia,
      transport,
    });
  }
  
  export function ConnectWalletClient() {
    if (!window.ethereum) {
      throw new Error("Please install MetaMask.");
    }
    
    return createWalletClient({
      chain: sepolia,
      transport: custom(window.ethereum),
    });
  }
  
  export async function connectWallet() {
    if (!window.ethereum) throw new Error("MetaMask not installed");
    
    await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    
    const walletClient = ConnectWalletClient();
    const addresses = await walletClient.getAddresses();
    return addresses[0];
  }
  
  export async function getAccountInfo() {
    const walletClient = ConnectWalletClient();
    const publicClient = ConnectPublicClient();
    const [address] = await walletClient.getAddresses();
    const balance = await publicClient.getBalance({ address });
    
    return { address, balance };
  }
  
  export async function getChainId(): Promise<string | null> {
    if (!window.ethereum) return null;
    
    return (await window.ethereum.request({ 
      method: "eth_chainId" 
    })) as string;
  }
  
  export function isSepoliaNetwork(chainId: string | null): boolean {
    return chainId === SEPOLIA_CHAIN_ID;
  }
  
  export async function switchToSepolia(): Promise<void> {
    if (!window.ethereum) throw new Error("MetaMask not installed");
    
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SEPOLIA_CHAIN_ID }],
      });
    } catch (switchError: any) {
      // Chain not added
      if (switchError.code === 4902) {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: SEPOLIA_CHAIN_ID,
              chainName: "Sepolia",
              nativeCurrency: { 
                name: "ETH", 
                symbol: "ETH", 
                decimals: 18 
              },
              rpcUrls: ["https://rpc.sepolia.org"],
              blockExplorerUrls: ["https://sepolia.etherscan.io"],
            },
          ],
        });
      } else {
        console.error("switchToSepolia error");
        throw switchError;
      }
    }
  }