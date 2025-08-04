# AI Fitness Challenge App

A decentralized AI-powered fitness challenge application built with React, Vite, and Thirdweb SDK. Users can generate AI-personalized fitness plans and mint them as unique NFTs.

## 🎯 Project Overview

This app demonstrates:
- **AI Integration**: OpenAI-powered fitness plan generation
- **Blockchain Integration**: NFT minting with Thirdweb
- **Decentralized Storage**: IPFS metadata storage
- **Wallet Integration**: MetaMask and other wallet support
- **End-to-End Workflow**: From AI generation to NFT minting

## 🚀 Quick Start

### Prerequisites
- **Node.js:** v22.17.1 or higher
- **npm:** v11.4.2 or higher
- **Modern browser** with Web3 wallet support (MetaMask, etc.)
- **Thirdweb account** (sign up at thirdweb.com/dashboard)
- **OpenAI API key** (get at platform.openai.com)
- **Sepolia testnet ETH** (get from sepoliafaucet.com)

### Installation & Setup

1. **Navigate to the React app directory:**
   ```powershell
   cd fitness-challenge-app
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the `fitness-challenge-app` directory:
   ```env
   VITE_THIRDWEB_CLIENT_ID=your_thirdweb_client_id_here
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Configure Thirdweb Dashboard:**
   - Go to [thirdweb.com/dashboard](https://thirdweb.com/dashboard)
   - Create a new project
   - Get your Client ID and add it to `.env.local`
   - Configure domain restrictions to include `localhost:*`, `localhost:5173`, `localhost:5174`
   - Deploy an NFT Collection contract on Sepolia testnet
   - Note the contract address for the next step

5. **Update contract address:**
   In `src/App.tsx`, update the contract address:
   ```typescript
   const { contract } = useContract('YOUR_NFT_COLLECTION_CONTRACT_ADDRESS');
   ```

6. **Start the development server:**
   ```powershell
   npm run dev
   ```

7. **Open your browser and visit:**
   ```
   http://localhost:5173/
   ```

## 📁 Project Structure

```
thirdweb-app/
├── fitness-challenge-app/          # React application root
│   ├── src/                        # Source code
│   │   ├── App.tsx                 # Main application component
│   │   ├── main.tsx                # Application entry point
│   │   ├── fitnessTemplates.ts     # Fitness challenge templates
│   │   └── index.css               # Global styles
│   ├── public/                     # Static assets
│   ├── index.html                  # HTML template (Vite requirement)
│   ├── package.json                # Dependencies and scripts
│   ├── vite.config.ts              # Vite configuration
│   └── tsconfig.json               # TypeScript configuration
└── README.md                       # This file
```

## ⚠️ Important Notes

### Directory Requirements
- ✅ **ALWAYS run commands from `fitness-challenge-app` directory**
- ❌ **NEVER run from the root workspace directory**
- ✅ **The `package.json` is located in `fitness-challenge-app/`**

### PowerShell Syntax
- ✅ Use `;` to chain commands: `cd fitness-challenge-app; npm run dev`
- ❌ Don't use `&&` (bash syntax) in PowerShell
- ✅ Use `Get-Location` instead of `pwd` for current directory

### Common Issues & Solutions

**Issue:** "ENOENT: no such file or directory" for package.json
- **Solution:** Make sure you're in the `fitness-challenge-app` directory

**Issue:** Dev server won't start
- **Solution:** Check if port 5173 is in use, Vite will automatically use 5174

**Issue:** MetaMask connection fails
- **Solution:** Make sure you're on Sepolia testnet and have Sepolia ETH

**Issue:** IPFS upload fails with 401 error
- **Solution:** Update Thirdweb API key domain restrictions to include localhost

**Issue:** NFT minting fails with "ExtensionNotImplementedError"
- **Solution:** Use NFT Collection contract (not NFT Drop) with ERC721Mintable extension

## 🛠️ Development Commands

```powershell
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Package management
npm install          # Install dependencies
npm update           # Update dependencies
```

## 🏗️ Technical Stack

- **Frontend Framework:** React 19 with TypeScript
- **Build Tool:** Vite 5.4.8
- **Web3 Integration:** Thirdweb SDK v4
- **AI Integration:** OpenAI GPT-3.5-turbo
- **Blockchain:** Ethereum Sepolia testnet
- **Storage:** IPFS via Thirdweb
- **Styling:** CSS with modern features
- **Package Manager:** npm

## 🔧 Configuration Files

### Vite Configuration (`vite.config.ts`)
```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',    // Bind to all interfaces
    port: 5173,         // Default port
    strictPort: false,  // Allow port fallback
  },
});
```

### TypeScript Configuration (`tsconfig.json`)
- Configured for React 19
- Strict type checking enabled
- Modern ES features support

## 📱 Features

### ✅ Completed
- [x] Project setup and configuration
- [x] React development environment
- [x] Thirdweb wallet integration
- [x] OpenAI AI integration
- [x] NFT minting functionality
- [x] IPFS metadata storage
- [x] End-to-end user workflow

### 🔄 In Progress
- [ ] Performance optimization
- [ ] Error handling improvements
- [ ] User experience refinements

### 📋 Planned
- [ ] Challenge verification system
- [ ] Progress tracking functionality
- [ ] Social features and leaderboards
- [ ] Equipment selection dropdowns
- [ ] AI chatbot integration
- [ ] Mobile responsiveness
- [ ] Production deployment

## 🌐 Environment Variables

Create a `.env.local` file in the `fitness-challenge-app` directory:

```env
# Thirdweb Configuration
VITE_THIRDWEB_CLIENT_ID=your_client_id_here

# AI Service Configuration
VITE_OPENAI_API_KEY=your_openai_key_here
```

## 🚨 Troubleshooting

### Dev Server Issues
1. **Port already in use:** Vite will automatically try port 5174
2. **Node.js version:** Ensure you're using Node.js v22.17.1+
3. **Dependencies:** Run `npm install` if you see module errors

### Wallet Connection Issues
1. **MetaMask not installed:** Install MetaMask browser extension
2. **Wrong network:** Ensure you're on Sepolia testnet
3. **No Sepolia ETH:** Get test ETH from sepoliafaucet.com
4. **Thirdweb configuration:** Check your environment variables

### NFT Minting Issues
1. **Contract permissions:** Ensure MINTER_ROLE is properly configured
2. **IPFS upload errors:** Check Thirdweb API key domain restrictions
3. **Gas fees:** Ensure wallet has sufficient Sepolia ETH

### Build Issues
1. **TypeScript errors:** Check `tsconfig.json` configuration
2. **Vite errors:** Verify `vite.config.ts` settings
3. **Dependency conflicts:** Clear `node_modules` and reinstall

## 📞 Support

If you encounter issues:
1. Check this README for common solutions
2. Verify you're in the correct directory (`fitness-challenge-app`)
3. Ensure all prerequisites are met
4. Check the browser console for error messages

## 🎯 Next Steps

1. **Test the complete workflow** - Generate AI fitness plan and mint NFT
2. **Optimize performance** - Improve loading times and user experience
3. **Add advanced features** - Challenge verification, progress tracking
4. **Deploy to production** - Mainnet deployment and security audits

## 📋 Development Workflow

### Build Plan Tracker Format
When working on this project, always provide updates using the build plan tracker format:

```
# Build Plan Tracker (Updated)

**Overall Goal:** Build a decentralized fitness challenge app using Thirdweb's stack. Target: Complete in ~1 week.

**Day 1: Setup and Planning (Focus: Project initialization, dashboard setup, contract deployment) — ☑ Complete!**
*   [x] Task 1
*   [x] Task 2
*   [ ] Task 3

**Day 2: Development Environment & Wallet Integration (Focus: Fix dev server, user onboarding) — 50%**
*   [x] Completed task
*   [ ] Pending task
```

**Key Elements:**
- **Daily phases** with specific focus areas
- **Checkboxes** for completed tasks
- **Progress percentages** for each day
- **Major fixes and successes** clearly marked
- **Overall goal and timeline** at the top

This format makes it easy to track progress and see exactly what's been accomplished versus what's still planned.

### Checkpoint Updates
- Always provide the updated build plan tracker at major checkpoints
- Include progress percentages and completion status
- Mark major fixes and successes clearly
- Update the README with any new setup instructions or troubleshooting steps

---

**Last Updated:** July 18, 2025
**Version:** 1.0.0-functional

## 🚀 Quick Start

### Prerequisites
- **Node.js:** v22.17.1 or higher
- **npm:** v11.4.2 or higher
- **Modern browser** with Web3 wallet support (MetaMask, etc.)

### Installation & Setup

1. **Navigate to the React app directory:**
   ```powershell
   cd fitness-challenge-app
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Start the development server:**
   ```powershell
   npm run dev
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:5173/
   ```

## 📁 Project Structure

```
thirdweb-app/
├── fitness-challenge-app/          # React application root
│   ├── src/                        # Source code
│   │   ├── App.tsx                 # Main application component
│   │   ├── main.tsx                # Application entry point
│   │   └── index.css               # Global styles
│   ├── public/                     # Static assets
│   ├── index.html                  # HTML template (Vite requirement)
│   ├── package.json                # Dependencies and scripts
│   ├── vite.config.ts              # Vite configuration
│   └── tsconfig.json               # TypeScript configuration
└── README.md                       # This file
```

## ⚠️ Important Notes

### Directory Requirements
- ✅ **ALWAYS run commands from `fitness-challenge-app` directory**
- ❌ **NEVER run from the root workspace directory**
- ✅ **The `package.json` is located in `fitness-challenge-app/`**

### PowerShell Syntax
- ✅ Use `;` to chain commands: `cd fitness-challenge-app; npm run dev`
- ❌ Don't use `&&` (bash syntax) in PowerShell
- ✅ Use `Get-Location` instead of `pwd` for current directory

### Common Issues & Solutions

**Issue:** "ENOENT: no such file or directory" for package.json
- **Solution:** Make sure you're in the `fitness-challenge-app` directory

**Issue:** Dev server won't start
- **Solution:** Check if port 5173 is in use, Vite will automatically use 5174

**Issue:** PowerShell syntax errors
- **Solution:** Use PowerShell-compatible syntax, not bash

## 🛠️ Development Commands

```powershell
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Package management
npm install          # Install dependencies
npm update           # Update dependencies
```

## 🏗️ Technical Stack

- **Frontend Framework:** React 19 with TypeScript
- **Build Tool:** Vite 5.4.8
- **Web3 Integration:** Thirdweb SDK v4
- **Blockchain:** Ethereum (via Thirdweb)
- **Styling:** CSS with modern features
- **Package Manager:** npm

## 🔧 Configuration Files

### Vite Configuration (`vite.config.ts`)
```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',    // Bind to all interfaces
    port: 5173,         // Default port
    strictPort: true,   // Fail if port is in use
  },
});
```

### TypeScript Configuration (`tsconfig.json`)
- Configured for React 19
- Strict type checking enabled
- Modern ES features support

## 📱 Features

### ✅ Completed
- [x] Project setup and configuration
- [x] React development environment
- [x] Thirdweb wallet integration
- [x] Basic UI components
- [x] Development server configuration

### 🔄 In Progress
- [ ] AI integration for fitness challenges
- [ ] NFT minting for completed challenges
- [ ] Smart contract integration
- [ ] User challenge tracking

### 📋 Planned
- [ ] Challenge verification system
- [ ] Leaderboard functionality
- [ ] Social features
- [ ] Mobile responsiveness

## 🌐 Environment Variables

Create a `.env` file in the `fitness-challenge-app` directory:

```env
# Thirdweb Configuration
VITE_THIRDWEB_CLIENT_ID=your_client_id_here
VITE_THIRDWEB_SECRET_KEY=your_secret_key_here

