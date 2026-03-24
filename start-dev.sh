#!/bin/bash
export PATH="/tmp/node-v20.18.0-darwin-arm64/bin:/usr/bin:/bin:/usr/sbin:/sbin"
cd "$(dirname "$0")"
exec npm run dev
