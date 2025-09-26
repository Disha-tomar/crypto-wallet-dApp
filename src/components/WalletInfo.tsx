// src/components/WalletInfo.tsx
import { useEffect, useState } from "react";
import { useWeb3 } from "../context/Web3Context";
import { formatEther } from "ethers";

export default function WalletInfo() {
  const { account, provider } = useWeb3();
  const [balance, setBalance] = useState<string | null>(null);

  useEffect(() => {
    const fetchBalance = async () => {
      if (provider && account) {
        const rawBalance = await provider.getBalance(account);
        setBalance(formatEther(rawBalance));
      }
    };
    fetchBalance();
  }, [account, provider]);

  if (!account) return null;

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold">Wallet Info</h3>
      <p>Account: {account}</p>
      <p>ETH Balance: {balance} ETH</p>
    </div>
  );
}
