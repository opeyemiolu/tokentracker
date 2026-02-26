import React, { useState } from 'react'
import WalletInput from './components/WalletInput'
import BalanceDisplay from './components/BalanceDisplay'
import ErrorMessage from './components/ErrorMessage'
import LoadingSpinner from './components/LoadingSpinner'

export default function App() {
  const [balances, setBalances] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(null)

  const handleCheckBalances = async (wallet) => {
    setLoading(true)
    setError('')
    setBalances(null)

    try {
      const balanceData = await fetchBalances(wallet)
      setBalances(balanceData)
      setLastUpdate(new Date().toLocaleTimeString())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-10">
            <h1 className="text-4xl font-bold text-white mb-2">TokenTracker</h1>
            <p className="text-blue-100 text-lg">Track your Ethereum token balances in real time</p>
          </div>

          {/* Content */}
          <div className="p-8">
            <WalletInput onSubmit={handleCheckBalances} disabled={loading} />

            {error && <ErrorMessage message={error} />}

            {loading && <LoadingSpinner />}

            {balances && (
              <BalanceDisplay 
                balances={balances} 
                lastUpdate={lastUpdate}
              />
            )}

            {!loading && !balances && !error && (
              <div className="text-center py-12 text-slate-500">
                <p className="text-lg">Enter your Ethereum wallet address to view your token balances</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-slate-600 text-sm">
          <p>Data provided by Etherscan API • Built for Ethereum network</p>
        </div>
      </div>
    </div>
  )
}

async function fetchBalances(wallet) {
  if (!wallet || !wallet.startsWith('0x') || wallet.length !== 42) {
    throw new Error('Invalid Ethereum address format')
  }

  const ETHERSCAN_API_KEY = import.meta.env.VITE_ETHERSCAN_API_KEY || 'YourFreeApiKeyHere'

  try {
    // Fetch ETH balance
    const ethResponse = await fetch(
      `https://api.etherscan.io/api?module=account&action=balance&address=${wallet}&tag=latest&apikey=${ETHERSCAN_API_KEY}`
    )
    const ethData = await ethResponse.json()

    if (ethData.status !== '1') {
      throw new Error('Failed to fetch ETH balance. Please check your address.')
    }

    const ethBalance = (parseInt(ethData.result) / 1e18).toFixed(4)

    // Popular ERC-20 tokens with correct decimals
    const tokens = [
      { symbol: 'USDT', contract: '0xdAC17F958D2ee523a2206206994597C13D831ec7', decimals: 6 },
      { symbol: 'USDC', contract: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', decimals: 6 },
      { symbol: 'DAI', contract: '0x6B175474E89094C44Da98b954EedeAC495271d0F', decimals: 18 },
      { symbol: 'LINK', contract: '0x514910771AF9Ca656af840dff83E8264EcF986CA', decimals: 18 },
      { symbol: 'WETH', contract: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', decimals: 18 },
      { symbol: 'UNI', contract: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984', decimals: 18 },
    ]

    const tokenBalances = await Promise.all(
      tokens.map(async (token) => {
        try {
          const tokenResp = await fetch(
            `https://api.etherscan.io/api?module=account&action=tokenbalance&contractaddress=${token.contract}&address=${wallet}&tag=latest&apikey=${ETHERSCAN_API_KEY}`
          )
          const tokenData = await tokenResp.json()

          if (tokenData.status === '1' && tokenData.result !== '0') {
            const balance = (parseInt(tokenData.result) / Math.pow(10, token.decimals)).toFixed(4)
            return { symbol: token.symbol, balance, contract: token.contract }
          }
          return null
        } catch {
          return null
        }
      })
    )

    const filteredTokens = tokenBalances.filter(t => t !== null)

    return {
      ethBalance,
      tokens: filteredTokens,
      wallet
    }
  } catch (err) {
    if (err.message.includes('Failed to fetch')) {
      throw new Error('Network error. Please check your internet connection.')
    }
    throw new Error(err.message || 'Failed to fetch balances. Check your API key and wallet address.')
  }
}