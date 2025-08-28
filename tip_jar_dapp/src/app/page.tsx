'use client';

import { useState } from 'react';
import { WalletConnection } from '@/components/WalletConnection';
import { TipJar } from '@/components/TipJar';

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTipSuccess = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-10 px-4">
      <div className="max-w-2xl w-full space-y-8">
        {/* TITLU */}
        <div className="text-center">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
            Simple Tip Jar DApp
          </h1>
          <p className="mt-3 text-lg text-gray-100">
            Send tips on Sui with gas-free transactions powered by Enoki
          </p>
        </div>

        {/* CARD PRINCIPAL */}
        <div className="card space-y-6 p-6">
          <WalletConnection refreshKey={refreshKey} />
          <TipJar refreshKey={refreshKey} onTipSuccess={handleTipSuccess} />
        </div>

        {/* FOOTER */}
        <footer className="text-center text-sm text-gray-200 mt-8">
          <p>
            Built with ❤️ on <span className="text-emerald-400">Sui</span> • Powered by{' '}
            <span className="text-cyan-400">Enoki</span> for gas-free transactions
          </p>
          <div className="mt-2 space-x-4">
            <a
              href="https://docs.sui.io"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300 transition-colors"
            >
              Sui Docs
            </a>
            <a
              href="https://docs.enoki.mystenlabs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              Enoki Docs
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
