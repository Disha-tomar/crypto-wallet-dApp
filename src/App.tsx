
import Header from "./components/Header.tsx";
import WalletInfo from "./components/WalletInfo.tsx";
import TokenBalance from "./components/TokenBalance.tsx";
import { Web3Provider } from "./context/Web3Context";
import "./index.css"; 

function App() {
  return (
    <Web3Provider>
      <Header />
      <div className="p-6">
        <WalletInfo />
        <TokenBalance />
      </div>
    </Web3Provider>
  );
}

export default App;
