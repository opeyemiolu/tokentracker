import React, { useState } from 'react'

export default function WalletInput({ onSubmit, disabled }) {
  const [wallet, setWallet] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (wallet.trim()) {
      onSubmit(wallet.trim())
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-8">
      <div>
        <label htmlFor="wallet" className="block text-sm font-semibold text-slate-700 mb-2">
          Ethereum Wallet Address
        </label>
        <div className="flex gap-2">
          <input
            id="wallet"
            type="text"
            value={wallet}
            onChange={(e) => setWallet(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="0x..."
            disabled={disabled}
            autoComplete="off"
            className="flex-1 px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-50 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={disabled || !wallet.trim()}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            {disabled ? 'Loading...' : 'Check'}
          </button>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          Enter any Ethereum address to view ETH and ERC-20 token balances
        </p>
      </div>
    </form>
  )
}