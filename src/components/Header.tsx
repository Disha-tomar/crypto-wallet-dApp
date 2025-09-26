// src/components/Header.tsx
import { useWeb3 } from "../context/Web3Context";

export default function Header() {
  const { account, connectWallet } = useWeb3();

  return (
    <header className="flex flex-col justify-center items-start p-4 border-b gap-8">
      <h2 className="text-xl font-bold">React Web3 dApp</h2>
      {account ? (
        <span>
          Connected: {account.slice(0, 6)}...{account.slice(-4)}
        </span>
      ) : (
        <button
          onClick={connectWallet}
          className="bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold py-2 px-6 rounded-full shadow-md"
        >
          Connect Wallet
        </button>
      )}
    </header>
  );
}