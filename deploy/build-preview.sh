#!/usr/bin/env bash
# Run after npm ci in frontend/. Build on the same OS, libc and CPU as the VPS.
set -euo pipefail
cd "$(dirname "$0")/../frontend"
export NEXT_TELEMETRY_DISABLED=1 PARSA_STANDALONE=1 NODE_ENV=production

# Keep local secrets out of both the traced files and the compiled pages.
if compgen -G '.env*' >/dev/null; then
  echo 'Use a clean frontend build directory without .env files.' >&2
  exit 1
fi
npm run lint
npm run typecheck
npm run build
bundle=.next/standalone
test -s "$bundle/server.js"
cp -R public "$bundle/"
cp -R .next/static "$bundle/.next/"
mkdir -p "$bundle/.next/cache"

if find "$bundle" \( -name '.env*' -o -name '.npmrc' -o -name '*.key' -o -name '*.pem' -o -name .git \) -print -quit | grep -q .; then
  echo 'Unexpected private file in the build. Packaging stopped.' >&2
  exit 1
fi
mkdir -p ../artifacts
name="parsa-preview-$(node -p 'process.platform + "-" + process.arch')-$(cat .next/BUILD_ID).tar.gz"
tar -C "$bundle" -czf "../artifacts/$name" .
cd ../artifacts
sha256sum "$name" > "$name.sha256"
echo "Created artifacts/$name and its SHA-256 checksum."
