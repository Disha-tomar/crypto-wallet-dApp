// src/context/Web3Context.tsx
import { createContext, useContext, useState} from "react";
import type { ReactNode } from "react";
import { BrowserProvider, JsonRpcSigner } from "ethers";

interface Web3ContextType {
  account: string | null;
  provider: BrowserProvider | null;
  signer: JsonRpcSigner | null;
  connectWallet: () => Promise<void>;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export const Web3Provider = ({ children }: { children: ReactNode }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null);

  const connectWallet = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
      }) as string[];

      const ethProvider = new BrowserProvider(window.ethereum);
      const ethSigner = await ethProvider.getSigner();

      setAccount(accounts[0]);
      setProvider(ethProvider);
      setSigner(ethSigner);
    } else {
      alert("MetaMask not installed!");
    }
  };

  return (
    <Web3Context.Provider value={{ account, provider, signer, connectWallet }}>
      {children}
    </Web3Context.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useWeb3 = (): Web3ContextType => {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error("useWeb3 must be used inside Web3Provider");
  }
  return context;
};
