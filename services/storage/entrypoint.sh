#!/bin/sh

set -e

sleep 1

mc alias set local http://127.0.0.1:9000 "$MINIO_ROOT_USER" "$MINIO_ROOT_PASSWORD"


BUCKET=images

if ! mc ls local | grep -q "$BUCKET"; then
  echo "==> Tworzenie bucketa: $BUCKET"
  mc mb local/$BUCKET
fi

echo "==> Kopiowanie plików JPG do bucketa images"
mc cp /data/*.jpg local/images

