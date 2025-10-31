import express from "express";
import { wrapFetchWithPayment, decodeXPaymentResponse } from "x402-fetch";
import { privateKeyToAccount } from "viem/accounts";

const app = express();
app.use(express.json());

// Configuration from environment
const SERVER_URL = process.env.SERVER_URL || "http://x402-server/data";
const PRIVATE_KEY = process.env.PRIVATE_KEY;

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy" });
});

// Main endpoint to trigger payment request
app.get("/request", async (req, res) => {
  try {
    if (!PRIVATE_KEY) {
      return res.status(500).json({
        error: "PRIVATE_KEY environment variable is not set"
      });
    }

    // Step 1: Create a wallet account from private key
    const account = privateKeyToAccount(PRIVATE_KEY);

    // Step 2: Wrap fetch with payment capabilities
    const fetchWithPayment = wrapFetchWithPayment(fetch, account);

    // Step 3: Make the request to the protected endpoint
    const response = await fetchWithPayment(SERVER_URL, {
      method: "GET",
    });

    // Step 4: Parse the response
    const body = await response.json();

    // Step 5: Decode payment information
    const paymentResponseHeader = response.headers.get("x-payment-response");
    const paymentDetails = paymentResponseHeader 
      ? decodeXPaymentResponse(paymentResponseHeader) 
      : null;

    // Step 6: Combine response and payment details
    const combinedResponse = {
      data: body,
      payment: paymentDetails,
      wallet: account.address
    };

    res.json(combinedResponse);

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      error: "Failed to make payment request",
      message: error.message,
      details: error.response ? await error.response.text().catch(() => null) : null
    });
  }
});

// Info endpoint
app.get("/", (req, res) => {
  res.json({
    service: "x402-client",
    endpoints: {
      health: "GET /health - Health check",
      request: "GET /request - Make a payment request to the server",
    },
    config: {
      serverUrl: SERVER_URL,
      walletConfigured: !!PRIVATE_KEY
    }
  });
});

const PORT = process.env.PORT || 4022;
app.listen(PORT, () => {
  console.log(`Client server listening at http://localhost:${PORT}`);
  console.log(`Server URL: ${SERVER_URL}`);
  console.log(`Wallet configured: ${!!PRIVATE_KEY}`);
});

