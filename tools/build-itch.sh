#!/usr/bin/env bash
# Build and optionally push to itch.io via butler.
# Usage: bash tools/build-itch.sh          (build only)
#        bash tools/build-itch.sh --push   (build + push)

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BUILD="$ROOT/build"
ZIP_NAME="redB.zip"

# Clean previous build
rm -rf "$BUILD"
mkdir -p "$BUILD/redB"

# Copy only what the game needs
cp "$ROOT/index.html" "$BUILD/redB/"
cp -r "$ROOT/src" "$BUILD/redB/"
[ -f "$ROOT/favicon.svg" ] && cp "$ROOT/favicon.svg" "$BUILD/redB/"
[ -f "$ROOT/favicon.ico" ] && cp "$ROOT/favicon.ico" "$BUILD/redB/"

# Create zip (itch wants index.html at top level inside the zip)
cd "$BUILD/redB"
zip -r "$BUILD/$ZIP_NAME" . -x '*.DS_Store'

ITCH_TARGET="osiride/red-button:html"
VERSION=$(sed -n "s/.*VERSION = '\([^']*\)'.*/\1/p" "$ROOT/src/js/version.js")

# Report
SIZE=$(du -h "$BUILD/$ZIP_NAME" | cut -f1)
echo ""
echo "✅ Build ready: $BUILD/$ZIP_NAME ($SIZE) — $VERSION"

# Push with butler if --push flag is passed
if [[ "${1:-}" == "--push" ]]; then
  echo "🚀 Pushing $VERSION to itch.io ($ITCH_TARGET)..."
  butler push "$BUILD/$ZIP_NAME" "$ITCH_TARGET" --userversion "$VERSION"
else
  echo "   Run with --push to upload to itch.io"
fi
