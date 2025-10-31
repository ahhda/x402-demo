# Use Node.js LTS version
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Install build dependencies for native modules
RUN apk add --no-cache python3 make g++

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --omit=dev

# Copy application files
COPY seller.js buyer.js ./
COPY docker-entrypoint.sh ./

# Make entrypoint executable
RUN chmod +x docker-entrypoint.sh

# Expose ports (seller: 4021, buyer: 4022)
EXPOSE 4021 4022

# Set environment variables
ENV NODE_ENV=production

# Set entrypoint
ENTRYPOINT ["./docker-entrypoint.sh"]

# Default to seller if no argument provided
CMD ["seller"]
