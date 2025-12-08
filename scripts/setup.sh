#!/bin/bash
# ScopeLock Quick Start Script
# Run this after npm install to set up local development environment

set -e

echo "🔧 ScopeLock Setup"
echo "=================="

# Initialize husky hooks
echo "📝 Setting up git hooks..."
npm run prepare || npx husky install

# Verify environment
echo "✅ Checking environment..."
if [ ! -f .env.local ]; then
  echo "⚠️  .env.local not found. Copying from .env.example..."
  cp .env.example .env.local
  echo "📌 Please update .env.local with your Supabase and Stripe credentials"
fi

# Verify dependencies
echo "✅ Checking TypeScript..."
npm run type-check

echo ""
echo "🚀 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your Supabase credentials"
echo "2. Update .env.local with your Stripe API keys"
echo "3. Run 'npm run dev' to start the development server"
echo ""
echo "📚 See README.md for full project structure"
echo "📖 Read CONSTITUTION.md before writing any code"
echo "📋 Check ROADMAP.md for Week 1 tasks (Dec 9-15)"
