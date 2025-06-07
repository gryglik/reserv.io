#!/bin/sh
set -e

minio server --console-address ":9001" /data &

sleep 5

/usr/bin/mc alias set dockerminio http://localhost:9000 minioadmin minioadmin

if /usr/bin/mc ls dockerminio/images >/dev/null 2>&1; then
  if /usr/bin/mc ls dockerminio/images | grep -q '.'; then
    echo "Bucket 'images' istnieje i nie jest pusty, pomijam kopiowanie"
  else
    echo "Bucket 'images' istnieje, ale jest pusty — kopiuję pliki"
    /usr/bin/mc cp /data/*.jpg dockerminio/images
  fi
else
  echo "Bucket 'images' nie istnieje — tworzę bucket i kopiuję pliki"
  /usr/bin/mc mb dockerminio/images
  /usr/bin/mc cp /data/*.jpg dockerminio/images
fi

kill %1

exec minio server --console-address ":9001" /data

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

