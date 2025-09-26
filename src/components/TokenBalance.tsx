// src/components/TokenBalance.tsx
import { useState } from "react";
import { useWeb3 } from "../context/Web3Context";
import { Contract, formatUnits } from "ethers";

// Minimal ERC20 ABI
const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)",
];

export default function TokenBalance() {
  const { account, provider } = useWeb3();
  const [tokenAddress, setTokenAddress] = useState<string>("");
  const [balance, setBalance] = useState<number | null>(null);
  const [symbol, setSymbol] = useState<string>("");

  const fetchTokenBalance = async () => {
    if (!provider || !account || !tokenAddress) return;

    const contract = new Contract(tokenAddress, ERC20_ABI, provider);
    const [rawBalance, decimals, tokenSymbol] = await Promise.all([
      contract.balanceOf(account),
      contract.decimals(),
      contract.symbol(),
    ]);

    setBalance(Number(formatUnits(rawBalance, decimals)));
    setSymbol(tokenSymbol);
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold">Check Token Balance</h3>
      <div className="flex items-center gap-2 mt-2">
        <input
          type="text"
          placeholder="ERC20 Token Address"
          value={tokenAddress}
          onChange={(e) => setTokenAddress(e.target.value)}
          className="border px-2 py-1 rounded w-96"
        />
        <button
          onClick={fetchTokenBalance}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Check
        </button>
      </div>

      {balance !== null && (
        <p className="mt-2">
          {balance} {symbol}
        </p>
      )}
    </div>
  );
}
