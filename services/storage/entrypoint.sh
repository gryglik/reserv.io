#!/bin/sh
set -e


sleep 5

/usr/bin/mc alias set dockerminio http://localhost:9000 minioadmin minioadmin

if /usr/bin/mc ls dockerminio/images >/dev/null 2>&1; then
  echo "Bucket 'images' już istnieje, pomijam tworzenie i kopiowanie"
else
  echo "Tworzę bucket 'images' i kopiuję pliki"
  /usr/bin/mc mb dockerminio/images
  /usr/bin/mc cp /data/*.jpg dockerminio/images
fi

kill %1

exec minio server --console-address ":9001" /data
