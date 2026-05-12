# 查询

## 基础查询

```python
from freelybase import Query

q = Query("Post") \
    .equal_to("active", True) \
    .greater_than("count", 0) \
    .order_by("-created_at") \
    .limit(20)

results = fb.find(q)
for post in results:
    print(post["data"]["title"])
```

## 查询条件

```python
q = Query("Post")
q.equal_to("status", "active")
q.not_equal_to("status", "deleted")
q.greater_than("count", 10)
q.greater_than_or_equal("count", 10)
q.less_than("price", 100)
q.less_than_or_equal("price", 100)
q.contains("title", "Hello")       # 模糊
q.starts_with("title", "Hello")
q.ends_with("title", "World")
q.contained_in("status", ["active", "featured"])
q.not_contained_in("status", ["deleted"])
q.exists("image")
q.not_exists("image")
```

## 分页

```python
# 第1页，每页20条
q = Query("Post").order_by("-created_at").skip(0).limit(20)
page1 = fb.find(q)

# 第2页
q = Query("Post").order_by("-created_at").skip(20).limit(20)
page2 = fb.find(q)
```

## 统计

```python
q = Query("Post").equal_to("active", True)
total = fb.count(q)
print(f"共 {total} 条")
```

## 关联查询

```python
q = Query("Post").include(["author", "likes"])
results = fb.find(q)
print(results[0]["data"]["author"]["username"])
```

## 查询特定字段

```python
q = Query("Post").select(["title", "count"])
results = fb.find(q)
```
