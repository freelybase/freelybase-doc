# Kotlin SDK 快速开始

## 创建应用

1. 访问 [FreelyBase 控制台](https://www.freelybase.com)
2. 注册并登录账号
3. 点击「创建应用」按钮
4. 填写应用名称和描述
5. 创建成功后，在应用详情页获取 AppKey

## 获取 AppKey

在控制台的应用详情页面，可以看到：
- **AppKey**：用于 SDK 初始化的密钥

## 安装 SDK

在项目的 `settings.gradle.kts` 中添加 Maven 仓库：

```kotlin
dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
        maven { url = uri("https://jitpack.io") }
    }
}
```

在 app 模块的 `build.gradle.kts` 中添加依赖：

```kotlin
dependencies {
    implementation("com.github.freelybase:kotlin-sdk:1.0.0")
}
```


## 初始化 SDK

在 Application 类中初始化 SDK：

```kotlin
class FreelyBaseApp : Application() {
    override fun onCreate() {
        super.onCreate()
        FreelyBase.initialize(
            context = this,
            appKey = "your_app_key"
        )
    }
}
```

在 `AndroidManifest.xml` 中注册 Application：

```xml
<application
    android:name=".FreelyBaseApp"
    android:icon="@mipmap/ic_launcher"
    android:label="@string/app_name"
    ...>
</application>
```

## 定义数据类

所有数据类都应继承 `FBObject`：

```kotlin
class Post : FBObject("Post") {
    var title: String = ""
    var content: String = ""
    var viewCount: Int = 0
    var isPublished: Boolean = false
}
```

## 增加一行数据

```kotlin
val post = Post().apply {
    title = "我的第一篇文章"
    content = "这是文章内容"
    viewCount = 0
    isPublished = true
}

post.save()
    .onSuccess { savedPost ->
        Log.d("Post", "保存成功，ID: ${savedPost.objectId}")
    }
    .onFailure { error ->
        Log.e("Post", "保存失败: ${error.message}")
    }
```

## 获取一行数据

```kotlin
val post = Post().apply {
    objectId = "objectId"
}

post.fetch()
    .onSuccess { fetchedPost ->
        Log.d("Post", "标题: ${fetchedPost.title}")
    }
```

## 修改一行数据

```kotlin
val post = Post().apply {
    objectId = "objectId"
}

// 先获取最新数据
post.fetch()
    .onSuccess { fetchedPost ->
        // 修改字段
        fetchedPost.viewCount += 1
        
        // 更新到服务器
        fetchedPost.update()
            .onSuccess { updatedPost ->
                Log.d("Post", "更新成功")
            }
    }
```

## 删除一行数据

```kotlin
val post = Post().apply {
    objectId = "objectId"
}

post.delete()
    .onSuccess {
        Log.d("Post", "删除成功")
    }
```



## 下一步

- [用户认证](./auth.md) - 详细的用户注册、登录、找回密码等功能
- [数据操作](./data.md) - 完整的 CRUD 操作和数据管理
- [数据查询](./query.md) - 各种查询方式和高级查询
- [数据关联](./relation.md) - Pointer 和 Relation 关联
- [文件管理](./file.md) - 文件上传和管理
- [数据监听](./realtime.md) - WebSocket 实时数据监听
- [地理位置](./geopoint.md) - 地理位置查询和距离计算
- [AI 服务](./ai.md) - AI 对话和流式响应

## 完整示例

查看 [GitHub 仓库](https://github.com/freelybase/kotlin-sdk) 获取完整的示例项目。
