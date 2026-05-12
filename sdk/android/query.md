---
title: 数据查询
---

# 数据查询

`FBQuery` 支持链式调用，最终调用 `find()`、`first()` 或 `count()` 执行查询。

## 比较查询

```java
new FBQuery<>(Post.class).equalTo("title", "Android 入门").find(callback);
new FBQuery<>(Post.class).notEqualTo("isPublished", false).find(callback);
new FBQuery<>(Post.class).greaterThan("viewCount", 1000).find(callback);
new FBQuery<>(Post.class).greaterThanOrEqual("viewCount", 1000).find(callback);
new FBQuery<>(Post.class).lessThan("viewCount", 100).find(callback);
new FBQuery<>(Post.class).lessThanOrEqual("viewCount", 100).find(callback);
```

## 模糊查询

```java
new FBQuery<>(Post.class).contains("title", "Android").find(callback);
new FBQuery<>(Post.class).startsWith("title", "And").find(callback);
new FBQuery<>(Post.class).endsWith("title", "入门").find(callback);
new FBQuery<>(Post.class).matches("email", "^[\\w.]+@[\\w.]+\\.[a-z]{2,}$").find(callback);
```

## 数组查询

```java
new FBQuery<>(Post.class)
    .containedIn("tags", Arrays.asList("Android", "Java"))
    .find(callback);

new FBQuery<>(Post.class)
    .notContainedIn("status", Arrays.asList("draft", "deleted"))
    .find(callback);
```

## 时间查询

```java
new FBQuery<>(Post.class).after("createdAt", new Date()).find(callback);
new FBQuery<>(Post.class).before("createdAt", new Date()).find(callback);

Date start = new Date(System.currentTimeMillis() - 7 * 24 * 60 * 60 * 1000L);
Date end = new Date();
new FBQuery<>(Post.class).between("createdAt", start, end).find(callback);
```

## 链式查询（AND）

```java
new FBQuery<>(Post.class)
    .equalTo("isPublished", true)
    .greaterThan("viewCount", 100)
    .contains("title", "Android")
    .find(new FBCallback<List<Post>>() {
        @Override
        public void onSuccess(List<Post> posts) {
            Log.d("Query", "找到 " + posts.size() + " 篇文章");
        }
        @Override
        public void onFailure(FreelyBaseException e) { }
    });
```

## 排序

```java
new FBQuery<>(Post.class).order("viewCount").find(callback);    // 升序
new FBQuery<>(Post.class).order("-createdAt").find(callback);   // 降序
```

## 分页

```java
new FBQuery<>(Post.class).page(1, 20).find(callback);
new FBQuery<>(Post.class).skip(20).limit(20).find(callback);
```

## 返回指定列

```java
new FBQuery<>(Post.class).select("title", "viewCount").find(callback);
```

## 展开关联字段

```java
new FBQuery<>(Post.class).include("author", "category").find(callback);
```

## 获取第一条

```java
new FBQuery<>(Post.class)
    .equalTo("isPublished", true)
    .first(new FBCallback<Post>() {
        @Override
        public void onSuccess(Post post) {
            if (post != null) Log.d("Post", post.title);
        }
        @Override
        public void onFailure(FreelyBaseException e) { }
    });
```

## 统计数量

```java
new FBQuery<>(Post.class)
    .equalTo("isPublished", true)
    .count(new FBCallback<Integer>() {
        @Override
        public void onSuccess(Integer count) {
            Log.d("Post", "已发布文章数: " + count);
        }
        @Override
        public void onFailure(FreelyBaseException e) { }
    });
```

## 缓存策略

```java
new FBQuery<>(Post.class)
    .cachePolicy(CachePolicy.CACHE_ELSE_NETWORK)
    .maxCacheAge(5 * 60 * 1000)  // 缓存有效期 5 分钟（毫秒）
    .find(callback);
```

| 策略 | 说明 |
|------|------|
| `NETWORK_ONLY` | 只走网络，不读写缓存（默认） |
| `CACHE_ONLY` | 只读缓存，无缓存时回调失败 |
| `CACHE_ELSE_NETWORK` | 先读缓存，无缓存再走网络 |
| `NETWORK_ELSE_CACHE` | 先走网络，网络失败再读缓存 |
