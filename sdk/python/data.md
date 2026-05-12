# 数据操作

## 新增

```python
post = fb.create("Post", {
    "title": "Hello FreelyBase",
    "count": 1,
    "active": True,
    "tags": ["python", "sdk"],
    "location": {"city": "成都", "lat": 30.57, "lng": 104.07}
})
print(post["object_id"])
print(post["created_at"])
```

## 获取单条

```python
post = fb.get("Post", "a1b2c3d4e5")
print(post["data"]["title"])

# 展开 Pointer 字段
post = fb.get("Post", "a1b2c3d4e5", include=["author"])
print(post["data"]["author"]["username"])
```

## 更新（合并更新）

```python
fb.update("Post", "a1b2c3d4e5", {
    "count": 2,
    "active": False
})
```

## 删除

```python
fb.delete("Post", "a1b2c3d4e5")
```
