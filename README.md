# HedgeHound AI - Base Mini App

An AI-powered prediction market hedging app built for Base Wallet MiniApps. Automate your portfolio hedging with intelligent market analysis and real-time risk management.

## Features

- **Portfolio Exposure Linking**: Connect your wallet to analyze ETH and USDC holdings
- **Market Mapping & Suggestions**: AI-powered hedge recommendations from prediction markets
- **Real-time Exposure Alerts**: Proactive risk management notifications
- **AI-Powered Insights**: Intelligent market analysis and outcome predictions

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base Chain integration via MiniKit
- **UI**: Tailwind CSS with custom design system
- **Wallet**: OnchainKit for wallet connectivity
- **AI**: OpenAI/OpenRouter integration for market insights

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.local` and add your API keys:
   ```bash
   cp .env.local .env.local
   # Edit .env.local with your actual API keys
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Base Wallet**:
   Navigate to `http://localhost:3000` in your Base Wallet or compatible MiniApp client.

## Architecture

### Core Components

- **WalletConnectButton**: Handles wallet connection flow
- **PortfolioCard**: Displays user's ETH/USDC balances
- **MarketCard**: Shows prediction market opportunities
- **AlertBanner**: Real-time notifications system
- **AIInsights**: AI-powered market analysis

### Data Flow

1. User connects wallet via MiniKit
2. App reads portfolio balances (ETH/USDC)
3. AI analyzes relevant prediction markets
4. System suggests optimal hedge positions
5. Real-time monitoring for risk alerts

### API Integration

- **MiniKit**: Base Wallet integration
- **OnchainKit**: Blockchain interactions
- **Prediction Markets**: Polymarket, UMA APIs
- **AI Service**: OpenAI/OpenRouter for insights

## Design System

The app follows a dark theme design system optimized for mobile:

- **Colors**: Dark background with accent colors for CTAs
- **Typography**: Clean, readable fonts with proper hierarchy
- **Components**: Modular, reusable UI components
- **Animations**: Smooth transitions and loading states

## Development

### File Structure

```
app/
├── layout.tsx          # Root layout with providers
├── page.tsx           # Main app interface
├── providers.tsx      # MiniKit and OnchainKit setup
├── globals.css        # Tailwind and custom styles
components/
├── WalletConnectButton.tsx
├── PortfolioCard.tsx
├── MarketCard.tsx
├── AlertBanner.tsx
└── AIInsights.tsx
lib/
├── types.ts           # TypeScript interfaces
├── utils.ts           # Utility functions
└── constants.ts       # App constants
```

### Key Features Implementation

1. **Wallet Integration**: Uses MiniKit for seamless Base Wallet connection
2. **Portfolio Analysis**: Real-time balance tracking and exposure calculation
3. **Market Discovery**: AI-powered matching of portfolio assets to prediction markets
4. **Risk Management**: Automated alerts and hedge size recommendations
5. **Mobile-First**: Optimized for Base Wallet mobile experience

## Deployment

The app is designed to be deployed as a Base Mini App:

1. **Build the app**:
   ```bash
   npm run build
   ```

2. **Deploy to your hosting platform**

3. **Configure Mini App manifest** for Base Wallet discovery

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For questions or support, please open an issue on GitHub or contact the development team.
