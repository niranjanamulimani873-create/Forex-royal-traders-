import { DollarSignIcon, TrendingUp } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-gray-200 flex flex-col font-sans">
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-white/10 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-bold tracking-wider text-white">FOREX BATTLE ROYALE</h1>
            <div className="flex items-center space-x-2 bg-green-500/10 border border-green-500/30 rounded-md px-4 py-2">
              <DollarSignIcon className="h-6 w-6 text-green-400" />
              <span className="text-lg font-semibold text-green-300">50,000.00</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col p-4 md:p-6">
        {/* Chart Area */}
        <div className="flex-grow flex items-center justify-center bg-gray-900/50 rounded-lg border border-blue-500/30 mb-4">
          <div className="text-center text-gray-500">
            <TrendingUp className="h-16 w-16 mx-auto text-blue-400/50" />
            <p className="mt-4 text-lg">TradingView Style Chart Loading...</p>
          </div>
        </div>

        {/* Leaderboard Info */}
        <div className="flex justify-between items-center bg-gray-900/50 rounded-md px-6 py-3 mb-4 border border-white/10">
          <div className="text-lg">
            <span className="font-medium text-gray-400">Your Rank: </span>
            <span className="font-bold text-orange-400">#42</span>
          </div>
          <div className="text-lg">
            <span className="font-medium text-gray-400">Daily Profit: </span>
            <span className="font-bold text-white">0.00%</span>
          </div>
        </div>

        {/* Trading Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button className="w-full py-4 text-2xl font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors duration-200">
            SELL
          </button>
          <button className="w-full py-4 text-2xl font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors duration-200">
            BUY
          </button>
        </div>
      </main>
    </div>
  );
}
