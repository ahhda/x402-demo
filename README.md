# x402 Payment Demo

Payment-protected API proxy using [x402](https://x402.gitbook.io/x402/) protocol (HTTP 402 Payment Required).

## Components

- **Seller** (`seller.js`) - Protected API proxy server
- **Buyer** (`buyer.js`) - HTTP client wrapper for payment requests

## Quick Start

### Local

```bash
npm install

# Terminal 1: Start seller
WALLET_ADDRESS=0xYourWallet API_URL=https://api.example.com npm run seller

# Terminal 2: Start buyer
PRIVATE_KEY=0xYourKey SERVER_URL=http://localhost:4021/data npm run buyer

# Terminal 3: Test
curl http://localhost:4022/request
```

### Docker Compose

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your values
nano .env

# Start both services
docker-compose up

# Test
curl http://localhost:4022/request

# Run in background
docker-compose up -d

# Stop
docker-compose down
```

## CI/CD

GitHub Actions automatically builds and pushes to `ghcr.io/YOUR_USERNAME/x402-test:latest` on commit.

## Configuration

**Seller:**
- `WALLET_ADDRESS` - Receiving wallet address (required)
- `API_URL` - External API to proxy (required)

**Buyer:**
- `PRIVATE_KEY` - Wallet private key (required)
- `SERVER_URL` - Seller endpoint URL (required)

⚠️ Never commit private keys! Use environment variables or secrets management.

## Docs

- [x402 Protocol](https://x402.gitbook.io/x402/)
- [x402-express](https://www.npmjs.com/package/x402-express)
- [x402-fetch](https://www.npmjs.com/package/x402-fetch)

