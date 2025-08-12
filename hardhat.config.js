

require("dotenv").config()
require("@nomicfoundation/hardhat-ethers")
require("@nomicfoundation/hardhat-verify")
require("hardhat-gas-reporter")
require("solidity-coverage")
require("hardhat-deploy")
require("@nomicfoundation/hardhat-chai-matchers")


const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL || ""
const PRIVATE_KEY = process.env.PRIVATE_KEY || ""
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY || ""
const COINMARKETCAP_API_KEY = process.env.COINMARKETCAP_API_KEY || ""
module.exports = {
    defaultNetwork: "hardhat",
    networks: {
        sepolia: {
            url: SEPOLIA_RPC_URL,
            accounts: PRIVATE_KEY !== "" ? [PRIVATE_KEY] : [],
            chainId: 11155111,
            blockConfirmations: 6,
        },
        localhost: {
            url: "http://127.0.0.1:8545/",
            //for accounts already harhat gave us accounts
            chainId: 31337, // Hardhat's default chain ID:
        },
    },
    solidity: {
        compilers: [
            { version: "0.8.8" },
            { version: "0.6.6" }, // Add other versions if needed
        ],
    },
    etherscan: {
        apiKey: ETHERSCAN_API_KEY,
    },
    gasReporter: {
        enabled: true,
        outputFile: "gas-report.txt",
        currency: "USD",
        // coinmarketcap: process.env.COINMARKETCAP_API_KEY,
        token: "ETH",
        gasPriceApi:
            "https://api-sepolia.etherscan.io/api?module=proxy&action=eth_gasPrice&apikey=" +
            process.env.ETHERSCAN_API_KEY,
    },

    namedAccounts: {
        deployer: {
            default: 0, // here this will by default take the first account as deployer
        },
        uses: {
            default: 1, // here this will by default take the second account as user
        },
    },
}