# AI Service Configuration
VITE_HUGGINGFACE_API_KEY=your_huggingface_key_here

# Optional: Custom RPC URLs
VITE_ETHEREUM_RPC_URL=your_rpc_url_here
```

## 🚨 Troubleshooting

### Dev Server Issues
1. **Port already in use:** Vite will automatically try port 5174
2. **Node.js version:** Ensure you're using Node.js v22.17.1+
3. **Dependencies:** Run `npm install` if you see module errors

### Wallet Connection Issues
1. **MetaMask not installed:** Install MetaMask browser extension
2. **Wrong network:** Ensure you're on the correct Ethereum network
3. **Thirdweb configuration:** Check your environment variables

### Build Issues
1. **TypeScript errors:** Check `tsconfig.json` configuration
2. **Vite errors:** Verify `vite.config.ts` settings
3. **Dependency conflicts:** Clear `node_modules` and reinstall

## 📞 Support

If you encounter issues:
1. Check this README for common solutions
2. Verify you're in the correct directory (`fitness-challenge-app`)
3. Ensure all prerequisites are met
4. Check the browser console for error messages

## 🎯 Next Steps

1. **Set up environment variables** for Thirdweb and AI services
2. **Implement AI challenge generation** using Hugging Face
3. **Add NFT minting functionality** for completed challenges
4. **Deploy smart contracts** for challenge verification
5. **Add user authentication** and challenge tracking

---

**Last Updated:** July 16, 2025
**Version:** 1.0.0-dev 