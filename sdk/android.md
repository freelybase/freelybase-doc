# Android Kotlin SDK

## 安装

在 `settings.gradle.kts` 中引入本地模块，或将 library 打包为 AAR 后引入。

## 初始化

```kotlin
// Application.onCreate()
FreelyBase.initialize(
    context = this,
    appId = "your_app_id",
    baseUrl = "https://www.freelybase.com/api"
)
```

---

## 用户系统（FBUser）

```kotlin
// 发送验证码
FBUser.sendEmailCode("user@example.com")

// 注册
val user = AppUser().apply {
    email = "user@example.com"
    password = "password"
}
user.signUpByEmail(emailCode = "123456")

// 登录（返回基础 FBUser）
val user = FBUser.login("user@example.com", "password")

// 登录（返回自定义子类）
val user = FBUser.loginAs<AppUser>("user@example.com", "password")

// 获取当前用户（从缓存，无网络）
val user = FBUser.restoreCurrentUser()

// 登出
FBUser.logout()
```

### 自定义用户类

```kotlin
class AppUser : FBUser() {
    var nickname: String = ""
    var avatar: String = ""
    var age: Int = 0
}
```

---

## 数据对象（FBObject）

```kotlin
// 定义数据类
class Post(
    var title: String = "",
    var count: Int = 0,
    var image: FBFile? = null,

    @Pointer
    var author: AppUser? = null,

    @Relation
    var likes: MutableList<AppUser> = mutableListOf(),
) : FBObject("Post")

// 新增
val post = Post(title = "Hello", count = 1)
post.save()

// 更新
post.title = "Updated"
post.update()

// 删除
post.delete()

// 获取最新数据
post.fetch()
```

---

## 查询（FBQuery）

```kotlin
// 基础查询
val posts = FBQuery<Post>()
    .equalTo("active", true)
    .greaterThan("count", 0)
    .orderByDesc("createdAt")
    .limit(20)
    .find()

// 分页
val page1 = FBQuery<Post>().page(1, pageSize = 20).find()

// 模糊查询
val posts = FBQuery<Post>().contains("title", "Hello").find()

// 时间查询
val posts = FBQuery<Post>()
    .after("createdAt", yesterday)
    .before("createdAt", now)
    .find()

// 数组查询
val posts = FBQuery<Post>()
    .containedIn("status", listOf("active", "featured"))
    .find()

// 复合查询（OR）
val posts = FBQuery<Post>()
    .equalTo("active", true)
    .or { equalTo("featured", true).greaterThan("count", 100) }
    .find()

// 关联查询（展开 Pointer/Relation）
val posts = FBQuery<Post>()
    .include("author", "likes")
    .find()

// 子查询
val activeUsers = FBQuery<AppUser>().equalTo("active", true)
val posts = FBQuery<Post>().matchesQuery("author", activeUsers).find()

// 统计
val total = FBQuery<Post>().equalTo("active", true).count()

// 查询特定字段
val posts = FBQuery<Post>().select("title", "count").find()

// 缓存查询
val posts = FBQuery<Post>()
    .equalTo("active", true)
    .cachePolicy(CachePolicy.CACHE_ELSE_NETWORK)
    .maxCacheAge(5 * 60 * 1000)
    .find()

// 清除缓存
FreelyBase.clearQueryCache()
```

---

## 文件管理（FBFile）

```kotlin
// 上传 Uri
val file = FBFile.upload(contentResolver, uri)

// 上传本地文件
val file = FBFile.upload(localFile)

// 上传字节数组
val file = FBFile.upload(bytes, "photo.jpg")

// 存入数据对象
post.image = file
post.save()

// 获取 URL
println(post.image?.url)   // 完整 URL
println(post.image?.path)  // 相对路径
println(post.image?.name)  // 文件名
```

---

## 实时监听（FBLiveQuery）

```kotlin
val liveQuery = FBLiveQuery<Post>()
    .whereEqualTo("roomId", "room_001")
    .onConnected { log("已连接") }
    .onDisconnected { log("已断开") }
    .onError { e -> log("错误: ${e.message}") }
    .on(FBLiveQuery.Event.CREATED) { post ->
        runOnUiThread { addItem(post) }
    }
    .on(FBLiveQuery.Event.UPDATED) { post ->
        runOnUiThread { updateItem(post) }
    }
    .on(FBLiveQuery.Event.DELETED) { post ->
        runOnUiThread { removeItem(post.objectId) }
    }

liveQuery.subscribe()

// 销毁时
override fun onDestroy() {
    super.onDestroy()
    liveQuery.unsubscribe()
}
```

---

## 数据类型对照

| 后端类型 | Kotlin 声明 |
|----------|-------------|
| `String` | `var name: String = ""` |
| `Number` | `var count: Int = 0` |
| `Boolean` | `var active: Boolean = false` |
| `Array` | `var tags: MutableList<String> = mutableListOf()` |
| `Object` | `var meta: MyData? = null`（data class）|
| `File` | `var image: FBFile? = null` |
| `Pointer` | `@Pointer var author: AppUser? = null` |
| `Relation` | `@Relation var likes: MutableList<AppUser> = mutableListOf()` |
