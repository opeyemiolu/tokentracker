import React from 'react'

export default function BalanceDisplay({ balances, lastUpdate }) {
  return (
    <div className="space-y-6">
      {/* Wallet Address */}
      <div className="text-sm text-slate-600 break-all">
        <span className="font-semibold">Wallet: </span>
        <span className="font-mono">{balances.wallet}</span>
      </div>

      {/* ETH Balance */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-600 text-sm font-medium">ETH Balance</p>
            <p className="text-3xl font-bold text-blue-700 mt-1">{balances.ethBalance}</p>
          </div>
          <div className="text-4xl">Ξ</div>
        </div>
      </div>

      {/* ERC-20 Tokens */}
      {balances.tokens.length > 0 ? (
        <div>
          <h3 className="text-lg font-semibold text-slate-800 mb-4">ERC-20 Tokens</h3>
          <div className="space-y-3">
            {balances.tokens.map((token) => (
              <div
                key={token.contract}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <div>
                  <p className="font-semibold text-slate-800">{token.symbol}</p>
                  <p className="text-xs text-slate-500 font-mono truncate">{token.contract}</p>
                </div>
                <p className="font-mono text-lg text-slate-700 font-semibold">{token.balance}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 bg-slate-50 rounded-lg border border-slate-200">
          <p className="text-slate-600">No token balances found for this address</p>
        </div>
      )}

      {/* Last Updated */}
      <div className="text-right text-xs text-slate-500 pt-4 border-t border-slate-200">
        Last updated: {lastUpdate}
      </div>
    </div>
  )
}