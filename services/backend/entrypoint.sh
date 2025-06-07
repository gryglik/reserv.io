#!/bin/sh

echo "Waiting for database..."

while ! nc -z database 5432; do
  sleep 3
done

echo "Database detected"

echo "Waiting for MinIO..."
while ! nc -z salonique-storage 9000; do
  sleep 2
done
echo "MinIO is up!"


flask --app app run --debug --host=0.0.0.0
