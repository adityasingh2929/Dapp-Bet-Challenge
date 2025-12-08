import amm_abi from './abis/amm.abi.json';
import token_abi from './abis/token.abi.json';
import bet_abi from './abis/bet.abi.json';
import wmatic_abi from './abis/wmatic.abi.json';

export const chainlist = [
  // ✅ ADD THIS NEW ENTRY FOR HARDHAT LOCALHOST
  {
    id: 0,
    chainid: '0x7A69', // Hardhat's chain ID in hex (31337 in decimal)
    chain_name: 'Hardhat Localhost',
    rpc: 'http://127.0.0.1:8545',
    explorer: 'http://localhost:8545', // No explorer for local
    AmmAbi: amm_abi.abi,
    TokenAbi: token_abi.abi,
    BetAbi: bet_abi.abi,
    BetAddress: '0x5FbDB2315678afecb367f032d93F642f64180aa3', // ← YOUR DEPLOYED ADDRESS
    TokenAddress: '0x6E072Ae62ed777875971F5016967E138F2F71F70', // Update if you deployed tokens
    AMMAddress: '0x239f23806Fca03772FE3B209B7FACaDf64484742', // Update if you deployed AMM
  },
  // Keep existing Mumbai config
  {
    id: 1,
    chainid: '0x13881', // Mumbai chain ID
    chain_name: 'Mumbai',
    rpc: 'https://matic-mumbai.chainstacklabs.com',
    explorer: 'https://mumbai.polygonscan.com',
    AmmAbi: amm_abi.abi,
    TokenAbi: token_abi.abi,
    BetAbi: bet_abi.abi,
    BetAddress: '0x43F211618127A2E314e47658a8676A57279aFf7d',
    TokenAddress: '0x6E072Ae62ed777875971F5016967E138F2F71F70',
    AMMAddress: '0x239f23806Fca03772FE3B209B7FACaDf64484742',
  },
  {
    id: 2,
    chainid: '0x5', // Goerli chain ID
    chain_name: 'Goerli',
    rpc: 'https://poly-rpc.gateway.pokt.network',
    abi: 'import your abi here',
    address: '0X0000000000000000000000000000000000000000',
  },
]

export const SwapTokens = [
  {
    name: 'Bet',
    address: '0x6E072Ae62ed777875971F5016967E138F2F71F70',
    symbol: 'Bet',
    decimals: 18,
    chainId: 31337, // ✅ Add Hardhat chain ID
    logoURI:
      'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x6B175474E89094C44Da98b954EedeAC495271d0F/logo.png',
  },
  {
    name: 'WMATIC',
    address: '0x9c3C9283D3e44854697Cd22D3Faa240Cfb032889',
    symbol: 'WMATIC',
    decimals: 18,
    chainId: 31337, // ✅ Add Hardhat chain ID
    logoURI:
      'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/polygon/assets/0xdAC17F958D2ee523a2206206994597C13D831ec7/logo.png',
  },
]

export const MY_TOKEN_LIST = [
  {
    name: 'WMATIC',
    address: '0x9c3C9283D3e44854697Cd22D3Faa240Cfb032889',
    symbol: 'WMATIC',
    TokenAbi: wmatic_abi,
    decimals: 18,
    chainId: 31337, // ✅ Add Hardhat chain ID
    logoURI:
      'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/polygon/assets/0xdAC17F958D2ee523a2206206994597C13D831ec7/logo.png',
  },
  {
    name: 'Bet',
    address: '0x6E072Ae62ed777875971F5016967E138F2F71F70',
    symbol: 'Bet',
    TokenAbi: token_abi.abi,
    decimals: 18,
    chainId: 31337, // ✅ Add Hardhat chain ID
    logoURI:
      'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x6B175474E89094C44Da98b954EedeAC495271d0F/logo.png',
  },
]
