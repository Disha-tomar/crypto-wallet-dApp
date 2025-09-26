// src/components/TokenBalance.tsx
import { useState } from "react";
import { useWeb3 } from "../context/Web3Context";
import { Contract, formatUnits, isAddress } from "ethers";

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
  const [error, setError] = useState<string>("");

  const fetchTokenBalance = async () => {
    setBalance(null);
    setSymbol("");
    setError("");

    if (!provider || !account) {
      setError("Connect your wallet first!");
      return;
    }

    // Validate Ethereum address format
    if (!isAddress(tokenAddress)) {
      setError("Invalid Ethereum address!");
      return;
    }

    try {
      const contract = new Contract(tokenAddress, ERC20_ABI, provider);

      // Attempt to read token data
      const [rawBalance, decimals, tokenSymbol] = await Promise.all([
        contract.balanceOf(account),
        contract.decimals(),
        contract.symbol(),
      ]);

      setBalance(Number(formatUnits(rawBalance, decimals)));
      setSymbol(tokenSymbol);
    } catch (err) {
      console.error(err); // For debugging
      setError("Invalid token or unable to fetch balance!");
    }
  };

  return (
    <div className="mt-6 p-4 border rounded-md shadow-md max-w-lg">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">Check Token Balance</h3>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
        <input
          type="text"
          placeholder="ERC20 Token Address (0x...)"
          value={tokenAddress}
          onChange={(e) => setTokenAddress(e.target.value)}
          className={`border px-3 py-2 rounded w-full sm:w-96 focus:outline-none focus:ring-2 ${
            error ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-green-400"
          }`}
        />

        <button
          onClick={fetchTokenBalance}
          className="px-4 py-2 rounded bg-green-600 hover:bg-green-700 text-white mt-2 sm:mt-0"
        >
          Check
        </button>
      </div>

      {error && <p className="text-red-500 mt-3">{error}</p>}

      {balance !== null && !error && (
        <p className="mt-3 text-gray-700 font-medium">
          Balance: {balance} {symbol}
        </p>
      )}
    </div>
  );
}
