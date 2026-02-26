# TokenTracker

A modern Web3 dashboard for tracking ERC-20 token balances on Ethereum. Enter your wallet address and instantly view your ETH balance and ERC-20 token holdings.

## Features

- **Real-time Balance Tracking**: Check ETH and ERC-20 token balances instantly
- **Support for Popular Tokens**: USDT, USDC, DAI, LINK, WETH, UNI
- **Responsive Design**: Clean, modern UI that works on all devices
- **Fast & Reliable**: Built with Vite + React for optimal performance
- **No Sign-up Required**: Public Etherscan API integration

## Quick Start

### Prerequisites
- Node.js 16+ installed
- Free Etherscan API key from [etherscan.io/apis](https://etherscan.io/apis)

### Installation & Development
```bash
npm install
```

Set your Etherscan API key:
```bash
export VITE_ETHERSCAN_API_KEY=your_api_key_here
```

Start the development server:
```bash
npm run dev
```

Open your browser to http://localhost:8080

### Production Build
```bash
npm run build
npm run preview
```

## How to Use

1. Go to the application
2. Enter an Ethereum wallet address (starting with 0x)
3. Click "Check" to fetch balances
4. View your ETH balance and any ERC-20 tokens you hold

## Technical Stack

- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS (CDN)
- **API**: Etherscan REST API
- **Network**: Ethereum Mainnet

## Configuration

The app uses environment variables for configuration:

- `VITE_ETHERSCAN_API_KEY`: Your Etherscan API key (get it free at [etherscan.io/apis](https://etherscan.io/apis))

If no API key is set, the app will display a helpful error message.

## Supported Tokens

The dashboard tracks balances for these popular ERC-20 tokens:
- USDT (Tether)
- USDC (USD Coin)
- DAI (Dai)
- LINK (Chainlink)
- WETH (Wrapped Ether)
- UNI (Uniswap)

Additional tokens can be easily added by modifying the token list in `src/App.jsx`.

## Error Handling

- Invalid wallet addresses are rejected with clear feedback
- Network errors are caught and reported
- Invalid API keys prevent successful balance fetches

## Privacy

TokenTracker does not store any data. All wallet addresses are processed client-side only and never sent to any server except Etherscan's public API.

## License

MIT