from minio import Minio
from werkzeug.utils import secure_filename
import uuid
import os


storage = Minio("storage:9000", "minioadmin", "minioadmin", secure=False)
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg"}


def upload_object(client, bucket, filename, data, length):
    found = client.bucket_exists(bucket)
    if not found:
        client.make_bucket(bucket)
    else:
        print(f"Bucket {bucket} already exists")

    client.put_object(bucket, filename, data, length)


def get_object(client, bucket, filename):
    if not client.bucket_exists(bucket):
        raise FileNotFoundError("Bucket not found")

    response = client.get_object(bucket, filename)
    try:
        data = response.read()
        print("data read")
        return data
    finally:
        response.close()
        response.release_conn()


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def clean_filename(file):
    filename = secure_filename(file.filename)
    filename = f"{uuid.uuid4().hex}_{filename}"
    return filename


def init_storage():
    buckets = ["salon", "review", "specialist", "servicetype"]
    for bucket in buckets:
        if not storage.bucket_exists(bucket):
            storage.make_bucket(bucket)

    images_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'images')
    for bucket in buckets:
        objects = storage.list_objects("my-bucket")
        print(objects)

        bucket_path = os.path.join(images_path, bucket)
        if not os.path.isdir(bucket_path):
            print(f"Path doesnt exist: {bucket_path}")
            continue

        for filename in os.listdir(bucket_path):
            filepath = os.path.join(bucket_path, filename)

            with open(filepath, 'rb') as file:
                size = os.fstat(file.fileno()).st_size
                upload_object(storage, bucket, filename, file, size)
