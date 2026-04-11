import React from 'react';
import { motion } from 'framer-motion';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { LAMPORTS_PER_SOL } from '@solana/web3.js';
import { Wallet, ArrowUpRight, ArrowDownLeft, RefreshCw, Plus, ShieldAlert } from 'lucide-react';

const WalletPage = () => {
  const { connection } = useConnection();
  const { connected, publicKey } = useWallet();
  const [balance, setBalance] = React.useState<number | null>(null);
  const [transactions, setTransactions] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);
  
  React.useEffect(() => {
    if (publicKey) {
      const getWalletData = async () => {
         setLoading(true);
         try {
           const bal = await connection.getBalance(publicKey);
           setBalance(bal / LAMPORTS_PER_SOL);

           // Fetch recent transaction signatures
           const signatures = await connection.getSignaturesForAddress(publicKey, { limit: 5 });
           setTransactions(signatures);
         } catch (e) {
           console.error("Failed to fetch wallet data", e);
         } finally {
           setLoading(false);
         }
      };
      getWalletData();
    }
  }, [publicKey, connection]);

  if (!connected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 animate-in fade-in duration-700">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
          <div className="relative glass p-12 rounded-[3rem] border-zinc-800 flex flex-col items-center text-center max-w-lg">
             <div className="w-20 h-20 bg-zinc-900 rounded-3xl flex items-center justify-center mb-6 border border-zinc-800 shadow-2xl">
               <Wallet className="w-10 h-10 text-primary" />
             </div>
             <h3 className="text-3xl font-bold mb-4">Connect Your Wallet</h3>
             <p className="text-zinc-500 mb-8">
               Access your Solana assets, track transactions, and manage your portfolio in real-time. Connect your wallet to get started.
             </p>
             <div className="wallet-adapter-button-trigger">
               <WalletMultiButton className="!bg-primary hover:!bg-primary/90 !rounded-xl !h-14 !px-8 !font-bold transition-all" />
             </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-zinc-600">
          <ShieldAlert className="w-4 h-4" />
          <span className="text-xs font-medium">Securely connected via Solana Protocol</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Connected Header */}
      <div className="flex justify-between items-center bg-zinc-900/40 p-4 rounded-2xl border border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium text-zinc-400">Connected: <span className="text-zinc-200">{publicKey?.toBase58().slice(0, 4)}...{publicKey?.toBase58().slice(-4)}</span></span>
        </div>
        <WalletMultiButton className="!bg-zinc-800 !h-10 !text-xs !rounded-lg" />
      </div>

      {/* Balance Card */}
      <div className="relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-transparent blur-3xl" />
        <div className="relative glass p-8 rounded-[2.5rem] border-zinc-700/50 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-zinc-500 font-medium mb-1">Total Balance</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-5xl font-black text-white">
                {balance !== null ? balance.toLocaleString(undefined, { maximumFractionDigits: 4 }) : '...'}
              </h3>
              <span className="text-2xl font-bold text-primary">SOL</span>
            </div>
            <p className="text-zinc-400 mt-2 text-sm">≈ ${(balance !== null ? balance * 150 : 0).toLocaleString()} USD</p>
          </div>
          
          <div className="flex gap-4">
            <button className="flex flex-col items-center gap-2 group/btn">
              <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center group-hover/btn:scale-110 transition-transform shadow-lg shadow-primary/20">
                <ArrowUpRight className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-zinc-400">Send</span>
            </button>
            <button className="flex flex-col items-center gap-2 group/btn">
              <div className="w-14 h-14 bg-zinc-900 text-white rounded-2xl flex items-center justify-center group-hover/btn:scale-110 transition-transform border border-zinc-800">
                <ArrowDownLeft className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-zinc-400">Receive</span>
            </button>
            <button className="flex flex-col items-center gap-2 group/btn">
              <div className="w-14 h-14 bg-zinc-900 text-white rounded-2xl flex items-center justify-center group-hover/btn:scale-110 transition-transform border border-zinc-800">
                <Plus className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-zinc-400">Buy</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h4 className="text-xl font-bold">Recent Activity</h4>
            <button className="text-primary text-sm font-semibold hover:underline flex items-center gap-1">
              View All <RefreshCw className="w-3 h-3" />
            </button>
          </div>
          
          <div className="space-y-3">
            {loading ? (
              <div className="text-center py-8 text-zinc-500">Loading activity...</div>
            ) : transactions.length > 0 ? (
              transactions.map((tx) => (
                <motion.div 
                  key={tx.signature}
                  whileHover={{ x: 4 }}
                  className="glass p-4 rounded-2xl border-zinc-800/50 flex items-center justify-between"
                  onClick={() => window.open(`https://solscan.io/tx/${tx.signature}`, '_blank')}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-800 text-zinc-400">
                      <RefreshCw className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-zinc-200">Transaction Signature</p>
                      <p className="text-xs text-zinc-500 font-mono">{tx.signature.slice(0, 12)}...</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-zinc-500">
                      {tx.blockTime ? new Date(tx.blockTime * 1000).toLocaleDateString() : 'Pending'}
                    </p>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-8 text-zinc-500 italic">No recent activity found</div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-zinc-900 to-black p-6 rounded-3xl border border-zinc-800">
             <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4 text-accent">
               <Wallet className="w-6 h-6" />
             </div>
             <h4 className="font-bold text-lg mb-2">Connect Hardware</h4>
             <p className="text-zinc-500 text-sm mb-4">Enhance your security by connecting a Ledger or Trezor device.</p>
             <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-semibold transition-colors">
               Connect Now
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
