#!/bin/bash
set -e

if [ ! -f ".env" ]; then
  echo "ERROR: .env not found. Copy .env.example and fill in the values."
  exit 1
fi

if ! docker network inspect public_net &>/dev/null; then
  echo "ERROR: Docker network 'public_net' does not exist."
  echo "Create it with: docker network create public_net"
  exit 1
fi

echo "==> Building and starting services..."
docker compose up -d --build

echo "==> Status:"
docker compose ps
