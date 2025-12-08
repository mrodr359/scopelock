#!/bin/sh
# Script to initialize husky hooks
# Run after 'npm install'

if ! command -v husky &> /dev/null; then
  echo "Installing husky..."
  npx husky install
fi

echo "Git hooks initialized."
