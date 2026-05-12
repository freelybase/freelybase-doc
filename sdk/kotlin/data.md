# 数据操作

## 创建数据对象

定义数据类对应控制台Post表：

```kotlin
class Post : FBObject("Post") {
    var title: String = ""
    var content: String = ""
    var author: AppUser? = null  // Pointer 字段
    var tags: List<String> = emptyList()
    var viewCount: Int = 0
    var isPublished: Boolean = false
}
```

创建并保存：

```kotlin
val post = Post().apply {
    title = "Kotlin 协程入门"
    content = "协程是 Kotlin 的一大特色..."
    tags = listOf("Kotlin", "协程", "Android")
    viewCount = 0
    isPublished = true
}

post.save()
    .onSuccess { savedPost ->
        Log.d("Post", "保存成功，ID: ${savedPost.objectId}")
    }
```

## 获取数据

根据 objectId 获取：

```kotlin
val post = Post().apply {
    objectId = "objectId"
}

post.fetch()
    .onSuccess { fetchedPost ->
        Log.d("Post", "标题: ${fetchedPost.title}")
    }
    .onFailure { error ->
        Log.e("Post", "获取失败: ${error.detail}")
    }
```

通过查询获取：

```kotlin
FBQuery<Post>()
    .equalTo("title", "我的第一篇文章")
    .first()
    .onSuccess { post ->
        if (post != null) {
            Log.d("Post", "找到文章: ${post.title}")
        } else {
            Log.d("Post", "未找到匹配的文章")
        }
    }
```

## 更新数据

```kotlin
val post = Post().apply {
    objectId = "post_id"
    title = "新标题"
    content = "新内容"
}

post.update()
    .onSuccess { updatedPost ->
        Log.d("Post", "更新成功")
    }
```

## 删除数据

```kotlin
val post = Post().apply {
    objectId = "post_id"
}

post.delete()
    .onSuccess {
        Log.d("Post", "删除成功")
    }
```

批量删除：

```kotlin
FBQuery<Post>()
    .lessThan("viewCount", 10)
    .find()
    .onSuccess { posts ->
        posts.forEach { post ->
            post.delete()
                .onSuccess {
                    Log.d("Post", "删除文章: ${post.title}")
                }
        }
    }
```

## 字段类型对照

| 后端类型 | Kotlin 声明 |
|----------|-------------|
| `String` | `var name: String = ""` |
| `Number` | `var count: Int = 0` / `var price: Double = 0.0` |
| `Boolean` | `var active: Boolean = false` |
| `Date` | `var birthday: String = ""` (ISO 格式) |
| `Array` | `var tags: MutableList<String> = mutableListOf()` |
| `Object` | `var meta: MyData? = null` (data class) |
| `File` | `var image: FBFile? = null` |
| `Pointer` | `@Pointer var author: AppUser? = null` |
| `Relation` | `@Relation var likes: MutableList<AppUser> = mutableListOf()` |
