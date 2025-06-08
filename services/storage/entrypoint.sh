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
