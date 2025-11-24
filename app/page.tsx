import UniTokenComponent from "./sam";
import TokenComponent from "./tokenComponent";
import TransactionComponent from "./transactionComponent";
import WalletComponent from "./walletComponent";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="flex flex-col items-center justify-start gap-6">
        <WalletComponent />
        <TransactionComponent />
        <TokenComponent />
        <UniTokenComponent />
      </div>
    </main>
  );
}