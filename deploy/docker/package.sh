#!/usr/bin/env bash
# Package an existing, trusted standalone release for a Linux amd64 Docker host.
set -euo pipefail
cd "$(dirname "$0")/../.."
if [[ $# != 1 || ! "$1" =~ ^artifacts/parsa-preview-linux-x64-[a-zA-Z0-9_-]+\.tar\.gz$ ]]; then
  echo 'Usage: bash deploy/docker/package.sh artifacts/parsa-preview-linux-x64-BUILD_ID.tar.gz' >&2
  exit 2
fi
archive=$1
(cd artifacts && sha256sum --check "${archive##*/}.sha256")
digest=$(sha256sum "$archive" | cut -d' ' -f1)
tag="preview-${digest:0:12}"
image="parsa-iran-tours-demo:$tag"
out="parsa-docker-$tag.tar"
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
mkdir "$work/context" "$work/kit"
cp "$archive" "$work/context/preview.tar.gz"
cp deploy/check-preview.mjs deploy/docker/{health.mjs,Dockerfile} "$work/context/"
docker build --platform linux/amd64 --tag "$image" "$work/context"
# Freeze this release's image tag, leaving the VPS port configurable.
sed "s|^    image:.*|    image: $image|" deploy/docker/compose.yaml > "$work/kit/compose.yaml"
docker compose -f "$work/kit/compose.yaml" config --quiet
docker image save "$image" | gzip -1 > "$work/kit/image.tar.gz"
cp deploy/check-preview.mjs "$work/kit/"
(
  cd "$work/kit"
  sha256sum compose.yaml image.tar.gz check-preview.mjs > SHA256SUMS
  tar -cf "$work/$out" compose.yaml image.tar.gz check-preview.mjs SHA256SUMS
)
mv "$work/$out" "artifacts/$out"
(cd artifacts && sha256sum "$out" > "$out.sha256")
echo "Created artifacts/$out"
