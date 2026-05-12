# 数据查询

## 比较查询

等于：

```kotlin
FBQuery<Post>()
    .equalTo("title", "Kotlin 协程入门")
    .find()
    .onSuccess { posts ->
        Log.d("Query", "找到 ${posts.size} 篇文章")
    }
```

不等于：

```kotlin
FBQuery<Post>()
    .notEqualTo("isPublished", false)
    .find()
```

小于：

```kotlin
FBQuery<Post>()
    .lessThan("viewCount", 100)
    .find()
```

小于等于：

```kotlin
FBQuery<Post>()
    .lessThanOrEqual("viewCount", 100)
    .find()
```

大于：

```kotlin
FBQuery<Post>()
    .greaterThan("viewCount", 1000)
    .find()
```

大于等于：

```kotlin
FBQuery<Post>()
    .greaterThanOrEqual("viewCount", 1000)
    .find()
```

## 子查询

查询匹配多个值的数据：

```kotlin
FBQuery<Post>()
    .containedIn("author", listOf("Barbie", "Joe", "Julia"))
    .find()
    .onSuccess { posts ->
        Log.d("Query", "找到 ${posts.size} 篇文章")
    }
```

查询不匹配多个值的数据：

```kotlin
FBQuery<Post>()
    .notContainedIn("status", listOf("draft", "deleted"))
    .find()
```

## 时间查询

某个时间：

```kotlin
val date = Date()
FBQuery<Post>()
    .atTime("createdAt", date)
    .find()
```

某个时间外：

```kotlin
FBQuery<Post>()
    .notAtTime("createdAt", date)
    .find()
```

某个时间前：

```kotlin
FBQuery<Post>()
    .before("createdAt", date)
    .find()
```

某个时间及以前：

```kotlin
FBQuery<Post>()
    .beforeOrAt("createdAt", date)
    .find()
```

某个时间后：

```kotlin
FBQuery<Post>()
    .after("createdAt", date)
    .find()
```

某个时间及以后：

```kotlin
FBQuery<Post>()
    .afterOrAt("createdAt", date)
    .find()
```

期间：

```kotlin
val startDate = Date(System.currentTimeMillis() - 7 * 24 * 60 * 60 * 1000)  // 7 天前
val endDate = Date()

FBQuery<Post>()
    .between("createdAt", startDate, endDate)
    .find()
    .onSuccess { posts ->
        Log.d("Query", "最近 7 天的文章: ${posts.size} 篇")
    }
```

## 数组查询

查询数组字段包含指定值：

```kotlin
FBQuery<Post>()
    .containedIn("tags", listOf("Kotlin", "Android"))
    .find()
    .onSuccess { posts ->
        Log.d("Query", "找到包含 Kotlin 或 Android 标签的文章")
    }
```

## 模糊查询

查询 username 字段的值含有 "sm" 的数据：

```kotlin
FBQuery<Post>()
    .contains("username", "sm")
    .find()
```

查询 username 字段的值是以 "sm" 字开头的数据：

```kotlin
FBQuery<Post>()
    .startsWith("username", "sm")
    .find()
```

查询 username 字段的值是以 "ile" 字结尾的数据：

```kotlin
FBQuery<Post>()
    .endsWith("username", "ile")
    .find()
```

使用正则表达式查询：

```kotlin
// 查询邮箱格式的数据
FBQuery<Post>()
    .matches("email", "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$")
    .find()

// 查询手机号格式的数据
FBQuery<Post>()
    .matches("mobile", "^1[3-9]\\d{9}$")
    .find()
```

## 分页查询

```kotlin
// 第 1 页，每页 20 条
FBQuery<Post>()
    .page(1, 20)
    .find()
    .onSuccess { posts ->
        Log.d("Query", "第 1 页: ${posts.size} 条")
    }

// 第 2 页
FBQuery<Post>()
    .page(2, 20)
    .find()
```

或者使用 skip 和 limit：

```kotlin
FBQuery<Post>()
    .skip(20)   // 跳过前 20 条
    .limit(20)  // 返回 20 条
    .find()
```

## 排序查询

升序排序：

```kotlin
FBQuery<Post>()
    .order("viewCount")  // 按浏览量升序
    .find()
```

降序排序：

```kotlin
FBQuery<Post>()
    .order("-createdAt")  // 按创建时间降序（使用 - 前缀）
    .find()
```

## 复合查询

与查询（AND）：

```kotlin
FBQuery<Post>()
    .equalTo("isPublished", true)
    .greaterThan("viewCount", 100)
    .contains("title", "Kotlin")
    .find()
    .onSuccess { posts ->
        Log.d("Query", "已发布且浏览量>100且标题包含Kotlin的文章")
    }
```

或查询（OR）：

```kotlin
FBQuery<Post>()
    .equalTo("status", "published")
    .or {
        greaterThan("viewCount", 1000)
        contains("title", "热门")
    }
    .find()
    .onSuccess { posts ->
        Log.d("Query", "已发布或浏览量>1000或标题包含热门的文章")
    }
```

## 查询结果计数

```kotlin
FBQuery<Post>()
    .equalTo("isPublished", true)
    .count()
    .onSuccess { count ->
        Log.d("Query", "已发布的文章数: $count")
    }
```

## 查询指定列

只返回指定字段，减少数据传输量：

```kotlin
FBQuery<Post>()
    .select("title", "viewCount")  // 只返回标题和浏览量
    .find()
    .onSuccess { posts ->
        posts.forEach { post ->
            Log.d("Query", "标题: ${post.title}, 浏览量: ${post.viewCount}")
            // post.content 为空
        }
    }
```

## 缓存查询

设置缓存策略：

```kotlin
// 先读缓存，无缓存再走网络
FBQuery<Post>()
    .cachePolicy(CachePolicy.CACHE_ELSE_NETWORK)
    .maxCacheAge(5 * 60 * 1000)  // 缓存有效期 5 分钟
    .find()
    .onSuccess { posts ->
        Log.d("Query", "查询结果（可能来自缓存）")
    }
```

缓存策略：
- `NETWORK_ONLY`：只走网络，不读写缓存（默认）
- `CACHE_ONLY`：只读缓存，无缓存时抛异常
- `CACHE_ELSE_NETWORK`：先读缓存，无缓存再走网络
- `NETWORK_ELSE_CACHE`：先走网络，网络失败再读缓存

## 关联表数据查询

展开 Pointer 字段：

```kotlin
FBQuery<Post>()
    .include("author")  // 展开 author 字段
    .find()
    .onSuccess { posts ->
        posts.forEach { post ->
            Log.d("Query", "作者: ${post.author?.username}")
        }
    }
```

展开多个字段：

```kotlin
FBQuery<Post>()
    .include("author", "category")
    .find()
```
