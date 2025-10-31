#!/bin/sh
set -e

# Default to seller if no argument provided
SERVICE_TYPE=${1:-seller}

if [ "$SERVICE_TYPE" = "seller" ]; then
    echo "Starting seller service..."
    exec node seller.js
elif [ "$SERVICE_TYPE" = "buyer" ]; then
    echo "Starting buyer service..."
    exec node buyer.js
else
    echo "Error: Invalid service type '$SERVICE_TYPE'"
    echo "Usage: docker run ... [seller|buyer]"
    exit 1
fi

