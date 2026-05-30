#!/bin/bash
# Quick deploy to localhost for testing + Cloudflare Pages ready
npx serve@latest . -l 5000 &
echo "CreateShinns landing live at http://localhost:5000"
