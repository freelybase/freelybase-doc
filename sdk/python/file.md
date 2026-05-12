# 文件管理

## 上传文件

```python
# 上传本地文件
result = fb.upload_file("/path/to/photo.jpg")
path = result["path"]  # /uploads/data-files/xxx.jpg

# 上传字节数据
with open("photo.jpg", "rb") as f:
    result = fb.upload_file_bytes(f.read(), "photo.jpg", "image/jpeg")
```

## 存入数据字段

```python
result = fb.upload_file("photo.jpg")
post = fb.create("Post", {
    "title": "带图片的帖子",
    "image": result["path"]
})
```

## 获取完整 URL

```python
path = post["data"]["image"]  # /uploads/data-files/xxx.jpg
url = f"https://www.freelybase.com/api{path}"
```
