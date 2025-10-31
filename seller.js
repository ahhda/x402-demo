import express from "express";
import { paymentMiddleware } from "x402-express";

const app = express();

// Get receiving wallet address from environment
const WALLET_ADDRESS = process.env.WALLET_ADDRESS;

if (!WALLET_ADDRESS) {
  console.error("Error: WALLET_ADDRESS environment variable is required");
  process.exit(1);
}

app.use(paymentMiddleware(
  WALLET_ADDRESS,
  {  // Route configurations for protected endpoints
      "GET /data": {
        // USDC amount in dollars
        price: "$0.001",
        network: "base-sepolia",
      },
    },
  {
    url: "https://x402.org/facilitator", // Facilitator URL for Base Sepolia testnet.
  }
));

// Health check endpoint for Kubernetes
app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy" });
});

// Implement your route
app.get("/data", async (req, res) => {
  try {
    const apiUrl = process.env.API_URL;
    
    if (!apiUrl) {
      return res.status(500).json({
        error: "API_URL environment variable is not set"
      });
    }

    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      return res.status(response.status).json({
        error: `Failed to fetch from ${apiUrl}: ${response.statusText}`
      });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch data from external API",
      message: error.message
    });
  }
});

app.listen(4021, () => {
  console.log(`Server listening at http://localhost:4021`);
  console.log(`Receiving wallet: ${WALLET_ADDRESS}`);
  console.log(`API URL: ${process.env.API_URL || 'not set'}`);
});
